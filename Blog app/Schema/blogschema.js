import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  Title: { type:String, required: true, trim: true },
  Content: { type:String, required: true },
  Author: { type: String, required: true },
  Category: { type: String, required: true },
  CreatedAt: { type: Date, default: Date.now },
});

const Blog = mongoose.model('Blog', blogSchema);

export default Blog;
