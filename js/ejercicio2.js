document.addEventListener("DOMContentLoaded", () => {
    const btnCalcular = document.getElementById("btn-calcular");
    
    btnCalcular.addEventListener("click", () => {
        // 1. Obtener los valores numéricos ingresados por el usuario
        const numeroInput = document.getElementById("numero-entrada").value.trim();
        const baseOrigen = parseInt(document.getElementById("base-origen").value);
        const baseDestino = parseInt(document.getElementById("base-destino").value);
        const cajaResultado = document.getElementById("resultado-caja");

        // 2. Validar que los campos no estén vacíos
        if (numeroInput === "" || isNaN(baseOrigen) || isNaN(baseDestino)) {
            cajaResultado.textContent = "Completa los campos";
            cajaResultado.style.color = "red";
            return;
        }

        // 3. Validar el rango de bases permitido nativamente por JavaScript (Bases de 2 a 36)
        if (baseOrigen < 2 || baseOrigen > 36 || baseDestino < 2 || baseDestino > 36) {
            cajaResultado.textContent = "Bases deben ser entre 2 y 36";
            cajaResultado.style.color = "red";
            return;
        }

        try {
            // 4. Interpretar el número ingresado según la base origen que escribió el usuario
            const numeroDecimal = parseInt(numeroInput, baseOrigen);

            // Verificar si el número ingresado contiene dígitos válidos para esa base
            // Por ejemplo: si escribe el número '9' en base origen '2', dará error
            if (isNaN(numeroDecimal)) {
                throw new Error();
            }

            // 5. Convertir ese número decimal a la base destino ingresada por el usuario
            let resultadoFinal = numeroDecimal.toString(baseDestino);

            // Convertir letras a mayúsculas por si la base destino genera letras (ej. hexadecimal)
            resultadoFinal = resultadoFinal.toUpperCase();

            // 6. Mostrar el resultado en la barra verde
            cajaResultado.textContent = resultadoFinal;
            cajaResultado.style.color = "#ffffff"; 

        } catch (error) {
            cajaResultado.textContent = "¡Número no válido para la base!";
            cajaResultado.style.color = "red";
        }
    });
});