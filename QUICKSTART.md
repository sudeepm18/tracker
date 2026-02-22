# Quick Start Guide

## Local Development (Windows)

### 1. Install Node.js
Download and install from https://nodejs.org/

### 2. Open Terminal
Navigate to the project folder:
```powershell
cd d:\track
```

### 3. Install Dependencies
```powershell
npm install
```

### 4. Start the Server
```powershell
npm start
```

You should see:
```
Location Sharer server running on http://localhost:3000
```

### 5. Open in Browser
Visit: http://localhost:3000

## Testing the Application

### Test on Same Machine
1. Open two browser tabs
2. Tab 1: http://localhost:3000 → Click "Generate Sharing Link"
3. Copy the link from Tab 1
4. Tab 2: Paste the link
5. Tab 2: Click "Share My Location" and allow location access
6. Tab 1: Should display the location from Tab 2

### Test on Different Machines
1. Find your machine's IP address:
   ```powershell
   ipconfig
   ```
   Look for "IPv4 Address" (usually 192.168.x.x or 10.x.x.x)

2. Replace localhost in URLs:
   ```
   http://YOUR_IP:3000
   ```

3. Both users can now share locations across the network

## Deployment Quick Links

- **Heroku**: Easiest for beginners - https://www.heroku.com
- **Railway**: Modern alternative - https://railway.app
- **Vercel**: Serverless option - https://vercel.com
- **DigitalOcean**: Affordable VPS - https://www.digitalocean.com

Choose one and follow the deployment instructions in README.md

## Troubleshooting

### Port 3000 already in use?
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess
```

Then stop it or use a different port:
```powershell
$env:PORT=3001; npm start
```

### Can't allow location access in browser?
- Make sure you're using HTTPS (in production) or localhost (development)
- Check browser privacy settings
- Firefox: about:permissions → Sites → Permissions → Location

### Not seeing "View on Google Maps" link?
- Location data wasn't properly shared
- Check browser console (F12) for JavaScript errors
