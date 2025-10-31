const mongoose = require('mongoose');
const connectDB = require('../config/db');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    fullname: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    avatarUrl: {
        type: String,
        default: ''
    },
    followers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User'
    }],
    following: [{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User'
    }] 
},{
    timestamps: true
})

userSchema.createIndex({email: 1},{unique: true});
userSchema.createIndex({username: 1},{unique: true})

const User = mongoose.model('User',userSchema)

module.exports = User;