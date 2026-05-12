import 'dotenv/config'
import {app} from "./app.js"

const {PUERTO} = process.env

app.listen(PUERTO, () =>{
    console.log(`Escuchamos la app desde el puerto ${PUERTO}: http://localhost:${PUERTO}`);
})
