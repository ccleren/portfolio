# Carmen Clemente — Portfolio

Portfolio personal de **Carmen Clemente**, Cloud & DevOps Engineer. Sitio estático, sin frameworks ni build step, con estética de terminal.

🔗 Demo: `https://ccleren.github.io/portfolio/` *(ajustar según el nombre real del repo)*

## Características

- Diseño "terminal" con tema oscuro/claro (persistido en `localStorage`)
- Internacionalización ES/EN sin dependencias (`js/i18n.js`)
- Sección de proyectos con estado en vivo vía GitHub API (activo / estable / archivado, según la actividad real del repo)
- Diagramas de arquitectura en ASCII con imagen ampliada en un lightbox
- Fondo animado en `<canvas>` y terminal simulada con comandos reales
- Descarga directa del CV en PDF

## Stack

HTML5 · CSS3 (custom properties, CSS Grid/Columns) · JavaScript vanilla (ES6+) — sin frameworks, sin dependencias, sin build step.

## Estructura

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js         # interacciones, animaciones, estado de proyectos vía GitHub API
│   └── i18n.js          # traducciones ES/EN
├── img/                  # diagramas de arquitectura de cada proyecto
└── Carmen_Clemente_Rentero_CV.pdf
```

## Cómo ejecutar en local

Al no depender de ningún build tool, basta con servir la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
# o
npx serve .
```

Y abrir `http://localhost:8000`.

## Despliegue

Pensado para **GitHub Pages**: al tener `index.html` en la raíz, basta con activar Pages sobre la rama `main` (Settings → Pages → Deploy from branch → `main` / `root`).

## Contacto

[LinkedIn](https://www.linkedin.com/in/carmen-clemente-rentero/) · [GitHub](https://github.com/ccleren) · [Email](mailto:cclementerentero@gmail.com)
