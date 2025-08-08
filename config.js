// CallHome Travel - Configuration File

module.exports = {
  // Server Configuration
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Email Configuration (Gmail SMTP)
  email: {
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: 'giranezaliojeandedieu@gmail.com',
      pass: 'xzww hzns jsjr guzy'
    }
  },

  // Company Information
  company: {
    name: 'CallHome Travel',
    email: 'yve@callhome.fr',
    phone: '+0780000000',
    address: 'Gikondo, Rwanda',
    website: 'https://callhome.com'
  },

  // Logging Configuration
  logging: {
    enabled: true,
    bookingLogFile: 'bookings.log',
    errorLogFile: 'email-errors.log'
  },

  // Security Configuration
  security: {
    corsOrigin: '*', // Update with your domain for production
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100 // limit each IP to 100 requests per windowMs
    }
  }
}; 