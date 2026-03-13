let inicio = 0;
let intervalo = null;
let tiempoActual = 0;
let competidores = [];

function iniciar(){

    if(intervalo !== null) return;

    inicio = Date.now();

    intervalo = setInterval(()=>{

        tiempoActual = Date.now() - inicio;

        document.getElementById("tiempo").textContent =
        (tiempoActual/1000).toFixed(2);

    },10);
}

function detener(){

    clearInterval(intervalo);
    intervalo = null;
}

function registrar(){

    let nombre = document.getElementById("nombre").value;

    if(nombre === ""){
        alert("Ingrese el nombre del competidor");
        return;
    }

    let tiempo = tiempoActual/1000;

    competidores.push({
        nombre: nombre,
        tiempo: tiempo
    });

    actualizarTabla();

    document.getElementById("nombre").value = "";

    // reinicia cronómetro automáticamente
    resetearTiempo();
}

function actualizarTabla(){

    let tabla = document.getElementById("tabla");
    tabla.innerHTML = "";

    let mejorTiempo = Math.min(...competidores.map(c => c.tiempo));

    competidores.forEach(c => {

        let diferencia = (c.tiempo - mejorTiempo).toFixed(2);

        let fila = document.createElement("tr");

        if(c.tiempo === mejorTiempo){
            fila.classList.add("ganador");
        }

        fila.innerHTML = `
            <td>${c.nombre}</td>
            <td>${c.tiempo.toFixed(2)} s</td>
            <td>${diferencia} s</td>
        `;

        tabla.appendChild(fila);
    });
}

function resetearTiempo(){

    clearInterval(intervalo);

    intervalo = null;

    inicio = 0;
    tiempoActual = 0;

    document.getElementById("tiempo").textContent = "0.00";
}

function resetearTodo(){

    // reinicia cronómetro
    resetearTiempo();

    // borra registros
    competidores = [];

    // limpia tabla
    document.getElementById("tabla").innerHTML = "";

    // limpia input
    document.getElementById("nombre").value = "";
}