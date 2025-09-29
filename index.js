const express = require('express');
const socket = require('socket.io');

const app = express();

// Escucha en todas las interfaces para que sea accesible desde fuera
const server = app.listen(4000, '0.0.0.0', function(){
    console.log('Server is running on http://0.0.0.0:4000');
});

// Carpeta pública para archivos del cliente (HTML, CSS, JS)
app.use(express.static('public'));

// Configuración de Socket.io
const io = socket(server);

io.on('connection', function(socket){
    console.log('Hay una conexión', socket.id);

    // Evento de chat
    socket.on('chat', function(data){
        console.log(data);
        io.sockets.emit('chat', data);
    });

    // Evento cuando alguien está escribiendo
    socket.on('typing', function(data){
        socket.broadcast.emit('typing', data);
    });
});
