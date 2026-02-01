require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const startLogCron = require("./cron/logCron");

const PORT = process.env.PORT || 5000;

connectDB();

startLogCron();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
