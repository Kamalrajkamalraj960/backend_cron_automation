const cron = require("node-cron");
const Log = require("../models/Log");

/*
  Cron Expression: "* * * * *"
  This runs the job EVERY MINUTE
*/
const startLogCron = () => {
    cron.schedule("* * * * *", async () => {
        console.log("Cron job running: Log inserted");

        await Log.create({
            message: "Cron job executed",
        });
    });
};

module.exports = startLogCron;
