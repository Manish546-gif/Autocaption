set -eu
config=/tmp/review-freshclam.conf
printf '%s\n' 'DatabaseDirectory /var/lib/clamav' 'DatabaseOwner node' 'DatabaseMirror database.clamav.net' > "$config"
freshclam --config-file="$config" --stdout
(
  while sleep 21600; do
    freshclam --config-file="$config" --stdout || echo 'Signature update failed' >&2
  done
) &
exec node --import tsx apps/workers/src/main.ts
