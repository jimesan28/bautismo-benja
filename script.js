
// =============================
// 1. CONFIGURACIÓN DEL BAUTISMO
// =============================

const datosBautismo = {

    fecha: "9 de enero de 2027",

    fechaISO: "20270109",

    numeroWhatsApp: "5493856986436",

    iglesia: "Capilla San Juan Bosco",

    direccionIglesia:
        "Dr. Degano y Sargento Cabral, Santiago del Estero, Argentina",

    lugarAlmuerzo: "Churri's House",

    direccionAlmuerzo:
        "Av. Belgrano Sur 2312, Santiago del Estero, Argentina",

    horarioAlmuerzo: "13:00",

    // COMPLETAR CUANDO ESTÉ CONFIRMADO

    horarioCeremonia: "",

    horarioFinCeremonia: "",

    zonaHoraria: "America/Argentina/Buenos_Aires"

};


// ACCESIBILIDAD

const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// =============================
// 2. APERTURA DE LA INVITACIÓN
// =============================

const sello = document.getElementById("sello");
const bienvenida = document.getElementById("bienvenida");
const invitacion = document.getElementById("invitacion");

if (sello && bienvenida && invitacion) {

    sello.addEventListener("click", function () {

        sello.disabled = true;

        bienvenida.classList.add("salida");

        invitacion.hidden = false;

        setTimeout(function () {

            invitacion.classList.add("visible");

        }, reducirMovimiento ? 0 : 700);

        setTimeout(function () {

            bienvenida.hidden = true;

        }, reducirMovimiento ? 0 : 1800);

    });

}


// =============================
// 3. GOOGLE MAPS
// =============================

(() => {

    const botonIglesia = document.getElementById(
        "mapa-ceremonia"
    );

    const botonAlmuerzo = document.getElementById(
        "mapa-almuerzo"
    );

    function abrirMapa(ubicacion) {

        const enlace =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(ubicacion);

        window.open(
            enlace,
            "_blank",
            "noopener,noreferrer"
        );

    }

    botonIglesia?.addEventListener("click", () => {

        abrirMapa(
            datosBautismo.iglesia + ", " +
            datosBautismo.direccionIglesia
        );

    });

    botonAlmuerzo?.addEventListener("click", () => {

        abrirMapa(
            datosBautismo.direccionAlmuerzo
        );

    });

})();


// =============================
// 4. GOOGLE CALENDAR
// =============================

(() => {

    const botonCalendario = document.getElementById(
        "agendar-fecha"
    );

    const textoHorario = document.getElementById(
        "horario-ceremonia"
    );

    // Actualizar el horario visible

    if (textoHorario && datosBautismo.horarioCeremonia) {

        textoHorario.textContent =
            datosBautismo.horarioCeremonia + " hs";

    }

    if (!botonCalendario) return;


    // Validar los horarios

    const formatoHora = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

    if (
        !formatoHora.test(datosBautismo.horarioCeremonia) ||
        !formatoHora.test(datosBautismo.horarioFinCeremonia) ||
        datosBautismo.horarioFinCeremonia <=
            datosBautismo.horarioCeremonia
    ) {

        botonCalendario.disabled = true;

        return;

    }

    botonCalendario.disabled = false;


    // Crear evento del calendario

    botonCalendario.addEventListener("click", () => {

        const fechaInicio =
            datosBautismo.fechaISO +
            "T" +
            datosBautismo.horarioCeremonia.replace(":", "") +
            "00";

        const fechaFin =
            datosBautismo.fechaISO +
            "T" +
            datosBautismo.horarioFinCeremonia.replace(":", "") +
            "00";

        const descripcion =
            "Bautismo de Benjamín.\n\n" +
            "Ceremonia: " +
            datosBautismo.iglesia + "\n" +
            datosBautismo.direccionIglesia + "\n\n" +
            "Almuerzo en familia: " +
            datosBautismo.horarioAlmuerzo + " hs.\n" +
            datosBautismo.lugarAlmuerzo + "\n" +
            datosBautismo.direccionAlmuerzo;

        const parametros = new URLSearchParams({

            action: "TEMPLATE",

            text: "Bautismo de Benjamín",

            dates: fechaInicio + "/" + fechaFin,

            details: descripcion,

            location:
                datosBautismo.iglesia + ", " +
                datosBautismo.direccionIglesia,

            ctz: datosBautismo.zonaHoraria

        });

        const enlaceCalendario =
            "https://calendar.google.com/calendar/render?" +
            parametros.toString();

        window.open(
            enlaceCalendario,
            "_blank",
            "noopener,noreferrer"
        );

    });

})();


// =============================
// 5. CONFIRMACIÓN POR WHATSAPP
// =============================

