import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"
import { readFileSync } from "fs"
import studentsRouter from "./routes/students.js"
import courseRouter from "./routes/courseRoute.js"

dotenv.config()

const app = express()
const port = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Load student data
const students = JSON.parse(readFileSync("./students.json", "utf-8"))

// Root endpoint
app.get("/", (req, res) => {
  res.json(students)
})

// Routes
app.use("/api/students", studentsRouter)
app.use("/api/courses", courseRouter)

// Connect to MongoDB then start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB")
    app.listen(port, () => {
      console.log(`Server running on port ${port}`)
    })
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message)
  })