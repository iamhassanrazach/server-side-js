import * as service from "../services/studentsService.js"

export const getAllStudents = (req, res) => {
  res.json(service.getAllStudents())
}

export const getStudentById = (req, res) => {
  const student = service.getStudentById(req.params.id)
  if (!student) return res.status(404).json({ error: "Student not found" })
  res.json(student)
}

export const createStudent = (req, res) => {
  const student = service.createStudent(req.body)
  res.status(201).json(student)
}

export const updateStudent = (req, res) => {
  const student = service.updateStudent(req.params.id, req.body)
  if (!student) return res.status(404).json({ error: "Student not found" })
  res.json(student)
}

export const deleteStudent = (req, res) => {
  const student = service.deleteStudent(req.params.id)
  if (!student) return res.status(404).json({ error: "Student not found" })
  res.json(student)
}