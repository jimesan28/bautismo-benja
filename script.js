
// =============================
// CONFIGURACIÓN DEL BAUTISMO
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
    // Formato de ejemplo: "10:00"

    horarioCeremonia: "",

    horarioFinCeremonia: "",

    zonaHoraria: "America/Argentina/Buenos_Aires"

};



// =============================
// APERTURA DE LA INVITACIÓN
// =============================

const sello = document.getElementById('sello');

const bienvenida = document.getElementById('bienvenida');

const invitacion = document.getElementById('invitacion');


sello.addEventListener('click', function () {

    // Evitar que se active más de una vez

    sello.disabled = true;


    // Desvanecer la pantalla del sobre

    bienvenida.classList.add('salida');


    // Mostrar la portada

    invitacion.hidden = false;


    const reducirMovimiento = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;


    // Iniciar la aparición de las ilustraciones

    setTimeout(function () {

        invitacion.classList.add('visible');

    }, reducirMovimiento ? 0 : 700);


    // Retirar la pantalla de bienvenida

    setTimeout(function () {

        bienvenida.hidden = true;

    }, reducirMovimiento ? 0 : 1800);

});



// =============================
// UBICACIONES EN GOOGLE MAPS
// =============================

(() => {

    const botonIglesia = document.getElementById(
        "mapa-ceremonia"
    );

    const botonAlmuerzo = document.getElementById(
        "mapa-almuerzo"
    );


    // Función para abrir Google Maps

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


    // Ubicación de la ceremonia

    botonIglesia?.addEventListener("click", () => {

        abrirMapa(
            datosBautismo.iglesia + ", " +
            datosBautismo.direccionIglesia
        );

    });


    // Ubicación del almuerzo

    botonAlmuerzo?.addEventListener("click", () => {

        abrirMapa(
            datosBautismo.direccionAlmuerzo
        );

    });

})();



// =============================
// GOOGLE CALENDAR
// =============================

