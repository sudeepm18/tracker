# Deployment Guide

This guide explains how to deploy the Location Sharer app and set up the correct `BASE_URL` so share links work properly.

## Why BASE_URL Matters

When someone generates a share link, it needs to contain your **actual deployed URL**, not `localhost`. The `BASE_URL` environment variable controls this.

**Wrong:** `http://localhost:3000/?share=123`  
**Right:** `https://your-deploy-url.com/?share=123`

---

## Platform-Specific Deployment

### Heroku (Easiest)

1. **Sign up** at https://www.heroku.com
2. **Install Heroku CLI**
   ```powershell
   choco install heroku-cli
   ```
   Or download from https://devcenter.heroku.com/articles/heroku-cli

3. **Login**
   ```powershell
   heroku login
   ```

4. **Create app**
   ```powershell
   heroku create your-app-name
   ```
   Creates: `https://your-app-name.herokuapp.com`

5. **Set environment variable**
   ```powershell
   heroku config:set BASE_URL=https://your-app-name.herokuapp.com
   ```

6. **Deploy**
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```
   Or if using master branch:
   ```powershell
   git push heroku master
   ```

7. **Check it works**
   ```powershell
   heroku open
   ```
   ```powershell
   heroku logs --tail
   ```

---

### Railway (Modern & Easy)

1. **Sign up** at https://railway.app
2. **Connect GitHub** (easiest method):
   - Fork or push this repo to GitHub
   - Log in to Railway with GitHub
   - Create new project → GitHub repo → Deploy

3. **Set environment variable**:
   - Go to your Railway project
   - Variables → Add `BASE_URL`
   - Value: `https://your-project.up.railway.app` or your custom domain
   - Deploy

---

### Vercel (Serverless)

1. **Sign up** at https://vercel.com
2. **Install Vercel CLI**
   ```powershell
   npm install -g vercel
   ```

3. **Deploy**
   ```powershell
   vercel
   ```

4. **Set environment variable**:
   - Go to project settings → Environment Variables
   - Add `BASE_URL=https://your-project.vercel.app`
   - Redeploy

**Note:** Vercel is optimized for Next.js. For Node.js, Railway or Heroku is better.

---

### DigitalOcean (VPS)

1. **Create Droplet** (Basic $6/month Ubuntu 22.04)
2. **SSH into server**
   ```powershell
   ssh root@your-droplet-ip
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/location-sharer.git
   cd location-sharer
   npm install
   ```

5. **Create .env file**
   ```bash
   nano .env
   ```
   Add:
   ```
   PORT=3000
   BASE_URL=https://your-droplet-ip:3000
   # Or better: set up a domain and use https://yourdomain.com
   ```

6. **Use PM2 to keep running**
   ```bash
   sudo npm install -g pm2
   pm2 start server.js --name "location-sharer"
   pm2 startup
   pm2 save
   ```

7. **Setup Nginx reverse proxy** (optional, recommended for production)
   ```bash
   sudo apt-get install nginx
   ```
   Edit `/etc/nginx/sites-available/default`:
   ```nginx
   upstream app {
       server localhost:3000;
   }

   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://app;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

8. **Enable HTTPS with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

### Docker Deployment

1. **Build image**
   ```powershell
   docker build -t location-sharer .
   ```

2. **Run container**
   ```powershell
   docker run -p 3000:3000 -e BASE_URL=https://your-url.com location-sharer
   ```

3. **For production** (with docker-compose):
   ```bash
   docker-compose up -d
   ```

---

### AWS (Elastic Beanstalk)

1. **Install EB CLI**
   ```powershell
   pip install awsebcli
   ```

2. **Initialize**
   ```powershell
   eb init -p node.js-18 location-sharer
   eb create location-sharer-env
   ```

3. **Set environment**
   ```powershell
   eb setenv BASE_URL=https://location-sharer-env.elasticbeanstalk.com
   ```

4. **Deploy**
   ```powershell
   eb deploy
   ```

---

### Google Cloud Run

1. **Sign up** at https://cloud.google.com
2. **Install Google Cloud CLI**
3. **Deploy**
   ```bash
   gcloud run deploy location-sharer \
     --source . \
     --platform managed \
     --region us-central1 \
     --set-env-vars BASE_URL=https://location-sharer-xxxxx.run.app
   ```

---

## Verifying Your Deployment

After deploying:

1. **Visit your app**
   - Open `https://your-deployment-url.com`

2. **Generate a share link**
   - Click "Generate Sharing Link"
   - The link should show your **actual URL**, not localhost

3. **Test cross-device**
   - Open the link on a different device on the same network
   - Or share with a friend - they should be able to access it

4. **Check server logs**
   - Look for: `Share URL base: https://your-url.com`
   - This confirms BASE_URL is set correctly

---

## Troubleshooting

### Links still show localhost
- **Problem:** BASE_URL not set
- **Solution:** Check deployment platform's environment variables section
- **Verify:** Run `echo $BASE_URL` on the server (should not be empty)

### Can't access from another device
- **Problem:** Firewall blocking the port
- **Solution:** 
  - Check firewall rules
  - Use a domain instead of IP
  - Ensure HTTPS is used (required for geolocation API)

### Geolocation not working
- **Problem:** Must use HTTPS in production
- **Solution:**
  - Let's Encrypt (free): https://letsencrypt.org
  - Heroku/Railway provide HTTPS automatically
  - CloudFlare (free tier also works)

### "Share session not found" error
- **Problem:** Backend and frontend URLs don't match
- **Solution:** Ensure BASE_URL matches your deployment's actual URL

---

## Quick Reference

| Platform | Free Tier | Setup Time | HTTPS | Comments |
|----------|-----------|-----------|-------|----------|
| Heroku | ❌ ($7/mo) | 5 min | ✅ Auto | Best for beginners |
| Railway | ✅ ($5 credit) | 3 min | ✅ Auto | Modern, simple |
| Vercel | ✅ | 3 min | ✅ Auto | Best for Next.js |
| DigitalOcean | ❌ ($6/mo) | 20 min | ⚠️ Manual | Full control, reliable |
| Docker | Depends | 15 min | ⚠️ Manual | Containerized, flexible |
| AWS | ⚠️ Free tier | 30 min | ✅ Auto | Complex but powerful |

---

## Need Help?

- **Check browser console**: F12 → Console tab → Look for error messages
- **Check server logs**: Each platform has a logs section
- **Test locally first**: `npm start` and test on `http://localhost:3000`
- **Verify environment variables**: Confirm BASE_URL is set in deployment platform

