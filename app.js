import expreso from "express";
import permitirIntercambioDeRecursos from "cors";
import { ReservaRuta } from "./rutas/ReservaRoutes.js";

export const app = expreso()

app.use(permitirIntercambioDeRecursos())

app.use(expreso.urlencoded({extended:true}))

app.get("/",(peticion, respuesta)=>{
    respuesta.send("Hola")
})

app.use("/reservas", ReservaRuta)



