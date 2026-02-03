rsync -avzP ./.next/standalone $1:$2
rsync -avzP ./Caddyfile ./ecosystem.config.js $1:$2