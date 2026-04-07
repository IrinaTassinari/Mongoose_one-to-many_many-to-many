import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const mongoUrl = process.env.MONGO_URL

export const connectDB = async () => {
    if (!mongoUrl) {
        throw new Error('MONGO_URL is not defined in .env')
    }

    try{
        await mongoose.connect(mongoUrl)
        console.log('MongoDb successfully connected via Mongoose')
    } catch(error){
        throw new Error(`Error connection to MongoDB: ${error.message}`)
    }
}
export async function closeDatabaseConnection(){
    try{
        await mongoose.connection.close()
        console.log('MongoDB connection is closed')
    }catch(error){
        console.error('MongoDB disconnection error', error.message)
    }
}