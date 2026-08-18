import axios from "axios";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const axiosClient = axios.create({
    baseURL: BASE_URL + '/api',
});

axiosClient.interceptors.request.use(
    (response) => response,
    (error) => {
        if (error.response) {
            const { status, data } = error.response;
            const message = data?.detail || data?.message || data?.title || 'An error occurred';

            switch (status) {
                case 400:
                    if (data?.errors) {
                        const validationMessages = Object.values(data.errors).flat().join('\n');
                        toast.error(validationMessages);
                    } else {
                        toast.error(message);
                    }
                    break;
                case 401:
                    toast.error('Login session expired. Please log in again.');
                    break;
                case 403:
                    toast.error('Unauthorized action.');
                    break;
                case 404:
                    toast.error('Resource not found.');
                    break;
                case 500:
                    toast.error('Internal server error. Please try again later.');
                    break;
                default:
                    toast.error(message);
                    break;
                
            }
        } else if (error.request) {
            toast.error('No response from server. Please check your network connection.');
        }

        return Promise.reject(error);
    }
);

export default axiosClient;