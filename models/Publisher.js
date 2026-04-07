/**
Создайте новую схему `Publisher`, которая будет содержать поля, такие как `name` (название издателя) и `location` (местоположение издателя).
Создайте модель `Publisher`, используя схему `Publisher`.
 */

import mongoose from "mongoose";

const publisherSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minLength: [2, 'Minimum 2 symbols are required']
        },

        location: {
            type: String,
            required: [true, 'Publisher location is required'],
            trim:true,
            minLength: [6, 'Minimum 6 symbols are required']
        }
    },
    {
        timestamps: true
    }
)

const Publisher = mongoose.model('Publisher', publisherSchema)
export default Publisher;