import {Router} from 'express'
import Blog from '../Schema/blogschema.js'
const blogrouter = Router();

blogrouter.post('/blogs', async (req, res) => {
  try {
      const { Title, Content, Author, Category } = req.body;
      
      const existingBlog = await Blog.findOne({ Title });
      if (existingBlog) {
          return res.status(403).json({ message: 'Blog already exists' });
      }

      const newBlog = new Blog({ Title, Content, Author, Category });
      await newBlog.save();

      return res.status(201).json({ message: "Blog added successfully", blog: newBlog });
  } catch (error) {
      return res.status(500).json({ message: "Error adding blog", error: error.message });
  }
});


blogrouter.get("/viewblogs", async (req, res) => {
    try {
      const blogs = await Blog.find();
      res.json(blogs);
    } catch (error) {
      res.status(500).json({ message: "Error fetching blog" });
    }
  });

  blogrouter.put("blogs/:id",async (req,res)=>{

  })

blogrouter.put("/updateblog/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { Title, Content, Author, Category } = req.body;
  
      const updatedBlog = await Blog.findByIdAndUpdate(
        id,
        { Title, Content, Author, Category },
        { new: true } 
      );
  
      if (!updatedBlog) {
        return res.status(404).json({ message: "Blog not found!" });
      }
  
      res.status(200).json({ message: "Blog updated successfully!", blog: updatedBlog
      });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error in updating the Blog" });
    }
  });


  blogrouter.delete("/deleteblog/:id", async(req,res)=>{
    try {
        const {id } = req.params;
        const blogToDelete = await Blog.findOneAndDelete(id);
    
        if (!blogToDelete) {
          return res.status(404).json({ msg: "blog not found" });
        }
    
        res.status(200).json({ msg: "blog deleted successfully" });
      } catch (error) {
        console.error("Error deleting blog:", error);
        res.status(500).json({ msg: "Internal Server Error" });
      }
})
export default blogrouter;