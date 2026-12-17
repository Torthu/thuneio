rsync -avzP --delete ./dist/public/ $1:/srv/thune.io/
rsync -avzP ./Caddyfile $1:$2/