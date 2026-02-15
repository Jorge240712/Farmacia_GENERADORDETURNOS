/* ============================================
   🏥 FARMAPLUS - SISTEMA DE TURNOS
   ============================================
   
   MISIÓN: Completar la lógica para generar turnos
   de forma inteligente según prioridades y servicios
   
   TIEMPO: 40 minutos
   DIFICULTAD: ⭐⭐ Intermedio
   
   ============================================ */


// ============================================
// ! PASO 0: CONTADOR DE TURNOS
// ============================================
// * Esta variable lleva la cuenta de cuántos turnos se han generado
// * Cada vez que se genera un turno, este número aumenta
let contadorTurnos = 0;


// ============================================
// ! PASO 1: SELECCIONAR ELEMENTOS DEL DOM
// ============================================
// ? ¿Qué es el DOM? Es la representación de tu HTML en JavaScript
// ? Con querySelector puedes "agarrar" elementos del HTML para usarlos aquí

// TODO: Selecciona el input del nombre del cliente (id: nombreCliente)
// Selección correcta de elementos del formulario
let inputNombre = document.querySelector("#nombreCliente");
let inputEdad = document.querySelector("#edadCliente");
let selectServicio = document.querySelector("#tipoServicio");
let checkboxPrioridad = document.querySelector("#prioridadEspecial");
let botonGenerar = document.querySelector("#btnGenerarTurno");

// Bandera para saber si el checkbox fue marcado automáticamente por la edad
let prioridadAuto = false;
// Flag para suprimir el handler del checkbox cuando lo cambiamos por código
let suppressCheckboxEvent = false;

// Si el usuario cambia manualmente el checkbox, lo consideramos manual
if (checkboxPrioridad) {
    checkboxPrioridad.addEventListener("change", function () {
        if (suppressCheckboxEvent) {
            suppressCheckboxEvent = false;
            return;
        }
        prioridadAuto = false;
    });
}

// Auto-marcar prioridad si la edad ingresada es >= 65 (actualiza en tiempo real)
if (inputEdad && checkboxPrioridad) {
    inputEdad.addEventListener("input", function () {
        const edadLive = Number(this.value) || 0;
        if (edadLive >= 65) {
            suppressCheckboxEvent = true;
            checkboxPrioridad.checked = true;
            prioridadAuto = true;
        } else {
            // Solo desmarcar si fue marcado automáticamente antes
            if (prioridadAuto) {
                suppressCheckboxEvent = true;
                checkboxPrioridad.checked = false;
                prioridadAuto = false;
            }
        }
    });
}


        // * Estos elementos YA están seleccionados para mostrar el ticket
        let mensajeInicial = document.querySelector("#mensajeInicial");
let ticketGenerado = document.querySelector("#ticketGenerado");
let badgeTipoTurno = document.querySelector("#badgeTipoTurno");
let numeroTurnoElemento = document.querySelector("#numeroTurno");
let nombreTicket = document.querySelector("#nombreTicket");
let seccionAsignada = document.querySelector("#seccionAsignada");
let nombreSeccion = document.querySelector("#nombreSeccion");
let ventanillasInfo = document.querySelector("#ventanillasInfo");



// ============================================
// ! PASO 2: AGREGAR EVENTO AL BOTÓN
// ============================================
// ? addEventListener "escucha" cuando haces clic en el botón
// ? Cuando ocurre el clic, ejecuta todo el código que está adentro

