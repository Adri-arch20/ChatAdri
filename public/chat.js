var socket = io.connect('http://18.117.255.239:4000');
var persona = document.getElementById('persona'),
    appChat = document.getElementById('app-chat'),
    panelBienvenida = document.getElementById('panel-bienvenida'),
    usuario = document.getElementById('usuario'),
    mensaje = document.getElementById('mensaje'),
    botonEnviar = document.getElementById('enviar'),
    escribiendoMensaje = document.getElementById('escribiendo-mensaje'),
    output = document.getElementById('output');

botonEnviar.addEventListener('click', function(){
    if(mensaje.value){
        socket.emit('chat', {
            mensaje: mensaje.value,
            usuario: usuario.value,
        });
        }
        mensaje.value = '';
    });

mensaje.addEventListener('keyup', function(){
    if(persona.value){
        socket.emit('typing',{
            nombre: usuario.value,
            texto: mensaje.value
        });
    }
    });
socket.on('chat', function(data){
    escribiendoMensaje.innerHTML = '';
    output.innerHTML += '<p><strong>' + data.usuario + ': </strong>' + data.mensaje + '</p>';
     agregarMensaje(data.mensaje); // <-- Agrega esta línea
});

socket.on('typing', function(data){
    if(data.texto) {
    escribiendoMensaje.innerHTML = '<p><em>' + data.nombre + ' está escribiendo un mensaje...</em></p>';
    } else {
        escribiendoMensaje.innerHTML = '';
    }
});

function ingresarAlChat(){
    if(persona.value){
        panelBienvenida.style.display = 'none';
        appChat.style.display = 'block';
        var nombreDeUsuario = persona.value;
        usuario.value = nombreDeUsuario;
        usuario.readOnly = true;
    } 
}
    
    function agregarMensaje(mensaje) {
        // Código para mostrar el mensaje en el chat
        // ...
    
        // Reproducir sonido de notificación
        const audio = new Audio('/sounds/noti.mp3');
        audio.play();
    }
    
