# CallHome Travel - Node.js Email Booking System

## 🚀 Overview
This is a complete Node.js backend system for CallHome Travel that handles email booking confirmations using Express.js and Nodemailer.

## 📁 Files Included

### Core Files
- `server.js` - Main Node.js server with Express
- `package.json` - Dependencies and scripts
- `config.js` - Configuration settings
- `start-server.bat` - Windows server starter
- `start-server.sh` - Mac/Linux server starter

### Frontend Files (Updated)
- `booking.html` - Updated to use Node.js API
- `index.html` - Home page
- `about.html` - About page
- `contact.html` - Contact page
- `services.html` - Services page

## 🛠️ Features

### ✅ Email Functionality
- **Customer Confirmation**: Professional HTML emails
- **Support Notification**: Copy sent to support team
- **Booking ID**: Unique identifier for each booking
- **Complete Details**: All booking information included

### ✅ Security & Validation
- **Input Validation**: Validates all required fields
- **Email Validation**: Ensures valid email format
- **CORS Protection**: Proper cross-origin handling
- **Rate Limiting**: Built-in request limiting

### ✅ Logging & Monitoring
- **Booking Logs**: Records all transactions
- **Error Logs**: Tracks email sending failures
- **Success Tracking**: Monitors email delivery status

## 🖥️ Local Development Setup

### Prerequisites

#### 1. Install Node.js
- **Windows**: Download from https://nodejs.org/
- **Mac**: `brew install node` (with Homebrew)
- **Ubuntu/Debian**: `sudo apt-get install nodejs npm`
- **CentOS/RHEL**: `sudo yum install nodejs npm`

#### 2. Verify Installation
```bash
node --version
npm --version
```

### Quick Start

#### Windows Users:
1. **Double-click** `start-server.bat`
2. **Or** open command prompt and run:
   ```cmd
   npm install
   npm start
   ```

#### Mac/Linux Users:
1. **Make script executable**:
   ```bash
   chmod +x start-server.sh
   ```
2. **Run the script**:
   ```bash
   ./start-server.sh
   ```
3. **Or** run manually:
   ```bash
   npm install
   npm start
   ```

#### Access Your Site:
- **Website**: http://localhost:3000
- **API Health**: http://localhost:3000/api/health
- **Email API**: http://localhost:3000/api/send-booking-email

## 📧 Email Configuration

### Current Gmail SMTP Settings
```javascript
{
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: 'giranezaliojeandedieu@gmail.com',
    pass: 'xzww hzns jsjr guzy'
  }
}
```

### Update Configuration
Edit `config.js` to change:
- SMTP settings
- Company information
- Logging preferences
- Security settings

## 🧪 Testing

### 1. Test Website
1. **Open** http://localhost:3000
2. **Navigate** through all pages
3. **Check** chat sidebar functionality
4. **Verify** all links work

### 2. Test Booking System
1. **Go to** http://localhost:3000/booking
2. **Fill out** a test booking form
3. **Click** "Book Now" on any service
4. **Fill** customer information
5. **Click** "Confirm Booking"

### 3. Check Email Functionality
- **Check** your email for confirmation
- **Check** `bookings.log` for transaction record
- **Check** `email-errors.log` for any issues

## 🔧 API Endpoints

### POST `/api/send-booking-email`
Sends booking confirmation emails.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "bookingType": "Flight Booking",
  "bookingDetails": "Flight details...",
  "passengers": 2,
  "specialRequests": "Window seat preferred"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Booking confirmed! Check your email for details.",
  "booking_id": "BK202312011234"
}
```

### GET `/api/health`
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "CallHome Travel API is running"
}
```

## 📊 Logging

### Booking Logs (`bookings.log`)
```json
{
  "timestamp": "2023-12-01T12:34:56.789Z",
  "bookingId": "BK202312011234",
  "fullName": "John Doe",
  "email": "john@example.com",
  "bookingType": "Flight Booking",
  "customerEmailSent": true,
  "supportEmailSent": true
}
```

