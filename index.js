import "dotenv/config";
import express from 'express';
import mongoose from 'mongoose';

import bookRouter from './routes/book_routes.js';
import categoryRouter from './routes/category_routes.js';
import dotenv from "dotenv";
import authRoutes from "./routes/auth_routes.js";
dotenv.config()
import loginRoutes from "./routes/login_routes.js";
// Middleware JSON

const app = express()

app.use(express.json());

app.get("/", (req, resp) =>{
    resp.send("Bienvenue dans mon API")
})
// Routes d’authentification
app.use("/api/books", bookRouter);
app.use("/api/categories", categoryRouter);
app.use("/", authRoutes);
app.use("/", loginRoutes);
mongoose.connect(process.env.DB_URL)
.then(() =>{
    console.log("DB connecté");
    
    app.listen(process.env.PORT, ()=>{
    console.log("Serveur demarré")
})
}).catch((error) =>{
    console.log("Erreur de MongoDb", error.message)
})