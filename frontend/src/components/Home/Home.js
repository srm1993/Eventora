import { useState, useEffect } from "react";
import Login from "../Login/Login";
import "./Home.css";

export default function Home() {
    const [isLoggedIn, setLoggedIn] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const loginStatus = localStorage.getItem("loginStatus");
            setLoggedIn(loginStatus === "true");
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="home-container">

            {/* LEFT HERO SECTION */}
            <div className="hero-section">
                <h1>Eventora</h1>

                <p className="tagline">
                    “Simplify your Events”
                </p>

                <p className="about">
                    Explore Eventora — a smart event management platform.
                    Manage registrations, schedules, and events effortlessly
                    with a clean and powerful system designed for real-world use.
                </p>

                <div className="features">
                    <div>🎯 Easy Event Management</div>
                    <div>⚡ Fast Registration</div>
                    <div>📅 Smart Scheduling</div>
                </div>
            </div>

            {/* RIGHT LOGIN SECTION */}
            {!isLoggedIn && (
                <div className="login-section">
                    <Login />
                </div>
            )}

        </div>
    );
}