(() => {

    const botonCalendario = document.getElementById(
        "agendar-fecha"
    );

    const textoHorario = document.getElementById(
        "horario-ceremonia"
    );


    // Actualizar el horario cuando esté confirmado

    if (textoHorario && datosBautismo.horarioCeremonia) {

        textoHorario.textContent =
            datosBautismo.horarioCeremonia + " hs";

    }


    // Evitar errores si el botón no existe

    if (!botonCalendario) return;


    // Mantener el calendario desactivado
    // hasta confirmar los horarios

    if (
        !datosBautismo.horarioCeremonia ||
        !datosBautismo.horarioFinCeremonia
    ) {

        botonCalendario.disabled = true;

        return;

    }


    // Activar el botón

    botonCalendario.disabled = false;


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
            "Almuerzo en familia: 13:00 hs.\n" +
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
// CONFIRMACIÓN POR WHATSAPP
// =============================

(() => {

    const numeroWhatsApp =
        datosBautismo.numeroWhatsApp;


    // Elementos del formulario

    const formulario = document.getElementById(
        "formulario-confirmacion"
    );

    const campoAcompanantes = document.getElementById(
        "campo-acompanantes"
    );

    const contenido = document.getElementById(
        "contenido-confirmacion"
    );

    const agradecimiento = document.getElementById(
        "agradecimiento"
    );

    const opcionesAsistencia = document.querySelectorAll(
        '#formulario-confirmacion input[name="asistencia"]'
    );


    // Mostrar acompañantes únicamente
    // cuando el invitado responde que sí

    opcionesAsistencia.forEach(opcion => {

        opcion.addEventListener("change", () => {

            campoAcompanantes.hidden =
                opcion.value !== "si";

        });

    });



    // =============================
    // ENVIAR FORMULARIO
    // =============================

    formulario.addEventListener("submit", function (evento) {

        // Evitar que la página vuelva al inicio

        evento.preventDefault();


        const nombre = document.getElementById(
            "nombre"
        ).value.trim();


        const opcionSeleccionada = formulario.querySelector(
            'input[name="asistencia"]:checked'
        );


        // Validar nombre

        if (!nombre) {

            document.getElementById("nombre").focus();

            return;

        }


        // Validar asistencia

        if (!opcionSeleccionada) {

            opcionesAsistencia[0].focus();

            return;

        }


        const asistencia = opcionSeleccionada.value;


        const acompanantes = asistencia === "si"
            ? Number(
                document.getElementById("acompanantes").value
            )
            : 0;


        const mensaje = document.getElementById(
            "mensaje"
        ).value.trim();



        // =============================
        // MENSAJE DE WHATSAPP
        // =============================

        let textoWhatsApp =
            "Bautismo de Benjamín\n\n";


        // Si confirma asistencia

        if (asistencia === "si") {

            textoWhatsApp +=
                "¡Hola! Soy " + nombre +
                " y confirmo mi asistencia al bautismo " +
                "del " + datosBautismo.fecha + ".\n\n";


            // Sin acompañantes

            if (acompanantes === 0) {

                textoWhatsApp +=
                    "Asistiré sin acompañantes.";


            // Con un acompañante

            } else if (acompanantes === 1) {

                textoWhatsApp +=
                    "Iré con 1 acompañante. " +
                    "Seremos 2 personas en total.";


            // Con varios acompañantes

            } else {

                textoWhatsApp +=
                    "Iré con " + acompanantes +
                    " acompañantes. Seremos " +
                    (acompanantes + 1) +
                    " personas en total.";

            }


        // Si no puede asistir

        } else {

            textoWhatsApp +=
                "¡Hola! Soy " + nombre +
                ". Lamentablemente, no podré acompañarlos " +
                "el " + datosBautismo.fecha + ".\n\n" +
                "Muchas gracias por la invitación.";

        }



        // Agregar mensaje personal

        if (mensaje !== "") {

            textoWhatsApp +=
                "\n\nMensaje para Benjamín:\n\n" +
                mensaje;

        }



        // =============================
        // ABRIR WHATSAPP
        // =============================

        const enlaceWhatsApp =
            "https://wa.me/" +
            numeroWhatsApp +
            "?text=" +
            encodeURIComponent(textoWhatsApp);


        window.open(
            enlaceWhatsApp,
            "_blank",
            "noopener,noreferrer"
        );



        // =============================
        // AGRADECIMIENTO PERSONALIZADO
        // =============================

        const primerNombre = nombre.split(/\s+/)[0];


        document.getElementById(
            "titulo-agradecimiento"
        ).textContent =
            "¡Gracias, " + primerNombre + "!";


        // Agradecimiento si asiste

        if (asistencia === "si") {

            document.getElementById(
                "texto-agradecimiento"
            ).textContent =
                "¡Qué lindo saber que voy a compartir " +
                "este día tan especial con vos!";


        // Agradecimiento si no asiste

        } else {

            document.getElementById(
                "texto-agradecimiento"
            ).textContent =
                "Aunque no puedas acompañarme, " +
                "gracias por ser parte de mi pequeña historia.";

        }



        // =============================
        // MOSTRAR AGRADECIMIENTO
        // =============================

        contenido.hidden = true;

        agradecimiento.hidden = false;


        agradecimiento.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",

            block: "center"

        });

    });



    // =============================
    // MODIFICAR LA RESPUESTA
    // =============================

    document.getElementById(
        "editar-confirmacion"
    ).addEventListener("click", () => {

        agradecimiento.hidden = true;

        contenido.hidden = false;


        contenido.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",

            block: "center"

        });

    });

})();



// =============================
// ANIMACIONES AL DESLIZAR
// =============================

(() => {

    if (!("IntersectionObserver" in window)) {

        return;

    }


    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {

        return;

    }


    const elementosAnimados = [

        // MENSAJE ESPECIAL

        [".ilustracion-mensaje", 0],
        [".mensaje-especial h2", 0.15],
        [".mensaje-especial p", 0.25],
        [".mensaje-especial .separador", 0.35],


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

                    entrada.target.classList.add(
                        "revelado"
                    );

                    observador.unobserve(
                        entrada.target
                    );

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
