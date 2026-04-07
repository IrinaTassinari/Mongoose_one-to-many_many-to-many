/**
 * Создайте новую схему `Magazine`, которая будет содержать поля, такие как `title` (название журнала) и `issueNumber` (номер выпуска).
Добавьте поле `publisher`, которое будет содержать ссылку на модель `Publisher`, к которой относится журнал.
Создайте модель `Magazine`, используя схему `Magazine`.
 */

import mongoose from "mongoose";

const magazineSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            unique: true,
            required: [true, 'Title is required'],
            trim: true,
            minLength: [2, 'Minimum 2 symbols are required']
        },

        issueNumber: {
            type: Number,
            required: [true, 'Issue number is required'],
            min: [1, 'Issue number must have at least 1 symbol']
        },

        publisher: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Publisher'
        }
    },
    {
        timestamps: true
    }
)

const Magazine = mongoose.model('Magazine', magazineSchema)
export default Magazine;