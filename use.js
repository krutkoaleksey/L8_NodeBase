const loadData = require('./modules/fetcher');
const sortStrings = require('./modules/sorter');
const fileSystem = require('./modules/file_system');
const path = require('path');

/**
 * Main function to demonstrate the usage of custom modules.
 * Fetches users, sorts them, creates directories and writes data to files.
 * @returns {Promise<void>}
 */
async function main() {
    console.log('--- Starting Custom Modules Demo ---');

    const url = 'https://jsonplaceholder.typicode.com/users';
    console.log(`Fetching users from ${url}...`);
    const result = await loadData(url);

    if (result.error) {
        console.error('Error fetching data:', result.error);
        return;
    }

    const users = result.data;
    console.log(`Fetched ${users.length} users.`);

    const names = users.map(u => u.name);
    const sortedNames = sortStrings(names);
    
    const sortedUsers = [...users].sort((a, b) => {
         const cleanA = a.name.replace(/\s/g, '');
         const cleanB = b.name.replace(/\s/g, '');
         return cleanA.localeCompare(cleanB);
    });
    
    const finalNames = sortedUsers.map(u => u.name);
    const finalEmails = sortedUsers.map(u => u.email);

    console.log('Sorted users by name.');

    const baseDir = path.join(__dirname, 'users');
    const namesFile = path.join(baseDir, 'names.txt');
    const emailsFile = path.join(baseDir, 'emails.txt');

    console.log('Creating directory structure...');
    fileSystem.syncOps.createFolder(baseDir);

    console.log(`Writing names to ${namesFile}...`);
    fileSystem.syncOps.writeFile(namesFile, finalNames.join('\n'));

    console.log(`Writing emails to ${emailsFile}...`);
    fileSystem.syncOps.writeFile(emailsFile, finalEmails.join('\n'));

    console.log('Done!');
}

main();