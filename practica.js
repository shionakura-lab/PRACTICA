
// Alerta al enviar el formulario
document.getElementById('form-contacto').addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado a Sana Tentación. Nos comunicaremos contigo pronto.`);
    this.reset();
});
