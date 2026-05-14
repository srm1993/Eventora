import { useState } from "react";
import Axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css"
export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = () => {
        if (!username || !password) {
            alert("All fields are required");
            return;
        }

        Axios.post("http://localhost:4000/eventRoute/login", {
            username,
            password
        })
        .then((res) => {
            if (res.data.status === true) {
                const user = res.data.user;

                localStorage.setItem("loginStatus", true);
                localStorage.setItem("user", user.role);
                localStorage.setItem("userID", user._id);

                alert("Login Successful");

                navigate(user.role === "admin" ? "/view-event" : "/");
            } else {
                alert(res.data.message);
            }
        })
        .catch(() => alert("Server error"));
    };

    return (
        <div className="login-wrapper">

            <div className="login-card">

                <h2>Welcome Back 👋</h2>
                <p className="subtext">Login to continue</p>

                <input
                    type="text"
                    placeholder="Username"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>
                    Login
                </button>

                <p className="link-text">
                    Don’t have an account? <Link to="/register">Sign up</Link>
                </p>

            </div>

        </div>
    );
}