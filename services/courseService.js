import Course from "../models/courseModel.js"

export const getAllCourses = async () => {
  return await Course.find()
}

export const getCourseById = async (id) => {
  return await Course.findById(id)
}

export const createCourse = async (data) => {
  const course = new Course(data)
  return await course.save()
}

export const updateCourse = async (id, data) => {
  return await Course.findByIdAndUpdate(id, data, {
    new: true,           // return the updated document
    runValidators: true, // enforce schema validation on update
  })
}

export const deleteCourse = async (id) => {
  return await Course.findByIdAndDelete(id)
}
