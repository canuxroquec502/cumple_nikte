// ========================================
// ELEMENTOS
// ========================================

const btnComenzar = document.getElementById("btnComenzar");
const contenido = document.getElementById("contenido");

const btnSorpresa = document.getElementById("btnSorpresa");
const sorpresaMensaje = document.getElementById("sorpresaMensaje");

const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btnMusica");


// ========================================
// MARCOS DINÁMICOS EN LA GALERÍA
// ========================================

const fotos = document.querySelectorAll(".foto");

fotos.forEach((foto, index) => {

    const inclinacion = ((index % 2 === 0 ? -1 : 1) * (4 + Math.random() * 7)).toFixed(1);

    foto.style.setProperty("--tilt", `${inclinacion}deg`);

    foto.style.setProperty("--delay", `${index * 0.2}s`);

    foto.style.animationDelay = `${index * 0.2}s`;

});


// ========================================
// BOTÓN "ABRIR MI REGALO"
// ========================================

btnComenzar.addEventListener("click", function () {

    // Ocultar pantalla inicial
    document.getElementById("inicio").style.display = "none";

    // Mostrar contenido
    contenido.classList.remove("oculto");

    // Intentar iniciar música
    musica.play()
        .then(() => {

            btnMusica.textContent = "🔊";

        })
        .catch(() => {

            console.log("La reproducción automática fue bloqueada.");

        });

    // Crear confeti
    crearConfeti(100);

});


// ========================================
// BOTÓN DE SORPRESA
// ========================================

btnSorpresa.addEventListener("click", function () {

    sorpresaMensaje.classList.remove("oculto");

    crearConfeti(150);

    // Desplazar hasta la sorpresa
    sorpresaMensaje.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ========================================
// MÚSICA
// ========================================

btnMusica.addEventListener("click", function () {

    if (musica.paused) {

        musica.play();

        btnMusica.textContent = "🔊";

    } else {

        musica.pause();

        btnMusica.textContent = "🔇";

    }

});


// ========================================
// FUNCIÓN DE CONFETI
// ========================================

function crearConfeti(cantidad) {

    for (let i = 0; i < cantidad; i++) {

        const confeti = document.createElement("div");

        confeti.classList.add("confeti");

        // Posición horizontal aleatoria
        confeti.style.left =
            Math.random() * 100 + "vw";

        // Tamaño aleatorio
        const tamaño =
            Math.random() * 8 + 5;

        confeti.style.width =
            tamaño + "px";

        confeti.style.height =
            tamaño + "px";

        // Forma aleatoria
        confeti.style.borderRadius =
            Math.random() > 0.5
                ? "50%"
                : "2px";

        // Duración aleatoria
        confeti.style.animationDuration =
            Math.random() * 3 + 2 + "s";

        // Retraso aleatorio
        confeti.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(confeti);


        // Eliminar después de la animación
        setTimeout(() => {

            confeti.remove();

        }, 6000);

    }

}