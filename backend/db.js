const mongoose = require ('mongoose');
const mongoURI ="mongodb://127.0.0.1:27017/Test_db";

const connectToMongo =()=>{
    mongoose.connect(mongoURI,()=>{
        console.log("Connect to mongo successfuly");
    })
}
module.exports=connectToMongo;