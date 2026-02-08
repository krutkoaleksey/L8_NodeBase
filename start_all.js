require('dotenv').config();
const { execSync } = require('child_process');
const path = require('path');

/**
 * Synchronously runs a Node.js script and outputs its stdout/stderr to the console.
 * @param {string} scriptPath - The absolute path to the script to run.
 * @returns {void}
 */
const runScript = (scriptPath) => {
    try {
        console.log(`\n--- Running ${scriptPath} ---\n`);
        execSync(`node ${scriptPath}`, { stdio: 'inherit' });
        console.log(`\n--- Finished ${scriptPath} ---\n`);
    } catch (error) {
        console.error(`Error running ${scriptPath}:`, error.message);
    }
};

/**
 * Synchronously runs a Node.js script that requires network access and outputs its stdout/stderr to the console.
 * @param {string} scriptPath - The absolute path to the script to run.
 * @returns {void}
 */
const runScriptNetwork = (scriptPath) => {
    try {
        console.log(`\n--- Running ${scriptPath} with network access ---\n`);
        execSync(`node ${scriptPath}`, { stdio: 'inherit' });
        console.log(`\n--- Finished ${scriptPath} ---\n`);
    } catch (error) {
        console.error(`Error running ${scriptPath}:`, error.message);
    }
};

/**
 * Main function to sequentially execute all Node.js Lab tasks.
 * Includes First Steps, OS Module, NPM Modules (Bcrypt), and Custom Modules Demo.
 * @returns {Promise<void>}
 */
async function main() {
    console.log("\n========================================");
    console.log("Starting all Node.js Lab tasks...");
    console.log("========================================\n");

    runScript(path.join(__dirname, 'first_steps.js'));

    runScript(path.join(__dirname, 'os', 'index.js'));

    console.log("\n--- Running bcrypt_task.js ---\n");
    execSync('npm run bcrypt-test', { stdio: 'inherit' });
    console.log("\n--- Finished bcrypt_task.js ---\n");

    runScriptNetwork(path.join(__dirname, 'use.js'));

    console.log("\n========================================");
    console.log("All Node.js Lab tasks completed.");
    console.log("========================================\n");
}

main();