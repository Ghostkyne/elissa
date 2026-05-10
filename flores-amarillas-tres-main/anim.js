// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Sé que no somos la familia perfecta, sé que hemos chocado...", time: 2 },
  { text: "Que hemos tenido discusiones fuertes", time: 2.9 },
  { text: "Y que a veces nuestras diferencias parecen alejarnos", time: 7 },
  { text: "Pero hoy entiendo que esas tormentas", time: 10 },
  { text: "Son solamente la prueba de que nuestras raíces están profundamente entrelazadas", time: 14 },
  { text: "A pesar de cualquier palabra dicha en un momento de enojo", time: 18 },
  { text: "Mi amor por ti jamás se ha quebrado", time: 21 },
  { text: "Te miro y me asombra la fuerza que tienes", time: 25 },
  { text: "Eres una mujer que ha soportado tormentas", time: 27 },
  { text: "Que habrían derribado a cualquiera", time: 30 },
  { text: "Y sin embargo, sigues en pie", time: 31 },
  { text: "Admiro tu capacidad para no rendirte nunca", time: 36 },
  { text: "Para transformar el dolor en fortaleza", time: 37 },
  { text: "Y el sacrificio en bienestar para nosotros", time: 40 },
  { text: "Perdóname por las veces que no supe ser el apoyo que necesitabas", time: 44 },
  { text: "Perdóname por los momentos en que mi inmadurez te causó dolor", time: 49 },
  { text: "No hay nadie que pueda ocupar tu lugar", time: 53 },
  { text: "Eres irremplazable, mamá", time: 53.5 },
  { text: "Eres mi refugio", time: 55 },
  { text: "Gracias por amarme aun cuando soy difícil de amar", time: 60 },
  { text: "Te amo más de lo que las palabras pueden explicar", time: 63 },
  { text: "Te amo mamá", time: 65.2 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.01; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);