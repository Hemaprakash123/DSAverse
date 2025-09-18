const express=require('express')
const app=express();
const http = require('http');
const cors =require('cors');
const mongoose = require('mongoose');
const jwt=require('jsonwebtoken');

const User=require('./models/User');



app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


mongoose.connect('mongodb://localhost:27017/dsaverse',{
}.then(()=>{
        console.log('MongoDB connected');
    }).catch(err=>{
        console.log(err);
    }));


const authRoutes = require('./routes/auth');

app.get('/',(req,res)=>{
    res.send('hello world');
})

app.use('/api/auth', authRoutes);

app.listen(5000,()=>{
    console.log('server started on port 5000');
})