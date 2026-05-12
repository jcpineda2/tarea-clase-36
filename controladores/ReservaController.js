const reservas = [
    {
        lugar: "Rakiura",
        nombre: "Jonathan Pineda",
        fechaInicio: "2026-02-06",
        fechaFin: "2026-02-08",
        horaInicio: "11:00",
        horaFin: "08:00",
    }
]


export const mostrarTodo = function (peticion, respuesta) {
    respuesta.send(reservas)
}

export const reservar = function (peticion, respuesta) {
    const {
        lugar,
        solicitante,
        fecha_ini,
        fecha_fin,
        hora_ini,
        hora_fin,
    } = peticion.body

    reservas.push({
        lugar: lugar,
        nombre: solicitante,
        fechaInicio: fecha_ini,
        fechaFin: fecha_fin,
        horaInicio: hora_ini,
        horaFin: hora_fin
    })
    respuesta.status(201).json({
        "mensaje": "Reserva creada",
        "datos":{
            solicitante:solicitante,
            lugar,
        }
    })
}