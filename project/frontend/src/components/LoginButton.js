import React from "react";
import { useNavigate } from "react-router-dom";

function LoginButton() {
    const navigate = useNavigate();

    const handleLogin = async () => {
        navigate("/signin");
    };

    return (
        <button className="login-button" onClick={handleLogin}>
            Войти
        </button>
    );
}

export default LoginButton;
