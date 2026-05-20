function cambiar_texto(botonsesion){
    botonsesion.innerText = "Cerrar Sesion";
}


function eliminar(boton) {
    boton.remove();
}

function meGusta() {
    alert("Me gusto la definicion de Gato Atigrado");
}

let likes = 45;
const boton= document.querySelector("#like");

boton.onclick = function() {

    likes++;
    
    boton.innerText= likes + "me gusta";
}