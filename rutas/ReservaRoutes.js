import { Router } from "express"
import { mostrarTodo, reservar } from "../controladores/ReservaController.js"

export const ReservaRuta = Router()


ReservaRuta.get("/", mostrarTodo)
ReservaRuta.post("/", reservar)
