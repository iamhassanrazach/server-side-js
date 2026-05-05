import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../services/courseService.js"

// GET /api/courses
export const getAll = async (req, res) => {
  try {
    const courses = await getAllCourses()
    res.status(200).json(courses)
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve courses", error: error.message })
  }
}

// GET /api/courses/:id
export const getById = async (req, res) => {
  try {
    const course = await getCourseById(req.params.id)
    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }
    res.status(200).json(course)
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve course", error: error.message })
  }
}

// POST /api/courses
export const create = async (req, res) => {
  try {
    const course = await createCourse(req.body)
    res.status(201).json(course)
  } catch (error) {
    res.status(400).json({ message: "Failed to create course", error: error.message })
  }
}

// PUT /api/courses/:id
export const update = async (req, res) => {
  try {
    const course = await updateCourse(req.params.id, req.body)
    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }
    res.status(200).json(course)
  } catch (error) {
    res.status(400).json({ message: "Failed to update course", error: error.message })
  }
}

// DELETE /api/courses/:id
export const remove = async (req, res) => {
  try {
    const course = await deleteCourse(req.params.id)
    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }
    res.status(200).json({ message: "Course deleted successfully", course })
  } catch (error) {
    res.status(500).json({ message: "Failed to delete course", error: error.message })
  }
}
