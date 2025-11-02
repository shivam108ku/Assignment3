const app = require('./src/app');
const { port } = require('./src/config/environment');
const { connectDatabase } = require('./src/config/database');

// Connect to database and start server
const startServer = async () => {
  try {
    await connectDatabase();
    
    app.listen(port, () => {
      console.log(`✅ Server running on port ${port}`);
      console.log(`🌐 API: http://localhost:${port}/api`);
      console.log(`💚 Health: http://localhost:${port}/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
