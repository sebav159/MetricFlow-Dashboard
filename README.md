# Dashboard de Gestión de TI (MetricFlow) 📊

Este proyecto es un **Dashboard Interactivo** construido en React diseñado para visualizar y analizar métricas críticas del equipo de Soporte y TI, como tiempos de resolución (MTTR), incidencias críticas, requerimientos y los principales clientes/áreas afectadas.

Gracias a la reciente refactorización, el proyecto respeta una arquitectura modular **Feature-based** que escala fácilmente para aplicaciones de nivel empresarial.

---

## 🛠 Arquitectura de Software

La aplicación separa estrictamente la capa de red (llamadas a la API), el estado global (lógica y procesamiento matemático) y la capa visual (componentes reactivos).

### Estructura de Carpetas

```text
src/
├── components/          # Componentes tontos (Dumb components) y estructura global
│   └── layout/          # Estructura del shell (Header.jsx, Sidebar.jsx)
├── features/            # Componentes ligados al dominio de métricas (Smart features)
│   └── dashboard/       # Todos los bloques visuales del Dashboard (Gráficos, Tablas, KPIs)
├── hooks/               # Todo el "cerebro" matemático y uso intensivo de estados/useMemo
│   ├── useTickets.js           # Gestiona el fetch de datos brutos
│   └── useDashboardMetrics.js  # Toma los datos, los filtra y procesa para el render UI
├── services/            # Capa de red externa
│   └── api.js           # Endpoints a SheetDB
├── App.jsx              # Punto de orquestación y ensamble (Sin lógica profunda)
└── App.css              # Sistema de diseño, variables CSS y Theming (Light/Dark Mode)
```

---

## 🧠 Flujo de Datos

Para que cualquier desarrollador nuevo entienda por dónde viaja la información:

1. **Obtención (`services/api.js`)**: Realiza una petición `fetch` al servicio `SheetDB` proporcionado.
2. **Carga (`hooks/useTickets.js`)**: Gestiona el estado de `loading` mientras espera la promesa y expone el objeto gigante de los tickets.
3. **Cálculo Matemática (`hooks/useDashboardMetrics.js`)**: 
   - Aquí viven todos los ciclos intensivos (`forEach, filter, map`, agrupaciones y `useMemo`).
   - Escucha los *filtros activos* (mes y tipos de caso elegidos por el usuario) en tiempo real para re-calcular desgloses automáticamente.
   - Retorna objetos ligeros ya pulidos: `kpis, chartData, topClients, topAreas, unifiedBreakdown`.
4. **Renderizado (`App.jsx` + `features/dashboard/`)**: En la vista, simplemente nos dedicamos a inyectar estos objetos pulidos a sus tarjetas visuales respectivas.

---

## 🎨 Sistema de Diseño (CSS)

- **Modo Oscuro/Claro**: Usamos variables de CSS personalizadas (`--bg-body`, `--text-main`, etc.) orquestadas desde `App.css`. 
- **Tooltips Customizados**: Hay implementaciones exclusivas de CSS-Hover (no usamos dependencias pesadas para esto) para mostrar contenido flotante interactivo (ej. Subcategorías flotantes).
- Todo es responsive por defecto apoyándose en Flexbox y CSS Grid.

---

## 📦 Stack Tecnológico y Dependencias

*   **Librería Principal:** ReactJS v18+ (Inicializado bajo entorno superrápido Webpack/Vite)
*   **Iconografía:** [lucide-react](https://lucide.dev/)
*   **Gráficos Interactivos:** [Recharts](https://recharts.org/)
*   **API y Data:** [SheetDB](https://sheetdb.io/) (convierte la Hoja de Google en una API Rest JSON).

---

## 🚀 Guía Rápida para Levantar el Proyecto Localmente

1. Clona/Descarga este repositorio.
2. Instala dependencias con `npm install`.
3. Arranca el servidor de desarrollo en modo *Hot-Reload* con:
   ```bash
   npm run dev
   ```
4. Abre `http://localhost:5173` (o la ruta que indique tu terminal) en el navegador.

> **💡 Nota para futuras extensiones:** Si necesitas añadir un nuevo cálculo o un nuevo gráfico analítico, **NUNCA** construyas el for/forEach dentro de los archivos visuales en la carpeta components/ o features/. Haz tu matemática centralizando todo como un `useMemo` dentro del hook `useDashboardMetrics.js` y envíalo luego como validación a la interfaz.
