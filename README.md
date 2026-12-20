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

### 📡 Spotter: detector de caídas masivas

Proyecto final del bootcamp. Detecta caídas masivas a partir de las incidencias de clientes de una operadora: API FastAPI + PostgreSQL en Amazon EKS, Prometheus con regla de alerta, dashboard de Grafana, avisos por correo con Alertmanager y Amazon SES, y clasificación de incidencias con IA (Amazon Bedrock) usando EKS Pod Identity.

**Tecnologías:** Amazon EKS, Terraform, Prometheus, Grafana, Bedrock, FastAPI, PostgreSQL, GitHub Actions.

---

### 🍷 Envero: sumiller virtual con RAG

Sumiller virtual para una tienda de vinos ficticia con RAG sobre Amazon Bedrock Knowledge Bases y S3 Vectors (Titan Embeddings V2 + Nova 2 Lite). Recomienda solo vinos del catálogo y cita sus fuentes. App en Docker Compose (FastAPI + nginx), sin claves estáticas: AssumeRole en local y OIDC en CI.

**Tecnologías:** Amazon Bedrock, S3 Vectors, Terraform, FastAPI, Docker, GitHub Actions.

---

### 🔍 Vision Lab: Rekognition serverless

Análisis de imágenes y vídeos con Amazon Rekognition en una arquitectura serverless orientada a eventos: API Gateway, tres Lambdas, S3, SNS y CloudFront con OAC, con CI/CD con aprobación manual vía GitHub Actions y OIDC.

**Tecnologías:** Lambda, Rekognition, API Gateway, CloudFront, S3, SNS, Terraform, Python.

---

### 🎮 Pokedex en Amazon EKS

Frontend Angular y dos APIs (Node.js y .NET) con MongoDB orquestados en Amazon EKS: un único ALB mediante Ingress, persistencia en EBS, IRSA para SES y todo desplegado con un solo `terraform apply`.

**Tecnologías:** Kubernetes, EKS, Terraform, Docker, MongoDB, GitHub Actions.

---

### 🏗️ CloudPulse: ECS con EC2 + Fargate

Tres microservicios en un clúster de Amazon ECS con tipos de lanzamiento mixtos (EC2 + Fargate), ALB con path-based routing, autoescalado a dos niveles y CloudWatch Container Insights, en 10 módulos de Terraform.

**Tecnologías:** ECS, Fargate, EC2, ALB, ECR, CloudWatch, Terraform, GitHub Actions.

---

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

**Cloud:** AWS · GCP · Azure · IAM · VPC · EC2 · S3 · AWS Organizations · Lambda
**IA & Machine Learning:** Amazon Bedrock · RAG · Knowledge Bases · S3 Vectors · Rekognition · Vertex AI
**Containers & Orquestación:** Docker · Kubernetes · GKE · Helm · EKS · ECS · Fargate
**IaC & Automatización:** Terraform · Ansible · Bash · PowerShell · YAML
**CI/CD:** Jenkins · GitHub Actions · HAProxy
**Observabilidad:** Cloud Logging · Prometheus · Grafana · CloudWatch · Trazas y logs · Alarmas
**Bases de Datos:** PostgreSQL · Oracle PL/SQL · MongoDB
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
