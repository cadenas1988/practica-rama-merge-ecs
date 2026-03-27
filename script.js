function agregarALaPantalla(value) {
    document.getElementById('pantalla').value += value;
  }
  
  function calcular() {
    const valorPantalla = document.getElementById('pantalla').value;
    const result = eval(valorPantalla);
    document.getElementById('pantalla').value = result;
  }
  
  function limpiarPantalla() {
    document.getElementById('pantalla').value = '';
  }
   function borrarUltimoCaracter() {
    const valorPantalla = document.getElementById('pantalla');
    valorPantalla.value = valorPantalla.value.slice(0, -1);
  }
  function deshacer() {
    const valorPantalla = document.getElementById('pantalla').value;
    document.getElementById('pantalla').value = valorPantalla.slice(0, -1);
  }