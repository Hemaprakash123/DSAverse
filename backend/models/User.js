const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  History: { type: Array, default: [] },
  problemsSolved:{type:Array,default:[]},
  level:{type:Number,default:0},
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);