// TODO: Agrega un addEventListener al botón para escuchar el evento "click"
// * Pista: botonGenerar.addEventListener("click", function() { ... })
botonGenerar.addEventListener("click", function() {
    
 
// ============================================
// ! PASO 3: CAPTURAR DATOS DEL FORMULARIO
// ============================================
// ? .value te da el contenido de un input o select
// ? .checked te dice si un checkbox está marcado (true) o no (false)

// TODO: Captura el VALOR del input de nombre
let nombre = inputNombre.value;

    // Captura el VALOR del input de edad y conviértelo a NUMBER
    let edad = Number(inputEdad.value) || 0;

        // TODO: Captura el VALOR del select de servicio
        let servicio = selectServicio.value;

        // TODO: Captura si el checkbox está MARCADO (true/false)
        let tienePrioridad = checkboxPrioridad.checked;


        // * ¡Muy bien! Ahora vamos a usar console.log() para verificar que capturaste bien los datos
        console.log("=== DATOS CAPTURADOS ===");
console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("Servicio:", servicio);
console.log("Prioridad Especial:", tienePrioridad);


// ============================================
// ! PASO 4: DETERMINAR SI ES TURNO PRIORITARIO
// ============================================
// ? Los ADULTOS MAYORES (≥65 años) tienen prioridad automática
// ? Las PERSONAS EMBARAZADAS o con DISCAPACIDAD también (checkbox marcado)
// ? Si cumple cualquiera de las dos condiciones, es PRIORITARIO

// TODO: Crea una variable que determine si es turno prioritario
// * Pista: Usa el operador OR (||) para combinar condiciones
// * Pista: edad >= 65 O tienePrioridad === true
let esPrioritario = edad >= 65 || tienePrioridad === true;


    // TODO: Crea una variable para el TIPO DE TURNO (texto)
    // * Si esPrioritario es true, el tipo debe ser "PRIORITARIO"
    // * Si es false, el tipo debe ser "NORMAL"
    // * Pista: Usa un if/else
    let tipoTurno = "TURNO NORMAL";

    if (esPrioritario) {
        tipoTurno = "TURNO PRIORITARIO";
        // marcar como prioridad y señalar que fue marcado por el sistema
        suppressCheckboxEvent = true;
        checkboxPrioridad.checked = true;
        prioridadAuto = true;
    }



console.log("Turno Prioritario:", esPrioritario);
console.log("Tipo de Turno:", tipoTurno);


// ============================================
// ! PASO 5: ASIGNAR SECCIÓN SEGÚN SERVICIO
// ============================================
// ? Cada servicio va a una sección diferente:
// ? - Medicamentos → Sección A (Ventanillas 1-3)
// ? - Inyectología → Sección B (Ventanillas 4-5)
// ? - Cosméticos → Sección C (Ventanillas 6-8)

// TODO: Crea variables para la letra de sección y las ventanillas
let letraSeccion = "";
let ventanillas = "";

// TODO: Usa if, else if, else para asignar valores según el servicio
// * Pista: if (servicio === "medicamentos") { ... }

if (servicio === "medicamentos") {
    letraSeccion = "A";
    ventanillas = "1-3";
} else if (servicio === "inyectologia") {
    letraSeccion = "B";
    ventanillas = "4-5";
} else if (servicio === "cosmeticos") {
    letraSeccion = "C";
    ventanillas = "6-8";
}



console.log("Sección:", letraSeccion);
console.log("Ventanillas:", ventanillas);


// ============================================
// ! PASO 6: GENERAR NÚMERO DE TURNO
// ============================================
// ? El número de turno tiene el formato: LETRA-NÚMERO
// ? Ejemplo: A-001, B-015, C-042

// TODO: Incrementa el contador de turnos en 1


// Incrementa el contador y formatea el número con ceros a la izquierda (001, 002, etc.)
contadorTurnos++;
let numeroFormateado = contadorTurnos.toString().padStart(3, "0");
let numeroTurnoCompleto = letraSeccion + "-" + numeroFormateado;

    console.log("Número de Turno:", numeroTurnoCompleto);


// ============================================
// ! PASO 7: MOSTRAR EL TICKET EN PANTALLA
// ============================================
// ? Ahora vamos a "llenar" los elementos del HTML con la información

// TODO: Cambia el texto del badge de tipo de turno
// * Pista: badgeTipoTurno.textContent = ...
badgeTipoTurno.textContent = tipoTurno;

// Actualizar el número y los datos del ticket en el DOM
numeroTurnoElemento.textContent = numeroTurnoCompleto;
nombreTicket.textContent = nombre;
nombreSeccion.textContent = "Sección " + letraSeccion;
ventanillasInfo.textContent = "Ventanillas " + ventanillas;



// ============================================
// ! PASO 8: APLICAR ESTILOS SEGÚN PRIORIDAD
// ============================================
// ? Si es prioritario, se ve ROJO/AMARILLO
// ? Si es normal, se ve AZUL
// ? Usamos classList para agregar/quitar clases CSS

// TODO: Usa un if/else para aplicar las clases correctas
// * Si es prioritario:
//   - Quita la clase "turno-normal"
//   - Agrega la clase "turno-prioritario"
// * Si es normal:
//   - Quita la clase "turno-prioritario"
//   - Agrega la clase "turno-normal"
// * Pista: ticketGenerado.classList.remove("clase")
// * Pista: ticketGenerado.classList.add("clase")
if (esPrioritario) {
    ticketGenerado.classList.remove("turno-normal");
    ticketGenerado.classList.add("turno-prioritario");
} else {
    ticketGenerado.classList.remove("turno-prioritario");
    ticketGenerado.classList.add("turno-normal");
}




// ============================================
// ! PASO 9: MOSTRAR/OCULTAR ELEMENTOS
// ============================================
// ? Ocultamos el mensaje inicial y mostramos el ticket

// TODO: Oculta el mensaje inicial
// * Pista: mensajeInicial.style.display = "none"
mensajeInicial.style.display = "none";

// TODO: Muestra el ticket generado
// * Pista: ticketGenerado.style.display = "block"
ticketGenerado.style.display = "block";


// * Agrega una animación al ticket
ticketGenerado.classList.add("ticket-aparece");


// ============================================
// ! PASO 10: LIMPIAR FORMULARIO
// ============================================
// ? Después de generar el turno, limpiamos el formulario
// ? para que esté listo para el próximo cliente

// TODO: Limpia el input de nombre (valor vacío)
// * Pista: inputNombre.value = ""
inputNombre.value = ""

// TODO: Limpia el input de edad
inputEdad.value = ""
// Disparar evento "input" para que el listener desmaque el checkbox si fue automático
inputEdad.dispatchEvent(new Event("input"));

// TODO: Resetea el select de servicio (valor vacío)
selectServicio.value = ""

// TODO: Desmarca el checkbox de prioridad
// * Pista: checkboxPrioridad.checked = false
// Si fue marcado automáticamente por edad, desmarcarlo. Si fue manual, respetamos la elección.
if (prioridadAuto) {
    suppressCheckboxEvent = true;
    checkboxPrioridad.checked = false;
    prioridadAuto = false;
}


console.log("✅ ¡Turno generado exitosamente!");
console.log("========================\n");
});
// ! FIN del addEventListener - ¡Cierra la función aquí!
// TODO: Cierra correctamente el addEventListener con });




