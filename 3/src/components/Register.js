import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";

function Register() {
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;

        try {
            await apiService.registerUser({ email, password });
            navigate("/signin");
        } catch (error) {
            alert(`Ошибка регистрации: ${error.message} (${error.response?.data.detail})`);
        }
    };

    return (
        <div className="register">
            <form onSubmit={handleSubmit}>
                <div>Почта</div>
                <input name="email" type="email"></input>
                <div>Пароль</div>
                <input name="password" type="password"></input>
                <button className="register-button" type="submit">Регистрация</button>
            </form>
            <Link className="sign-in-link" to="/signin">Уже есть аккаунт? Войти!</Link>
        </div>
    );
}

export default Register;
