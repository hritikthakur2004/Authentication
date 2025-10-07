const mongooser = require('mongoose');

function connectToDB(){
    mongooser.connect(process.env.MONGODB_URL).then(()=>{
        console.log("connected to db")
    }).catch((err)=>{
        console.log(err)
    })
}
module.exports = connectToDB