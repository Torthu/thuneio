#!/bin/bash

### Provisioning script for Thune.io ###
# Usage: ./provision.sh <remote_user>@<remote_ip>

readonly REMOTE = $1;
readonly REMOTE_PATH_TO_CODE = "~/thuneio";

# Deploy code
bash deploy.sh $REMOTE $REMOTE_PATH_TO_CODE

# Add dependencies
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl

# UFW Firewall
sudo apt install ufw
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable

# Fail2ban
sudo apt install fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban

# Crowdsec
# TODO

# Caddy

# 1. Install Caddy's GPG key and add Caddy's repository
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
chmod o+r /usr/share/keyrings/caddy-stable-archive-keyring.gpg
chmod o+r /etc/apt/sources.list.d/caddy-stable.list
sudo apt update
sudo apt install caddy

# 2. Configure Caddy
cp $REMOTE_PATH_TO_CODE/Caddyfile /etc/caddy/Caddyfile
sudo systemctl enable caddy
sudo systemctl restart caddy

# Node.js
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install nodejs

# PM2
sudo npm install pm2 -g

# Start APP with PM2
pm2 start $REMOTE_PATH_TO_CODE/ecosystem.config.js

# Make PM2 service startup on boot
pm2 startup

# Save PM2 processes
pm2 save