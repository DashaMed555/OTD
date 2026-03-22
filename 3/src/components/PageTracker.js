import React from "react";
import { useLocation } from "react-router-dom";
import { apiService } from '../services/apiService';
import { useAppContext } from "../context/AppContextProvider";

function PageTracker() {
    const { user } = useAppContext();
    const startTime = React.useRef(null);
    const pageId = React.useRef(null);
    const isInitialRender = React.useRef(true);
    const location = useLocation();

    React.useEffect(() => {
        function sendTime() {
            if (user) {
                const elapsedTime = (Date.now() - startTime.current) / 1000;
                apiService.updatePageTime(pageId.current, elapsedTime);
            }
        }

        function handleVisibilityChange() {
            if (pageId.current) {
                if (document.visibilityState === "hidden")
                    sendTime();
                else
                    startTime.current = Date.now();
            }
        }

        async function trackPage() {
            try {
                let pageName = location.pathname.slice(1);
                if (pageName === "") {
                    pageName = "introduction";
                }
                
                const response = await apiService.getPageByName(pageName);
                pageId.current = response.data;

                if (pageId.current) {
                    await apiService.getPageById(pageId.current);
                    startTime.current = Date.now();
                    document.addEventListener("visibilitychange", handleVisibilityChange);
                    document.addEventListener("force-send-time", sendTime);
                }
            } catch (error) {
                alert("Ошибка HTTP: " + error.message);
            }
        }

        if (isInitialRender.current) {
            isInitialRender.current = false;
            return;
        }

        if (!user) 
            return;

        trackPage();

        return () => {
            if (pageId.current) {
                document.removeEventListener("visibilitychange", handleVisibilityChange);
                document.removeEventListener("force-send-time", sendTime);
                sendTime();
            }
        };
        
    }, [location, user]);

    return null;
}

export default PageTracker;
