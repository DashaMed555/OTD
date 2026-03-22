export const API_CONFIG = {
    BASE_URL: "http://192.168.31.67:8000",
    ENDPOINTS: {
        REGISTER: "/auth/register",
        LOGIN: "/auth/jwt/login",
        LOGOUT: "/auth/jwt/logout",
        GET_CURRENT_USER: "/users/me",
        GET_PAGE_BY_NAME: (name) => `/admin/pages?page_name=${name}`,
        GET_PAGE_BY_ID: (id) => `/admin/pages/${id}`,
        UPDATE_PAGE_TIME: (id, elapsedTime) => `/admin/pages/${id}/time?elapsed_time=${elapsedTime}`,
        GET_STATISTICS: "/admin/statistics",
        CLEAR_STATISTICS: "/admin/clear",
        GET_POSTS: "/user/posts",
        GET_OPENAPI_JSON: "/openapi.json",
        PROCESS_IMAGE: "/user/process-image"
    }
};

export const buildUrl = (endpoint) => `${API_CONFIG.BASE_URL}${endpoint}`;
