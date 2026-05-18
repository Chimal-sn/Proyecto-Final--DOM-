function ponerComentario() {
    let obtenerComentario = document.getElementById("comentario").value;

    if (obtenerComentario.trim() === "") {
        return;
    }

    let divComentario = document.createElement("div");
    divComentario.className = "comentario";

    const fecha = new Date();

    const hoy = fecha.toLocaleDateString("es-AR") + " - " + fecha.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    let crearComentario = document.createElement("p");
    crearComentario.textContent = hoy + " : " + obtenerComentario

    divComentario.appendChild(crearComentario);
    document.getElementById("comentario_lista").appendChild(divComentario);

    document.getElementById("comentario").value = "";
}

function borrarComentario() {
    document.getElementById("comentario_lista").innerHTML = "";
}