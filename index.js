const os =require('os');
const chalk = require('chalk');

//Os infomation
const osType = os.type();
const platform = os.platform ();
const release = os.release();

//CPU infomation 
const cpuUsage = os.loadavg()[0];

//Memory infomation
const totalMem = os.totalmem();
const freeMem = os.freemem();
const usedMem = totalMem - freeMem;

//Converting bytes to GB
const toGB = (bytes) => (bytes/(1024**3)).toFixed(2);

//User infomation 
const user = os.userInfo().username;

//Uptiime
const uptime = os.uptime();
const hours = Math.floor(uptime/3600);

console.log(chalk.blue("===== SYSTEM INFOMATION ====="));
console.log(chalk.green(`OS:${osType}(${platform})-${release}`));
console.log(chalk.green(`User: ${user}`));
console.log(chalk.green(`CPU Load(1min): ${cpuUsage}`));
console.log(chalk.green(`Memory: ${toGB(usedMem)}GB/ ${toGB(totalMem)}GB used`));
console.log(chalk.green(`Uptime: ${hours}hours`));
console.log(chalk.blue("========================"));

