let reservas = [
    {
        id: 1,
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
        id: reservas.length + 1,
        lugar: lugar,
        nombre: solicitante,
        fechaInicio: fecha_ini,
        fechaFin: fecha_fin,
        horaInicio: hora_ini,
        horaFin: hora_fin
    })
    respuesta.status(201).json({
        "mensaje": "Reserva creada",
        "datos": {
            solicitante: solicitante,
            lugar,
            id: reservas.length
        }
    })
}

export const actualizarReserva = (peticion, respuesta) => {

}

export const detalleReserva = (peticion, respuesta) => {
    const { id } = peticion.params
    respuesta.send(
        ...reservas.filter((reserva) => id == reserva.id)
    )
}

export const quitarReserva = (peticion, respuesta) => {
    const { id } = peticion.params
    reservas =[...reservas.filter((reserva) => id !== reserva.id)]
    respuesta.send(
        {
            mensaje: `Reserva #${id} eliminada`
        }
    )
}
