const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

const SYSTEM_FILES = ['node_modules', '.git', '.DS_Store', '.env', '.env.production', '.env.development', '.env.domain', 'package.json', 'package-lock.json', 'terminals'];

const isSystem = (name) => SYSTEM_FILES.includes(name);

const syncOps = {
    /**
     * Synchronously writes content to a file, overwriting existing content.
     * @param {string} filePath - The path to the file.
     * @param {string} content - The content to write.
     * @returns {void}
     */
    writeFile: (filePath, content) => fs.writeFileSync(filePath, content),
    
    /**
     * Synchronously reads content from a file.
     * @param {string} filePath - The path to the file.
     * @returns {string} The content of the file.
     */
    readFile: (filePath) => fs.readFileSync(filePath, 'utf8'),
    
    /**
     * Synchronously updates content in a file, overwriting existing content.
     * @param {string} filePath - The path to the file.
     * @param {string} content - The new content to write.
     * @returns {void}
     */
    updateFile: (filePath, content) => fs.writeFileSync(filePath, content),
    
    /**
     * Synchronously deletes all content from a file by writing an empty string.
     * @param {string} filePath - The path to the file.
     * @returns {void}
     */
    deleteInfo: (filePath) => fs.writeFileSync(filePath, ''),
    
    /**
     * Synchronously removes all numbers and converts uppercase letters to lowercase in a file.
     * @param {string} filePath - The path to the file.
     * @returns {void}
     */
    removeNoise: (filePath) => {
        const content = fs.readFileSync(filePath, 'utf8');
        const cleaned = content.replace(/[0-9]/g, '').toLowerCase();
        fs.writeFileSync(filePath, cleaned);
    },
    
    /**
     * Synchronously copies a file from a source path to a destination path.
     * @param {string} src - The source file path.
     * @param {string} dest - The destination file path.
     * @returns {void}
     */
    copyFile: (src, dest) => fs.copyFileSync(src, dest),
    
    /**
     * Synchronously creates a folder at the specified path, including any necessary parent directories.
     * @param {string} dirPath - The path of the folder to create.
     * @returns {void}
     */
    createFolder: (dirPath) => {
        if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
    },
    
    /**
     * Synchronously deletes a folder at the specified path, including its contents.
     * @param {string} dirPath - The path of the folder to delete.
     * @returns {void}
     */
    deleteFolder: (dirPath) => {
        if (fs.existsSync(dirPath)) fs.rmSync(dirPath, { recursive: true, force: true });
    },
    
    /**
     * Synchronously lists all non-system files within a directory and its subdirectories.
     * @param {string} [dirPath=process.cwd()] - The directory to start listing from.
     * @param {string[]} [fileList=[]] - Internal parameter for recursion, accumulates file paths.
     * @returns {string[]} An array of absolute file paths.
     */
    listFiles: (dirPath = process.cwd(), fileList = []) => {
        const files = fs.readdirSync(dirPath);
        files.forEach(file => {
            if (isSystem(file)) return;
            const fullPath = path.join(dirPath, file);
            if (fs.statSync(fullPath).isDirectory()) {
                syncOps.listFiles(fullPath, fileList);
            } else {
                fileList.push(fullPath);
            }
        });
        return fileList;
    },
    
    /**
     * Synchronously deletes all non-system files and empty directories within a specified path.
     * @param {string} [dirPath=process.cwd()] - The directory to clean.
     * @returns {void}
     */
    deleteAll: (dirPath = process.cwd()) => {
        const files = fs.readdirSync(dirPath);
        files.forEach(file => {
            if (isSystem(file)) return;
            const fullPath = path.join(dirPath, file);
            if (fs.statSync(fullPath).isDirectory()) {
                syncOps.deleteAll(fullPath);
                try { fs.rmdirSync(fullPath); } catch (e) {}
            } else {
                fs.unlinkSync(fullPath);
            }
        });
    }
};