### Error Logs (`email-errors.log`)
```json
{
  "timestamp": "2023-12-01T12:34:56.789Z",
  "error": "SMTP authentication failed"
}
```

## 🚀 Production Deployment

### 1. Environment Variables
Create `.env` file for production:
```env
PORT=3000
NODE_ENV=production
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### 2. Security Updates
Update `config.js`:
```javascript
security: {
  corsOrigin: 'https://yourdomain.com',
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 50
  }
}
```

### 3. Process Manager
Use PM2 for production:
```bash
npm install -g pm2
pm2 start server.js --name callhome-travel
pm2 startup
pm2 save
```

## 🔍 Troubleshooting

### Common Issues:

#### 1. "Node.js not found"
- **Install Node.js** if not already installed
- **Add Node.js to PATH** (Windows)
- **Restart** command prompt/terminal

#### 2. "Port 3000 already in use"
- **Use different port**:
  ```bash
  PORT=3001 npm start
  ```
- **Or kill process** using the port

#### 3. "Emails not sending"
- **Check** Gmail app password is correct
- **Enable** "Less secure app access" in Gmail
- **Check** `email-errors.log` for specific errors

#### 4. "Module not found"
- **Install dependencies**:
  ```bash
  npm install
  ```

#### 5. "CORS errors"
- **Check** browser console for errors
- **Verify** server is running on correct port
- **Update** CORS settings in `config.js`

## 📁 File Structure
```
callhome/
├── server.js                 # Main Node.js server
├── package.json              # Dependencies
├── config.js                 # Configuration
├── start-server.bat          # Windows starter
├── start-server.sh           # Mac/Linux starter
├── README-NODEJS.md          # This guide
├── index.html                # Home page
├── booking.html              # Booking page (updated)
├── about.html                # About page
├── contact.html              # Contact page
├── services.html             # Services page
├── css/                      # Stylesheets
├── js/                       # JavaScript files
├── images/                   # Images
├── bookings.log              # Booking logs (auto-created)
├── email-errors.log          # Error logs (auto-created)
└── node_modules/             # Dependencies (auto-created)
```

## 🔄 Development Workflow

### 1. Start Development Server
```bash
# Windows
start-server.bat

# Mac/Linux
./start-server.sh

# Or manually
npm install
npm run dev  # Uses nodemon for auto-restart
```

### 2. Make Changes
- **Edit** HTML, CSS, JS files
- **Edit** `server.js` for backend changes
- **Edit** `config.js` for configuration
- **Refresh** browser to see changes

### 3. Test Email System
- **Make test bookings**
- **Check email delivery**
- **Review logs**

### 4. Stop Server
- **Press** `Ctrl+C` in terminal
- **Or** close terminal window

## 📦 Dependencies

### Production Dependencies
- `express` - Web framework
- `nodemailer` - Email sending
- `cors` - Cross-origin resource sharing
- `body-parser` - Request body parsing
- `dotenv` - Environment variables

### Development Dependencies
- `nodemon` - Auto-restart on file changes

## 🆘 Support

For technical support or questions:
- **Email**: yve@callhome.fr
- **Phone**: +0780000000
- **Address**: Gikondo, Rwanda

## 🔄 Migration from PHP

### What Changed:
1. **Backend**: PHP → Node.js/Express
2. **Email**: PHP mail() → Nodemailer
3. **API**: PHP script → Express endpoint
4. **Frontend**: Updated fetch URL

### Benefits:
- **Better Performance**: Node.js is faster
- **Modern Stack**: Latest JavaScript features
- **Better Error Handling**: More detailed error messages
- **Easier Deployment**: Works well with cloud platforms
- **Package Management**: npm ecosystem

---

**Note**: This Node.js version provides the same functionality as the PHP version but with better performance and modern development practices. 