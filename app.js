import express from 'express'
import {connectDB, closeDatabaseConnection} from './db/index.js'
import dotenv from 'dotenv'
dotenv.config()

const PORT = process.env.PORT || 3000

const app = express()

app.use(express.json())

app.get('/', (_req,res) => {
    res.json({
        message:'Server is running'
    })
})

const startServer = async () => {
    try{
        await connectDB()
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
        })
    }catch(error){
        console.error('Server start error:', error.message)
        process.exit(1)
    }
}
startServer()

process.on('SIGINT', async () => {
    console.log('Application shutdown')
    await closeDatabaseConnection()
    process.exit(0)
})