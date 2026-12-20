require('dotenv').config();
const axios = require('axios');

const apiClient = axios.create({
    baseURL: process.env.API_BASE_URL,
    timeout: Number(process.env.API_TIMEOUT) || 15000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

apiClient.interceptors.request.use(
    (config) => {
        const token = process.env.API_BEARER_TOKEN;
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response ? error.response.status : 'NETWORK_ERROR';
        const url = error.config ? `${error.config.baseURL || ''}${error.config.url || ''}` : 'unknown';
        const data = error.response ? JSON.stringify(error.response.data) : error.message;
        console.error(`[API Error] ${status} on ${url}: ${data}`);
        return Promise.reject(error);
    }
);

module.exports = apiClient;
