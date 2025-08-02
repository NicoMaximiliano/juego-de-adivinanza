let intentos = 0;
let numeroAleatorio = generarNumeroSecreto();
let numerosIngresados = [];

function asignarTextoEnElemento(elemento, texto) {
  document.querySelector(elemento).textContent = texto;
}

function obtenerValorDelUsuario() {
  let inputNumero = document.getElementById("valorUsuario");
  let numeroUsuario = parseInt(inputNumero.value);
  return numeroUsuario;
}

function generarNumeroSecreto() {
  let numero = Math.floor(Math.random() * 10) + 1;
  return numero; // Genera un número aleatorio entre 1 y 10
}

function limpiarCaja() {
  document.getElementById("valorUsuario").value = ""; // Limpiar el campo de entrada
  document.getElementById("valorUsuario").focus(); // Volver a enfocar el campo de entrada
}

function reiniciarJuego() {
  let botonReiniciar = document.getElementById("reiniciar");

  botonReiniciar.addEventListener("click", function () {
    intentos = 0; // Reiniciar el contador de intentos
    numeroAleatorio = generarNumeroSecreto(); // Generar un nuevo número aleatorio
    mostrarMensajeInicial();
    cambiarEstadoDelBotonIntentar(false); // Habilitar el botón de intentar
    limpiarCaja();
    cambiarEstadoDelBotonReiniciar(true); // Deshabilitar el botón de reiniciar
  });
}

function mostrarMensajeInicial() {
  asignarTextoEnElemento("h1", "Juego de Adivinanza");
  asignarTextoEnElemento(".texto__parrafo", "Adivina el número entre 1 y 10");
}

function mostrarMensajeDeVictoria() {
  asignarTextoEnElemento(
    ".texto__parrafo",
    "¡Felicidades! Adivinaste el número."
  );
}

function mostrarMensajeDeNuevoIntento() {
  asignarTextoEnElemento(
    ".texto__parrafo",
    `Lo siento, no adivinaste el numero. Inténtalo de nuevo. Intentos: ${intentos}.
    Números ingresados: ${numerosIngresados.join(", ")}`
  );
}

function mostrarMensajeDeError() {
  asignarTextoEnElemento(
    ".texto__parrafo",
    "Por favor, ingresa un número válido entre 1 y 10."
  );
}

function mostrarMensajeDeValorRepetido() {
  asignarTextoEnElemento(
    ".texto__parrafo",
    "El número ingresado ya fue ingresado. Intenta con otro número."
  );
}

function cambiarEstadoDelBotonIntentar(estado) {
  document.querySelector(".container__boton").disabled = estado; // Habilitar el botón de intentar
}

function cambiarEstadoDelBotonReiniciar(estado) {
  document.getElementById("reiniciar").disabled = estado; // Habilitar el
}

function verificarIntento() {
  let botonIntentar = document.querySelector(".container__boton");

  botonIntentar.addEventListener("click", function () {
    let numeroUsuario = obtenerValorDelUsuario();

    if (isNaN(numeroUsuario) || numeroUsuario < 1 || numeroUsuario > 10) {
      mostrarMensajeDeError();
      limpiarCaja();
    } else {
      if (numeroUsuario === numeroAleatorio) {
        intentos = 0;
        numerosIngresados = [];
        mostrarMensajeDeVictoria();
        cambiarEstadoDelBotonIntentar(true); // Deshabilitar el botón de intentar
        cambiarEstadoDelBotonReiniciar(false); // Habilitar el botón de reiniciar
      } else {
        if (numerosIngresados.includes(numeroUsuario)) {
          mostrarMensajeDeValorRepetido();
          limpiarCaja();
        } else {
          numerosIngresados.push(numeroUsuario);
          intentos++;
          mostrarMensajeDeNuevoIntento();
          limpiarCaja();
        }
      }
    }
  });
}

mostrarMensajeInicial();
verificarIntento();
reiniciarJuego();
