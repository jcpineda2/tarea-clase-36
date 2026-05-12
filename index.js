import 'dotenv/config'
import {app} from "./app.js"

app.listen(process.env.PUERTO, () =>{
    console.log(`Escuchamos la app desde el puerto ${process.env.PUERTO}: http://localhost:${process.env.PUERTO}`);
})
