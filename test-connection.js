const db = require('./db');

async function verifyConnection() {
  console.log('Contacting TiDB Cloud Serverless instance...');
  try {
    const [rows] = await db.query('SELECT NOW() AS cloud_time;');
    console.log('CONNECTION SUCCESSFUL!');
    console.log('Cloud Server Current Time:', rows[0].cloud_time);
  } catch (error) {
    console.error('Connection Failed.');
    console.error('Error Breakdown:', error.message);
  } finally {
    process.exit();
  }
}

verifyConnection();
