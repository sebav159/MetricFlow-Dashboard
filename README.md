# MetricFlow Dashboard

![MetricFlow Logo](public/vite.svg)

Un tablero analítico (Dashboard) vanguardista diseñado para el ecosistema de Gobernabilidad TI, Helpdesk y Asset Management (CMDB). Desarrollado para ayudar a los administradores a visualizar rápidamente el rendimiento de especialistas, estado de tickets e inventarios. 

## 🚀 Características Principales

- **Diseño Glassmorphism Futuro:** Experiencia de usuario inmersiva con tarjetas de efecto cristalizado (blur), esquemas pastel y acentos oscuros.
- **Gráficos Dinámicos (Recharts):** Integración activa de gráficas multilineas, barridos y anillos con tooltips inteligentes.
- **Enrutamiento Reactivo:** Navegación local sin recargas mediante `react-router-dom`, organizada y estructurada por "Mesa de Ayuda" y "CMDB".
- **Exportación en Tiempo Real:** Botón disponible para empaquetar visuales en PDF listos para imprimir y mandar en reportes ejecutivos semanales.
- **Conectado a la Nube:** Consumo directo de KPIs vía REST API proveniente de SheetDB.

## 🛠️ Tecnologías

Este proyecto adopta los stacks más eficientes de front-end modernos:

- **Framework:** React 19 + Vite.
- **Routing:** React Router v7
- **Data Viz:** Recharts 
- **Iconografía:** Lucide React
- **Estilos:** Vanilla CSS (Modular UI)

## 📦 Instalación Rápida

Sigue estos pasos para arrancar tu entorno de desarrollo en segundos una vez clonado.

```bash
# 1. Instalar las dependencias 
npm install

# 2. Levantar el servidor local
npm run dev
```

El proyecto debería iniciar de inmediato y será accesible desde tu navegador preferido visitando normalmente la dirección [`http://localhost:5173/`](http://localhost:5173/).

## 🌐 Publicación

Este despliegue se encuentra orquestado y compatible de forma nativa con **GitHub Pages**. Las configuraciones están guardadas para lanzar el servidor a producción utilizando el branch `gh-pages` a través del módulo.

*Generar y mandar a la nube:*
```bash
npm run deploy
```

---
*Diseñado interactiva e iterativamente con asistencia IA orientada a experiencia corporativa.*
