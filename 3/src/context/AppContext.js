import React from 'react';
import { useCallback } from 'react';
import { apiService } from '../services/apiService';

export const useCreateAppContext = function( props ) {
    const [user, setUser] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(true);

    const fetchUser = useCallback(async () => {
        setIsLoading(true);
        try {
            const res = await apiService.getCurrentUser();
            setUser(res.data);
        } catch (error) {
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const clearUser = useCallback(() => {
        setUser(null);
    }, []);

    React.useEffect(() => {
        fetchUser();
    }, [fetchUser]);

    return {user, isLoading, fetchUser, clearUser};
}
