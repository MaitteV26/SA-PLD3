document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('numeroInput');
    const btn = document.getElementById('calcularBtn');
    const error = document.getElementById('errorMsg');
    const resultadoDiv = document.getElementById('resultadoArea');

    btn.addEventListener('click', () => {
        const valor = input.value.trim();
        const numero = Number(valor);

        if (valor !== "" && !isNaN(numero) && numero >= 0) {
            error.classList.add('d-none');

            let factorial = 1;
            for (let i = 1; i <= numero; i++) {
                factorial *= i;
            }

            resultadoDiv.innerHTML = `El factorial de <strong>${numero}</strong> es: <br><span class="fs-2">${factorial}</span>`;
            resultadoDiv.classList.remove('d-none');
        } else {
            resultadoDiv.classList.add('d-none');
            error.classList.remove('d-none');
            input.value = '';
            input.focus();
        }
    });
});