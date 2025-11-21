import mongoose from "mongoose";
const connectToMongoDB=async()=>{
    try{
        await mongoose.connect("mongodb+srv://jeevanteja334_db_user:note@cluster0.ceo2czg.mongodb.net/?appName=Cluster0");
        console.log("Connected to MongoDB successfully");
    }catch(err){
        console.error("Error connecting to MongoDB:", err.message );
    }
}
export default connectToMongoDB;