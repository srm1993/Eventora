import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Axios from "axios";
import "./Events.css";

function EventCard(props) {
    const navigate = useNavigate();

    const {
        _id,
        name,
        date,
        place,
        club,
        description,
        slots,
        startTime,
        endTime,
        registeredUsers
    } = props.obj;

    const user = localStorage.getItem("user");

    let year = date.slice(0, 4);
    let month = date.slice(5, 7);
    let day = date.slice(8, 10);

    // ================= STATES =================
    const [desc, setDescription] = useState(null);
    const [descButton, setDescButton] = useState(null);
    const [actionButton, setActionButton] = useState();
    const [updateButton, setUpdateButton] = useState();

    // ================= BOOK EVENT =================
    const Book = () => {

        const userId = localStorage.getItem("userID"); // IMPORTANT

        Axios.post("http://localhost:4000/eventRoute/book-event", {
            userId: userId,
            eventId: _id
        })
            .then((res) => {

                if (res.data.status === true) {
                    alert(res.data.message);
                    window.location.reload();
                }
                else {
                    alert(res.data.message);
                }

            })
            .catch((err) => {
                console.log(err);
                alert("Error booking event");
            });

    };

    // ================= DELETE EVENT =================
    const deleteEvent = () => {
        Axios.delete("http://localhost:4000/eventRoute/delete-event/" + _id).then(() => {
            alert("Event Deleted");
            window.location.reload();
        });
    };

    // ================= UPDATE =================
    const updateEvent = () => {
        localStorage.setItem("eventID", _id);
        navigate("/update-event");
    };

    // ================= VIEW USERS =================
    const viewRegisteredUsers = () => {
        setDescription(
            <table className="userTable">
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {registeredUsers.map((u, i) => (
                        <tr key={i}>
                            <td>{u.username}</td>
                            <td>{u.fullName}</td>
                            <td>{u.email}</td>
                            <td>{u.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        );

        setActionButton(
            <div>
                <button className="cardButton view" onClick={closeUsers}>
                    Close Users
                </button>
                <button className="cardButton delete" onClick={deleteEvent}>
                    Delete
                </button>
            </div>
        );
    };

    const closeUsers = () => {
        setDescription(renderBasicDesc());
        setActionButton(defaultButtons());
    };

    // ================= DESCRIPTION =================
    const renderBasicDesc = () => (
        <div className="card-text">
            Date: {day}-{month}-{year} <br />
            Time: {startTime} - {endTime} <br />
            Place: {place} <br />
            Slots Left: {slots}
        </div>
    );

    const viewDescription = () => {
        setDescription(<div className="card-text">{description}</div>);
        setDescButton(
            <button className="cardButton view" onClick={closeDescription}>
                Close Description
            </button>
        );
    };

    const closeDescription = () => {
        setDescription(renderBasicDesc());
        setDescButton(
            <button className="cardButton view" onClick={viewDescription}>
                View Description
            </button>
        );
    };

    const defaultButtons = () => (
        <div>
            <button className="cardButton view" onClick={viewRegisteredUsers}>
                Registered Users
            </button>
            <button className="cardButton delete" onClick={deleteEvent}>
                Delete
            </button>
        </div>
    );

    // ================= INIT =================
    useEffect(() => {
        setDescription(renderBasicDesc());
        setDescButton(
            <button className="cardButton view" onClick={viewDescription}>
                View Description
            </button>
        );

        if (props.action === "book") {
            setActionButton(
                <button className="cardButton book" onClick={Book}>
                    Book Now
                </button>
            );
        }

        if (user === "admin") {
            setUpdateButton(
                <button className="cardButton update" onClick={updateEvent}>
                    Update
                </button>
            );

            setActionButton(defaultButtons());
        }
    }, []);

    // ================= UI =================
    return (
        <Card className="eventCard">
            <Card.Body>
                <Card.Title>{name}</Card.Title>
                <Card.Subtitle>{club}</Card.Subtitle>

                {desc}

                {descButton}
                {updateButton}
                {actionButton}
            </Card.Body>
        </Card>
    );
}

export default EventCard;