import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiSolidUserCircle } from "react-icons/bi";
import Logo from "../../assets/logo_circle.png";
import "./Navbar.css";

export default function Navbar() {
    const [role, setRole] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const interval = setInterval(() => {
            setRole(localStorage.getItem("user"));
        }, 500);

        return () => clearInterval(interval);
    }, []);

    const logout = () => {
        localStorage.clear();
        setRole("");
        navigate("/");
    };

    const MenuLinks = () => (
        <ul className="nav-links">
            <li><Link to="/">Home</Link></li>

            {role === "admin" && (
                <>
                    <li><Link to="/view-event">View Events</Link></li>
                    <li><Link to="/create-event">Create Event</Link></li>
                    <li><Link to="/view-user">Users</Link></li>
                </>
            )}

            {role && role !== "admin" && (
                <>
                    <li><Link to="/view-event">Events</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </>
            )}

            {!role && <li><Link to="/contact">Contact</Link></li>}
        </ul>
    );

    const ProfileMenu = () => {
        if (!role) return null;

        return (
            <div className="profile">
                <BiSolidUserCircle className="icon" />
                <span className="role">{role}</span>

                <div className="dropdown">
                    {role !== "admin" && (
                        <>
                            <Link to="/edit-profile">Edit Profile</Link>
                            <Link to="/booked-events">Booked Events</Link>
                        </>
                    )}
                    <button onClick={logout}>Logout</button>
                </div>
            </div>
        );
    };

    return (
        <nav className="navbar">
            <div className="nav-container">

                <div className="logo-section">
                    <img src={Logo} alt="logo" className="logo" />
                </div>

                <MenuLinks />

                <ProfileMenu />

            </div>
        </nav>
    );
}