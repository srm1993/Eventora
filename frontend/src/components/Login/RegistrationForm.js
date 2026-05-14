import React, { useState, useEffect } from "react";
import Axios from "axios";
import "./register.css";
import { Link, useNavigate } from "react-router-dom";

const RegistrationForm = (props) => {
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    repassword: "",
    role: ""
  });

  const [errors, setErrors] = useState({});
  const [readonly, setReadonly] = useState(false);
  const [title, setTitle] = useState("User Registration");
  const [buttonTitle, setButtonTitle] = useState("Register");

  // ================= LOAD PROPS =================
  useEffect(() => {
    setFormData({
      username: props.usernameValue || "",
      fullName: props.fullNameValue || "",
      email: props.emailValue || "",
      phone: props.phoneValue || "",
      password: props.passwordValue || "",
      repassword: "",
      role: props.roleValue || "user"
    });

    if (props.action === "update") {
      setReadonly(true);
      setTitle("Edit Profile");
      setButtonTitle("Update");
    }
  }, [props]);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ================= VALIDATION =================
  const validate = () => {
    const err = {};

    if (formData.username.includes(" ")) err.username = "No spaces allowed";
    if (formData.fullName.length < 3) err.fullName = "Min 3 characters";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) err.email = "Invalid email";
    if (!/^\d{10}$/.test(formData.phone)) err.phone = "Invalid phone";
    if (formData.password.length < 6) err.password = "Min 6 characters";
    if (formData.password !== formData.repassword)
      err.repassword = "Passwords do not match";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // CREATE USER
    if (props.action === "create") {
      Axios.post("http://localhost:4000/eventRoute/create-user", {
        ...formData,
        bookedEvents: []
      }).then(() => {
        alert("User Created");
        window.location.reload();
      });
    }

    // UPDATE USER
    else {
      Axios.put(
        "http://localhost:4000/eventRoute/update-user/" + props.id,
        {
          ...formData,
          bookedEvents: props.bookedEventsValue
        }
      ).then(() => {
        alert("Profile Updated");
      });
    }
  };

  return (
    <div className="reg-page">
      <div className="reg-card">

        <h2 className="reg-title">{title}</h2>

        <form onSubmit={handleSubmit} className="reg-form">

          <div className="field">
            <label>Username</label>
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              readOnly={readonly}
            />
            <p className="error">{errors.username}</p>
          </div>

          <div className="field">
            <label>Full Name</label>
            <input name="fullName" value={formData.fullName} onChange={handleChange} />
            <p className="error">{errors.fullName}</p>
          </div>

          <div className="field">
            <label>Email</label>
            <input name="email" value={formData.email} onChange={handleChange} />
            <p className="error">{errors.email}</p>
          </div>

          <div className="field">
            <label>Phone</label>
            <input name="phone" value={formData.phone} onChange={handleChange} />
            <p className="error">{errors.phone}</p>
          </div>

          <div className="field">
            <label>Role</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="" hidden>Select Your Role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} />
            <p className="error">{errors.password}</p>
          </div>

          <div className="field">
            <label>Confirm Password</label>
            <input type="password" name="repassword" value={formData.repassword} onChange={handleChange} />
            <p className="error">{errors.repassword}</p>
          </div>

          <button className="reg-btn" type="submit">
            {buttonTitle}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;