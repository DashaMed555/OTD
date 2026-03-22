import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";
import { useAppContext } from "../context/AppContextProvider";

function SignIn() {
    const { fetchUser } = useAppContext();
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);

            await apiService.loginUser(formData);

            fetchUser();

            navigate("/");
        } catch (error) {
            alert(`Ошибка авторизации: ${error.message} (${error.response?.data.detail})`);
        }
    };

    return (
        <div className="sign-in">
            <form onSubmit={handleSubmit}>
                <div>Почта</div>
                <input name="email" type="email" onChange={(event) => setEmail(event.target.value)}></input>
                <div>Пароль</div>
                <input name="password" type="password" onChange={(event) => setPassword(event.target.value)}></input>
                <button className="sign-in-button" type="submit">Вход</button>
            </form>
            <Link className="register-link" to="/register">Нет аккаунта? Зарегистрироваться!</Link>
        </div>
    );
}

export default SignIn;
