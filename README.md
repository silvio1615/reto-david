# Workspace Inteligente 🚀

Una aplicación web de gestión de tareas (To-Do List) ligera, rápida y eficiente, diseñada para optimizar la productividad diaria. Combina la persistencia a largo plazo de las tareas con un estado de sesión dinámico para mejorar la experiencia del usuario.

## 📋 Características Principales

* **Persistencia Híbrida de Datos:**
* **`localStorage`:** Guarda las tareas de forma permanente para que no se pierdan al cerrar el navegador.
* **`sessionStorage`:** Mantiene el estado efímero de la sesión actual (filtros seleccionados, texto del buscador y un saludo personalizado según la hora del día) que se limpia al cerrar la pestaña.


* **Filtrado en Tiempo Real:** Clasifica rápidamente tus tareas en *Todas*, *Pendientes* o *Completadas*.
* **Buscador Integrado:** Encuentra tareas específicas al instante mediante coincidencia de texto (case-insensitive).
* **Interfaz Dinámica:** Renderizado del DOM optimizado mediante JavaScript vanilla (sin frameworks pesados).

---

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica del espacio de trabajo.
* **JavaScript (ES6+):** Lógica de negocio, manipulación del DOM y gestión del almacenamiento web (*Web Storage API*).

---

## 📂 Estructura del Proyecto

```text
├── index.html   # Estructura de la interfaz de usuario
└── main.js      # Lógica, manejo de eventos y estado de la aplicación

```

---

## 📝 Arquitectura del Código (`main.js`)

El script está organizado en bloques lógicos modulares para facilitar su mantenimiento:

* **Estado y Selectores:** Inicialización del arreglo global de tareas (`todos`) y captura de elementos del DOM.
* **Inicialización:** Configura los componentes que dependen de la sesión activa (`DOMContentLoaded`).
* **Manejo de Sesión:** Controla los saludos horarios y la persistencia temporal de los filtros.
* **Operaciones de Datos:** Funciones CRUD básicas para agregar, alternar estado (*complete/pending*) y eliminar tareas.
* **Renderizado Dinámico:** Reconstruye la lista en el DOM aplicando los filtros de búsqueda y estado vigentes.
* **Escuchadores de Eventos:** Captura las interacciones del usuario (clics, teclas presionadas e inputs de texto).
