import mongoose from 'mongoose';


// Connection string to MongoDB (your Atlas cluster)


// Connect to MongoDB
export const connectDb = async () => {
    try {
        await mongoose.connect(process.env.mong_url); // wait until connected
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Database connection failed:", error);
    }
};