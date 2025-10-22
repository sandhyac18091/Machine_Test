
import express,{json} from "express"
import mongoose from "mongoose"
import blogrouter from "./Routes/Userroute.js"

const app=express()
app.use(json())

app.use('/api',blogrouter);
const port=3000


mongoose.connect("mongodb://127.0.0.1:27017/mydatabase")
  .then(() => console.log("MongoDB connected successfully"))
   .catch(()=>console.log("err"))


app.listen(port,console.log(`Server running ${port}`))