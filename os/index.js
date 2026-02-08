const os = require('os');
require('dotenv').config();

/**
 * Outputs basic information about the operating system.
 * @returns {void}
 */
function getOSInfo() {
    console.log('--- OS Info ---');
    console.log(`Platform: ${os.platform()}`);
    console.log(`Free Memory: ${os.freemem()} bytes`);
    console.log(`Home Directory: ${os.homedir()}`);
    console.log(`Hostname: ${os.hostname()}`);
    try {
        console.log('Network Interfaces:', Object.keys(os.networkInterfaces())); 
    } catch (e) {
        console.log('Network Interfaces: [Access Denied/Error]');
    }
    console.log('---------------');
}

/**
 * Checks if the free memory of the PC is greater than 4GB.
 * @returns {boolean} True if free memory is greater than 4GB, false otherwise.
 */
function checkMemory() {
    const freeMemGB = os.freemem() / (1024 * 1024 * 1024);
    console.log(`Free Memory: ${freeMemGB.toFixed(2)} GB`);
    return freeMemGB > 4;
}

/**
 * Calls getOSInfo() only if the access mode is 'admin'.
 * @returns {void}
 */
function runRestricted() {
    const mode = process.env.MODE;
    if (mode === 'admin') {
        getOSInfo();
    } else {
        console.log('Access denied: Requires MODE=admin');
    }
}

console.log(`Has > 4GB free memory? ${checkMemory()}`);
runRestricted();

module.exports = { getOSInfo, checkMemory, runRestricted };