Fauget Catering – Sitio Web de Restaurante

Fauget Catering es un servicio de catering de alta gama que cuenta con:

Página de inicio con sección principal (hero), sección “sobre nosotros”, carrusel de menú y características.

Sistema de reservaciones con proceso de reserva en múltiples pasos.

Página de contacto con formulario e información de ubicación.

Diseño responsivo usando Bootstrap.

Tecnologías Utilizadas
Vite – Herramienta de construcción y servidor de desarrollo.

React – Librería de interfaz de usuario.

Bootstrap 5 – Framework CSS.

React Bootstrap – Componentes de Bootstrap para React.

React Router – Enrutamiento del lado del cliente.

React Query – Obtención y almacenamiento en caché de datos.

Lucide React – Librería de íconos.

Sonner – Notificaciones tipo “toast”.

date-fns – Utilidades para formateo de fechas.

Primeros Pasos
Requisitos previos

Node.js (v18 o superior recomendado).

npm o yarn.

Instalación

sh
npm install
Iniciar servidor de desarrollo

sh
npm run dev
Disponible en http://localhost:8080.

Construir para producción

sh
npm run build
Genera la carpeta dist.

Previsualizar producción

sh
npm run preview
Estructura del Proyecto
Código
src/
├── components/ # Componentes reutilizables de React
│   ├── home/   # Componentes de la página de inicio
│   └── layout/ # Componentes de diseño (Navbar, Footer)
├── pages/      # Componentes de páginas
├── assets/     # Imágenes y recursos estáticos
├── hooks/      # Hooks personalizados de React
└── lib/        # Funciones utilitarias
Características
Diseño Responsivo – Funciona en todos los tamaños de dispositivos.

Temas Claro y  Oscuro – Elegante esquema de colores oscuros.

Reservación en Múltiples Pasos – Proceso de reserva paso a paso.

Formulario de Contacto – Forma sencilla de ponerse en contacto.

Animaciones Suaves – Experiencia de usuario mejorada.

Web totalmente responsive.

## Despliegue en Vercel

### Opción 1: Despliegue desde GitHub (Recomendado)

1. Sube tu código a GitHub:
```sh
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <tu-repositorio-github>
git push -u origin main
```

2. Ve a [Vercel](https://vercel.com) e inicia sesión con tu cuenta de GitHub

3. Haz clic en "Add New Project"

4. Importa tu repositorio de GitHub

5. Vercel detectará automáticamente que es un proyecto Vite y configurará:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

6. Haz clic en "Deploy"

### Opción 2: Despliegue con Vercel CLI

1. Instala Vercel CLI globalmente:
```sh
npm install -g vercel
```

2. Inicia sesión en Vercel:
```sh
vercel login
```

3. Despliega el proyecto:
```sh
vercel
```

4. Para despliegue en producción:
```sh
vercel --prod
```

### Variables de Entorno (si las necesitas)

Si tu proyecto requiere variables de entorno, agrégalas en el dashboard de Vercel:
1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agrega tus variables

### Dominio Personalizado

Para agregar un dominio personalizado:
1. Ve a tu proyecto en Vercel
2. Settings → Domains
3. Agrega tu dominio personalizado