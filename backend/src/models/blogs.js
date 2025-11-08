import mongoose, { mongo } from "mongoose";

const blogSchema = mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    title: {
        type: String,
        required: true
    },
    slug : {
        type: String,
        required: true,
        unique: true
    },
    excerpt: {
        type: String
    },
    content: {
        type: String
    },
    featuredImage: {
        type: String
    },
    tags: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tag'

    }],
    status: {
        type: String,
        enum: ['draft','published','scheduled'],
        default: 'draft',
        required: true,
    },
    publishedAt: {
        type: Date,
        default: null
    },
    categories: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    }],
    viewsCount: {
        type: Number,
        default: 0
    },
    likesCount: {
        type: Number,
        default: 0
    },
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment'
    }]


},{timestamps: true})

const Blog = mongoose.model('Blog', blogSchema);

export default Blog;