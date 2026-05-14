const express = require("express");
const userSchema = require("../model/userSchema");
const eventSchema = require("../model/eventSchema");
const feedbackSchema = require("../model/feedbackSchema");
const eventRoute = express.Router();
const mongoose = require("mongoose");

// --------------------------------------------------------------------------------
// User
eventRoute.get("/user-list", (req,res) => {
    userSchema.find((err, data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})
eventRoute.post("/create-user", (req,res) => {
    userSchema.create(req.body, (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})

eventRoute.post("/login", async (req, res) => {

    try {

        const { username, password } = req.body;

        const user = await userSchema.findOne({ username });

        if (!user) {
            return res.json({
                status: false,
                message: "User not found"
            });
        }

        if (user.password !== password) {
            return res.json({
                status: false,
                message: "Invalid password"
            });
        }

        res.json({
            status: true,
            message: "Login successful",
            user: user
        });

    } catch (error) {

        res.json({
            status: false,
            message: error.message
        });

    }

});

eventRoute.route("/update-user/:id")
.get((req, res) => {
    userSchema.findById(mongoose.Types.ObjectId(req.params.id), (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
}).put((req, res) => {
    userSchema.findByIdAndUpdate(mongoose.Types.ObjectId(req.params.id),
    {$set:req.body},
    (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})
eventRoute.delete("/delete-user/:id",(req,res)=>{
    userSchema.findByIdAndRemove(mongoose.Types.ObjectId(req.params.id),
    (err,data)=>{
        if(err)
            return err;
        else
            res.json(data);
    })
})


// -----------------------------------------------------------------------------------------
// Events
eventRoute.get("/event-list", (req,res) => {
    eventSchema.find((err, data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})

eventRoute.route("/check-event/:id")
.get((req, res) => {
    eventSchema.findById(mongoose.Types.ObjectId(req.params.id), (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})

eventRoute.post("/create-event", (req,res) => {
    eventSchema.create(req.body, (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})

eventRoute.route("/update-event/:id")
.get((req, res) => {
    eventSchema.findById(mongoose.Types.ObjectId(req.params.id), (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
}).put((req, res) => {
    eventSchema.findByIdAndUpdate(mongoose.Types.ObjectId(req.params.id),
    {$set:req.body},
    (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})
eventRoute.delete("/delete-event/:id",(req,res)=>{
    eventSchema.findByIdAndRemove(mongoose.Types.ObjectId(req.params.id),
    (err,data)=>{
        if(err)
            return err;
        else
            res.json(data);
    })
})

// ================= BOOK EVENT =================
eventRoute.post("/book-event", async (req, res) => {
    try {
        const { userId, eventId } = req.body;

        // 1. Get user
        const user = await userSchema.findById(userId);
        if (!user) {
            return res.json({ status: false, message: "User not found" });
        }

        // 2. Get event
        const event = await eventSchema.findById(eventId);
        if (!event) {
            return res.json({ status: false, message: "Event not found" });
        }

        // 3. Check already booked
        const alreadyBooked = user.bookedEvents.some(
            (e) => e._id.toString() === eventId
        );

        if (alreadyBooked) {
            return res.json({ status: false, message: "Already booked" });
        }

        // 4. Check slots
        if (event.slots <= 0) {
            return res.json({ status: false, message: "No slots available" });
        }

        // 5. Push event into user
        user.bookedEvents.push({
            _id: event._id,
            name: event.name,
            date: event.date,
            place: event.place,
            club: event.club,
            description: event.description,
            startTime: event.startTime,
            endTime: event.endTime
        });

        // 6. Push user into event registeredUsers
        event.registeredUsers.push({
            userId: user._id,
            username: user.username,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone
        });

        // 7. Reduce slots
        event.slots = event.slots - 1;

        // 8. Save both
        await user.save();
        await event.save();

        res.json({
            status: true,
            message: "Event booked successfully"
        });

    } catch (error) {
        res.json({
            status: false,
            message: error.message
        });
    }
});

// Feedback
eventRoute.post("/post-feedback", (req,res) => {
    feedbackSchema.create(req.body, (err,data) => {
        if(err)
            return err;
        else
            res.json(data);
    })
})

module.exports = eventRoute;