import React from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";
import { useAppContext } from "../context/AppContextProvider";

function LogoutButton() {
    const navigate = useNavigate();
    const { clearUser } = useAppContext();

    const handleLogout = async () => {
        document.dispatchEvent(new Event("force-send-time"));
        apiService.logoutUser();
        clearUser();
        navigate("/signin");
    };

    return (
        <button className="logout-button" onClick={handleLogout}>
            Выйти
        </button>
    );
}

export default LogoutButton;
