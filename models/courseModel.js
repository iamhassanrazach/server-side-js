import mongoose from "mongoose"

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    credits: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    instructor: {
      type: String,
      required: true,
      trim: true,
    },
    semester: {
      type: String,
      required: true,
      enum: ["S1", "S2", "S3", "S4", "S5", "S6"],
    },
    capacity: {
      type: Number,
      required: false,
      default: 30,
    },
  },
  { timestamps: true }
)

const Course = mongoose.model("Course", courseSchema)

export default Course
