/**
 * Определение модели тега
Создайте новую схему `Tag`, которая будет содержать поле `name` (название тега).
Добавьте поле `articles`, которое будет массивом ссылок на статьи (`Article`).
Создайте модель `Tag`, используя схему `Tag`.
 */

import mongoose from "mongoose";

const tagSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Tag is required'],
            trim: true,
            minLength: [2, 'Minimum 2 symbols are required']
        },

        articles: [ { 
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Article'
        }
        ]
    },
    {
        timestamps: true
    }
)

const Tag = mongoose.model('Tag', tagSchema)
export default Tag;