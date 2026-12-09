import mongoose from "mongoose";

// The shape of one user
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    // unique: MongoDB refuses two users with the same email
    email: { type: String, required: true, unique: true },
    // Never the password itself: a bcrypt hash of it
    password: { type: String, required: true },
});

// The model: our handle on the "users" collection
const User = mongoose.model("User", userSchema);

export async function addUser(data) {
    return User.create(data);
}

export async function getUserByEmail(email) {
    return User.findOne({ email: email });
}
