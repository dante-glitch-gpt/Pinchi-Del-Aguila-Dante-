function enviarFormulario() {
  let resumen = document.getElementById("resumen").value.trim();
  let apPaterno = document.getElementById("apPaterno").value.trim();
  let apMaterno = document.getElementById("apMaterno").value.trim();
  let nombres = document.getElementById("nombres").value.trim();
  let dni = document.getElementById("dni").value.trim();
  let correo = document.getElementById("correo").value.trim();
  let ciudad = document.getElementById("ciudad").value.trim();
  let distrito = document.getElementById("distrito").value.trim();
  let fundamentacion = document.getElementById("fundamentacion").value.trim();

  // Validaciones
  if (!resumen || !apPaterno || !nombres || !dni || !correo) {
    alert("⚠️ Por favor complete los campos obligatorios.");
    return;
  }

  if (dni.length !== 8 || isNaN(dni)) {
    alert("⚠️ El DNI debe tener 8 dígitos numéricos.");
    return;
  }

  // Mostrar datos registrados
  let resultadoDiv = document.getElementById("resultado");
  resultadoDiv.style.display = "block";
  resultadoDiv.innerHTML = `
    <h3>✅ Datos registrados:</h3>
    <p><strong>Resumen:</strong> ${resumen}</p>
    <p><strong>Solicitante:</strong> ${apPaterno} ${apMaterno}, ${nombres}</p>
    <p><strong>DNI:</strong> ${dni}</p>
    <p><strong>Correo:</strong> ${correo}</p>
    <p><strong>Ciudad:</strong> ${ciudad}</p>
    <p><strong>Distrito:</strong> ${distrito}</p>
    <p><strong>Fundamentación:</strong> ${fundamentacion}</p>
  `;

  // Reiniciar formulario
  document.querySelectorAll("input, textarea").forEach(el => el.value = "");
}