require('dotenv').config();

console.log('--- Student Info ---');
console.log(`Name: ${process.env.NAME}`);
console.log(`Surname: ${process.env.SURNAME}`);
console.log(`Group: ${process.env.GROUP_NUMBER}`);
console.log(`List Number: ${process.env.LIST_NUMBER}`);
console.log('--------------------');
