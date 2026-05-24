const inputNumero = document.getElementById("numero");
const cajaResultado = document.getElementById("resultado");



// Cadena oficial de letras para el cálculo del NIF
const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

function verificarDni() {
    // 1. Limpiamos el texto: quitamos espacios, puntos y guiones por si los pusiste
    let dniLimpio = inputNumero.value.trim().replace(/[\s.-]/g, "");

    // 2. Si no han escrito nada o es muy corto, avisamos
    if (dniLimpio.length < 2) {
        cajaResultado.innerHTML = "❌ Por favor, introduce un DNI válido.";
        return;
    }

    // 3. Extraemos la letra: ¡siempre es el ÚLTIMO carácter del texto!
    let letraUsuario = dniLimpio.charAt(dniLimpio.length - 1);

    // 4. Extraemos el número: todo lo que hay desde el principio hasta antes de la letra
    let parteNumerica = dniLimpio.substring(0, dniLimpio.length - 1);
    let numero = parseInt(parteNumerica, 10);

    // 5. Hacemos el cálculo del enunciado usando el residuo (%)
    let resto = numero % 23;

    // 6. Buscamos qué letra le corresponde según ese residuo
    let letraCorrecta = letras.charAt(resto);

    // 7. Comparamos si la letra del usuario es igual a la calculada
    if (letraUsuario.toUpperCase() === letraCorrecta) {
        cajaResultado.innerHTML = "✅ ¡Correcto! La letra coincide.";
    } else {
        cajaResultado.innerHTML = "❌ Incorrecto. La letra correcta debería ser la <strong>" + letraCorrecta + "</strong>";
    }
}