const asyncOps = {
    /**
     * Asynchronously writes content to a file, overwriting existing content.
     * @param {string} filePath - The path to the file.
     * @param {string} content - The content to write.
     * @returns {Promise<void>}
     */
    writeFile: async (filePath, content) => await fsPromises.writeFile(filePath, content),
    
    /**
     * Asynchronously reads content from a file.
     * @param {string} filePath - The path to the file.
     * @returns {Promise<string>} A promise that resolves to the content of the file.
     */
    readFile: async (filePath) => await fsPromises.readFile(filePath, 'utf8'),
    
    /**
     * Asynchronously updates content in a file, overwriting existing content.
     * @param {string} filePath - The path to the file.
     * @param {string} content - The new content to write.
     * @returns {Promise<void>}
     */
    updateFile: async (filePath, content) => await fsPromises.writeFile(filePath, content),
    
    /**
     * Asynchronously deletes all content from a file by writing an empty string.
     * @param {string} filePath - The path to the file.
     * @returns {Promise<void>}
     */
    deleteInfo: async (filePath) => await fsPromises.writeFile(filePath, ''),
    
    /**
     * Asynchronously removes all numbers and converts uppercase letters to lowercase in a file.
     * @param {string} filePath - The path to the file.
     * @returns {Promise<void>}
     */
    removeNoise: async (filePath) => {
        const content = await fsPromises.readFile(filePath, 'utf8');
        const cleaned = content.replace(/[0-9]/g, '').toLowerCase();
        await fsPromises.writeFile(filePath, cleaned);
    },
    
    /**
     * Asynchronously copies a file from a source path to a destination path.
     * @param {string} src - The source file path.
     * @param {string} dest - The destination file path.
     * @returns {Promise<void>}
     */
    copyFile: async (src, dest) => await fsPromises.copyFile(src, dest),
    
    /**
     * Asynchronously creates a folder at the specified path, including any necessary parent directories.
     * @param {string} dirPath - The path of the folder to create.
     * @returns {Promise<void>}
     */
    createFolder: async (dirPath) => {
        await fsPromises.mkdir(dirPath, { recursive: true });
    },
    
    /**
     * Asynchronously deletes a folder at the specified path, including its contents.
     * @param {string} dirPath - The path of the folder to delete.
     * @returns {Promise<void>}
     */
    deleteFolder: async (dirPath) => {
        await fsPromises.rm(dirPath, { recursive: true, force: true });
    },
    
    /**
     * Asynchronously lists all non-system files within a directory and its subdirectories.
     * @param {string} [dirPath=process.cwd()] - The directory to start listing from.
     * @returns {Promise<string[]>} A promise that resolves to an array of absolute file paths.
     */
    listFiles: async (dirPath = process.cwd()) => {
        let fileList = [];
        const files = await fsPromises.readdir(dirPath);
        for (const file of files) {
            if (isSystem(file)) continue;
            const fullPath = path.join(dirPath, file);
            const stat = await fsPromises.stat(fullPath);
            if (stat.isDirectory()) {
                const subFiles = await asyncOps.listFiles(fullPath);
                fileList = fileList.concat(subFiles);
            } else {
                fileList.push(fullPath);
            }
        }
        return fileList;
    },
    
    /**
     * Asynchronously deletes all non-system files and empty directories within a specified path.
     * @param {string} [dirPath=process.cwd()] - The directory to clean.
     * @returns {Promise<void>}
     */
    deleteAll: async (dirPath = process.cwd()) => {
        const files = await fsPromises.readdir(dirPath);
        for (const file of files) {
            if (isSystem(file)) continue;
            const fullPath = path.join(dirPath, file);
            const stat = await fsPromises.stat(fullPath);
            if (stat.isDirectory()) {
                await asyncOps.deleteAll(fullPath);
                try { await fsPromises.rmdir(fullPath); } catch (e) {}
            } else {
                await fsPromises.unlink(fullPath);
            }
        }
    }
};

module.exports = { syncOps, asyncOps };