// ============================================
// 🎉 ¡FELICIDADES!
// ============================================
// * Si completaste todos los TODOs, tu sistema debería funcionar
// * Prueba generando diferentes turnos:
//   - Un adulto mayor
//   - Una persona con prioridad especial
//   - Una persona normal
//   - Diferentes servicios
// * Verifica que todo funcione correctamente
// ============================================


// ============================================
// 💡 BONUS CHALLENGES (Opcional)
// ============================================
// * Si terminaste antes de tiempo, intenta:
//
// 1. Validar que no se dejen campos vacíos
//    - Si falta algún campo, muestra una alerta
//    - Usa: alert("Por favor completa todos los campos")
//
// 2. Agregar un efecto de sonido al generar turno
//    - Investiga el objeto Audio en JavaScript
//
// 3. Crear un historial de turnos
//    - Crea un array para guardar los turnos
//    - Muéstralos en una lista
//
// ============================================


// ============================================
// 📚 CONCEPTOS REPASADOS
// ============================================
// ✅ querySelector - Seleccionar elementos del DOM
// ✅ addEventListener - Escuchar eventos (clicks)
// ✅ .value - Obtener valores de inputs
// ✅ .checked - Ver si checkbox está marcado
// ✅ Variables (let) - Guardar información
// ✅ Number() - Convertir texto a número
// ✅ if/else - Tomar decisiones
// ✅ Operadores de comparación (>=, ===)
// ✅ Operador lógico OR (||)
// ✅ .textContent - Cambiar texto de elementos
// ✅ .classList - Agregar/quitar clases CSS
// ✅ .style.display - Mostrar/ocultar elementos
// ===================================