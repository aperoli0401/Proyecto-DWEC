# 🍹 Elixir de Vida

> *Pociones, combinados y remedios para cualquier ocasión.*  
> Proyecto Evolutivo ABP — **Desarrollo Web en Entorno Cliente (2º DAW)**

**Elixir de Vida** es una aplicación web para gestionar y consultar un catálogo personalizado de cócteles y bebidas (con y sin alcohol). Este repositorio recoge la evolución progresiva del proyecto a lo largo de cuatro hitos tecnológicos:

1. **Fase 1 (Actual):** JavaScript Vanilla, manipulación del DOM y persistencia en `localStorage`.
2. **Fase 2:** Abstracción del DOM y peticiones AJAX con jQuery (conexión con *TheCocktailDB API*).
3. **Fase 3:** Backend multiusuario y API REST con Node.js y Base de Datos.
4. **Fase 4:** Migración a Single Page Application (SPA) con Angular, TypeScript y RxJS.

---

## 📋 Funcionalidades Implementadas (Fase 1)

* **Precarga de catálogo inicial (*Seed Data*):** Carga automática de un listado base de recetas en `localStorage` (`elixir_bebidas`) si es la primera vez que se inicia la aplicación.
* **Alta y baja de bebidas (CRUD):** Formulario con validación en cliente para añadir nuevas bebidas (nombre, tipo, vaso recomendado, imagen, ingredientes e instrucciones) y eliminar registros.
* **Ficha detallada en Modal:** Visualización completa de cada receta al pulsar en *"Ver info"* (fotografía, vaso recomendado, lista de ingredientes y pasos de preparación).
* **Búsqueda y filtrado en tiempo real:** Buscador instantáneo por nombre y filtro por categoría (*Todas*, *Con alcohol*, *Sin alcohol*).
* **Paginación configurable:** Selector dinámico para visualizar **5, 10 o 15 bebidas por página** con controles de navegación (*Anterior* / *Siguiente*).
* **Cóctel aleatorio (*🎲 Sorpréndeme*):** Selección al azar de una bebida del catálogo guardada y apertura directa de su ficha.
* **Gestión de favoritos:** Posibilidad de marcar bebidas como favoritas y filtrar el listado para ver únicamente las seleccionadas.

---

## 🗂️ Estructura del Proyecto

La arquitectura está dividida en módulos ES6 independientes para separar la capa de datos, el renderizado del DOM y la lógica de eventos:

```text
elixir-de-vida/
├── index.html          # Estructura semántica, formulario, controles y modal
├── css/
│   └── styles.css      # Estilos responsivos, tarjetas y diseño del modal
├── js/
│   ├── storage.js      # Datos iniciales y operaciones CRUD sobre localStorage
│   ├── ui.js           # Renderizado dinámico de tarjetas, paginación y modal
│   └── app.js          # Controlador principal, eventos de usuario y filtros
└── README.md           # Documentación del proyecto
```

---

## 🌿 Flujo de Trabajo en Git y Ramas

Para evitar conflictos durante el desarrollo colaborativo, seguimos una estrategia de ramas por funcionalidad (*Feature Branches*):

* `main`: Rama principal con la versión estable y funcional del proyecto.
* `alejandro/data storage`: Gestión de `localstorage`, datos iniciales, CRUD y favoritos (`js/storages.js`).
* `aday/interfaz-ui`: Maquetación HTML/CSS y renderizado dinámico del DOM (`index.html`, `css/styles.css`, `js/ui.js`).
* `adrian/logica-eventos`: Controlador de eventos, validaciones, paginación, filtros y botón aleatorio (`js/app.js`).


---

## 🛠️ Herramientas de Coordinación del Equipo

* **Git y GitHub:** Control de versiones distribuido mediante ramas independientes y revisión por *Pull Requests* antes de fusionar en `main`.
* **GitHub Projects / Trello:** Organización semanal de tareas bajo tablero Kanban (*Por hacer*, *En progreso*, *En revisión*, *Hecho*).
* **VS Code + Live Server:** Entorno de desarrollo unificado.
* **Discord / WhatsApp:** Comunicación diaria para coordinación de merges y resolución de bloqueos.

---

## 👥 Autores (Grupo de Trabajo)

* **[Adrian Campos Espejo]** — _Interfaz, eventos y flujos (app.js)_
* **[Alejandro Peralta Oliva]** — _Lógica de datos (storage.js)_
* **[Aday Trandafir Garcia]** — _HTML y CSS (index.html / styles.css / ui.js)_