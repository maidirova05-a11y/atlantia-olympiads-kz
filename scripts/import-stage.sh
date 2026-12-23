#!/usr/bin/env bash
# Загрузка нового этапа на сервере (от root). Прежние этапы сохраняются.
#   bash scripts/import-stage.sh /root/results.xlsx            только проверка, ничего не меняет
#   bash scripts/import-stage.sh /root/results.xlsx --write    запись (перед ней — копия таблицы результатов)
# Остальные параметры (--email "ФИО=почта", --fix "старая=новая" …) передаются в import-results.mjs.
# Недостающие почты берутся из регистраций в базе AZ Group: она только читается.
set -euo pipefail
umask 077
FILE=${1:?укажите файл .xlsx}; shift
[ -f "$FILE" ] || { echo "нет файла: $FILE"; exit 1; }
WRITE=0; ARGS=()
for a in "$@"; do if [ "$a" = --write ]; then WRITE=1; else ARGS+=("$a"); fi; done
AZ_DB=${AZ_DB:-azgroup_site}
FILE=$(realpath "$FILE")
cd "$(dirname "$0")/.."
dc() { docker compose -p "${PROJECT:-atlantia}" "$@"; }
TMP=$(mktemp -d)
IN=/tmp/import-$$
trap 'rm -rf "$TMP"; dc exec -T app rm -f $IN.xlsx $IN.json </dev/null >/dev/null 2>&1 || true' EXIT

(cd / && sudo -u postgres psql -v ON_ERROR_STOP=1 -d "$AZ_DB" -At) > "$TMP/reg.json" <<'SQL'
SELECT coalesce(json_agg(x), '[]') FROM (
  SELECT o.participant_name AS name, o.email, o.phone,
         coalesce(a.v->>'grade', a.v->>'category') AS grade, a.v->>'school' AS school,
         coalesce(a.v->>'subjects', a.v->>'subject') AS subjects
  FROM olympiad_registrations o
  CROSS JOIN LATERAL (SELECT coalesce(jsonb_object_agg(e->>'key', e->>'value'), '{}'::jsonb) AS v
                      FROM jsonb_array_elements(o.answers) e WHERE e->>'key' IS NOT NULL) a
  WHERE o.email IS NOT NULL AND o.status::text NOT IN ('spam', 'cancelled') AND o.track <> 'robotics'
  UNION ALL
  SELECT participant_name, email, phone, grade, school, subjects
  FROM registrations WHERE email IS NOT NULL AND status::text NOT IN ('spam', 'cancelled')
) x;
SQL

dc exec -T app sh -c "umask 077; cat > $IN.xlsx" < "$FILE"
dc exec -T app sh -c "umask 077; cat > $IN.json" < "$TMP/reg.json"
run() { dc exec -T app node scripts/import-results.mjs $IN.xlsx --merge --registrations $IN.json ${ARGS[@]+"${ARGS[@]}"} "$@" </dev/null; }

if [ $WRITE = 1 ]; then
  B=/var/backups/apps/atlantia; mkdir -p "$B"
  B="$B/results-before-import-$(date +%F-%H%M%S).dump"
  dc exec -T db pg_dump -U app -d app -Fc -t kv </dev/null > "$B"
  echo "копия результатов: $B"
  run
  echo "ГОТОВО: результаты записаны."
else
  run --dry
  echo "ПРОВЕРКА: ничего не записано. Если всё верно — та же команда с --write"
fi
