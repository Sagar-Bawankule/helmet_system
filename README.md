# Smart Helmet Dashboard 🪖

A real-time monitoring dashboard for smart helmets with sensor data visualization, user authentication, and live monitoring capabilities.

## Features

- 🔐 **User Authentication** - Secure login and registration with JWT
- 📊 **Real-time Dashboard** - Live sensor data visualization
- 🌡️ **Temperature Monitoring** - Track real-time temperature readings
- 💨 **Air Quality Monitoring** - MQ2 Gas and MQ4 Methane detection
- ❤️ **Heart Rate Tracking** - Pulse monitoring
- 💧 **Humidity Tracking** - Environmental humidity levels
- 📡 **Live ESP32 Integration** - Direct link to ESP32 device at http://192.168.1.4/

## Project Structure

```
Helmet_project/
├── backend/                 # Node.js + Express API
│   ├── models/             # MongoDB schemas
│   │   ├── User.js
│   │   └── SensorData.js
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication endpoints
│   │   └── sensors.js      # Sensor data endpoints
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT authentication
│   ├── server.js           # Main Express server
│   ├── package.json
│   └── .env
│
└── frontend/               # React SPA
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/          # React pages
    │   │   ├── HomePage.js
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   └── Dashboard.js
    │   ├── styles/         # CSS files
    │   │   ├── HomePage.css
    │   │   ├── Auth.css
    │   │   └── Dashboard.css
    │   ├── App.js
    │   ├── index.js
    │   └── package.json
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (running on localhost:27017)

## Installation & Setup

### 1. MongoDB Setup

Make sure MongoDB is running on your machine:
```bash
# If using MongoDB locally
mongod
```

The database URI: `mongodb://localhost:27017/helmet_project`

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Start the backend server
npm run dev
# or
npm start
```

Backend runs on: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

Frontend runs on: `http://localhost:3000`

## Vercel Deployment

This repository is set up to deploy the React frontend on Vercel from the `frontend/` folder.

1. In Vercel, import the repository and set the project root to `frontend`.
2. Add an environment variable named `REACT_APP_API_URL` that points to your hosted backend API.
3. Deploy the backend separately, since the current Express server is a standalone Node process and not a Vercel serverless function yet.

If you want the whole app to live on Vercel, the backend must be converted to serverless API routes or moved to another host that Vercel can call.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Sensor Data
- `GET /api/sensors/latest` - Get latest sensor data
- `GET /api/sensors/history` - Get sensor data history
- `POST /api/sensors/add` - Add new sensor data

## Using the Application

1. **Visit Homepage** - Navigate to `http://localhost:3000`
2. **Register** - Create a new account with your email and password
3. **Login** - Sign in with your credentials
4. **Dashboard** - View real-time sensor data
5. **Live Monitoring** - Click the "📡 Live Monitoring (ESP32)" button to connect to your ESP32 device at `http://192.168.1.4/`

## Dummy Sensor Data

The dashboard displays dummy sensor data by default:
- **Temperature**: 28.5°C
- **Humidity**: 65%
- **MQ2 Gas**: 4095
- **MQ4 Methane**: 1365
- **Pulse**: 1365 BPM

## Integration with ESP32

To integrate with your ESP32 device:

1. Make sure your ESP32 is running at `http://192.168.1.4/`
2. The ESP32 should post sensor data to: `POST /api/sensors/add`
3. Include the JWT token in the Authorization header

Example ESP32 POST request:
```
POST http://localhost:5000/api/sensors/add
Headers: Authorization: Bearer <JWT_TOKEN>
Body: {
  "temperature": 28.5,
  "humidity": 65,
  "mq2Gas": 4095,
  "mq4Methane": 1365,
  "pulse": 1365
}
```

## Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/helmet_project
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

## Technologies Used

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

## Features Details

### Dashboard Displays
- Real-time sensor readings
- Last updated timestamp
- Refresh button for manual data update
- Auto-refresh every 5 seconds

### User Authentication
- Secure password hashing
- JWT-based session management
- Protected routes
- Automatic token persistence

### Live Monitoring
- One-click access to ESP32 dashboard
- Opens in new window
- Direct link to device

## Future Enhancements

- [ ] Historical data charts and graphs
- [ ] Alerts and notifications
- [ ] Multiple device support
- [ ] Data export functionality
- [ ] Mobile app
- [ ] Real-time WebSocket updates
- [ ] User profile management
- [ ] Admin dashboard

## Troubleshooting

**Issue**: Cannot connect to MongoDB
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

**Issue**: API not responding
- Ensure backend is running on port 5000
- Check for CORS errors in console

**Issue**: ESP32 link not working
- Ensure ESP32 is connected to network
- Check IP address: `192.168.1.4`

## Support

For questions or issues, please check:
1. MongoDB connection status
2. Backend server is running
3. Frontend server is running
4. Check browser console for errors

---

**Author**: Smart Helmet Project Team  
**License**: MIT  
**Version**: 1.0.0
