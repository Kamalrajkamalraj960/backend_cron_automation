Backend Cron Automation (Node.js)
Overview

This project is a backend automation system built using Node.js, Express.js, MongoDB, and node-cron.
A scheduled cron job runs automatically and performs database operations.


Tech Stack
----------
Node.js
Express.js
MongoDB (MongoDB Compass)
node-cron
dotenv
Features
Express server setup
MongoDB connection using Mongoose
Log collection with timestamp
Cron job runs every minute
Inserts log entries automatically
Console message displayed on each cron execution
Clean and modular folder structure


Project Structure
-----------------
src/
 ├── config/db.js
 ├── models/Log.js
 ├── cron/logCron.js
 ├── app.js
 └── server.js


Setup Instructions
------------------
1. Install dependencies
npm install

2. Configure environment variables
Create a .env file:

PORT=5000
MONGO_URI=mongodb://localhost:27017/cronDB

3. Run the server
node src/server.js

or

npx nodemon src/server.js
Cron Job Details
Cron Expression: * * * * *
Meaning: Runs every minute
Functionality:
Inserts a log entry into MongoDB
Prints a message in the console


Output Verification
-------------------
Console shows cron execution message every minute
MongoDB Compass displays log records with timestamps


screenshot
----------
1)  folder structure from vsCode
    ![alt text](image.png)

2)  Server + MongoDB connected (terminal) 
    ![alt text](image-1.png)

3)  Cron job running message
    ![alt text](image-2.png)

4)  MongoDB Compass showing inserted logs
    ![alt text](image-3.png)

Author--
KAMALRAJ