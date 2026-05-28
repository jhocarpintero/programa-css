const tabla = document.getElementById("tablaProductos");

const btnAgregar = document.getElementById("btnAgregar");

const buscar = document.getElementById("buscar");

let productos = JSON.parse(localStorage.getItem("productos")) || [];

let editando = false;
let indiceEditar = null;

mostrarProductos();

btnAgregar.addEventListener("click", agregarProducto);

buscar.addEventListener("keyup", buscarProducto);

// AGREGAR PRODUCTO

function agregarProducto(){

    let producto = document.getElementById("producto").value;

    let categoria = document.getElementById("categoria").value;

    let precio = document.getElementById("precio").value;

    let stock = document.getElementById("stock").value;

    if(
        producto === "" ||
        categoria === "" ||
        precio === "" ||
        stock === ""
    ){
        alert("Complete todos los campos");
        return;
    }

    let nuevoProducto = {

        producto,
        categoria,
        precio,
        stock

    };

    // EDITAR

    if(editando){

        productos[indiceEditar] = nuevoProducto;

        editando = false;

        indiceEditar = null;

        btnAgregar.textContent = "Agregar Producto";

    }else{

        productos.push(nuevoProducto);

    }

    localStorage.setItem(
        "productos",
        JSON.stringify(productos)
    );

    mostrarProductos();

    limpiarCampos();

}

// MOSTRAR

function mostrarProductos(){

    tabla.innerHTML = "";

    productos.forEach((producto, index) => {

        tabla.innerHTML += `

            <tr>

                <td>${producto.producto}</td>

                <td>${producto.categoria}</td>

                <td>$ ${producto.precio}</td>

                <td>${producto.stock}</td>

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

    document.getElementById("stock").value =
    producto.stock;

    editando = true;

    indiceEditar = index;

    btnAgregar.textContent = "Actualizar";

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

function limpiarCampos(){

    document.getElementById("producto").value = "";

    document.getElementById("categoria").value = "";

    document.getElementById("precio").value = "";

    document.getElementById("stock").value = "";

}