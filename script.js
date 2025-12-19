const descripcion = document.getElementById('descripcion');
const copiarBtn = document.getElementById('copiarBtn');

// Botón copiar que funciona con texto e imágenes
copiarBtn.addEventListener('click', () => {
  try {
    const range = document.createRange();
    range.selectNodeContents(descripcion);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);

    const exito = document.execCommand('copy');

    if (exito) {
      alert('¡Texto e imágenes copiadas correctamente!');
    } else {
      alert('No se pudo copiar');
    }

    sel.removeAllRanges();
  } catch (err) {
    console.error(err);
    alert('Error al copiar');
  }
});
