import { Router } from "express"
import { getAll, getById, create, update, remove } from "../controllers/courseController.js"
import { authCheck } from "../middleware/auth-middleware.js"

const router = Router()

// All routes are protected by authCheck
router.get("/", authCheck, getAll)
router.get("/:id", authCheck, getById)
router.post("/", authCheck, create)
router.put("/:id", authCheck, update)
router.delete("/:id", authCheck, remove)

export default router
