const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname)));

// Email configuration
const emailConfig = {
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // use SSL
  auth: {
    user: 'giranezaliojeandedieu@gmail.com',
    pass: 'xzww hzns jsjr guzy'
  }
};

// Company information
const companyInfo = {
  name: 'CallHome Travel',
  email: 'yve@callhome.fr',
  phone: '+0780000000',
  address: 'Gikondo, Rwanda',
  website: 'https://callhome.com'
};

// Create transporter
const transporter = nodemailer.createTransport(emailConfig);

// Generate booking ID
function generateBookingId() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 9000) + 1000;
  return `BK${date}${random}`;
}

// Log booking
function logBooking(bookingData) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    ...bookingData
  };
  
  fs.appendFileSync('bookings.log', JSON.stringify(logEntry) + '\n');
}

// Log error
function logError(error) {
  const errorEntry = {
    timestamp: new Date().toISOString(),
    error: error.message
  };
  
  fs.appendFileSync('email-errors.log', JSON.stringify(errorEntry) + '\n');
}

// Create HTML email template
function createEmailTemplate(bookingData) {
  const { fullName, email, phone, bookingType, bookingDetails, passengers, specialRequests, bookingId } = bookingData;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Booking Confirmation</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #007bff, #0056b3); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #007bff; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
            .highlight { color: #007bff; font-weight: bold; }
            .success { color: #28a745; font-weight: bold; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>✈️ ${companyInfo.name}</h1>
                <h2>Booking Confirmation</h2>
            </div>
            
            <div class="content">
                <p>Dear <span class="highlight">${fullName}</span>,</p>
                
                <p>Thank you for choosing ${companyInfo.name}! Your booking has been successfully confirmed.</p>
                
                <div class="booking-details">
                    <h3>📋 Booking Details</h3>
                    <p><strong>Booking ID:</strong> <span class="highlight">${bookingId}</span></p>
                    <p><strong>Booking Type:</strong> <span class="highlight">${bookingType}</span></p>
                    <p><strong>Number of Passengers:</strong> ${passengers}</p>
                    <p><strong>Contact Email:</strong> ${email}</p>
                    <p><strong>Contact Phone:</strong> ${phone}</p>
                    
                    <h4>📝 Booking Information:</h4>
                    <p>${bookingDetails}</p>
                    
                    ${specialRequests ? `<p><strong>Special Requests:</strong> ${specialRequests}</p>` : ''}
                </div>
                
                <p class="success">✅ Your booking is confirmed and our team will contact you within 24 hours to finalize your arrangements.</p>
                
                <p><strong>Next Steps:</strong></p>
                <ul>
                    <li>Our travel specialist will review your booking</li>
                    <li>You'll receive a detailed itinerary within 24 hours</li>
                    <li>Payment instructions will be provided</li>
                    <li>Any questions? Contact us at ${companyInfo.email}</li>
                </ul>
            </div>
            
            <div class="footer">
                <p>${companyInfo.name} | 📧 ${companyInfo.email} | 📞 ${companyInfo.phone}</p>
                <p>📍 ${companyInfo.address}</p>
                <p>Thank you for choosing CallHome for your travel needs!</p>
            </div>
        </div>
    </body>
    </html>
  `;
}

// Create plain text email
function createTextEmail(bookingData) {
  const { fullName, email, phone, bookingType, bookingDetails, passengers, specialRequests, bookingId } = bookingData;
  
  return `
${companyInfo.name} - Booking Confirmation

Dear ${fullName},

Thank you for choosing ${companyInfo.name}! Your booking has been successfully confirmed.

Booking Details:
- Booking ID: ${bookingId}
- Booking Type: ${bookingType}
- Number of Passengers: ${passengers}
- Contact Email: ${email}
- Contact Phone: ${phone}

Booking Information:
${bookingDetails}

${specialRequests ? `Special Requests: ${specialRequests}\n` : ''}

Your booking is confirmed and our team will contact you within 24 hours to finalize your arrangements.

Next Steps:
- Our travel specialist will review your booking
- You'll receive a detailed itinerary within 24 hours
- Payment instructions will be provided
- Any questions? Contact us at ${companyInfo.email}

${companyInfo.name}
Email: ${companyInfo.email}
Phone: ${companyInfo.phone}
Address: ${companyInfo.address}

Thank you for choosing CallHome for your travel needs!
  `;
}

// Booking endpoint
app.post('/api/send-booking-email', async (req, res) => {
  try {
    const { fullName, email, phone, bookingType, bookingDetails, passengers = 1, specialRequests = '' } = req.body;

    // Validate required fields
    if (!fullName || !email || !phone || !bookingType || !bookingDetails) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Generate booking ID
    const bookingId = generateBookingId();

    // Prepare booking data
    const bookingData = {
      fullName,
      email,
      phone,
      bookingType,
      bookingDetails,
      passengers,
      specialRequests,
      bookingId
    };

    // Create email content
    const subject = `${companyInfo.name} - Booking Confirmation`;
    const htmlContent = createEmailTemplate(bookingData);
    const textContent = createTextEmail(bookingData);

    // Email options
    const mailOptions = {
      from: `"${companyInfo.name}" <${emailConfig.auth.user}>`,
      to: email,
      subject: subject,
      html: htmlContent,
      text: textContent
    };

    // Send email to customer
    const customerEmailResult = await transporter.sendMail(mailOptions);

    // Send notification to support
    const supportMailOptions = {
      from: `"${companyInfo.name}" <${emailConfig.auth.user}>`,
      to: companyInfo.email,
      subject: `${companyInfo.name} - New Booking: ${bookingId} - ${bookingType}`,
      html: htmlContent,
      text: textContent
    };

    const supportEmailResult = await transporter.sendMail(supportMailOptions);

    // Log the booking
    logBooking({
      ...bookingData,
      customerEmailSent: !!customerEmailResult.messageId,
      supportEmailSent: !!supportEmailResult.messageId
    });

    // Return success response
    res.json({
      success: true,
      message: 'Booking confirmed! Check your email for details.',
      booking_id: bookingId
    });

  } catch (error) {
    console.error('Email sending error:', error);
    
    // Log error
    logError(error);
    
    // Return error response
    res.status(500).json({
      error: 'Failed to send confirmation email. Please contact support.',
      booking_id: req.body.bookingId || 'N/A'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'CallHome Travel API is running' });
});

// Serve main pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/booking', (req, res) => {
  res.sendFile(path.join(__dirname, 'booking.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'services.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CallHome Travel Server running on http://localhost:${PORT}`);
  console.log(`📧 Email API available at http://localhost:${PORT}/api/send-booking-email`);
  console.log(`🏥 Health check at http://localhost:${PORT}/api/health`);
}); 