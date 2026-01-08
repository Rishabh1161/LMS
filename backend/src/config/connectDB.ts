import mongoose from "mongoose"; //db connection, schema creating, model creation


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB!)
        console.log("Database connected..")
    } catch (error) {
        console.log("Database connection failed...", error)
    }
}


export default connectDB