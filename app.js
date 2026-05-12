import expreso from "express";
import permitirIntercambioDeRecursos from "cors";

export const app = expreso()

app.use(permitirIntercambioDeRecursos())

app.get("/",(peticion, respuesta)=>{
    respuesta.send("Hola")
})

