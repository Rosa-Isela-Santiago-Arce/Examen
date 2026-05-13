const listaProductos = document.getElementById("listaProductos");

function obtenerProductos(){

    fetch("http://localhost:3000/task")

    .then(res => res.json())

    .then((datos)=>{

        listaProductos.innerHTML = "";

        // LISTA PREDETERMINADA
        const productosSuper = [
            { descripcion: "Pan" },
            { descripcion: "Leche" },
            { descripcion: "Huevo" },
            { descripcion: "Arroz" },
            { descripcion: "Refresco" }
        ];

        // MOSTRAR LISTA FIJA
        productosSuper.forEach((producto)=>{

            listaProductos.innerHTML += `

                <div class="producto">
                    ${producto.descripcion}
                </div>

            `;
        });

        // MOSTRAR LOS PRODUCTOS AGREGADOS
        datos.forEach((producto)=>{

            listaProductos.innerHTML += `

                <div class="producto">
                    ${producto.descripcion}
                </div>

            `;
        });

    })

    .catch((error)=>{
        console.error(error);
    });
}

obtenerProductos();