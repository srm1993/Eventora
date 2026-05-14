import Axios from 'axios';
import React, { useState, useEffect } from 'react';
import './eventform.css';

const EventRegistrationForm = (props) => {
  const [formData, setFormData] = useState({
    name: `${props.nameValue}`,
    startTime: `${props.startTimeValue}`,
    endTime: `${props.endTimeValue}`,
    date: `${props.dateValue}`,
    place: `${props.placeValue}`,
    description: `${props.descriptionValue}`,
    club: `${props.clubValue}`,
    slots: `${props.slotsValue}`,
  });

  const [title, setTitle] = useState("Event Creation Form");
  const [buttonTitle, setButtonTitle] = useState("Create");

  useEffect(() => {
    setFormData({
      name: `${props.nameValue}`,
      startTime: `${props.startTimeValue}`,
      endTime: `${props.endTimeValue}`,
      date: `${props.dateValue}`,
      place: `${props.placeValue}`,
      description: `${props.descriptionValue}`,
      club: `${props.clubValue}`,
      slots: `${props.slotsValue}`,
    })
    if (props.action === "update") {
      setTitle("Event Updation Form");
      setButtonTitle("Update");
    }
  }, [props.nameValue, props.startTimeValue, props.endTimeValue,
  props.dateValue, props.descriptionValue, props.clubValue, props.slotsValue])

  const [formErrors, setFormErrors] = useState({
    name: '',
    startTime: '',
    endTime: '',
    date: '',
    place: '',
    description: '',
    club: '',
    slots: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFormErrors({ ...formErrors, [name]: value ? '' : 'This field is manditory' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(formErrors).some((error) => error)) {
      alert('Kindly fill out the required fields correctly');
      return;
    }

    if (props.action === "create") {
      Axios.post("http://localhost:4000/eventRoute/create-event", formData)
        .then((res) => {
          if (res.status === 200) {
            alert("Event created successfully");
            window.location.reload();
          }
          else
            Promise.reject();
        })
        .catch((err) => alert(err));
      // console.log(formData);
    }

    else if (props.action === "update") {
      let eventData = {
        name: `${formData.name}`,
        startTime: `${formData.startTime}`,
        endTime: `${formData.endTime}`,
        date: `${formData.date}`,
        place: `${formData.place}`,
        description: `${formData.description}`,
        club: `${formData.club}`,
        slots: `${formData.slots}`,
      }
      eventData.registeredUsers = eventData.registeredUsers;
      console.log("From updation page:", eventData);
      Axios.all([
        Axios.put("http://localhost:4000/eventRoute/update-event/" + props.id, eventData)
          .then((updateResponce) => {
            if (updateResponce.status === 200) {
              alert("Event updated successfully");

            } else {
              Promise.reject();
            }
          })
          .catch((updateErr) => alert(updateErr)),

        // To get the list of users
        Axios.get("http://localhost:4000/eventRoute/user-list")
          .then((userResponse) => {
            if (userResponse.status === 200) {
              // Finding users who have booked the current event
              const collectedUsers = userResponse.data;
              for (let i = 0; i < collectedUsers.length; i++) {
                let userData = collectedUsers[i];
                userData.bookedEvents = userData.bookedEvents.map((event) => {
                  if (event._id === props.id) {
                    return {
                      _id: props.id, name: eventData.name, date: eventData.date,
                      place: eventData.place, club: eventData.club, description: eventData.description,
                      startTime: eventData.startTime, endTime: eventData.endTime
                    }; // Update with the modified event data
                  }
                  return event;
                });

                // Updating the user details
                Axios.put("http://localhost:4000/eventRoute/update-user/" + collectedUsers[i]._id, userData)
                  .then((userUpdateResponse) => {
                    if (userUpdateResponse.status === 200) {
                      console.log("User details updated");
                    } else {
                      Promise.reject();
                    }
                  })
                  .catch((userUpdateError) => alert(userUpdateError));
              }
            }
          })
          .catch((userError) => alert(userError)),
      ]);
    }


  };
  return (
    <div className="event-page">
      <div className="eventForm">
        <h1>{title}</h1>

        <form onSubmit={handleSubmit}>

          <div className="field">
            <label>Event Name</label>
            <input name="name" value={formData.name} onChange={handleChange} />
            <span className="error">{formErrors.name}</span>
          </div>

          <div className="field">
            <label>Start Time</label>
            <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} />
            <span className="error">{formErrors.startTime}</span>
          </div>

          <div className="field">
            <label>End Time</label>
            <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} />
            <span className="error">{formErrors.endTime}</span>
          </div>

          <div className="field">
            <label>Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} />
            <span className="error">{formErrors.date}</span>
          </div>

          <div className="field">
            <label>Place</label>
            <input name="place" value={formData.place} onChange={handleChange} />
            <span className="error">{formErrors.place}</span>
          </div>

          <div className="field">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} />
            <span className="error">{formErrors.description}</span>
          </div>

          <div className="field">
            <label>Club</label>
            <input name="club" value={formData.club} onChange={handleChange} />
            <span className="error">{formErrors.club}</span>
          </div>

          <div className="field">
            <label>Slots</label>
            <input type="number" name="slots" value={formData.slots} onChange={handleChange} />
            <span className="error">{formErrors.slots}</span>
          </div>

          <button type="submit">{buttonTitle}</button>

        </form>
      </div>
    </div>
  );
};
export default EventRegistrationForm;
//