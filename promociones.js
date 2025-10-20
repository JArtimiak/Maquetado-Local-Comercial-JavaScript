document.addEventListener('DOMContentLoaded', () => {
    const calcularBtn = document.getElementById('calcular-btn');

    // --- REFERENCIAS A ELEMENTOS DEL DOM ---
    const productoItems = document.querySelectorAll('.producto-item');
    const subtotalElem = document.getElementById('subtotal');
    const descuentoElem = document.getElementById('descuento');
    const totalFinalElem = document.getElementById('total-final');

    // --- FUNCIÓN PRINCIPAL DE CÁLCULO ---
    function calcularPromociones() {
        let subtotal = 0;
        let productosSeleccionados = [];

        // 1. Recopilar datos de los productos y calcular subtotal
        productoItems.forEach((item, index) => {
            const precio = parseFloat(item.dataset.price);
            const cantidadInput = item.querySelector(`#cantidad-${index + 1}`);
            const cantidad = parseInt(cantidadInput.value, 10);

            if (cantidad > 0) {
                subtotal += precio * cantidad;
                for (let i = 0; i < cantidad; i++) {
                    productosSeleccionados.push(precio);
                }
            }
        });

        // 2. Obtener la promoción seleccionada
        const promoSeleccionada = document.querySelector('input[name="promocion"]:checked').value;

        // 3. Calcular el descuento según la promoción
        let descuento = 0;
        productosSeleccionados.sort((a, b) => a - b); // Ordenar de menor a mayor precio

        switch (promoSeleccionada) {
            case 'bogo50':
                // 50% OFF en el segundo de menor valor (si hay al menos 2 productos)
                if (productosSeleccionados.length >= 2) {
                    // El descuento se aplica sobre el segundo producto más barato.
                    // Como la lista está ordenada, es el segundo elemento.
                    descuento = productosSeleccionados[0] * 0.5;
                }
                break;

            case '3x2':
                // 3x2: se bonifica el de menor valor por cada 3 productos
                if (productosSeleccionados.length >= 3) {
                    const cantidadDeBonificaciones = Math.floor(productosSeleccionados.length / 3);
                    // Bonificar el/los producto/s de menor valor
                    for(let i = 0; i < cantidadDeBonificaciones; i++) {
                        descuento += productosSeleccionados[i];
                    }
                }
                break;

            case 'dto10':
                // 10% OFF en compras superiores a $30.000
                if (subtotal > 30000) {
                    descuento = subtotal * 0.10;
                }
                break;
            
            case 'none':
            default:
                descuento = 0;
                break;
        }

        // 4. Calcular el total final
        const totalFinal = subtotal - descuento;

        // 5. Mostrar los resultados en la página
        const formatoMoneda = (valor) => {
            return valor.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
        };

        subtotalElem.textContent = formatoMoneda(subtotal);
        descuentoElem.textContent = formatoMoneda(descuento > 0 ? -descuento : 0);
        totalFinalElem.textContent = formatoMoneda(totalFinal);
    }

    // --- EVENT LISTENER ---
    if (calcularBtn) {
        calcularBtn.addEventListener('click', calcularPromociones);
    }
});
