// Esperar a que el usuario haga clic en el botón
document.getElementById("calcularBtn").addEventListener("click", function() {
  const form = document.getElementById("indicadoresForm");
  const data = new FormData(form);

  let total = 0;
  let cumplidos = 0;
  const tbody = document.querySelector("#tablaResumen tbody");
  tbody.innerHTML = ""; // limpiar tabla antes de llenar

  // Recorremos cada indicador
  let i = 1;
  for (let [key, value] of data.entries()) {
    total++;
    let estado = value === "1" ? "Cumplido ✅" : "No cumplido ❌";
    if (value === "1") cumplidos++;

    // Agregar fila a la tabla
    const row = document.createElement("tr");
    row.innerHTML = `<td>Indicador ${i}</td><td>${estado}</td>`;
    tbody.appendChild(row);

    i++;
  }

  // Calcular porcentaje
  let porcentaje = Math.round((cumplidos / total) * 100);
  document.getElementById("porcentaje").textContent =
    `Cumplimiento total: ${porcentaje}%`;

  // Semáforo
  const semaforo = document.getElementById("semaforo");
  if (porcentaje < 40) {
    semaforo.style.backgroundColor = "red";
  } else if (porcentaje < 70) {
    semaforo.style.backgroundColor = "orange";
  } else {
    semaforo.style.backgroundColor = "green";
  }
});
