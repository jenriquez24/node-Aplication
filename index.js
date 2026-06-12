require('dotenv').config()

const express = require("express") // requerimos express
const app = express(); //instacia de la aplicación
//const PORT = 3000;

// crear ruta básica.el metodo es get, la ruta es barra y un callback que recibe un req y un response
// app.get('/' , (req, res)=>{  
//     res.send(("Hola Mundo!"))
// })

const mainRouter = require('./src/routes/main.router')
app.use(mainRouter)

app.use('/productos', require("./src/routes/prouductos.router"))

const PORT = process.env.PORT || 3001

app.listen(PORT,()=> console.log(`http://localhost:${PORT}`))  // indicar al servidor escuchar mediante ese puerto

