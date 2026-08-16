# 🚀 Carmen Clemente — Portfolio

+4 años en soporte L2 de provisión, facturación y microservicios en telecomunicaciones (Vodafone, +Orange), con experiencia en análisis de logs, trazas y bases de datos en producción. Certificada AZ-900, orientada a roles de **Cloud Support Engineer** y **DevOps/SRE**.

Este portfolio reúne los proyectos prácticos con los que sigo construyendo esa transición hacia Cloud y DevOps: arquitectura cloud, automatización, contenedores y despliegues.

Disponible en **español e inglés**, con **modo claro y oscuro**.

🔗 **Portfolio online:** [ccleren.github.io/portfolio](https://ccleren.github.io/portfolio/)

---

## 👩‍💻 Sobre este portfolio

Reúne proyectos prácticos orientados a arquitectura cloud, automatización, despliegue de servicios, contenedores y buenas prácticas DevOps, junto con mi trayectoria profesional y formación.

Incluye:

- **Sobre mí** — presentación y enfoque profesional.
- **Experiencia** — trayectoria en Accenture (cuentas Vodafone y MasOrange).
- **Formación** — estudios y certificaciones (Microsoft Azure, AWS, Cisco CCNA, Google, entre otras).
- **Proyectos** — casos prácticos de arquitectura cloud y DevOps, con estado en vivo tomado de GitHub.
- **Contacto** — email, LinkedIn y GitHub.

---

## 📌 Proyectos destacados

### 🌐 Angular + AWS Static Hosting

SPA de Angular servida globalmente con CloudFront, sin exponer el bucket S3: S3 privado con Block Public Access, CloudFront con Origin Access Control, ACM y Route 53, con despliegue automatizado vía GitHub Actions autenticado por OIDC.

**Tecnologías:** Angular, AWS, Terraform, CloudFront, S3.

---

### 🏢 AWS Organizations Landing Zone

Arquitectura multi-cuenta empresarial con AWS Organizations, aislamiento real entre Dev y Prod, SCPs y logs centralizados.

**Tecnologías:** AWS Organizations, Terraform, S3, IAM, VPC.

---

### 🔁 Pipeline Jenkins para aplicación PHP dockerizada

Aplicación PHP desplegada con Docker Compose, Apache, MySQL y phpMyAdmin, con pipeline de Jenkins (build, análisis, tests, deploy con rollback automático).

**Tecnologías:** Jenkins, Docker, PHP, MySQL, CI/CD.

---

### ⚖️ Balanceo web con HAProxy y Apache

Balanceador HAProxy delante de un cluster Apache en Docker, con health checks activos y failover automático en segundos.

**Tecnologías:** HAProxy, Apache, Docker, HA.

---

### 📱 Reserva de Salas con Flutter y Firebase

Aplicación móvil para gestionar reservas de salas, con detección de conflictos en tiempo real vía listeners de Firestore.

**Tecnologías:** Flutter, Firebase, Firestore, Dart.

---

## 🛠️ Tecnologías utilizadas

**Cloud:** AWS · GCP · Azure · IAM · VPC · EC2 · S3 · AWS Organizations
**Containers & Orquestación:** Docker · Kubernetes · GKE · Helm
**IaC & Automatización:** Terraform · Ansible · Bash · PowerShell · YAML
**CI/CD:** Jenkins · GitHub Actions · HAProxy
**Observabilidad:** Cloud Logging · Trazas y logs · Alarmas
**Bases de Datos:** PostgreSQL · Oracle PL/SQL
**Sistemas & ITSM:** Linux · Windows · Redes · Remedy · SAP · Geneva · Amdocs
**Frontend:** Flutter
**Lenguajes:** PHP · Python · Java · SQL · Git · XML · JSON · Dart

---

## ✨ Funcionalidades del sitio

- 🌗 **Modo claro / oscuro**, con preferencia guardada en el navegador.
- 🌐 **Español / inglés**, con traducción completa de la interfaz y los proyectos.
- ⌨️ **Terminal interactiva**: paleta de comandos (`/`, `Ctrl/Cmd+K` o clic en la terminal del hero) para navegar el sitio, descargar el CV, cambiar tema/idioma y algún easter egg.
- 📡 **Estado de proyectos en vivo**: cada card consulta la API de GitHub y muestra si el repo está activo, estable o archivado según su actividad real.
- 🖼️ **Diagramas de arquitectura** en ASCII por proyecto, con imagen ampliada en un lightbox.
- 📄 **Descarga directa del CV** en PDF.
- 📱 Diseño responsive, adaptado a móvil, tablet y escritorio.

---

## 📁 Estructura del proyecto

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js          # interacciones, animaciones, estado de proyectos vía GitHub API
│   └── i18n.js          # diccionario de traducciones ES/EN
├── img/                  # diagramas de arquitectura de cada proyecto
├── favicon.svg
├── Carmen_Clemente_Rentero_CV.pdf
└── README.md
```

## 🧱 Stack

HTML5 · CSS3 (custom properties, Grid/Flexbox) · JavaScript vanilla (ES6+) — sin frameworks, sin dependencias, sin build step.

---

## 💻 Cómo ejecutar en local

Al no depender de ningún build tool, basta con servir la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
# o
npx serve .
```

Y abrir `http://localhost:8000`.

---

## ☁️ Despliegue

Pensado para **GitHub Pages**: al tener `index.html` en la raíz, basta con activar Pages sobre la rama `main` (Settings → Pages → Deploy from branch → `main` / `root`).

---

## 📫 Contacto

- Email: [cclementerentero@gmail.com](mailto:cclementerentero@gmail.com)
- GitHub: [ccleren](https://github.com/ccleren)
- LinkedIn: [Carmen Clemente Rentero](https://www.linkedin.com/in/carmen-clemente-rentero/)
