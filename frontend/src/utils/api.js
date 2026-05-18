import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api/v1',
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true // THIS IS MAGIC: It forces Axios to send/receive cookies
});

export default api;