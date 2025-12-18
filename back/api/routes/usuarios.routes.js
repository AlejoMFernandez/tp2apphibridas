import { Router } from 'express'
import * as controller from '../controllers/controller.api.usuarios.js'
import { validateUser } from '../../middleware/usuarios.validate.middleware.js'
import { validateToken } from '../../middleware/token.validate.middleware.js'

const route = Router()

route.get("/", [validateToken], controller.getAllUsers)
route.get("/perfil", [validateToken], controller.getProfile)
route.get("/:id", [validateToken], controller.getUserById)
route.post("/", [validateUser], controller.createUser)
route.post("/login", controller.login)
route.patch("/perfil", [validateToken], controller.updateProfile)

export default route
