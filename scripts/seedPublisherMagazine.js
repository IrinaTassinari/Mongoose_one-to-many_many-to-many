import 'dotenv/config'
import mongoose from 'mongoose'
import Publisher from '../models/Publisher.js'
import Magazine from '../models/Magazine.js'

const seedPublisherMagazine = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error('MONGO_URL is not defined in .env')
    }

    await mongoose.connect(process.env.MONGO_URL)

    const publisher = await Publisher.create({
        name: 'Test Publisher',
        location: 'Berlin'
    })

    const magazine = await Magazine.create({
        title: `Test Magazine ${Date.now()}`,
        issueNumber: 1,
        publisher: publisher._id
    })

    console.log('Created publisher:', publisher)
    console.log('Created magazine:', magazine)
}

try {
    await seedPublisherMagazine()
} catch (error) {
    console.error('Seed error:', error.message)
    process.exitCode = 1
} finally {
    await mongoose.disconnect()
}
