# Location Sharer

A real-time location sharing web application with a backend API.

## Features

- Generate unique sharing links
- Share location with browser geolocation API
- Real-time location updates via polling
- Device information tracking
- Automatic session expiration (24 hours)
- CORS enabled for cross-origin requests

## Project Structure

```
├── server.js           # Express backend server
├── server.html         # Frontend application
├── package.json        # Node.js dependencies
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

### Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

## Running Locally

### Development

```bash
npm start
```

The application will be available at `http://localhost:3000`

### Environment Variables

Create a `.env` file in the root directory (optional):

```
PORT=3000
BASE_URL=http://localhost:3000
```

## Deployment Options

### ⚠️ Important: BASE_URL Environment Variable

When you deploy, you **MUST** set the `BASE_URL` environment variable to your actual deployment URL, or share links will contain `localhost` and won't work for others.

**Examples:**
- Heroku: `BASE_URL=https://your-app-name.herokuapp.com`
- Railway: `BASE_URL=https://your-project.up.railway.app`
- DigitalOcean: `BASE_URL=https://yourdomain.com`

**See [DEPLOYMENT.md](DEPLOYMENT.md) for platform-specific instructions.**

### Quick Start Deployments

1. **[Heroku](DEPLOYMENT.md#heroku-easiest)** (Recommended for beginners)
2. **[Railway](DEPLOYMENT.md#railway-modern--easy)** (Modern alternative, free tier)
3. **[Vercel](DEPLOYMENT.md#vercel-serverless)** (Serverless option)
4. **[DigitalOcean](DEPLOYMENT.md#digitalocean-vps)** (Affordable VPS with full control)
5. **[Docker](DEPLOYMENT.md#docker-deployment)** (Containerized deployment)
6. **[AWS](DEPLOYMENT.md#aws-elastic-beanstalk)** (Enterprise option)
7. **[Google Cloud Run](DEPLOYMENT.md#google-cloud-run)** (Serverless)

📖 **[Read full deployment guide →](DEPLOYMENT.md)**

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Deploy: `git push heroku main`
5. View logs: `heroku logs --tail`

### 2. **Vercel** (Serverless)

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Follow the prompts

### 3. **Railway** (Modern hosting)

1. Go to https://railway.app
2. Connect your GitHub repository
3. Deploy with one click

### 4. **Traditional VPS** (AWS, DigitalOcean, etc.)

1. SSH into your server
2. Clone the repository: `git clone <repo-url>`
3. Install dependencies: `npm install`
4. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "location-sharer"
   pm2 startup
   pm2 save
   ```
5. Setup Nginx as reverse proxy (optional but recommended)

### 5. **Docker** (Containerized deployment)

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t location-sharer .
docker run -p 3000:3000 location-sharer
```

## API Endpoints

### Create Share Link
- **POST** `/api/share/create`
- Response: `{ shareId, shareUrl }`

### Share Location
- **POST** `/api/share/:shareId/location`
- Body: Location and device data
- Response: `{ success: true }`

### Get Location
- **GET** `/api/share/:shareId/location`
- Response: Location data or 204 (No Content) if not ready

### Health Check
- **GET** `/api/health`
- Response: `{ status: 'ok' }`

## How It Works

1. **Initiator** clicks "Generate Sharing Link" → Creates a unique session ID
2. **Initiator** shares the generated URL with **Receiver**
3. **Receiver** opens the link and clicks "Share My Location"
4. Browser requests permission for geolocation
5. Location data is sent to backend
6. **Initiator** sees the shared location in real-time

## Storage

Currently uses **in-memory storage** (Map). For production with multiple instances, consider:
- MongoDB
- PostgreSQL
- Redis
- Firebase

Update `server.js` to use your preferred database.

## Security Considerations

- Share IDs are randomly generated
- Sessions expire after 24 hours
- CORS is enabled (configure for production)
- Add authentication for sensitive deployments
- Use HTTPS in production

## Troubleshooting

**Can't access from localhost:**
- Check if port 3000 is in use: `netstat -ao | findstr :3000` (Windows)
- Change port in `.env` file

**Location not receiving:**
- Check browser console for CORS errors
- Ensure HTTPS is used for geolocation (production)
- Verify backend is running

**Sessions not persisting across server restarts:**
- Current implementation uses in-memory storage
- Implement database storage for persistence

## Future Enhancements

- WebSocket support for real-time updates
- Database persistence
- User authentication
- Multiple location history
- Web Worker for background tracking
- Mobile app using React Native

## License

ISC

## Support

For issues or questions, check the browser console for error messages.
