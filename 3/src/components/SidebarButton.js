import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContextProvider";

function SidebarButton({ to, text, isActive }) {
    const navigate = useNavigate();
    const { user } = useAppContext();

    const handleClick = () => {
        if (user) {
            navigate(to);
        }
    };

    return (
        <button className={`nav-button ${isActive}`} onClick={handleClick}>
            {text}
        </button>
    );
}

export default SidebarButton;
