// Datos de ejemplo: pueden venir de localStorage
const estudiantes = [
  {nombre:'Juan', perfil:'autismo', tareaHecha:true},
  {nombre:'Ana', perfil:'auditiva', tareaHecha:false},
  {nombre:'Miguel', perfil:'visual', tareaHecha:true},
  {nombre:'Luis', perfil:'catico', tareaHecha:false},
  {nombre:'María', perfil:'autismo', tareaHecha:true},
  {nombre:'Carlos', perfil:'auditiva', tareaHecha:true},
  {nombre:'Sofía', perfil:'visual', tareaHecha:false},
  {nombre:'Pedro', perfil:'catico', tareaHecha:true}
];

// Actualizar totales
function actualizarTotales() {
  const total = estudiantes.length;
  const autistas = estudiantes.filter(e => e.perfil==='autismo').length;
  const auditivos = estudiantes.filter(e => e.perfil==='auditiva').length;
  const visuales = estudiantes.filter(e => e.perfil==='visual').length;
  const caticos = estudiantes.filter(e => e.perfil==='catico').length;
  const tareas = estudiantes.filter(e => e.tareaHecha).length;

  document.getElementById('totalEstudiantes').textContent = total;
  document.getElementById('totalAutistas').textContent = autistas;
  document.getElementById('totalAuditivos').textContent = auditivos;
  document.getElementById('totalVisuales').textContent = visuales;
  document.getElementById('totalCaticos').textContent = caticos;
  document.getElementById('totalTareas').textContent = tareas;
}

// Graficas
function generarGraficas() {
  const perfilCtx = document.getElementById('perfilChart').getContext('2d');
  const tareasCtx = document.getElementById('tareasChart').getContext('2d');

  const perfilData = {
    labels: ['Autistas','Auditivos','Visuales','Caticos'],
    datasets:[{
      label:'Estudiantes por perfil',
      data:[
        estudiantes.filter(e => e.perfil==='autismo').length,
        estudiantes.filter(e => e.perfil==='auditiva').length,
        estudiantes.filter(e => e.perfil==='visual').length,
        estudiantes.filter(e => e.perfil==='catico').length
      ],
      backgroundColor:['#6366f1','#f59e0b','#10b981','#ec4899']
    }]
  };

  new Chart(perfilCtx,{type:'pie', data:perfilData, options:{responsive:true, plugins:{legend:{position:'bottom'}}}});

  const tareasData = {
    labels:['Tareas hechas','Tareas pendientes'],
    datasets:[{
      label:'Progreso de tareas',
      data:[estudiantes.filter(e=>e.tareaHecha).length, estudiantes.filter(e=>!e.tareaHecha).length],
      backgroundColor:['#4f46e5','#d1d5db']
    }]
  };

  new Chart(tareasCtx,{type:'doughnut', data:tareasData, options:{responsive:true, plugins:{legend:{position:'bottom'}}}});
}

// Inicializar
document.addEventListener('DOMContentLoaded', ()=>{
  actualizarTotales();
  generarGraficas();
});
