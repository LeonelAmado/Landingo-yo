document.addEventListener("DOMContentLoaded", () => {
  // --- Elementos de Navegación y Layout ---
  const navItems = document.querySelectorAll(".nav-item");
  const adminSections = document.querySelectorAll(".admin-section");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const sidebar = document.getElementById("sidebar");

  // Función para mostrar la sección activa y ocultar las demás
  const showSection = (sectionId) => {
    adminSections.forEach((section) => {
      // Solo ocultamos las que no tienen la clase 'hidden' y no son la activa
      if (!section.classList.contains("hidden") && section.id !== sectionId) {
        section.classList.remove("active");
      }
    });
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
      activeSection.classList.add("active");
      // Desplazar al inicio de la sección para evitar scroll residual
      activeSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Manejar clics en los ítems de navegación (solo el de Asistencia estará activo inicialmente)
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault(); // Previene el salto por defecto del ancla

      // Solo si el item no está "hidden"
      if (!item.classList.contains("hidden")) {
        const sectionId = item.dataset.section;

        // Remover 'active' de todos los nav-items y añadirlo al actual
        navItems.forEach((nav) => nav.classList.remove("active"));
        item.classList.add("active");

        showSection(sectionId);

        // Cerrar el menú mobile si está abierto
        if (window.innerWidth <= 768) {
          sidebar.classList.remove("active");
        }
      }
    });
  });

  // Manejar el toggle del menú mobile
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });
  }

  // Inicializar la primera sección visible al cargar la página
  const initialActiveNavItem = document.querySelector(
    ".nav-item.active:not(.hidden)"
  );
  if (initialActiveNavItem) {
    showSection(initialActiveNavItem.dataset.section);
  } else {
    // En caso de que por algún error, ninguna sección esté activa o visible al inicio
    // Podríamos forzar la visualización de la primera sección no oculta
    const firstVisibleSection = document.querySelector(
      ".admin-section:not(.hidden)"
    );
    if (firstVisibleSection) {
      firstVisibleSection.classList.add("active");
      const correspondingNavItem = document.querySelector(
        `.nav-item[data-section="${firstVisibleSection.id}"]`
      );
      if (correspondingNavItem) {
        correspondingNavItem.classList.add("active");
      }
    }
  }

  // --- Funciones para manejar LocalStorage ---
  // Guarda datos en LocalStorage
  const saveData = (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error("Error al guardar en LocalStorage:", e);
    }
  };

  // Carga datos de LocalStorage
  const loadData = (key, defaultValue) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.error("Error al cargar de LocalStorage:", e);
      return defaultValue;
    }
  };

  // --- Datos Globales para la Aplicación (se cargarán desde LocalStorage o se inicializarán) ---
  // Empleados y sus tarifas
  let empleados = loadData("empleados", [
    { id: "Personal 1", nombre: "Personal 1", tarifaHora: 4375 },
    { id: "Personal 2", nombre: "Personal 2", tarifaHora: 3125 },
  ]);
  saveData("empleados", empleados); // Guarda la data por si es la primera vez

  // Porcentajes de comisiones y bonos
  let configComisiones = loadData("configComisiones", {
    comisionVenta: 0.08, // 8%
    bonoEntrega: 0.02, // 2%
  });
  saveData("configComisiones", configComisiones);

  // Costos Fijos Mensuales (inicialmente vacíos, se cargarán en la sección de configuración)
  let costosFijosMensuales = loadData("costosFijosMensuales", {
    alquiler: 0,
    servicios: 0,
    impuestos: 0,
    otrosFijos: 0,
    total: 0, // Se calculará dinámicamente
  });
  saveData("costosFijosMensuales", costosFijosMensuales);

  // Horas productivas mensuales para prorrateo (calculado: (30-4-2)*8 = 192)
  const horasProductivasMensuales = 192; // Calculo: (30 días - 4 domingos - 2 sábados) * 8 hs = 192 hs
  saveData("horasProductivasMensuales", horasProductivasMensuales);

  // Listas Maestras de Materiales (precios pueden ser 0, se llenarán con precios promedio/ejemplo o se cargarán por UI)
  let materialesMaestros = loadData("materialesMaestros", [
    // Melaminas
    {
      id: "fibroplus3mmB",
      nombre: "Fibroplus 3mm blanco",
      precioBase: 0,
      unidad: "m2",
    },
    {
      id: "mdf12mmB",
      nombre: "Melamina MDF 12mm blanca",
      precioBase: 0,
      unidad: "m2",
    },
    {
      id: "mdf15mmB",
      nombre: "Melamina MDF 15mm blanca",
      precioBase: 0,
      unidad: "m2",
    },
    {
      id: "mdf18mmB",
      nombre: "Melamina MDF 18mm blanca",
      precioBase: 0,
      unidad: "m2",
    },
    {
      id: "mdf18mmC",
      nombre: "Melamina MDF 18mm color",
      precioBase: 0,
      unidad: "m2",
    },
    {
      id: "mdfCrudo15mm",
      nombre: "MDF crudo 15mm",
      precioBase: 0,
      unidad: "m2",
    },
    // Cantos
    {
      id: "cantoB22mm",
      nombre: "Canto blanco 22mm",
      precioBase: 0,
      unidad: "metro",
    },
    {
      id: "cantoC22mm",
      nombre: "Canto color 22mm",
      precioBase: 0,
      unidad: "metro",
    },
    // Herrajes - Tornillos
    {
      id: "tornillo15mm",
      nombre: "Tornillo 15mm",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "tornillo32mm",
      nombre: "Tornillo 32mm",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "tornillo44mm",
      nombre: "Tornillo 44mm",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "tornillo72mm",
      nombre: "Tornillo 72mm",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "tirafondos10mm",
      nombre: "Tirafondos 10mm",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "tarugos8mm",
      nombre: "Tarugos 8mm",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "tarugos12mm",
      nombre: "Tarugos 12mm",
      precioBase: 0,
      unidad: "unidad",
    },
    // Herrajes - Bisagras (combinaciones)
    {
      id: "bisagraC0Comun",
      nombre: "Bisagra Cazoleta 35mm Codo 0 Común",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica: "Puertas con bisagras comunes.",
    },
    {
      id: "bisagraC0Suave",
      nombre: "Bisagra Cazoleta 35mm Codo 0 Cierre Suave",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica:
        "Puertas con cierre suave para proteger el mueble de golpes.",
    },
    {
      id: "bisagraC0Push",
      nombre: "Bisagra Cazoleta 35mm Codo 0 Push Open",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica:
        "Puertas con sistema Push Open (apertura al presionar).",
    },
    {
      id: "bisagraC9Comun",
      nombre: "Bisagra Cazoleta 35mm Codo 9 Común",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica: "Puertas con bisagras comunes (mayor solape).",
    },
    {
      id: "bisagraC9Suave",
      nombre: "Bisagra Cazoleta 35mm Codo 9 Cierre Suave",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica:
        "Puertas con cierre suave (mayor solape) para proteger el mueble de golpes.",
    },
    {
      id: "bisagraC9Push",
      nombre: "Bisagra Cazoleta 35mm Codo 9 Push Open",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica:
        "Puertas con sistema Push Open (mayor solape).",
    },
    {
      id: "bisagraC18Comun",
      nombre: "Bisagra Cazoleta 35mm Codo 18 Común",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica:
        "Puertas con bisagras comunes (solape completo).",
    },
    {
      id: "bisagraC18Suave",
      nombre: "Bisagra Cazoleta 35mm Codo 18 Cierre Suave",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica:
        "Puertas con cierre suave (solape completo) para proteger el mueble de golpes.",
    },
    {
      id: "bisagraC18Push",
      nombre: "Bisagra Cazoleta 35mm Codo 18 Push Open",
      precioBase: 0,
      unidad: "unidad",
      descripcionCaracteristica:
        "Puertas con sistema Push Open (solape completo).",
    },
    // Herrajes - Guías Telescópicas
    {
      id: "guiaTelescopicaS300",
      nombre: "Guía Telescópica Suave 300mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica: "Cajones con guías telescópicas suaves.",
    },
    {
      id: "guiaTelescopicaS350",
      nombre: "Guía Telescópica Suave 350mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica: "Cajones con guías telescópicas suaves.",
    },
    {
      id: "guiaTelescopicaS400",
      nombre: "Guía Telescópica Suave 400mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica: "Cajones con guías telescópicas suaves.",
    },
    {
      id: "guiaTelescopicaS450",
      nombre: "Guía Telescópica Suave 450mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica: "Cajones con guías telescópicas suaves.",
    },
    {
      id: "guiaTelescopicaS500",
      nombre: "Guía Telescópica Suave 500mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica: "Cajones con guías telescópicas suaves.",
    },
    {
      id: "guiaTelescopicaS550",
      nombre: "Guía Telescópica Suave 550mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica: "Cajones con guías telescópicas suaves.",
    },
    {
      id: "guiaTelescopicaCS300",
      nombre: "Guía Telescópica Cierre Suave 300mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías de cierre suave para un deslizamiento silencioso.",
    },
    {
      id: "guiaTelescopicaCS350",
      nombre: "Guía Telescópica Cierre Suave 350mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías de cierre suave para un deslizamiento silencioso.",
    },
    {
      id: "guiaTelescopicaCS400",
      nombre: "Guía Telescópica Cierre Suave 400mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías de cierre suave para un deslizamiento silencioso.",
    },
    {
      id: "guiaTelescopicaCS450",
      nombre: "Guía Telescópica Cierre Suave 450mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías de cierre suave para un deslizamiento silencioso.",
    },
    {
      id: "guiaTelescopicaCS500",
      nombre: "Guía Telescópica Cierre Suave 500mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías de cierre suave para un deslizamiento silencioso.",
    },
    {
      id: "guiaTelescopicaCS550",
      nombre: "Guía Telescópica Cierre Suave 550mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías de cierre suave para un deslizamiento silencioso.",
    },
    {
      id: "guiaTelescopicaR300",
      nombre: "Guía Telescópica Reforzada 300mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías telescópicas reforzadas para mayor capacidad de carga.",
    },
    {
      id: "guiaTelescopicaR350",
      nombre: "Guía Telescópica Reforzada 350mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías telescópicas reforzadas para mayor capacidad de carga.",
    },
    {
      id: "guiaTelescopicaR400",
      nombre: "Guía Telescópica Reforzada 400mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías telescópicas reforzadas para mayor capacidad de carga.",
    },
    {
      id: "guiaTelescopicaR450",
      nombre: "Guía Telescópica Reforzada 450mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías telescópicas reforzadas para mayor capacidad de carga.",
    },
    {
      id: "guiaTelescopicaR500",
      nombre: "Guía Telescópica Reforzada 500mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías telescópicas reforzadas para mayor capacidad de carga.",
    },
    {
      id: "guiaTelescopicaR550",
      nombre: "Guía Telescópica Reforzada 550mm",
      precioBase: 0,
      unidad: "par",
      descripcionCaracteristica:
        "Cajones con guías telescópicas reforzadas para mayor capacidad de carga.",
    },
    // Kit Puertas Placar Corredizas
    {
      id: "kitPlacar2m",
      nombre: "Kit Puertas Placar Corredizas 2m",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "kitPlacar3m",
      nombre: "Kit Puertas Placar Corredizas 3m",
      precioBase: 0,
      unidad: "unidad",
    },
    {
      id: "kitPlacar4m",
      nombre: "Kit Puertas Placar Corredizas 4m",
      precioBase: 0,
      unidad: "unidad",
    },
    // Otros
    { id: "vidrioM2", nombre: "Vidrio x m2", precioBase: 0, unidad: "m2" },
    { id: "espejoM2", nombre: "Espejo x m2", precioBase: 0, unidad: "m2" },
  ]);
  saveData("materialesMaestros", materialesMaestros);

  // --- Módulo: Gestión de Asistencia de Empleados ---
  const asistenciaFechaInput = document.getElementById("asistenciaFecha");
  const asistenciaEmpleadoSelect =
    document.getElementById("asistenciaEmpleado");
  const asistenciaHoraEntradaInput = document.getElementById(
    "asistenciaHoraEntrada"
  );
  const asistenciaHoraSalidaInput = document.getElementById(
    "asistenciaHoraSalida"
  );
  const asistenciaEstadoSelect = document.getElementById("asistenciaEstado");
  const asistenciaComentariosInput = document.getElementById(
    "asistenciaComentarios"
  );
  const guardarAsistenciaBtn = document.getElementById("guardarAsistenciaBtn");
  const asistenciaTablaBody = document.getElementById("asistenciaTablaBody");

  const resumenSemanalEmpleadoSelect = document.getElementById(
    "resumenSemanalEmpleado"
  );
  const resumenSemanalFechaInicioInput = document.getElementById(
    "resumenSemanalFechaInicio"
  );
  const calcularSalarioSemanalBtn = document.getElementById(
    "calcularSalarioSemanalBtn"
  );
  const resumenSalarioDiv = document.getElementById("resumenSalario");

  let asistencias = loadData("asistencias", []); // Cargar asistencias existentes

  // Cargar empleados en los selects de asistencia y resumen
  const loadEmpleadosToSelects = () => {
    asistenciaEmpleadoSelect.innerHTML =
      '<option value="">Seleccione Empleado</option>';
    resumenSemanalEmpleadoSelect.innerHTML =
      '<option value="">Seleccione Empleado</option>';
    [
      { id: "Personal 1", nombre: "Personal 1" },
      { id: "Personal 2", nombre: "Personal 2" },
    ].forEach((emp) => {
      const option1 = document.createElement("option");
      option1.value = emp.id;
      option1.textContent = emp.nombre;
      asistenciaEmpleadoSelect.appendChild(option1);

      const option2 = document.createElement("option");
      option2.value = emp.id;
      option2.textContent = emp.nombre;
      resumenSemanalEmpleadoSelect.appendChild(option2);
    });
  };
  loadEmpleadosToSelects(); // Ejecutar al cargar la página

  // Función para calcular horas trabajadas
  const calculateHours = (entrada, salida) => {
    if (!entrada || !salida) return 0;

    const [hE, mE] = entrada.split(":").map(Number);
    const [hS, mS] = salida.split(":").map(Number);

    const totalMinutesE = hE * 60 + mE;
    let totalMinutesS = hS * 60 + mS;

    if (totalMinutesS < totalMinutesE) {
      // Si la salida es al día siguiente (ej. 23:00 a 01:00), asumimos un día de 24 horas para el cálculo
      totalMinutesS += 24 * 60;
    }

    return (totalMinutesS - totalMinutesE) / 60; // Horas exactas para el cálculo
  };

  // Renderizar la tabla de asistencias
  const renderAsistenciasTable = () => {
    asistenciaTablaBody.innerHTML = "";
    // Ordenar por fecha descendente y luego por hora de entrada
    asistencias.sort((a, b) => {
      const dateA = new Date(a.fecha + "T" + a.horaEntrada);
      const dateB = new Date(b.fecha + "T" + b.horaEntrada);
      return dateB - dateA; // Orden descendente
    });

    asistencias.forEach((asistencia, index) => {
      const row = asistenciaTablaBody.insertRow();
      row.insertCell().textContent = asistencia.fecha;
      row.insertCell().textContent =
        empleados.find((emp) => emp.id === asistencia.empleadoId)?.nombre ||
        "N/A";
      row.insertCell().textContent = asistencia.horaEntrada;
      row.insertCell().textContent = asistencia.horaSalida;
      row.insertCell().textContent = asistencia.horasTrabajadas.toFixed(2); // Mostrar con 2 decimales
      row.insertCell().textContent = asistencia.estado;
      row.insertCell().textContent = asistencia.comentarios;

      const actionsCell = row.insertCell();
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Eliminar";
      deleteBtn.classList.add("btn-delete");
      deleteBtn.onclick = () => {
        if (confirm("¿Estás seguro de eliminar esta asistencia?")) {
          // Para eliminar, filtramos por el ID único asignado (Date.now())
          asistencias = asistencias.filter((item) => item.id !== asistencia.id);
          saveData("asistencias", asistencias);
          renderAsistenciasTable();
          alert("Asistencia eliminada.");
        }
      };
      actionsCell.appendChild(deleteBtn);
    });
  };

  // Listener para guardar asistencia
  if (guardarAsistenciaBtn) {
    guardarAsistenciaBtn.addEventListener("click", () => {
      const fecha = asistenciaFechaInput.value;
      const empleadoId = asistenciaEmpleadoSelect.value;
      const horaEntrada = asistenciaHoraEntradaInput.value;
      const horaSalida = asistenciaHoraSalidaInput.value;
      const estado = asistenciaEstadoSelect.value;
      const comentarios = asistenciaComentariosInput.value;

      if (!fecha || !empleadoId || !estado) {
        alert(
          "Por favor, completa al menos la fecha, el empleado y el estado."
        );
        return;
      }

      let horasTrabajadas = 0;
      if (estado === "Presente" || estado === "Demora") {
        if (!horaEntrada || !horaSalida) {
          alert(
            'Para los estados "Presente" o "Demora", las horas de entrada y salida son obligatorias.'
          );
          return;
        }
        horasTrabajadas = calculateHours(horaEntrada, horaSalida);
        if (horasTrabajadas <= 0) {
          alert(
            "Las horas de salida deben ser posteriores a las de entrada para calcular horas trabajadas positivas."
          );
          return;
        }
      } else {
        // Si el estado es "Ausente"
        horasTrabajadas = 0; // Fuerza 0 horas trabajadas para ausente
      }

      const nuevaAsistencia = {
        id: Date.now(), // ID único para cada asistencia
        fecha,
        empleadoId,
        horaEntrada: horaEntrada || "", // Guardamos vacíos si no se usan
        horaSalida: horaSalida || "", // Guardamos vacíos si no se usan
        horasTrabajadas: parseFloat(horasTrabajadas),
        estado,
        comentarios,
      };

      asistencias.push(nuevaAsistencia);
      saveData("asistencias", asistencias);
      renderAsistenciasTable();

      // Limpiar formulario
      asistenciaFechaInput.value = "";
      asistenciaEmpleadoSelect.value = "";
      asistenciaHoraEntradaInput.value = "";
      asistenciaHoraSalidaInput.value = "";
      asistenciaEstadoSelect.value = "Presente";
      asistenciaComentariosInput.value = "";
      alert("Asistencia guardada correctamente!");
    });
  }

  // Listener para calcular salario semanal
  if (calcularSalarioSemanalBtn) {
    calcularSalarioSemanalBtn.addEventListener("click", () => {
      const empleadoId = resumenSemanalEmpleadoSelect.value;
      const fechaInicioStr = resumenSemanalFechaInicioInput.value;

      if (!empleadoId || !fechaInicioStr) {
        alert(
          "Por favor, selecciona un empleado y una fecha de inicio de semana."
        );
        resumenSalarioDiv.style.display = "none";
        return;
      }

      const empleado = empleados.find((emp) => emp.id === empleadoId);
      if (!empleado) {
        resumenSalarioDiv.innerHTML =
          '<p style="color: red;">Error: Empleado no encontrado.</p>';
        resumenSalarioDiv.style.display = "block";
        return;
      }

      // Convertir la fecha de inicio a un objeto Date (como UTC para evitar problemas de zona horaria)
      const fechaInicio = new Date(fechaInicioStr + "T00:00:00Z");
      // Asegurar que sea el Lunes de esa semana
      const dayOfWeek = fechaInicio.getUTCDay(); // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
      const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Si es domingo (0), restar 6 para el lunes anterior, si no, restar (día-1)
      fechaInicio.setUTCDate(fechaInicio.getUTCDate() - diffToMonday);

      const fechaFin = new Date(fechaInicio);
      fechaFin.setUTCDate(fechaFin.getUTCDate() + 6); // Lunes + 6 días = Domingo de la misma semana

      let totalHorasSemana = 0;
      asistencias.forEach((asistencia) => {
        const asistenciaDate = new Date(asistencia.fecha + "T00:00:00Z"); // Fecha de asistencia a UTC
        if (
          asistencia.empleadoId === empleadoId &&
          asistenciaDate >= fechaInicio &&
          asistenciaDate <= fechaFin
        ) {
          totalHorasSemana += asistencia.horasTrabajadas;
        }
      });

      const salarioSemanal = totalHorasSemana * empleado.tarifaHora;

      resumenSalarioDiv.innerHTML = `
                <p><strong>Resumen Semanal para ${empleado.nombre}:</strong></p>
                <p>Desde: ${fechaInicio.toLocaleDateString("es-AR", {
                  timeZone: "UTC",
                })}</p>
                <p>Hasta: ${fechaFin.toLocaleDateString("es-AR", {
                  timeZone: "UTC",
                })}</p>
                <p>Horas Totales Trabajadas: <strong>${totalHorasSemana.toFixed(
                  2
                )} horas</strong></p>
                <p>Salario Semanal Estimado: <strong>$${salarioSemanal.toLocaleString(
                  "es-AR",
                  { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                )}</strong></p>
            `;
      resumenSalarioDiv.style.display = "block";
    });
  }

  // Cargar la tabla de asistencias al inicio
  renderAsistenciasTable();
  // --- Módulo: Administración de Proyectos y Pagos de Clientes ---
  const proyectoClienteInput = document.getElementById("proyectoCliente");
  const proyectoMuebleInput = document.getElementById("proyectoMueble");
  const proyectoFechaEntregaInput = document.getElementById(
    "proyectoFechaEntrega"
  );
  const proyectoPrecioTotalInput = document.getElementById(
    "proyectoPrecioTotal"
  );
  const proyectoSeñaInput = document.getElementById("proyectoSeña");
  const proyectoMontoPagadoInput = document.getElementById(
    "proyectoMontoPagado"
  );
  const proyectoVendedorSelect = document.getElementById("proyectoVendedor");
  const proyectoEstadoEntregaSelect = document.getElementById(
    "proyectoEstadoEntrega"
  );
  const guardarProyectoBtn = document.getElementById("guardarProyectoBtn");
  const proyectosTablaBody = document.getElementById("proyectosTablaBody");

  let proyectos = loadData("proyectos", []);

  // Cargar empleados en el select de vendedor para proyectos
  const loadEmpleadosToProyectoVendedor = () => {
    proyectoVendedorSelect.innerHTML =
      '<option value="">Seleccione Vendedor</option>';
    [
      { id: "Personal 1", nombre: "Personal 1" },
      { id: "Personal 2", nombre: "Personal 2" },
    ].forEach((emp) => {
      const option = document.createElement("option");
      option.value = emp.id;
      option.textContent = emp.nombre;
      proyectoVendedorSelect.appendChild(option);
    });
  };
  loadEmpleadosToProyectoVendedor(); // Ejecutar al cargar la página

  // Función para renderizar la tabla de proyectos
  const renderProyectosTable = () => {
    proyectosTablaBody.innerHTML = "";
    // Ordenar por fecha de entrega más cercana primero
    proyectos.sort(
      (a, b) => new Date(a.fechaEntrega) - new Date(b.fechaEntrega)
    );

    proyectos.forEach((proyecto) => {
      const row = proyectosTablaBody.insertRow();
      const vendedorNombre =
        empleados.find((emp) => emp.id === proyecto.vendedorId)?.nombre ||
        "N/A";
      const montoPagadoTotal =
        parseFloat(proyecto.seña) + parseFloat(proyecto.montoPagadoAdicional);
      const montoAdeudado = proyecto.precioTotal - montoPagadoTotal;

      // Calcular comisiones y bonos
      const comisionVentaCalculada =
        proyecto.precioTotal * configComisiones.comisionVenta;
      const bonoEntregaCalculado =
        proyecto.estadoEntrega === "Entregado"
          ? proyecto.precioTotal * configComisiones.bonoEntrega
          : 0;

      row.insertCell().textContent = proyecto.cliente;
      row.insertCell().textContent = proyecto.mueble;
      row.insertCell().textContent = proyecto.fechaEntrega;
      row.insertCell().textContent = `$${proyecto.precioTotal.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${montoPagadoTotal.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${montoAdeudado.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
      row.insertCell().textContent = vendedorNombre;
      row.insertCell().textContent = `$${comisionVentaCalculada.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = proyecto.estadoEntrega;
      row.insertCell().textContent = `$${bonoEntregaCalculado.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;

      const actionsCell = row.insertCell();

      // Botón para actualizar pago
      const updatePaymentBtn = document.createElement("button");
      updatePaymentBtn.textContent = "Actualizar Pago";
      updatePaymentBtn.classList.add("btn-secondary"); // Usar un estilo secundario
      updatePaymentBtn.onclick = () => {
        const newPayment = prompt(
          "Ingrese el nuevo monto pagado adicional para este proyecto (actual: $" +
            proyecto.montoPagadoAdicional +
            "):"
        );
        if (
          newPayment !== null &&
          !isNaN(newPayment) &&
          parseFloat(newPayment) >= 0
        ) {
          proyecto.montoPagadoAdicional = parseFloat(newPayment);
          saveData("proyectos", proyectos);
          renderProyectosTable(); // Re-renderizar para actualizar el monto
          alert("Pago actualizado correctamente.");
        } else if (newPayment !== null) {
          alert("Monto inválido. Por favor, ingrese un número positivo.");
        }
      };
      actionsCell.appendChild(updatePaymentBtn);

      // Botón para cambiar estado de entrega
      const toggleDeliveryBtn = document.createElement("button");
      toggleDeliveryBtn.textContent =
        proyecto.estadoEntrega === "Pendiente"
          ? "Marcar Entregado"
          : "Marcar Pendiente";
      toggleDeliveryBtn.classList.add("btn-secondary");
      toggleDeliveryBtn.style.marginLeft = "5px"; // Espacio entre botones
      toggleDeliveryBtn.onclick = () => {
        proyecto.estadoEntrega =
          proyecto.estadoEntrega === "Pendiente" ? "Entregado" : "Pendiente";
        saveData("proyectos", proyectos);
        renderProyectosTable();
        alert("Estado de entrega actualizado.");
      };
      actionsCell.appendChild(toggleDeliveryBtn);

      // Botón para eliminar proyecto
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Eliminar";
      deleteBtn.classList.add("btn-delete");
      deleteBtn.style.marginLeft = "5px"; // Espacio entre botones
      deleteBtn.onclick = () => {
        if (
          confirm(
            "¿Estás seguro de eliminar este proyecto? Esta acción es irreversible."
          )
        ) {
          proyectos = proyectos.filter((p) => p.id !== proyecto.id);
          saveData("proyectos", proyectos);
          renderProyectosTable();
          alert("Proyecto eliminado.");
        }
      };
      actionsCell.appendChild(deleteBtn);
    });
  };

  // Listener para guardar nuevo proyecto
  if (guardarProyectoBtn) {
    guardarProyectoBtn.addEventListener("click", () => {
      const cliente = proyectoClienteInput.value.trim();
      const mueble = proyectoMuebleInput.value.trim();
      const fechaEntrega = proyectoFechaEntregaInput.value;
      const precioTotal = parseFloat(proyectoPrecioTotalInput.value);
      const seña = parseFloat(proyectoSeñaInput.value);
      const montoPagadoAdicional = parseFloat(proyectoMontoPagadoInput.value);
      const vendedorId = proyectoVendedorSelect.value;
      const estadoEntrega = proyectoEstadoEntregaSelect.value;

      if (
        !cliente ||
        !mueble ||
        !fechaEntrega ||
        isNaN(precioTotal) ||
        isNaN(seña) ||
        isNaN(montoPagadoAdicional) ||
        !vendedorId
      ) {
        alert(
          "Por favor, completa todos los campos obligatorios (Cliente, Proyecto, Fecha, Precio Total, Seña, Vendedor) con valores válidos."
        );
        return;
      }
      if (precioTotal <= 0) {
        alert("El Precio Total debe ser mayor que cero.");
        return;
      }
      if (seña + montoPagadoAdicional > precioTotal) {
        alert(
          "La suma de la Seña y el Monto Pagado Adicional no puede exceder el Precio Total."
        );
        return;
      }

      const nuevoProyecto = {
        id: Date.now(), // ID único
        cliente,
        mueble,
        fechaEntrega,
        precioTotal,
        seña,
        montoPagadoAdicional,
        vendedorId,
        estadoEntrega,
      };

      proyectos.push(nuevoProyecto);
      saveData("proyectos", proyectos);
      renderProyectosTable();

      // Limpiar formulario
      proyectoClienteInput.value = "";
      proyectoMuebleInput.value = "";
      proyectoFechaEntregaInput.value = "";
      proyectoPrecioTotalInput.value = "";
      proyectoSeñaInput.value = "0";
      proyectoMontoPagadoInput.value = "0";
      proyectoVendedorSelect.value = "";
      proyectoEstadoEntregaSelect.value = "Pendiente";

      alert("Proyecto guardado correctamente!");
    });
  }
  // --- Módulo: Configuración de Costos Fijos Mensuales ---
  const costoFijoAlquilerInput = document.getElementById("costoFijoAlquiler");
  const costoFijoServiciosInput = document.getElementById("costoFijoServicios");
  const costoFijoImpuestosInput = document.getElementById("costoFijoImpuestos");
  const costoFijoOtrosInput = document.getElementById("costoFijoOtros");
  const guardarCostosFijosBtn = document.getElementById(
    "guardarCostosFijosBtn"
  );
  const totalCostosFijosDiv = document.getElementById("totalCostosFijos");

  // Cargar los costos fijos guardados al iniciar
  const loadCostosFijos = () => {
    costoFijoAlquilerInput.value = costosFijosMensuales.alquiler;
    costoFijoServiciosInput.value = costosFijosMensuales.servicios;
    costoFijoImpuestosInput.value = costosFijosMensuales.impuestos;
    costoFijoOtrosInput.value = costosFijosMensuales.otrosFijos;
    updateTotalCostosFijosDisplay();
  };

  // Función para actualizar la visualización del total de costos fijos
  const updateTotalCostosFijosDisplay = () => {
    const total =
      parseFloat(costosFijosMensuales.alquiler) +
      parseFloat(costosFijosMensuales.servicios) +
      parseFloat(costosFijosMensuales.impuestos) +
      parseFloat(costosFijosMensuales.otrosFijos);
    costosFijosMensuales.total = total; // Actualizar el total en el objeto
    saveData("costosFijosMensuales", costosFijosMensuales); // Guardar el objeto actualizado

    const costoPorHora =
      horasProductivasMensuales > 0 ? total / horasProductivasMensuales : 0;

    totalCostosFijosDiv.innerHTML = `
            <p>Total de Costos Fijos Mensuales: <strong>$${total.toLocaleString(
              "es-AR",
              { minimumFractionDigits: 2, maximumFractionDigits: 2 }
            )}</strong></p>
            <p>Costo Fijo Prorrateado por Hora Productiva (basado en ${horasProductivasMensuales} hs/mes): <strong>$${costoPorHora.toLocaleString(
      "es-AR",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    )}</strong></p>
        `;
    totalCostosFijosDiv.style.display = "block";
  };

  // Listener para guardar costos fijos
  if (guardarCostosFijosBtn) {
    guardarCostosFijosBtn.addEventListener("click", () => {
      costosFijosMensuales.alquiler =
        parseFloat(costoFijoAlquilerInput.value) || 0;
      costosFijosMensuales.servicios =
        parseFloat(costoFijoServiciosInput.value) || 0;
      costosFijosMensuales.impuestos =
        parseFloat(costoFijoImpuestosInput.value) || 0;
      costosFijosMensuales.otrosFijos =
        parseFloat(costoFijoOtrosInput.value) || 0;

      updateTotalCostosFijosDisplay();
      alert("Costos Fijos guardados y actualizados correctamente!");
    });
  }
  // --- Módulo: Administración de Costos y Presupuestos ---
  const presupuestoNombreProyectoInput = document.getElementById(
    "presupuestoNombreProyecto"
  );
  const materialesContainer = document.getElementById("materialesContainer");
  const addMaterialBtn = document.getElementById("addMaterialBtn");
  const manoObraManualInput = document.getElementById("manoObraManual");
  const gastosEnvioInput = document.getElementById("gastosEnvio");
  const otrosGastosPresupuestoInput = document.getElementById(
    "otrosGastosPresupuesto"
  );
  const calcularPresupuestoBtn = document.getElementById(
    "calcularPresupuestoBtn"
  );
  const presupuestoResultDiv = document.getElementById("presupuestoResult");
  const guardarPresupuestoBtn = document.getElementById(
    "guardarPresupuestoBtn"
  );
  const presupuestosTablaBody = document.getElementById(
    "presupuestosTablaBody"
  );

  let presupuestos = loadData("presupuestos", []);

  // Función para crear un nuevo item de material en el formulario
  const createMaterialInputRow = () => {
    const materialItemDiv = document.createElement("div");
    materialItemDiv.classList.add("material-item");

    const select = document.createElement("select");
    select.classList.add("form-control", "material-select");
    select.innerHTML = '<option value="">Seleccione Material/Herraje</option>';
    materialesMaestros.forEach((mat) => {
      const option = document.createElement("option");
      option.value = mat.id;
      option.textContent = mat.nombre;
      select.appendChild(option);
    });

    const quantityInput = document.createElement("input");
    quantityInput.type = "number";
    quantityInput.classList.add("form-control", "material-cantidad");
    quantityInput.min = "0";
    quantityInput.step = "0.01";
    quantityInput.placeholder = "Cantidad";
    quantityInput.value = "0";

    const unitDisplay = document.createElement("span");
    unitDisplay.classList.add("material-unidad-display");

    const priceDisplay = document.createElement("span");
    priceDisplay.classList.add("material-precio-display");
    priceDisplay.style.fontWeight = "bold";
    priceDisplay.textContent = "$0.00";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.classList.add("btn-delete", "remove-material-btn");
    removeButton.textContent = "X";
    removeButton.style.display = "none"; // Oculto por defecto, visible si hay más de uno

    // Event listener para actualizar unidad y precio base al seleccionar material
    select.addEventListener("change", () => {
      const selectedMaterial = materialesMaestros.find(
        (mat) => mat.id === select.value
      );
      if (selectedMaterial) {
        unitDisplay.textContent = selectedMaterial.unidad
          ? `(${selectedMaterial.unidad})`
          : "";
        priceDisplay.textContent = `$${selectedMaterial.precioBase.toLocaleString(
          "es-AR",
          { minimumFractionDigits: 2, maximumFractionDigits: 2 }
        )}`;
      } else {
        unitDisplay.textContent = "";
        priceDisplay.textContent = "$0.00";
      }
    });

    // Event listener para mostrar/ocultar botón de eliminar
    if (materialesContainer.children.length > 0) {
      removeButton.style.display = "inline-block";
    }
    removeButton.addEventListener("click", () => {
      materialItemDiv.remove();
      // Asegurarse de que al menos un botón 'X' sea visible si quedan > 1
      const remainingRemoveBtns = materialesContainer.querySelectorAll(
        ".remove-material-btn"
      );
      if (remainingRemoveBtns.length === 1) {
        remainingRemoveBtns[0].style.display = "none";
      }
    });

    materialItemDiv.appendChild(select);
    materialItemDiv.appendChild(quantityInput);
    materialItemDiv.appendChild(unitDisplay);
    materialItemDiv.appendChild(priceDisplay);
    materialItemDiv.appendChild(removeButton);

    materialesContainer.appendChild(materialItemDiv);

    // Asegurarse de que todos los botones 'X' sean visibles si hay más de 1 material
    const allRemoveBtns = materialesContainer.querySelectorAll(
      ".remove-material-btn"
    );
    if (allRemoveBtns.length > 1) {
      allRemoveBtns.forEach((btn) => (btn.style.display = "inline-block"));
    }
  };

  // Añadir el primer item de material al cargar
  createMaterialInputRow();

  // Listener para añadir más materiales
  if (addMaterialBtn) {
    addMaterialBtn.addEventListener("click", createMaterialInputRow);
  }

  // Función para calcular el presupuesto
  const calculatePresupuesto = () => {
    const nombreProyecto = presupuestoNombreProyectoInput.value.trim();
    if (!nombreProyecto) {
      alert("Por favor, ingresa un nombre para el mueble/proyecto.");
      return null;
    }

    let totalCostoMateriales = 0;
    const materialesSeleccionados = [];
    const materialItems =
      materialesContainer.querySelectorAll(".material-item");

    materialItems.forEach((item) => {
      const select = item.querySelector(".material-select");
      const quantityInput = item.querySelector(".material-cantidad");

      const materialId = select.value;
      const cantidad = parseFloat(quantityInput.value);

      if (materialId && !isNaN(cantidad) && cantidad > 0) {
        const selectedMaterial = materialesMaestros.find(
          (mat) => mat.id === materialId
        );
        if (selectedMaterial) {
          const costoMaterial = selectedMaterial.precioBase * cantidad;
          totalCostoMateriales += costoMaterial;
          materialesSeleccionados.push({
            id: materialId,
            nombre: selectedMaterial.nombre,
            cantidad: cantidad,
            unidad: selectedMaterial.unidad,
            precioBase: selectedMaterial.precioBase,
            costoTotal: costoMaterial,
            descripcionCaracteristica:
              selectedMaterial.descripcionCaracteristica || "",
          });
        }
      }
    });

    const manoObraManual = parseFloat(manoObraManualInput.value) || 0;
    const gastosEnvio = parseFloat(gastosEnvioInput.value) || 0;
    const otrosGastosPresupuesto =
      parseFloat(otrosGastosPresupuestoInput.value) || 0;

    // Calcular Costo Fijo Prorrateado por Hora Productiva (usando el total mensual cargado en la otra sección)
    const totalCostosFijosMensuales = costosFijosMensuales.total || 0;
    const costoFijoProrrateadoPorHora =
      horasProductivasMensuales > 0
        ? totalCostosFijosMensuales / horasProductivasMensuales
        : 0;

    // Para simplificar, asumiremos un costo fijo prorrateado por proyecto.
    // Podríamos pedir las horas estimadas de este proyecto, pero para un campo de mano de obra manual,
    // una forma de prorratear sería un valor fijo por proyecto o en base a un porcentaje del costo directo.
    // Por ahora, para mantenerlo sencillo y alineado con tu petición de un campo manual de MO,
    // vamos a hacer un prorrateo por una "unidad de proyecto" o un porcentaje del costo directo.
    // Si no especificamos horas de proyecto, una alternativa es decir que un proyecto promedio usa,
    // por ejemplo, 10 horas de costos fijos prorrateados. O un porcentaje del costo de mano de obra.
    // Propuesta: prorratear en base a un número fijo de horas productivas que se asignan a "un proyecto".
    // O más fácil: podríamos considerar que el costo fijo prorrateado es un porcentaje del costo directo total.
    // O más sencillo aún: preguntar cuantas horas estimas que durará este proyecto.
    // Por el momento, para no añadir otro campo, vamos a prorratearlo en base a un porcentaje de los costos directos
    // o asumamos que un "proyecto típico" tiene un costo fijo asignado.

    // OPCION 1 (Más flexible): Preguntar cuantas horas de trabajo (mano de obra) se estiman para este proyecto
    // y prorratear los costos fijos en base a esas horas.
    // Pero ya tenemos un campo de mano de obra MANUAL. Este campo manual no implica horas.
    // Entonces, propongo que el costo fijo prorrateado sea un porcentaje del costo directo total
    // O un valor fijo para cada proyecto, si no definimos una complejidad por horas.

    // Vamos con la opción de un "overhead" fijo por proyecto o una estimación por hora.
    // Para que se relacione con las "horas productivas mensuales",
    // lo más sensato sería que el usuario ingrese una "estimación de horas para este proyecto".
    // O, simplemente, usamos una aproximación: Costo Fijo Prorrateado por Proyecto
    // = Costo Fijo por Hora * (Horas de Mano de Obra Estimadas para este Proyecto)
    // Pero como es MANO DE OBRA MANUAL, no tenemos las "horas estimadas".

    // SOLUCIÓN TEMPORAL: Asumiremos un factor de prorrateo simple para los costos fijos en un presupuesto.
    // Ejemplo: 20% del costo total de mano de obra manual (como un estimado de overhead por proyecto).
    // Si no, la única manera es añadir un campo "Horas estimadas para este proyecto"
    // para multiplicar por `costoFijoProrrateadoPorHora`.

    // Dada tu preferencia de "campo manual" para la mano de obra, no hay horas.
    // Por ahora, para el Costo Fijo Prorrateado en el presupuesto, lo dejaremos como un porcentaje
    // fijo de la suma de materiales + mano de obra manual + envío + otros gastos.
    // Esto es un enfoque común cuando no hay estimación de horas detallada por proyecto.

    // Retomando lo que hablamos: "Costos Fijos Prorrateados: Basado en Costos Fijos Mensuales (cargados por ti en otra sección) divididos por 192 horas productivas al mes."
    // Esto nos da un COSTO POR HORA PRODUCTIVA.
    // Para usarlo en un PRESUPUESTO por proyecto, necesitamos saber CUANTAS HORAS productivas se usarán en ESE proyecto.
    // Ya que la mano de obra es MANUAL, no hay un número de horas implícito.

    // Opción más lógica: Agregar un campo de "Horas Estimadas de Producción para este Proyecto" en el formulario de Presupuestos.
    // Sin embargo, si quieres mantener la "mano de obra" manual sin implicar horas,
    // la alternativa sería que el costo fijo prorrateado sea simplemente un porcentaje del subtotal.

    // CONSULTA CLAVE: ¿Cómo quieres que se prorrateen los Costos Fijos Mensuales en el Presupuesto, si la "Mano de Obra" es un valor manual y no un número de horas?
    // 1. Añadimos un campo "Horas Estimadas de Producción para este Proyecto" para multiplicarlo por el Costo Fijo Prorrateado por Hora. (Recomendado para precisión).
    // 2. Usamos un porcentaje fijo sobre el subtotal de materiales + mano de obra + envío. (Más simple si no quieres estimar horas por proyecto).
    // 3. Lo dejamos en 0 por ahora y lo definimos más adelante.

    // **Para no pausar el progreso, implementaremos una SOLUCIÓN INTERMEDIA que se alinea con la idea de prorrateo:**
    // **Consideraremos que el campo manual de "Mano de Obra" IMPLICA UN NÚMERO DE HORAS equivalentes, usando la tarifa horaria más alta de los empleados (ej. Personal 1).**
    // Así, $ManoObraManual / $TarifaPersonal 1 nos da las horas estimadas para este presupuesto, que luego multiplicaremos por el Costo Fijo Prorrateado por Hora.

    const tarifaBaseParaHorasEstimadas =
      empleados.find((emp) => emp.id === "Personal 1")?.tarifaHora || 4375; // Usamos la tarifa de Personal 1 como base
    const horasEstimadasPorProyecto =
      manoObraManual > 0 ? manoObraManual / tarifaBaseParaHorasEstimadas : 0;
    const costoFijoProrrateadoProyecto =
      costoFijoProrrateadoPorHora * horasEstimadasPorProyecto;
    // Fin de la solución intermedia. Esto asume que tu "mano de obra manual" de alguna manera refleja una cantidad de trabajo/horas.

    const totalCostosDirectos =
      totalCostoMateriales +
      manoObraManual +
      gastosEnvio +
      otrosGastosPresupuesto;
    const subtotalAntesMargenComision =
      totalCostosDirectos + costoFijoProrrateadoProyecto;

    // La comisión se calcula sobre el precio final, que es el Costo Neto + Comisión.
    // Si PrecioFinal = CostoNeto + (ComisionVenta * PrecioFinal)
    // PrecioFinal - (ComisionVenta * PrecioFinal) = CostoNeto
    // PrecioFinal * (1 - ComisionVenta) = CostoNeto
    // PrecioFinal = CostoNeto / (1 - ComisionVenta)

    const costoNetoProyecto = subtotalAntesMargenComision; // Aquí el Costo Neto es el subtotal antes de la comisión

    const precioVentaSugerido =
      costoNetoProyecto / (1 - configComisiones.comisionVenta);
    const comisionVentaCalculada =
      precioVentaSugerido * configComisiones.comisionVenta;

    const presupuestoCalculado = {
      id: Date.now(),
      nombreProyecto,
      fecha: new Date().toISOString().slice(0, 10), // Fecha actual
      materiales: materialesSeleccionados,
      totalCostoMateriales,
      manoObraManual,
      gastosEnvio,
      otrosGastosPresupuesto,
      costoFijoProrrateadoProyecto,
      costoNetoProyecto, // Es el subtotal antes de la comisión
      comisionVentaCalculada,
      precioVentaSugerido, // Este es el precio final que incluye la comisión.
    };

    // Mostrar resultados
    presupuestoResultDiv.innerHTML = `
            <p>Costo Total de Materiales: <strong>$${totalCostoMateriales.toLocaleString(
              "es-AR",
              { minimumFractionDigits: 2, maximumFractionDigits: 2 }
            )}</strong></p>
            <p>Mano de Obra (Manual): <strong>$${manoObraManual.toLocaleString(
              "es-AR",
              { minimumFractionDigits: 2, maximumFractionDigits: 2 }
            )}</strong></p>
            <p>Gastos de Envío: <strong>$${gastosEnvio.toLocaleString("es-AR", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}</strong></p>
            <p>Otros Gastos Específicos del Proyecto: <strong>$${otrosGastosPresupuesto.toLocaleString(
              "es-AR",
              { minimumFractionDigits: 2, maximumFractionDigits: 2 }
            )}</strong></p>
            <p>Costo Fijo Prorrateado por Proyecto (${horasEstimadasPorProyecto.toFixed(
              2
            )} hs estimadas): <strong>$${costoFijoProrrateadoProyecto.toLocaleString(
      "es-AR",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    )}</strong></p>
            <p>Total Costos Directos (Materiales + Mano de Obra Manual + Envío + Otros Gastos Proy.): <strong>$${totalCostosDirectos.toLocaleString(
              "es-AR",
              { minimumFractionDigits: 2, maximumFractionDigits: 2 }
            )}</strong></p>
            <p>Costo Neto del Proyecto (Directos + Costo Fijo Prorrateado): <strong>$${costoNetoProyecto.toLocaleString(
              "es-AR",
              { minimumFractionDigits: 2, maximumFractionDigits: 2 }
            )}</strong></p>
            <hr>
            <p>Comisión de Venta (${(
              configComisiones.comisionVenta * 100
            ).toFixed(0)}%): <strong>$${comisionVentaCalculada.toLocaleString(
      "es-AR",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    )}</strong></p>
            <p><strong>PRECIO DE VENTA SUGERIDO: <span style="font-size: 1.2em; color: var(--secondary-color);">$${precioVentaSugerido.toLocaleString(
              "es-AR",
              { minimumFractionDigits: 2, maximumFractionDigits: 2 }
            )}</span></strong></p>
            <hr>
            <button id="guardarPresupuestoBtn" class="btn-primary" style="background-color: var(--success-color);">Guardar Presupuesto</button>
        `;
    presupuestoResultDiv.style.display = "block";

    // Re-asignar el listener al botón de guardar presupuesto porque se recrea el HTML
    const newGuardarPresupuestoBtn = presupuestoResultDiv.querySelector(
      "#guardarPresupuestoBtn"
    );
    if (newGuardarPresupuestoBtn) {
      newGuardarPresupuestoBtn.onclick = () => {
        presupuestos.push(presupuestoCalculado);
        saveData("presupuestos", presupuestos);
        renderPresupuestosTable();
        alert("Presupuesto guardado en el historial!");
        // Opcional: limpiar el formulario después de guardar
        // clearPresupuestoForm();
      };
    }

    return presupuestoCalculado;
  };

  // Listener para calcular presupuesto
  if (calcularPresupuestoBtn) {
    calcularPresupuestoBtn.addEventListener("click", calculatePresupuesto);
  }

  // Renderizar la tabla de historial de presupuestos
  const renderPresupuestosTable = () => {
    presupuestosTablaBody.innerHTML = "";
    presupuestos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha)); // Ordenar por fecha descendente

    presupuestos.forEach((pres) => {
      const row = presupuestosTablaBody.insertRow();
      row.insertCell().textContent = pres.nombreProyecto;
      row.insertCell().textContent = pres.fecha;
      row.insertCell().textContent = `$${pres.totalCostoMateriales.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${pres.manoObraManual.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${pres.gastosEnvio.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${pres.otrosGastosPresupuesto.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${pres.costoFijoProrrateadoProyecto.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${pres.costoNetoProyecto.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${pres.comisionVentaCalculada.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${pres.precioVentaSugerido.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;

      const actionsCell = row.insertCell();
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Eliminar";
      deleteBtn.classList.add("btn-delete");
      deleteBtn.onclick = () => {
        if (confirm("¿Estás seguro de eliminar este presupuesto?")) {
          presupuestos = presupuestos.filter((p) => p.id !== pres.id);
          saveData("presupuestos", presupuestos);
          renderPresupuestosTable();
          alert("Presupuesto eliminado.");
        }
      };
      actionsCell.appendChild(deleteBtn);
    });
  };
  // --- Módulo: Lista de Materiales por Comprar ---
  const materialProyectoAsociadoSelect = document.getElementById(
    "materialProyectoAsociado"
  );
  const materialSeleccionarSelect = document.getElementById(
    "materialSeleccionar"
  );
  const materialCantidadInput = document.getElementById("materialCantidad");
  const materialUnidadDisplay = document.getElementById(
    "materialUnidadDisplay"
  );
  const materialProveedorInput = document.getElementById("materialProveedor");
  const materialPrecioCompraInput = document.getElementById(
    "materialPrecioCompra"
  );
  const materialFechaEstimadaInput = document.getElementById(
    "materialFechaEstimada"
  );
  const materialEstadoSelect = document.getElementById("materialEstado");
  const guardarMaterialCompraBtn = document.getElementById(
    "guardarMaterialCompraBtn"
  );
  const materialesCompraTablaBody = document.getElementById(
    "materialesCompraTablaBody"
  );
  const filtroEstadoMaterialSelect = document.getElementById(
    "filtroEstadoMaterial"
  );
  const materialesStockTablaBody = document.getElementById(
    "materialesStockTablaBody"
  );

  // Inicializar el array de materiales por comprar
  let materialesPorComprar = loadData("materialesPorComprar", []);

  // Actualizar el modelo de materialesMaestros para incluir stock y precio promedio
  materialesMaestros = materialesMaestros.map((mat) => ({
    ...mat,
    stock: mat.stock !== undefined ? mat.stock : 0, // Añadir stock con valor por defecto 0
    precioBase: mat.precioBase !== undefined ? mat.precioBase : 0, // Asegurar precio base
    precioPromedio: mat.precioPromedio !== undefined ? mat.precioPromedio : 0, // Precio promedio de compra
  }));
  saveData("materialesMaestros", materialesMaestros); // Guardar la estructura actualizada

  // Cargar proyectos en el select de asociación
  const loadProyectosToMaterialSelect = () => {
    materialProyectoAsociadoSelect.innerHTML =
      '<option value="">Ningún Proyecto Asociado</option>';
    proyectos.forEach((proj) => {
      const option = document.createElement("option");
      option.value = proj.id;
      option.textContent = `${proj.cliente} - ${proj.mueble} (ID: ${proj.id})`;
      materialProyectoAsociadoSelect.appendChild(option);
    });
  };
  loadProyectosToMaterialSelect(); // Ejecutar al cargar

  // Cargar materiales maestros en el select de selección de material
  const loadMaterialesMaestrosToSelect = () => {
    materialSeleccionarSelect.innerHTML =
      '<option value="">Seleccione Material/Herraje</option>';
    materialesMaestros.forEach((mat) => {
      const option = document.createElement("option");
      option.value = mat.id;
      option.textContent = mat.nombre;
      materialSeleccionarSelect.appendChild(option);
    });
  };
  loadMaterialesMaestrosToSelect(); // Ejecutar al cargar

  // Actualizar la unidad de medida cuando se selecciona un material
  if (materialSeleccionarSelect) {
    materialSeleccionarSelect.addEventListener("change", () => {
      const selectedMaterial = materialesMaestros.find(
        (mat) => mat.id === materialSeleccionarSelect.value
      );
      materialUnidadDisplay.textContent = selectedMaterial
        ? `(${selectedMaterial.unidad})`
        : "";
    });
  }

  // Función para actualizar el stock de un material maestro
  const updateMaterialStock = (materialId, quantityChange, pricePaid) => {
    const materialIndex = materialesMaestros.findIndex(
      (mat) => mat.id === materialId
    );
    if (materialIndex !== -1) {
      const currentMaterial = materialesMaestros[materialIndex];
      const oldStock = currentMaterial.stock;
      const oldPriceAvg = currentMaterial.precioPromedio;

      let newStock = oldStock + quantityChange;
      if (newStock < 0) newStock = 0; // Asegurar que el stock no sea negativo

      let newPriceAvg = oldPriceAvg;
      if (quantityChange > 0 && pricePaid > 0) {
        // Cálculo de precio promedio ponderado (Weighted Average Price)
        newPriceAvg =
          (oldStock * oldPriceAvg + quantityChange * pricePaid) /
          (oldStock + quantityChange);
      } else if (quantityChange < 0 && newStock === 0) {
        // Si el stock se vacía, el precio promedio se resetea o se mantiene el último
        newPriceAvg = 0; // Opcional: reiniciar a 0 si el stock se vacía
      }

      materialesMaestros[materialIndex].stock = newStock;
      materialesMaestros[materialIndex].precioPromedio = newPriceAvg;
      saveData("materialesMaestros", materialesMaestros);
      renderMaterialesStockTable(); // Re-renderizar la tabla de stock
    }
  };

  // Renderizar la tabla de materiales por comprar/seguimiento
  const renderMaterialesCompraTable = () => {
    materialesCompraTablaBody.innerHTML = "";
    const filtroEstado = filtroEstadoMaterialSelect.value;

    // Ordenar por fecha estimada de recepción (ascendente)
    const materialesFiltrados = materialesPorComprar
      .filter((mat) => filtroEstado === "Todos" || mat.estado === filtroEstado)
      .sort((a, b) => {
        if (a.fechaEstimada && b.fechaEstimada) {
          return new Date(a.fechaEstimada) - new Date(b.fechaEstimada);
        }
        if (a.fechaEstimada) return -1;
        if (b.fechaEstimada) return 1;
        return 0;
      });

    materialesFiltrados.forEach((material) => {
      const row = materialesCompraTablaBody.insertRow();
      const materialMaestro = materialesMaestros.find(
        (m) => m.id === material.materialId
      );
      const proyecto = proyectos.find((p) => p.id === material.proyectoId);

      row.insertCell().textContent = proyecto
        ? `${proyecto.cliente} - ${proyecto.mueble}`
        : "N/A";
      row.insertCell().textContent = materialMaestro
        ? materialMaestro.nombre
        : "Material Desconocido";
      row.insertCell().textContent = `${material.cantidad.toFixed(2)} ${
        materialMaestro?.unidad || ""
      }`;
      row.insertCell().textContent = material.proveedor || "N/A";
      row.insertCell().textContent = `$${material.precioCompra.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
      row.insertCell().textContent = `$${(
        material.cantidad * material.precioCompra
      ).toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
      row.insertCell().textContent = material.fechaEstimada || "N/A";
      row.insertCell().textContent = material.estado;

      const actionsCell = row.insertCell();

      // Botón para cambiar estado
      const changeStatusBtn = document.createElement("button");
      changeStatusBtn.classList.add("btn-secondary");
      let nextStatusText = "";
      let nextStatusValue = "";

      switch (material.estado) {
        case "Por pedir":
          nextStatusText = "Marcar Pedido";
          nextStatusValue = "Pedido";
          break;
        case "Pedido":
          nextStatusText = "Marcar Recibido";
          nextStatusValue = "Recibido";
          break;
        case "Recibido":
          nextStatusText = "Marcar Usado";
          nextStatusValue = "Usado";
          break;
        case "Usado":
          nextStatusText = "Marcar En stock"; // O volver a Por pedir, si es un ciclo
          nextStatusValue = "En stock";
          break;
        case "En stock": // Si está en stock, la acción principal es moverlo a "Usado" o "Por pedir"
          nextStatusText = "Marcar Usado";
          nextStatusValue = "Usado";
          break;
      }

      if (nextStatusText) {
        // Solo mostrar si hay un siguiente estado definido
        changeStatusBtn.textContent = nextStatusText;
        changeStatusBtn.onclick = () => {
          if (
            confirm(
              `¿Cambiar estado de "${materialMaestro?.nombre}" a "${nextStatusValue}"?`
            )
          ) {
            const oldStatus = material.estado;
            material.estado = nextStatusValue;

            // Lógica de stock basada en cambio de estado
            if (oldStatus !== "Recibido" && nextStatusValue === "Recibido") {
              updateMaterialStock(
                material.materialId,
                material.cantidad,
                material.precioCompra
              );
              alert(
                `Stock de ${materialMaestro?.nombre} aumentado en ${
                  material.cantidad
                } ${materialMaestro?.unidad || ""}.`
              );
            } else if (
              oldStatus === "Recibido" &&
              nextStatusValue === "Usado"
            ) {
              updateMaterialStock(
                material.materialId,
                -material.cantidad,
                material.precioCompra
              ); // Restar del stock
              alert(
                `Stock de ${materialMaestro?.nombre} disminuido en ${
                  material.cantidad
                } ${materialMaestro?.unidad || ""}.`
              );
            } else if (
              oldStatus === "En stock" &&
              nextStatusValue === "Usado"
            ) {
              updateMaterialStock(
                material.materialId,
                -material.cantidad,
                material.precioCompra
              ); // Restar del stock
              alert(
                `Stock de ${materialMaestro?.nombre} disminuido en ${
                  material.cantidad
                } ${materialMaestro?.unidad || ""}.`
              );
            }

            saveData("materialesPorComprar", materialesPorComprar);
            renderMaterialesCompraTable();
          }
        };
        actionsCell.appendChild(changeStatusBtn);
      }

      // Botón de eliminar
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Eliminar";
      deleteBtn.classList.add("btn-delete");
      deleteBtn.style.marginLeft = "5px";
      deleteBtn.onclick = () => {
        if (
          confirm(
            "¿Estás seguro de eliminar este registro de material? Esto no afecta el stock si ya fue recibido."
          )
        ) {
          materialesPorComprar = materialesPorComprar.filter(
            (item) => item.id !== material.id
          );
          saveData("materialesPorComprar", materialesPorComprar);
          renderMaterialesCompraTable();
          alert("Registro de material eliminado.");
        }
      };
      actionsCell.appendChild(deleteBtn);
    });
  };

  // Renderizar la tabla de stock de materiales maestros
  const renderMaterialesStockTable = () => {
    materialesStockTablaBody.innerHTML = "";
    materialesMaestros.forEach((mat) => {
      const row = materialesStockTablaBody.insertRow();
      row.insertCell().textContent = mat.nombre;
      row.insertCell().textContent = mat.unidad;
      row.insertCell().textContent = mat.stock.toFixed(2);
      row.insertCell().textContent = `$${mat.precioPromedio.toLocaleString(
        "es-AR",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;

      const actionsCell = row.insertCell();
      const updatePriceBtn = document.createElement("button");
      updatePriceBtn.textContent = "Actualizar Precio Base";
      updatePriceBtn.classList.add("btn-secondary");
      updatePriceBtn.onclick = () => {
        const newPrice = prompt(
          `Ingrese el nuevo precio base para ${mat.nombre} (actual: $${mat.precioBase}):`
        );
        if (
          newPrice !== null &&
          !isNaN(newPrice) &&
          parseFloat(newPrice) >= 0
        ) {
          mat.precioBase = parseFloat(newPrice);
          saveData("materialesMaestros", materialesMaestros);
          renderMaterialesStockTable();
          alert("Precio base actualizado.");
        } else if (newPrice !== null) {
          alert("Precio inválido. Ingrese un número positivo.");
        }
      };
      actionsCell.appendChild(updatePriceBtn);
    });
  };

  // Listener para guardar material para compra
  if (guardarMaterialCompraBtn) {
    guardarMaterialCompraBtn.addEventListener("click", () => {
      const proyectoId = materialProyectoAsociadoSelect.value || null; // Puede ser null si no hay proyecto
      const materialId = materialSeleccionarSelect.value;
      const cantidad = parseFloat(materialCantidadInput.value);
      const proveedor = materialProveedorInput.value.trim();
      const precioCompra = parseFloat(materialPrecioCompraInput.value);
      const fechaEstimada = materialFechaEstimadaInput.value;
      let estado = materialEstadoSelect.value;

      if (
        !materialId ||
        isNaN(cantidad) ||
        cantidad <= 0 ||
        isNaN(precioCompra) ||
        precioCompra < 0
      ) {
        alert(
          "Por favor, completa los campos Material, Cantidad (mayor que 0) y Precio de Compra (mayor o igual a 0)."
        );
        return;
      }

      const nuevoMaterialCompra = {
        id: Date.now(), // ID único para este registro de compra/uso
        proyectoId,
        materialId,
        cantidad,
        proveedor,
        precioCompra,
        fechaEstimada,
        estado,
      };

      // Lógica para actualizar stock si el estado inicial es 'Recibido' o 'En stock'
      if (estado === "Recibido" || estado === "En stock") {
        updateMaterialStock(materialId, cantidad, precioCompra);
      }

      materialesPorComprar.push(nuevoMaterialCompra);
      saveData("materialesPorComprar", materialesPorComprar);
      renderMaterialesCompraTable();

      // Limpiar formulario (excepto el proyecto asociado y el estado)
      materialSeleccionarSelect.value = "";
      materialCantidadInput.value = "0";
      materialUnidadDisplay.textContent = "";
      materialProveedorInput.value = "";
      materialPrecioCompraInput.value = "0";
      materialFechaEstimadaInput.value = "";
      // No reseteamos materialEstadoSelect.value = 'Por pedir'; para que el usuario pueda seguir ingresando "en stock" si lo desea.

      alert("Material guardado y actualizado en la lista de compra/stock!");
    });
  }

  // Listener para filtrar tabla por estado
  if (filtroEstadoMaterialSelect) {
    filtroEstadoMaterialSelect.addEventListener(
      "change",
      renderMaterialesCompraTable
    );
  }
  // --- Módulo: Flujo Financiero (Ingresos y Egresos) ---
  const movimientoTipoSelect = document.getElementById("movimientoTipo");
  const movimientoFechaInput = document.getElementById("movimientoFecha");
  const movimientoMontoInput = document.getElementById("movimientoMonto");
  const movimientoCategoriaSelect = document.getElementById(
    "movimientoCategoria"
  );
  const movimientoProyectoAsociadoSelect = document.getElementById(
    "movimientoProyectoAsociado"
  );
  const movimientoDescripcionInput = document.getElementById(
    "movimientoDescripcion"
  );
  const guardarMovimientoBtn = document.getElementById("guardarMovimientoBtn");
  const resumenFinancieroDiv = document.getElementById("resumenFinanciero");
  const movimientosTablaBody = document.getElementById("movimientosTablaBody");
  const filtroMovimientoTipoSelect = document.getElementById(
    "filtroMovimientoTipo"
  );
  const filtroMovimientoCategoriaSelect = document.getElementById(
    "filtroMovimientoCategoria"
  );
  const balanceNetoSpan = document.getElementById("balanceNeto");

  let movimientos = loadData("movimientos", []);

  // Definir categorías de ingresos y egresos
  const categoriasMovimiento = {
    Ingreso: [
      "Pago de Cliente - Proyecto",
      "Seña de Cliente - Proyecto",
      "Otros Ingresos",
    ],
    Egreso: [
      "Compra de Materiales",
      "Pago a Empleados",
      "Alquiler",
      "Servicios (Luz, Agua, Gas, Internet)",
      "Impuestos",
      "Publicidad / Marketing",
      "Mantenimiento / Reparaciones",
      "Transporte / Fletes",
      "Herramientas / Maquinaria",
      "Otros Egresos",
    ],
  };

  // Cargar categorías en el select de categoría y el filtro
  const loadCategoriasToSelects = () => {
    // Para el formulario de registro
    const tipoActual = movimientoTipoSelect.value;
    movimientoCategoriaSelect.innerHTML = "";
    categoriasMovimiento[tipoActual].forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      movimientoCategoriaSelect.appendChild(option);
    });

    // Para el filtro
    filtroMovimientoCategoriaSelect.innerHTML =
      '<option value="Todos">Todos</option>';
    Object.values(categoriasMovimiento)
      .flat()
      .sort()
      .forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        filtroMovimientoCategoriaSelect.appendChild(option);
      });
  };

  // Listener para cambiar las categorías según el tipo de movimiento
  if (movimientoTipoSelect) {
    movimientoTipoSelect.addEventListener("change", () => {
      loadCategoriasToSelects();
      // Habilitar/deshabilitar select de proyectos según el tipo
      movimientoProyectoAsociadoSelect.disabled =
        movimientoTipoSelect.value !== "Ingreso";
      if (movimientoTipoSelect.value !== "Ingreso") {
        movimientoProyectoAsociadoSelect.value = ""; // Limpiar selección si no es ingreso
      }
    });
  }

  // Cargar proyectos en el select de asociación de movimientos
  const loadProyectosToMovimientoSelect = () => {
    movimientoProyectoAsociadoSelect.innerHTML =
      '<option value="">Ningún Proyecto Asociado</option>';
    proyectos.forEach((proj) => {
      const option = document.createElement("option");
      option.value = proj.id;
      option.textContent = `${proj.cliente} - ${proj.mueble} (ID: ${proj.id})`;
      movimientoProyectoAsociadoSelect.appendChild(option);
    });
  };
  loadProyectosToMovimientoSelect(); // Ejecutar al cargar

  // Función para calcular y mostrar el resumen financiero
  const updateResumenFinanciero = () => {
    let totalIngresos = 0;
    let totalEgresos = 0;

    movimientos.forEach((mov) => {
      if (mov.tipo === "Ingreso") {
        totalIngresos += mov.monto;
      } else {
        totalEgresos += mov.monto;
      }
    });

    const balanceNeto = totalIngresos - totalEgresos;

    resumenFinancieroDiv.querySelector(
      "p:nth-child(1)"
    ).innerHTML = `Total Ingresos: <strong>$${totalIngresos.toLocaleString(
      "es-AR",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    )}</strong>`;
    resumenFinancieroDiv.querySelector(
      "p:nth-child(2)"
    ).innerHTML = `Total Egresos: <strong>$${totalEgresos.toLocaleString(
      "es-AR",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    )}</strong>`;
    balanceNetoSpan.textContent = `$${balanceNeto.toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
    balanceNetoSpan.style.color =
      balanceNeto >= 0 ? "var(--success-color)" : "var(--error-color)";
  };

  // Renderizar la tabla de movimientos
  const renderMovimientosTable = () => {
    movimientosTablaBody.innerHTML = "";
    const filtroTipo = filtroMovimientoTipoSelect.value;
    const filtroCategoria = filtroMovimientoCategoriaSelect.value;

    // Ordenar por fecha descendente
    const movimientosFiltrados = movimientos
      .filter(
        (mov) =>
          (filtroTipo === "Todos" || mov.tipo === filtroTipo) &&
          (filtroCategoria === "Todos" || mov.categoria === filtroCategoria)
      )
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    movimientosFiltrados.forEach((mov) => {
      const row = movimientosTablaBody.insertRow();
      const proyecto = proyectos.find((p) => p.id === mov.proyectoId);

      row.insertCell().textContent = mov.fecha;
      row.insertCell().textContent = mov.tipo;
      row.insertCell().textContent = mov.categoria;
      const montoCell = row.insertCell();
      montoCell.textContent = `$${mov.monto.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
      montoCell.style.color =
        mov.tipo === "Ingreso" ? "var(--success-color)" : "var(--error-color)"; // Colorear monto
      row.insertCell().textContent = proyecto
        ? `${proyecto.cliente} - ${proyecto.mueble}`
        : "N/A";
      row.insertCell().textContent = mov.descripcion || "Sin descripción";

      const actionsCell = row.insertCell();
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Eliminar";
      deleteBtn.classList.add("btn-delete");
      deleteBtn.onclick = () => {
        if (confirm("¿Estás seguro de eliminar este movimiento?")) {
          movimientos = movimientos.filter((item) => item.id !== mov.id);
          saveData("movimientos", movimientos);
          renderMovimientosTable();
          updateResumenFinanciero(); // Actualizar el resumen al eliminar
          alert("Movimiento eliminado.");
        }
      };
      actionsCell.appendChild(deleteBtn);
    });
  };

  // Listener para guardar movimiento
  if (guardarMovimientoBtn) {
    guardarMovimientoBtn.addEventListener("click", () => {
      const tipo = movimientoTipoSelect.value;
      const fecha = movimientoFechaInput.value;
      const monto = parseFloat(movimientoMontoInput.value);
      const categoria = movimientoCategoriaSelect.value;
      const proyectoId =
        movimientoTipoSelect.value === "Ingreso"
          ? movimientoProyectoAsociadoSelect.value
          : null;
      const descripcion = movimientoDescripcionInput.value.trim();

      if (!fecha || isNaN(monto) || monto <= 0 || !categoria) {
        alert("Por favor, completa la fecha, monto (mayor que 0) y categoría.");
        return;
      }
      if (
        tipo === "Ingreso" &&
        categoria === "Pago de Cliente - Proyecto" &&
        !proyectoId
      ) {
        alert(
          'Si la categoría es "Pago de Cliente - Proyecto", debe asociar un proyecto.'
        );
        return;
      }

      const nuevoMovimiento = {
        id: Date.now(),
        tipo,
        fecha,
        monto,
        categoria,
        proyectoId,
        descripcion,
      };

      movimientos.push(nuevoMovimiento);
      saveData("movimientos", movimientos);
      renderMovimientosTable();
      updateResumenFinanciero(); // Actualizar el resumen al añadir

      // Limpiar formulario
      movimientoFechaInput.value = "";
      movimientoMontoInput.value = "";
      movimientoDescripcionInput.value = "";
      movimientoTipoSelect.value = "Ingreso"; // Resetear a Ingreso por defecto
      loadCategoriasToSelects(); // Recargar categorías para el tipo Ingreso
      movimientoProyectoAsociadoSelect.value = "";
      movimientoProyectoAsociadoSelect.disabled = false; // Asegurar que quede habilitado si es Ingreso

      alert("Movimiento registrado correctamente!");
    });
  }

  // Listeners para filtros
  if (filtroMovimientoTipoSelect) {
    filtroMovimientoTipoSelect.addEventListener(
      "change",
      renderMovimientosTable
    );
  }
  if (filtroMovimientoCategoriaSelect) {
    filtroMovimientoCategoriaSelect.addEventListener(
      "change",
      renderMovimientosTable
    );
  }

  // --- Módulo: Contabilidad (Exportar/Importar a Excel) ---
  const exportDataTypeSelect = document.getElementById("exportDataType");
  const exportDataBtn = document.getElementById("exportDataBtn");
  const importFile = document.getElementById("importFile");
  const importTargetSelect = document.getElementById("importTarget");
  const importDataBtn = document.getElementById("importDataBtn");

  // Función para convertir un array de objetos a formato CSV
  const convertToCSV = (arr, headers) => {
    const array = [headers].concat(arr); // Añadir encabezados
    return array
      .map((row) => {
        return headers
          .map((header) => {
            let value = row[header] !== undefined ? row[header] : "";
            // Manejar valores que puedan contener comas o comillas
            if (typeof value === "object" && value !== null) {
              value = JSON.stringify(value); // Para objetos anidados como materiales en presupuestos
            }
            value = String(value).replace(/"/g, '""'); // Escapar comillas dobles
            if (
              value.includes(",") ||
              value.includes('"') ||
              value.includes("\n")
            ) {
              value = `"${value}"`; // Envolver en comillas si contiene caracteres especiales
            }
            return value;
          })
          .join(",");
      })
      .join("\n");
  };

  // Función para descargar el archivo
  const downloadCSV = (csv, filename) => {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert(`Datos de "${filename}" exportados correctamente!`);
    }
  };

  // Listener para el botón de exportar
  if (exportDataBtn) {
    exportDataBtn.addEventListener("click", () => {
      const selectedTypes = Array.from(
        exportDataTypeSelect.selectedOptions
      ).map((option) => option.value);

      if (selectedTypes.length === 0) {
        alert("Por favor, selecciona al menos un tipo de dato para exportar.");
        return;
      }

      selectedTypes.forEach((type) => {
        let dataToExport = [];
        let headers = [];
        let filename = "";

        switch (type) {
          case "empleados":
            dataToExport = empleados;
            headers = [
              "id",
              "nombre",
              "apellido",
              "puesto",
              "tarifaHora",
              "fechaContratacion",
            ];
            filename = "empleados.csv";
            break;
          case "asistencia":
            dataToExport = asistencia;
            headers = [
              "id",
              "empleadoId",
              "fecha",
              "horaEntrada",
              "horaSalida",
              "horasTrabajadas",
              "presente",
            ];
            filename = "asistencia.csv";
            break;
          case "proyectos":
            dataToExport = proyectos.map((p) => ({
              id: p.id,
              cliente: p.cliente,
              mueble: p.mueble,
              fechaEntrega: p.fechaEntrega,
              precioTotal: p.precioTotal,
              seña: p.seña,
              montoPagadoAdicional: p.montoPagadoAdicional,
              vendedorId: p.vendedorId,
              estadoEntrega: p.estadoEntrega,
            }));
            headers = [
              "id",
              "cliente",
              "mueble",
              "fechaEntrega",
              "precioTotal",
              "seña",
              "montoPagadoAdicional",
              "vendedorId",
              "estadoEntrega",
            ];
            filename = "proyectos.csv";
            break;
          case "presupuestos":
            dataToExport = presupuestos.map((p) => ({
              id: p.id,
              nombreProyecto: p.nombreProyecto,
              fecha: p.fecha,
              totalCostoMateriales: p.totalCostoMateriales,
              manoObraManual: p.manoObraManual,
              gastosEnvio: p.gastosEnvio,
              otrosGastosPresupuesto: p.otrosGastosPresupuesto,
              costoFijoProrrateadoProyecto: p.costoFijoProrrateadoProyecto,
              costoNetoProyecto: p.costoNetoProyecto,
              comisionVentaCalculada: p.comisionVentaCalculada,
              precioVentaSugerido: p.precioVentaSugerido,
              // Los materiales son un array de objetos, se convertirán a string
              materiales_detalle: JSON.stringify(p.materiales || []),
            }));
            headers = [
              "id",
              "nombreProyecto",
              "fecha",
              "totalCostoMateriales",
              "manoObraManual",
              "gastosEnvio",
              "otrosGastosPresupuesto",
              "costoFijoProrrateadoProyecto",
              "costoNetoProyecto",
              "comisionVentaCalculada",
              "precioVentaSugerido",
              "materiales_detalle",
            ];
            filename = "presupuestos.csv";
            break;
          case "materiales_maestros":
            dataToExport = materialesMaestros;
            headers = [
              "id",
              "nombre",
              "descripcionCaracteristica",
              "unidad",
              "precioBase",
              "stock",
              "precioPromedio",
            ];
            filename = "materiales_maestros.csv";
            break;
          case "materiales_por_comprar":
            dataToExport = materialesPorComprar.map((m) => ({
              id: m.id,
              proyectoId: m.proyectoId,
              materialId: m.materialId,
              cantidad: m.cantidad,
              proveedor: m.proveedor,
              precioCompra: m.precioCompra,
              fechaEstimada: m.fechaEstimada,
              estado: m.estado,
            }));
            headers = [
              "id",
              "proyectoId",
              "materialId",
              "cantidad",
              "proveedor",
              "precioCompra",
              "fechaEstimada",
              "estado",
            ];
            filename = "materiales_por_comprar.csv";
            break;
          case "flujo_financiero":
            dataToExport = movimientos;
            headers = [
              "id",
              "tipo",
              "fecha",
              "monto",
              "categoria",
              "proyectoId",
              "descripcion",
            ];
            filename = "flujo_financiero.csv";
            break;
          case "costos_fijos":
            // Los costos fijos son un solo objeto, lo convertimos a un array para la función CSV
            dataToExport = [costosFijosMensuales];
            headers = [
              "alquiler",
              "servicios",
              "impuestos",
              "otrosFijos",
              "total",
            ];
            filename = "costos_fijos.csv";
            break;
          default:
            console.warn("Tipo de dato no reconocido para exportar:", type);
            return;
        }

        if (dataToExport.length > 0) {
          const csv = convertToCSV(dataToExport, headers);
          downloadCSV(csv, filename);
        } else {
          alert(`No hay datos para exportar para "${type}".`);
        }
      });
    });
  }

  // --- Funcionalidad de Importación (AVANZADA - CON PRECAUCIÓN) ---
  // Esta funcionalidad es más compleja y requiere que el CSV tenga EXACTAMENTE el formato de las cabeceras esperadas.
  // Una columna mal nombrada o un tipo de dato incorrecto podría causar errores o corrupción de datos.

  if (importDataBtn) {
    importDataBtn.addEventListener("click", () => {
      const file = importFile.files[0];
      const targetType = importTargetSelect.value;

      if (!file) {
        alert("Por favor, selecciona un archivo CSV para importar.");
        return;
      }
      if (!targetType) {
        alert(
          "Por favor, selecciona el tipo de datos al que pertenece el archivo CSV."
        );
        return;
      }

      if (
        !confirm(
          `¡ADVERTENCIA! Va a importar datos para "${targetType}". Esto puede sobrescribir o añadir datos a los existentes. ¿Desea continuar?`
        )
      ) {
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const csvData = e.target.result;
        try {
          const importedArray = parseCSV(csvData);
          let currentData = loadData(targetType, []);

          // Lógica para manejar la importación según el tipo
          // Para simplificar, asumiremos que se REEMPLAZAN los datos existentes o se añaden nuevos.
          // Una implementación robusta tendría lógica de fusión (merge) o de añadir solo si no existe el ID.
          // Aquí, simplemente reemplazaremos o añadiremos al array existente.

          if (targetType === "costos_fijos") {
            // Costos fijos es un objeto único, no un array
            if (importedArray.length > 0) {
              // Asumimos que la primera fila es el objeto de costos fijos
              const newCostosFijos = importedArray[0];
              costosFijosMensuales.alquiler = parseFloat(
                newCostosFijos.alquiler || 0
              );
              costosFijosMensuales.servicios = parseFloat(
                newCostosFijos.servicios || 0
              );
              costosFijosMensuales.impuestos = parseFloat(
                newCostosFijos.impuestos || 0
              );
              costosFijosMensuales.otrosFijos = parseFloat(
                newCostosFijos.otrosFijos || 0
              );
              updateTotalCostosFijosDisplay(); // Recalcular y guardar total
              alert("Costos Fijos importados y actualizados.");
            } else {
              alert(
                "El archivo CSV de Costos Fijos no contiene datos válidos."
              );
            }
          } else if (targetType === "materiales_maestros") {
            // Para materiales maestros, necesitamos fusionar o reemplazar y actualizar el stock
            // Una importación directa podría perder los stocks si el CSV no los incluye.
            // Por simplicidad, esta importación sobrescribe. Considerar merge en producción.
            const newMaterials = importedArray.map((item) => ({
              id: item.id,
              nombre: item.nombre,
              descripcionCaracteristica: item.descripcionCaracteristica,
              unidad: item.unidad,
              precioBase: parseFloat(item.precioBase || 0),
              stock: parseFloat(item.stock || 0), // Importar stock también
              precioPromedio: parseFloat(item.precioPromedio || 0), // Importar precio promedio
            }));
            materialesMaestros = newMaterials;
            saveData("materialesMaestros", materialesMaestros);
            renderMaterialesStockTable();
            alert(
              `Materiales Maestros importados. Stock y precios actualizados.`
            );
          } else {
            // Para otros tipos de datos (arrays)
            // Limpiar los IDs para evitar duplicados si se va a fusionar
            // O simplemente reemplazar:
            // window[targetType] = importedArray; // Esto sobrescribiría el array global

            // Para esta implementación, vamos a AÑADIR los registros con nuevos IDs
            // Si quieres REEMPLAZAR, simplemente usa: window[targetType] = importedArray;
            importedArray.forEach((item) => {
              // Asignar un nuevo ID para evitar conflictos, o usar el ID existente si confías en que son únicos
              item.id = Date.now() + Math.random(); // Nuevo ID para evitar colisiones
              window[targetType].push(item);
            });
            saveData(targetType, window[targetType]);

            // Re-renderizar tablas relevantes
            if (targetType === "empleados") {
              renderEmpleadosTable();
              loadEmpleadosToProyectoVendedor(); // También actualizar select en Proyectos
            } else if (targetType === "asistencia") {
              renderAsistenciaTable();
            } else if (targetType === "proyectos") {
              renderProyectosTable();
              loadProyectosToMaterialSelect(); // Actualizar select en Materiales
              loadProyectosToMovimientoSelect(); // Actualizar select en Flujo Financiero
            } else if (targetType === "presupuestos") {
              renderPresupuestosTable();
            } else if (targetType === "materiales_por_comprar") {
              renderMaterialesCompraTable();
            } else if (targetType === "flujo_financiero") {
              renderMovimientosTable();
              updateResumenFinanciero();
            }
            alert(
              `Datos de "${targetType}" importados y añadidos correctamente.`
            );
          }
        } catch (error) {
          console.error("Error al parsear CSV:", error);
          alert(
            "Error al importar el archivo CSV. Asegúrate de que el formato sea correcto y las cabeceras coincidan."
          );
        }
      };
      reader.readAsText(file);
    });
  }

  // Función auxiliar para parsear CSV (muy básica, no maneja todos los casos complejos de CSV)
  const parseCSV = (csvText) => {
    const lines = csvText.split("\n").filter((line) => line.trim() !== "");
    if (lines.length === 0) return [];

    const headers = lines[0]
      .split(",")
      .map((h) => h.trim().replace(/^"|"$/g, "")); // Quitar comillas si las hay
    const result = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/); // Split por coma, ignorando comas dentro de comillas
      if (values.length !== headers.length) {
        console.warn(
          `Saltando línea ${
            i + 1
          } debido a una falta de coincidencia de columnas.`
        );
        continue;
      }

      const item = {};
      for (let j = 0; j < headers.length; j++) {
        let value = values[j].trim();
        // Quitar comillas si el valor está entre comillas (ej. "hola, mundo")
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.substring(1, value.length - 1).replace(/""/g, '"'); // Remover comillas y escapar comillas dobles internas
        }
        item[headers[j]] = value;
      }
      result.push(item);
    }
    return result;
  };
  document.addEventListener("DOMContentLoaded", () => {
    fetch("http://localhost:3000/api/data/NombreDeTuHoja") // **Cambia a tu nombre de hoja**
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        const container = document.getElementById("data-container");
        if (data && data.length > 0) {
          // Aquí puedes formatear los datos como quieras
          data.forEach((row) => {
            const p = document.createElement("p");
            p.textContent = JSON.stringify(row);
            container.appendChild(p);
          });
        } else {
          container.textContent = "No se encontraron datos.";
        }
      })
      .catch((error) => {
        console.error("Hubo un problema con la solicitud fetch:", error);
        document.getElementById("data-container").textContent =
          "Error al cargar los datos.";
      });
  });
  // --- FIN Módulo: Contabilidad (Exportar/Importar a Excel) ---
  // Inicializar todo al cargar la página
  loadCategoriasToSelects();
  renderMovimientosTable();
  updateResumenFinanciero();

  // --- FIN Módulo: Flujo Financiero (Ingresos y Egresos) ---
  // Inicializar ambas tablas al cargar la página
  renderMaterialesCompraTable();
  renderMaterialesStockTable();

  // --- FIN Módulo: Lista de Materiales por Comprar ---
  // Inicializar la tabla de presupuestos al cargar
  renderPresupuestosTable();

  // --- FIN Módulo: Administración de Costos y Presupuestos ---
  // Cargar y mostrar los costos fijos al inicio
  loadCostosFijos();

  // --- FIN Módulo: Configuración de Costos Fijos Mensuales ---
  // Inicializar la tabla de proyectos al cargar la página
  renderProyectosTable();

  // --- FIN Módulo: Administración de Proyectos y Pagos de Clientes ---
}); // Fin de DOMContentLoaded
// Este código es un ejemplo, adáptalo a la lógica de tu página

const saveAttendance = (employeeData) => {
  fetch("http://localhost:3000/api/save-attendance", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employeeData), // Envía los datos en formato JSON
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Respuesta del servidor:", data.message);
      // Aquí podrías actualizar la tabla en la página para mostrar el nuevo dato
      // o recargar la página para que se muestre.
      location.reload();
    })
    .catch((error) => {
      console.error("Error al enviar los datos:", error);
    });
};

// Ejemplo de cómo llamar a la función (por ejemplo, con un botón)
// En la vida real, los datos vendrían de un formulario.
const newEmployeeAttendance = {
  nombre: "Juan Pérez",
  fecha: "2025-08-22",
  hora: "09:00",
};

// Llama a esta función cuando el usuario presione el botón de "Guardar"
// saveAttendance(newEmployeeAttendance);
