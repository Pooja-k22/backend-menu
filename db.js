// import mongoose
const mongoose = require('mongoose')

// store db
const connectionString = process.env.DATABASE

// make connection
mongoose.connect(connectionString).then(()=>{
    console.log('mongodb conned successfully');
    
}).catch((err)=>{
console.log('mongodb connection failed due to',err);

})