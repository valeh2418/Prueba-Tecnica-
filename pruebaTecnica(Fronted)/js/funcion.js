document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registroForm");
    const paisSelect = document.getElementById("pais");
    const CiudadSelect = document.getElementById("ciudad")
    const departamentoSelect = document.getElementById("departamento");

    const departamentosPorPais = {
        "Colombia": ["Antioquia", "Cundinamarca", "Valle del Cauca", "Atlántico", "Santander"],
        "Perú": ["Lima", "Cusco", "Arequipa"],
        "panama": ["Distrito Capital", "Zulia", "Lara", "Miranda", "Anzoátegui"],
        "Costa Rica": ["San José", "Alajuela", "Cartago", "Heredia", "Puntarenas"]
    };
    const ciudadesPorDepartamento = {
        "Antioquia": ["Medellín", "Envigado", "Bello"],
        "Cundinamarca": ["Bogotá", "Soacha", "Chía"],
        "Valle del Cauca": ["Cali", "Palmira", "Buenaventura"],
        "Atlántico": ["Barranquilla", "Soledad"],
        "Santander": ["Bucaramanga", "Floridablanca"],

        "Lima": ["Lima", "Callao"],
        "Cusco": ["Cusco", "Machu Picchu"],
        "Arequipa": ["Arequipa", "Camaná"],

        "Distrito Capital": ["Ciudad de Panamá"],
        "Zulia": ["Maracaibo"],
        "Lara": ["Barquisimeto"],
        "Miranda": ["Los Teques"],
        "Anzoátegui": ["Barcelona"],

        "San José": ["San José", "Escazú"],
        "Alajuela": ["Alajuela", "Grecia"],
        "Cartago": ["Cartago", "Paraíso"],
        "Heredia": ["Heredia"],
        "Puntarenas": ["Puntarenas"]
    };

    paisSelect.addEventListener("change", function () {
        const paisSeleccionado = this.value;
        departamentoSelect.innerHTML = '<option value="">Seleccione...</option>';

        if (departamentosPorPais[paisSeleccionado]) {
            departamentosPorPais[paisSeleccionado].forEach(dep => {
                const option = document.createElement("option");
                option.value = dep;
                option.textContent = dep;
                departamentoSelect.appendChild(option);
            });
        }
    });
   
    departamentoSelect.addEventListener("change", function () {
    const departamentoSeleccionado = this.value;
    CiudadSelect.innerHTML = '<option value="">Seleccione una ciudad</option>';

    if (ciudadesPorDepartamento[departamentoSeleccionado]) {
        ciudadesPorDepartamento[departamentoSeleccionado].forEach(ciudad => {
            const option = document.createElement("option");
            option.value = ciudad;
            option.textContent = ciudad;
            CiudadSelect.appendChild(option);
        });
    }
})
    
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let valido = true;
        Swal.fire({
        title: "¡Registro completado!",
        text: "Tu formulario se ha enviado correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar"
    });



        let numeroId = document.getElementById("numId");
        if (!/^\d{6,12}$/.test(numeroId.value)) {
            mostrarError(numeroId, "El número debe tener entre 6 y 12 dígitos.");
            valido = false;
        } else {
            mostrarOk(numeroId);
        }

        
        let nombres = document.getElementById("nombres");
        if (!/^[a-zA-Z\s]{2,30}$/.test(nombres.value)) {
            mostrarError(nombres, "Solo letras, entre 2 y 30 caracteres.");
            valido = false;
        } else {
            mostrarOk(nombres);
        }

        
        let apellidos = document.getElementById("apellidos");
        if (!/^[a-zA-Z\s]{2,30}$/.test(apellidos.value)) {
            mostrarError(apellidos, "Solo letras, entre 2 y 30 caracteres.");
            valido = false;
        } else {
            mostrarOk(apellidos);
        }

        
        let fecha = document.getElementById("fechaNac");
        if (fecha.value === "") {
            mostrarError(fecha, "Debe ingresar la fecha.");
            valido = false;
        } else {
            let nacimiento = new Date(fecha.value);
            let hoy = new Date();
            let edad = hoy.getFullYear() - nacimiento.getFullYear();
            if (edad < 18) {
                mostrarError(fecha, "Debes ser mayor de 18 años.");
                valido = false;
            } else {
                mostrarOk(fecha);
            }
        }

        
        let direccion = document.getElementById("direccion");
        if (direccion.value.length < 5) {
            mostrarError(direccion, "Dirección demasiado corta.");
            valido = false;
        } else {
            mostrarOk(direccion);
        }

        
        let selects = ["tipoId", "ciudad", "departamento", "pais", "marca"];
        selects.forEach(function (id) {
            let campo = document.getElementById(id);
            if (campo.value === "") {
                mostrarError(campo, "Debe seleccionar una opción.");
                valido = false;
            } else {
                mostrarOk(campo);
            }
        });

        
    });
    function mostrarError(input, mensaje) {
        let span = input.nextElementSibling;
        if (!span || !span.classList.contains("mensaje-error")) {
            span = document.createElement("span");
            span.classList.add("mensaje-error");
            input.insertAdjacentElement("afterend", span);
        }
        span.textContent = mensaje;
        span.style.color = "red";
    }

    function mostrarOk(input) {
        let span = input.nextElementSibling;
        if (!span || !span.classList.contains("mensaje-error")) {
            span = document.createElement("span");
            span.classList.add("mensaje-error");
            input.insertAdjacentElement("afterend", span);
        }
        span.textContent = " Correcto";
        span.style.color = "green";
    }

});