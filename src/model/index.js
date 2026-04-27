const mongoose = require('mongoose');


const userSchema = mongoose.Schema({
    username: String,
    email: String,
    password: String
})

const todoSchema = mongoose.Schema({
    title: String,
    description: String,
    isCompleted: Boolean,
    uid: String
})


const userModel = mongoose.model('users', userSchema);
const todoModel = mongoose.model('todos', todoSchema);

module.exports = {
    userModel,
    todoModel
}