import axios from 'axios';

export const userInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL + '/api/v1/users',
    headers: {
        'Content-Type': 'application/json',
    },
    method: 'POST',
});
