const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
{
    name: { type: String, required: true, unique: true },

    date: { type: Date, required: true },

    startTime: { type: String, required: true },
    endTime: { type: String, required: true },

    place: { type: String, required: true },
    club: { type: String, required: true },

    description: { type: String, required: true },

    slots: { type: Number, required: true, min: 0 },

    // ✅ FIXED: structured registered users
    registeredUsers: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "userSchema",
                required: true
            },
            username: { type: String, required: true },
            fullName: { type: String },
            email: { type: String },
            phone: { type: String },
            bookedAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
},
{
    collection: "events-record",
    timestamps: true
});

module.exports = mongoose.model("eventSchema", eventSchema);