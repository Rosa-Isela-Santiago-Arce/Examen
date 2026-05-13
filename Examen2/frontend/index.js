const URL_BACKEND = "http://localhost:3000/task";

const formularioHTML = document.getElementById("FormularioNuevo");
const inputHTML = document.getElementById("InputProducto");

function manejarEntradaDeDatos(evt){

    evt.preventDefault();

    const producto = inputHTML.value;

    if(producto === ""){
        return;
    }

    fetch(URL_BACKEND,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            descripcion: producto
        })

    })

    .then(res => res.json())

    .then(() => {

        obtenerProductos();

        inputHTML.value = "";

    })

    .catch((error)=>{
        console.error(error);
    });
}

formularioHTML.addEventListener("submit", manejarEntradaDeDatos);