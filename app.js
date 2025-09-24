// Array para almacenar los nombres
let amigos = [];

// Función para agregar amigos
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if(nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre); // agrega al array
    input.value = "";    // limpia el campo de texto

    mostrarLista();      // actualiza la lista en pantalla
}

// Función para mostrar la lista de amigos
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpia la lista antes de volver a pintarla

    for(let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// Función para sortear un amigo al azar
function sortearAmigo() {
    if(amigos.length === 0) {
        alert("No hay amigos en la lista para sortear.");
        return;
    }

    // Elegir un índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostrar el resultado en pantalla
    let resultado = document.getElementById("resultado");
    resultado.textContent = "🎉 El amigo secreto es: " + amigoSorteado;
}

