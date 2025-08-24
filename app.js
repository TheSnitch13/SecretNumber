let numeroSecreto = 0;
let intentos = 0;
let numerosUsados = [];
let numeroMaximo = 10;
let maximoJuegos = 5;

console.log(numeroSecreto);
condicionesIniciales();

function cambiarTexto(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return
}

function verificarNumero(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    console.log(numeroDeUsuario);
    if(numeroDeUsuario == numeroSecreto){
        cambiarTexto("p", `Acertaste el número en ${intentos} ${intentos == 1 ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else{
        if(numeroDeUsuario < numeroSecreto){
            cambiarTexto("p", "El número es mayor");
        }else{
            cambiarTexto("p", "El número es menor");
        }
        intentos++;
        limpiarTexto();
    }
    return;
}

function generarNumeroSecreto(){
    let numeroGenerado = parseInt(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(numerosUsados);

    if(numerosUsados.length == numeroMaximo){
        cambiarTexto("p", "Haz agotado todas tus oportunidades de juego");
    } else{
        if(numerosUsados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }
        else{
            numerosUsados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function limpiarTexto(){
    let valorCaja = document.querySelector("#valorUsuario");
    valorCaja.value = "";
}

function reiniciarJuego(){
    limpiarTexto();
    condicionesIniciales();
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

function condicionesIniciales(){
    cambiarTexto("h1", "Juego del número secreto");
    cambiarTexto("p", `Ingresa un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}
