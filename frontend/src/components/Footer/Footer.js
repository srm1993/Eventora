import { Link } from "react-router-dom";
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">

            <div className="footer-container">

                {/* LEFT */}
                <div className="footer-left">
                    <h4>© {year} Eventora</h4>
                </div>

                {/* CENTER */}
                {/* <div className="footer-links">
                    <Link to="/">About</Link>
                    <Link to="/contact">Contact Us</Link>
                </div> */}

                {/* RIGHT */}
                <div className="footer-icons">
                    <a href="#"><FaLinkedin /></a>
                    <a href="#"><FaTwitter /></a>
                    <a href="#"><FaInstagram /></a>
                </div>

            </div>

        </footer>
    );
}