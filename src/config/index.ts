/**
 * Environment configuration
 */
export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE_URL: process.env.DATABASE_URL || '',
  NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || '',
  
  // OAuth
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || '',
  GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID || '',
  GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET || '',
  
  // Email
  SMTP_HOST: process.env.SMTP_HOST || '',
  SMTP_PORT: process.env.SMTP_PORT || '',
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASSWORD: process.env.SMTP_PASSWORD || '',
  
  // Analytics
  GOOGLE_ANALYTICS_ID: process.env.GOOGLE_ANALYTICS_ID || '',
  
  // Storage
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID || '',
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY || '',
  AWS_REGION: process.env.AWS_REGION || '',
  AWS_S3_BUCKET: process.env.AWS_S3_BUCKET || '',
  
  // Redis
  REDIS_URL: process.env.REDIS_URL || '',
  
  // API Keys
  STRIPE_PUBLIC_KEY: process.env.STRIPE_PUBLIC_KEY || '',
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
} as const;

/**
 * Database configuration
 */
export const database = {
  url: env.DATABASE_URL,
  connectionPool: {
    min: 2,
    max: 10,
  },
} as const;

/**
 * Authentication configuration
 */
export const auth = {
  secret: env.NEXTAUTH_SECRET,
  url: env.NEXTAUTH_URL,
  sessionMaxAge: 30 * 24 * 60 * 60, // 30 days
  providers: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },
} as const;

/**
 * Email configuration
 */
export const email = {
  smtp: {
    host: env.SMTP_HOST,
    port: parseInt(env.SMTP_PORT, 10) || 587,
    secure: false,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASSWORD,
    },
  },
  from: {
    name: 'Next.js Enterprise App',
    address: 'noreply@example.com',
  },
} as const;

/**
 * File upload configuration
 */
export const upload = {
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  allowedExtensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
  s3: {
    bucket: env.AWS_S3_BUCKET,
    region: env.AWS_REGION,
    credentials: {
      accessKeyId: env.AWS_ACCESS_KEY_ID,
      secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
    },
  },
} as const;

/**
 * Analytics configuration
 */
export const analytics = {
  googleAnalyticsId: env.GOOGLE_ANALYTICS_ID,
  enabled: env.NODE_ENV === 'production' && !!env.GOOGLE_ANALYTICS_ID,
} as const;

/**
 * Cache configuration
 */
export const cache = {
  redis: {
    url: env.REDIS_URL,
    ttl: {
      default: 60 * 60, // 1 hour
      short: 5 * 60, // 5 minutes
      long: 24 * 60 * 60, // 24 hours
    },
  },
} as const;

/**
 * Rate limiting configuration
 */
export const rateLimit = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100,
  skipSuccessfulRequests: false,
  skipFailedRequests: false,
} as const;

/**
 * CORS configuration
 */
export const cors = {
  origin: env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:3000'],
  credentials: true,
} as const;
