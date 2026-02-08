const bcrypt = require('bcrypt');

const passwords = Array.from({ length: 13 }, (_, i) => `password${i}`);
const saltRounds = 10;

async function hashPasswords() {
    console.log(`Starting encryption of ${passwords.length} passwords...`);
    const startTime = Date.now();

    const promises = passwords.map(async (pw) => {
        const start = Date.now();
        const hash = await bcrypt.hash(pw, saltRounds);
        const end = Date.now();
        console.log(`Password "${pw}" hashed in ${end - start}ms`);
        return hash;
    });

    await Promise.all(promises);
    const totalTime = Date.now() - startTime;
    
    console.log('------------------------------------------------');
    console.log(`Total time: ${totalTime}ms`);
    console.log('Conclusion: Because the operations run concurrently (in parallel/async), the total time is roughly close to the longest single hash time, rather than the sum of all times (limited by thread pool size, usually 4 by default in libuv). However, bcrypt is CPU intensive, so it might contend for CPU resources.');
    console.log('------------------------------------------------');
}

hashPasswords();