// TABLA
const tabla = document.querySelector("#tablaInventario tbody");

// BOTON
const btnGuardar = document.getElementById("btnGuardar");

// INPUT BUSCAR
const buscar = document.getElementById("buscar");


let productos = JSON.parse(localStorage.getItem("productos")) || [];


let editando = false;
let indiceEditar = null;

mostrarProductos();


btnGuardar.addEventListener("click", guardarProducto);

// EVENTO BUSCADOR
buscar.addEventListener("keyup", buscarProducto);

// FUNCION GUARDAR
function guardarProducto(){

    let producto = document.getElementById("producto").value;
    let categoria = document.getElementById("categoria").value;
    let precio = document.getElementById("precio").value;
    let cantidad = document.getElementById("cantidad").value;
    let movimiento = document.getElementById("movimiento").value;

    // VALIDAR
    if(
        producto === "" ||
        categoria === "" ||
        precio === "" ||
        cantidad === ""
    ){
        alert("Complete todos los campos");
        return;
    }

    // STOCK
    let stock = parseInt(cantidad);

    if(movimiento === "Salida"){
        stock = stock * -1;
    }

    // OBJETO
    let nuevoProducto = {

        producto,
        categoria,
        precio,
        stock,
        movimiento

    };

    // EDITAR
    if(editando){

        productos[indiceEditar] = nuevoProducto;

        editando = false;
        indiceEditar = null;

        btnGuardar.textContent = "Guardar Producto";

    }else{

        productos.push(nuevoProducto);

    }

    // GUARDAR
    localStorage.setItem(
        "productos",
        JSON.stringify(productos)
    );

    // MOSTRAR
    mostrarProductos();

    // LIMPIAR
    limpiarFormulario();

}

// MOSTRAR PRODUCTOS
function mostrarProductos(){

    tabla.innerHTML = "";

    productos.forEach((producto, index) => {

        tabla.innerHTML += `
        
            <tr>

                <td>${producto.producto}</td>

                <td>${producto.categoria}</td>

                <td>$ ${producto.precio}</td>

                <td>${producto.stock}</td>

                <td>${producto.movimiento}</td>

                <td>

                    <button 
                        class="editar"
                        onclick="editarProducto(${index})"
                    >
                        Editar
                    </button>

                    <button 
                        class="eliminar"
                        onclick="eliminarProducto(${index})"
                    >
                        Eliminar
                    </button>

                </td>

            </tr>

        `;

    });

}

// ELIMINAR
function eliminarProducto(index){

    productos.splice(index, 1);

    localStorage.setItem(
        "productos",
        JSON.stringify(productos)
    );

    mostrarProductos();

}

// EDITAR
function editarProducto(index){

    let producto = productos[index];

    document.getElementById("producto").value =
    producto.producto;

    document.getElementById("categoria").value =
    producto.categoria;

    document.getElementById("precio").value =
    producto.precio;

    document.getElementById("cantidad").value =
    Math.abs(producto.stock);

    document.getElementById("movimiento").value =
    producto.movimiento;

    editando = true;

    indiceEditar = index;

    btnGuardar.textContent = "Actualizar Producto";

}

// BUSCAR
function buscarProducto(){

    let texto = buscar.value.toLowerCase();

    let filas = tabla.querySelectorAll("tr");

    filas.forEach(fila => {

        let producto = fila.children[0]
        .textContent
        .toLowerCase();

        if(producto.includes(texto)){

            fila.style.display = "";

        }else{

            fila.style.display = "none";

        }

    });

}

// LIMPIAR
function limpiarFormulario(){

    document.getElementById("producto").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("cantidad").value = "";

}