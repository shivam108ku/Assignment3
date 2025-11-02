const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  log: ['error'],
});

let isConnected = false;

const connectDatabase = async () => {
  try {
    console.log('🔄 Attempting to connect to database...');
    
    // Test the connection
    await prisma.$queryRaw`SELECT 1`;
    
    isConnected = true;
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

const disconnectDatabase = async () => {
  try {
    await prisma.$disconnect();
    console.log('🔌 Database disconnected');
  } catch (error) {
    console.error('Error disconnecting database:', error);
  }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n📛 Received SIGINT, shutting down gracefully...');
  await disconnectDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n📛 Received SIGTERM, shutting down gracefully...');
  await disconnectDatabase();
  process.exit(0);
});

module.exports = {
  prisma,
  connectDatabase,
  disconnectDatabase,
};
