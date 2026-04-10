import express from "express";
import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
let app = express(); 
app.use(express.json());

app.use(userRoutes)
app.use(postRoutes);
app.use(commentRoutes);
app.listen(3000, () => {
    console.log("server is running on port 3000");
})
