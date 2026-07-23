#!/usr/bin/env bash

# Exit immediately if a command exits with a non-zero status
set -e

echo "=== Starting studentMgm deployment on EC2 ==="

# 1. Update system
echo "Updating packages..."
sudo apt-get update && sudo apt-get upgrade -y

# 2. Install Node.js 20 if not installed
if ! command -v node &> /dev/null; then
    echo "Installing Node.js v20..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# 3. Install Nginx if not installed
if ! command -v nginx &> /dev/null; then
    echo "Installing Nginx..."
    sudo apt-get install -y nginx
fi

# 4. Install PM2 globally if not installed
if ! command -v pm2 &> /dev/null; then
    echo "Installing PM2..."
    sudo npm install pm2 -g
fi

# 5. Install server dependencies
echo "Installing backend server dependencies..."
cd server
npm install --production
cd ..

# 6. Install client dependencies and build React app
echo "Installing client dependencies & building frontend..."
cd client
npm install

# Set VITE_API_URL if not provided
if [ -z "$VITE_API_URL" ]; then
    # Try fetching EC2 public IP, fallback to localhost
    PUBLIC_IP=$(curl -s --connect-timeout 2 http://169.254.169.254/latest/meta-data/public-ipv4 || echo "")
    if [ -z "$PUBLIC_IP" ]; then
        echo "WARNING: Could not automatically detect EC2 Public IP. Defaulting to localhost."
        export VITE_API_URL="http://localhost/api"
    else
        export VITE_API_URL="http://$PUBLIC_IP/api"
    fi
fi

echo "Building frontend with VITE_API_URL: $VITE_API_URL"
npm run build
cd ..

# 7. Copy React static files to Nginx serving directory
echo "Copying React build to Nginx web root..."
sudo rm -rf /var/www/html/*
sudo cp -r client/dist/* /var/www/html/

# 8. Configure Nginx config block
echo "Configuring Nginx reverse proxy..."
sudo cp deployment/nginx.conf /etc/nginx/sites-available/default
sudo nginx -t
sudo systemctl restart nginx

# 9. Start/Restart the Node.js API server using PM2 ecosystem configuration
echo "Starting Express backend via PM2..."
pm2 startOrReload deployment/ecosystem.config.js --env production
pm2 save

echo "=== Deployment Successfully Completed! ==="
echo "If your backend didn't connect, make sure you set the correct MONGO_URI in deployment/ecosystem.config.js"
