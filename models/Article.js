/**
 * Определение модели статьи
Создайте новую схему `Article`, которая будет содержать поля, такие как `title` (заголовок статьи) и `content` (содержимое статьи).
Добавьте поле `tags`, которое будет массивом ссылок на теги (`Tag`).
Создайте модель `Article`, используя схему `Article`.
 */

import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            minLength: [2, 'Minimum 2 symbols are required']
        },

        content:  { 
            type: String,
            required: [true, 'Content is required'],
            trim: true,
            minLength: [100, 'Minimum 100 symbols are required']  
        },
        tags:[ {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Tag'
        }
        ]
    },
    {
        timestamps: true
    }
)

const Article = mongoose.model('Article', articleSchema)
export default Article;