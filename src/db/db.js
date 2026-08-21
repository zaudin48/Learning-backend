const mongoose = require("mongoose");

async function connectDB(){
    await mongoose.connect("mongodb+srv://zaudinkhan16_db_user:2YoppyInr3UgG5So@notes-app.pzdajpe.mongodb.net/notes")
    console.log("connected to DB");
}

module.exports = connectDB