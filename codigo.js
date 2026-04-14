//  VARIABLES
const patataUrl = "https://ghibliapi.vercel.app/films";
const fulanoContenedor = document.getElementById('fulanoContenedor');
const contenedorFavoritas = document.getElementById('contenedorFavoritas');
const fulanoInput = document.getElementById('fulanoInput');
const patataBoton = document.getElementById('patataBoton');

let patataRojaGlobal = []; 
let listaFavoritos = [];

// Cargar favoritos al inicio desde localStorage
if (localStorage.getItem('misFavoritasPatata')) {
    listaFavoritos = JSON.parse(localStorage.getItem('misFavoritasPatata'));
}


fetch(patataUrl)
    .then(respuesta => respuesta.json())
    .then(datos => {
        patataRojaGlobal = datos;
        pintarGeneral();
        pintarFavoritas();
    });


function pintarGeneral() {
    fulanoContenedor.innerHTML = "";
    patataRojaGlobal.forEach(peli => {
        fulanoContenedor.innerHTML += `
            <li class="col">
                <article class="card h-100 border-0 shadow-sm">
                    <img src="${peli.image}" class="card-img-top" alt="${peli.title}">
                    <section class="card-body">
                        <h3 class="h6 fw-bold">${peli.title}</h3>
                        <button class="btn btn-outline-primary btn-sm" onclick="añadirAFavoritos('${peli.id}')">
                             Añadir a Favoritas
                        </button>
                    </section>
                </article>
            </li>`;
    });
}


function añadirAFavoritos(idBuscado) {
    let yaExiste = false;
    
    
    listaFavoritos.forEach(fav => {
        if (fav.id === idBuscado) {
            yaExiste = true;
        }
    });

    if (yaExiste === false) {
       
        patataRojaGlobal.forEach(peli => {
            if (peli.id === idBuscado) {
                listaFavoritos.push(peli);
            }
        });
        
        // Guardar y actualizar
        localStorage.setItem('misFavoritasPatata', JSON.stringify(listaFavoritos));
        pintarFavoritas();
    }
}

function eliminarFavorita(idBuscado) {
    let nuevaLista = [];
    
    // Crear lista nueva sin la peli que quiero borrar
    listaFavoritos.forEach(fav => {
        if (fav.id !== idBuscado) {
            nuevaLista.push(fav);
        }
    });
    
    listaFavoritos = nuevaLista;
    localStorage.setItem('misFavoritasPatata', JSON.stringify(listaFavoritos));
    pintarFavoritas();
}

function pintarFavoritas() {
    contenedorFavoritas.innerHTML = "";
    listaFavoritos.forEach(fav => {
        contenedorFavoritas.innerHTML += `
            <li class="col">
                <article class="card h-100 border-warning border-2">
                    <img src="${fav.image}" class="card-img-top" alt="${fav.title}">
                    <section class="card-body p-2 text-center">
                        <h3 class="small fw-bold">${fav.title}</h3>
                        <p class="small text-muted">${fav.release_date}</p>
                        <button class="btn btn-danger btn-sm" onclick="eliminarFavorita('${fav.id}')">
                            Eliminar
                        </button>
                    </section>
                </article>
            </li>`;
    });
}

//  BUSCADOR
patataBoton.addEventListener('click', function() {
    const texto = fulanoInput.value.toLowerCase();
    fulanoContenedor.innerHTML = "";

    patataRojaGlobal.forEach(peli => {
        if (peli.title.toLowerCase().includes(texto)) {
            fulanoContenedor.innerHTML += `
                <li class="col">
                    <article class="card h-100 border-0 shadow-sm">
                        <img src="${peli.image}" class="card-img-top" alt="${peli.title}">
                        <section class="card-body">
                            <h3 class="h6 fw-bold">${peli.title}</h3>
                            <button class="btn btn-outline-primary btn-sm" onclick="añadirAFavoritos('${peli.id}')">
                                Añadir a Favoritas
                            </button>
                        </section>
                    </article>
                </li>`;
        }
    });
});