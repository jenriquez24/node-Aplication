const express = require('express')
const router = express.Router()
const querystring = require('querystring') // modeulo para manejar cadena de consultas en la url´s

router.get('/', (req, res) =>{

    const query = querystring.stringify(req.query)
    console.log(query)

     //const limit = req.query.limit // creamos variable limit para usarlo en la url

    fetch('https://fakestoreapi.com/products?'+query) // limit es la constatnte
        .then(res => res.json())
        .then(productos => res.json(productos));
})

router.get('/:id', (req, res) =>{
    fetch('https://fakestoreapi.com/products/'+ req.params.id)
        .then(res => res.json())
        .then(producto => res.json(producto));
})

module.exports = router