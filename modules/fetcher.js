const https = require('https');

/**
 * Fetches data from a URL and returns a Promise that resolves to an object with data, loading status, and error.
 * @param {string} url - The URL to fetch data from.
 * @returns {Promise<{data: Array<any>, isLoading: boolean, error: Error|null}>}
 */
function loadData(url) {
    return new Promise((resolve) => {
        const state = {
            data: [],
            isLoading: true,
            error: null
        };

        https.get(url, (res) => {
            let body = '';

            res.on('data', (chunk) => {
                body += chunk;
            });

            res.on('end', () => {
                try {
                    state.data = JSON.parse(body);
                    state.isLoading = false;
                } catch (e) {
                    state.error = e;
                    state.isLoading = false;
                }
                resolve(state);
            });

        }).on('error', (e) => {
            state.error = e;
            state.isLoading = false;
            resolve(state);
        });
    });
}

module.exports = loadData;