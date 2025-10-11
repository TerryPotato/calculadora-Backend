const mongoose = require('mongoose')

const movimientoSchema = mongoose.Schema({
    descripcion: {
        type: String,
        required: [true, 'Teclea la descripción']
    },
    importe: {
        type: Number,
        required: [true, 'Teclea el importe']
    }
},{
    timeStamps: true
})

module.exports = mongoose.model('Movimiento', movimientoSchema)