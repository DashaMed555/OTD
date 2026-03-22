import axios from 'axios';
import { API_CONFIG, buildUrl } from '../config/api';

const api = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    withCredentials: true
});

export const apiService = {
    registerUser: async ({ email, password }) => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.REGISTER);
        return api.post(url, { email, password });
    },

    loginUser: async ( formData ) => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.LOGIN);
        return api.post(url, formData, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    },

    logoutUser: async () => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.LOGOUT);
        return api.post(url);
    },

    getCurrentUser: async () => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.GET_CURRENT_USER);
        return api.get(url);
    },

    getPageByName: async ( pageName ) => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.GET_PAGE_BY_NAME(pageName));
        return api.get(url);
    },
    
    getPageById: async ( pageId ) => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.GET_PAGE_BY_ID(pageId));
        return api.get(url);
    },
    
    updatePageTime: ( pageId, elapsedTime ) => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.UPDATE_PAGE_TIME(pageId, elapsedTime));
        return navigator.sendBeacon(url);
    },
    
    getStatistics: async () => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.GET_STATISTICS);
        return api.get(url);
    },

    clearStatistics: async () => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.CLEAR_STATISTICS);
        return api.get(url);
    },

    getPosts: async () => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.GET_POSTS);
        return api.get(url);
    },

    getOpenApiJson: async () => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.GET_OPENAPI_JSON);
        return api.get(url);
    },

    processImage: async (formData) => {
        const url = buildUrl(API_CONFIG.ENDPOINTS.PROCESS_IMAGE);
        return api.post(url, formData, {responseType: 'blob'});
    }
};
