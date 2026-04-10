const express = require("express");
const cors = require('cors');
const dbconnect = require("./config");
const app = express();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:4200' }));

// 🔥 PRIMERO conectar a la DB
dbconnect();

// rutas
app.use('/api/usuarios', require('./routes/usuario.routes'));
app.use('/api/empleados',require ('./routes/empleado.routes'));

// luego levantar servidor
app.listen(3005, () => {
  console.log("El servidor está en el puerto 3005");
});