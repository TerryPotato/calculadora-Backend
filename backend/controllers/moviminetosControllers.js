const asyncHandler  = require('express-async-handler')
const Movimiento = require('../models/movimientoModel')

const getMovimientos = asyncHandler(async (req, res) => {

    const movimientos = await Movimiento.find()
    res.status(200).json(movimientos)
})

const addMovimientos = asyncHandler(async (req, res) => {

    if (!req.body.descripcion) {
        res.status(400)
        throw new Error('Descripción vacia')
    }
    if (!req.body.importe) {
        res.status(400)
        throw new Error('Importe vacio')
    }
    const movimiento = await Movimiento.create({
        descripcion: req.body.descripcion,
        importe: req.body.importe
    })
    if (movimiento){
        res.status(200).json({"mensaje":"Movmiento agregado correctamente"})
    }else {
        res.status(500)
        throw new Error('Hubo un error')
    }
})

const deleteMovimientos = asyncHandler(async (req, res) => {
    const movimiento = await Movimiento.findById(req.params.id)

    if(!movimiento) {
        res.status(404)
        throw new Error ('No existe ese movimiento')
    }
    await Movimiento.deleteOne(movimiento)

    res.status(200).json({"mensaje":"movimiento borrado"})
})

module.exports = {
    getMovimientos,
    deleteMovimientos,
    addMovimientos
}