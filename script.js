// Esta es la URL exacta que muestra tu Scalar
const API_URL = "https://webapi5214.azurewebsites.net/api/pacientesAldana";
// Función para cambiar entre pestañas (Requerimiento 71)
function navegar(seccion) {
    document.getElementById('vista-ver').style.display = seccion === 'ver' ? 'block' : 'none';
    document.getElementById('vista-registro').style.display = seccion === 'registro' ? 'block' : 'none';
    if (seccion === 'ver') cargarPacientes();
}

// Consumir API - Listar Pacientes (Requerimiento 72, 73, 74)
async function cargarPacientes() {
    const contenedor = document.getElementById('contenedor-pacientes');
    try {
        const respuesta = await fetch(API_URL);
        const pacientes = await respuesta.json();
        
        contenedor.innerHTML = ""; // Limpiar mensaje de carga

        pacientes.forEach(p => {
    // Usamos p.nivelGravedad porque así aparece en tu JSON de Scalar
    const claseUrgente = p.nivelGravedad === 5 ? 'gravedad-5' : '';
    
    contenedor.innerHTML += `
        <div class="card ${claseUrgente}">
            <h4>Paciente: ${p.pacienteId}</h4> 
            <p><strong>Médico:</strong> ${p.medicoResponsable}</p>
            <p><strong>Estado:</strong> ${p.estado}</p>
            <p><strong>Gravedad:</strong> ${p.nivelGravedad}</p>
        </div>
    `;
});  
  } catch (error) {
        contenedor.innerHTML = "<p>Error al conectar con la API de Azure.</p>";
    }
}
// Consumir API - Registrar (Requerimiento 75, 76, 78)
document.getElementById('form-registro').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Mapeo exacto según tus datos de Scalar 
    const nuevoPaciente = {
        pacienteId: "", // Se envía vacío porque la API lo genera [cite: 77]
        nivelGravedad: parseInt(document.getElementById('gravedad').value),
        estado: "En espera", // Valor por defecto según tu captura
        medicoResponsable: document.getElementById('carnet').value 
        // Nota: Asegúrate si tu API requiere 'nombreCompleto' y 'sintomas' 
        // o si solo usa los campos que mostraste en Scalar
    };

    try {
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoPaciente)
        });

        // Validaciones de negocio requeridas [cite: 95]
        if (respuesta.status === 401) {
            alert("❌ Acceso Denegado: El carnet del médico no es válido.");
        } else if (respuesta.status === 400) {
             console.log(respuesta);
            alert("⚠️ Error: Capacidad del hospital llena o datos incorrectos.");
        } else if (respuesta.ok) {
            alert("✅ Paciente registrado exitosamente.");
            document.getElementById('form-registro').reset();
            navegar('ver');
        }
    } catch (error) {
        alert("Error crítico de conexión con Azure.");
    }
});
// Carga inicial
window.onload = cargarPacientes;