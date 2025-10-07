require('dotenv').config()
// const express = require('express')
const app = require('./src/app')
const connectoDB = require('./src/db/db')

connectoDB();

app.listen(3000,()=>{
    console.log("server is started on port 3000")
})