(() => {

    const formulario = document.getElementById(
        "formulario-confirmacion"
    );

    const contenido = document.getElementById(
        "contenido-confirmacion"
    );

    const agradecimiento = document.getElementById(
        "agradecimiento"
    );

    const botonEditar = document.getElementById(
        "editar-confirmacion"
    );

    const campoNombre = document.getElementById(
        "nombre"
    );

    const campoMensaje = document.getElementById(
        "mensaje"
    );

    const tituloGracias = document.getElementById(
        "titulo-agradecimiento"
    );

    const textoGracias = document.getElementById(
        "texto-agradecimiento"
    );

    if (!formulario) return;


    // ENVIAR FORMULARIO

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        if (
            !contenido ||
            !agradecimiento ||
            !campoNombre ||
            !campoMensaje ||
            !tituloGracias ||
            !textoGracias
        ) {

            alert("No se pudo preparar la respuesta. Actualizá la página e intentá nuevamente.");

            return;

        }

        const nombre = campoNombre.value.trim();

        const mensaje = campoMensaje.value.trim();

        const opcionSeleccionada = formulario.querySelector(
            'input[name="asistencia"]:checked'
        );

        if (!nombre) {

            campoNombre.focus();

            return;

        }

        if (!opcionSeleccionada) {

            formulario.querySelector(
                'input[name="asistencia"]'
            )?.focus();

            return;

        }

        const asistencia = opcionSeleccionada.value;

        let textoWhatsApp = "";


        // SI CONFIRMA ASISTENCIA

        if (asistencia === "si") {

            textoWhatsApp =
                "¡Hola! Soy " + nombre +
                " y confirmo mi asistencia al bautismo de Benjamín " +
                "del " + datosBautismo.fecha + ".\n\n" +
                "¡Muchas gracias por la invitación!";

        } else {

            // SI NO PUEDE ASISTIR

            textoWhatsApp =
                "¡Hola! Soy " + nombre +
                ". Lamentablemente, no podré acompañarlos " +
                "en el bautismo de Benjamín " +
                "del " + datosBautismo.fecha + ".\n\n" +
                "Muchas gracias por la invitación.";

        }


        // MENSAJE PERSONAL OPCIONAL

        if (mensaje !== "") {

            textoWhatsApp +=
                "\n\nMensaje para Benjamín:\n\n" +
                mensaje;

        }


        // ENLACE DE WHATSAPP

        const enlaceWhatsApp =
            "https://wa.me/" +
            datosBautismo.numeroWhatsApp +
            "?text=" +
            encodeURIComponent(textoWhatsApp);


        // AGRADECIMIENTO PERSONALIZADO

        const primerNombre = nombre.split(/\s+/)[0];

        tituloGracias.textContent =
            "¡Gracias, " + primerNombre + "!";

        if (asistencia === "si") {

            textoGracias.textContent =
                "¡Qué lindo saber que voy a compartir " +
                "este día tan especial con vos!";

        } else {

            textoGracias.textContent =
                "Aunque no puedas acompañarme, " +
                "gracias por ser parte de mi pequeña historia.";

        }


        // ABRIR WHATSAPP

        window.open(
            enlaceWhatsApp,
            "_blank",
            "noopener,noreferrer"
        );


        // MOSTRAR AGRADECIMIENTO

        contenido.hidden = true;

        agradecimiento.hidden = false;

        agradecimiento.scrollIntoView({

            behavior: reducirMovimiento ? "auto" : "smooth",

            block: "center"

        });

    });


    // MODIFICAR RESPUESTA

    botonEditar?.addEventListener("click", () => {

        if (!contenido || !agradecimiento) return;

        agradecimiento.hidden = true;

        contenido.hidden = false;

        contenido.scrollIntoView({

            behavior: reducirMovimiento ? "auto" : "smooth",

            block: "center"

        });

    });

})();


// =============================
// 6. ANIMACIONES AL DESLIZAR
// =============================

(() => {

    if (
        !("IntersectionObserver" in window) ||
        reducirMovimiento
    ) {

        return;

    }

    const elementosAnimados = [

        // MENSAJE ESPECIAL

        [".ilustracion-mensaje", 0],
        [".mensaje-especial h2", 0.15],
        [".mensaje-especial p", 0.25],
        [".mensaje-especial .separador", 0.35],


        // PADRINOS Y MADRINAS

        [".padrinos .cruz", 0],
        [".titulo-padrinos", 0.1],
        [".nombres-padrinos", 0.2],
        [".padrinos .separador", 0.25],
        [".frase-padrinos", 0.3],
        [".ornamento-padrinos", 0.4],


        // CEREMONIA Y ALMUERZO

        [".titulo-encuentro", 0],
        [".ilustracion-evento", 0],
        [".bloque-evento h3", 0.15],
        [".frase-evento", 0.2],
        [".datos-evento", 0.25],
        [".boton-evento", 0.3],
        [".boton-calendario", 0.35],
        [".encuentro .separador", 0],
        [".ornamento-encuentro", 0],


        // CONFIRMACIÓN

        [".ilustracion-confirmacion", 0],
        ["#contenido-confirmacion h2", 0.1],
        ["#formulario-confirmacion", 0],


        // DESPEDIDA

        [".marco-despedida", 0, "revelar-suave"],
        [".ilustracion-despedida", 0.1],
        [".titulo-despedida", 0.2],
        [".frase-despedida", 0.3],
        [".ornamento-despedida", 0.35],
        [".fecha-despedida", 0.4]

    ];


    const observador = new IntersectionObserver(

        (entradas) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("revelado");

                    observador.unobserve(entrada.target);

                }

            });

        },

        {
            threshold: 0.08,
            rootMargin: "0px 0px -15px 0px"
        }

    );


    elementosAnimados.forEach(

        ([selector, retraso, clase = "revelar"]) => {

            document.querySelectorAll(selector).forEach(elemento => {

                elemento.classList.add(clase);

                elemento.style.setProperty(
                    "--retraso",
                    `${retraso}s`
                );

                observador.observe(elemento);

            });

        }

    );

})();
