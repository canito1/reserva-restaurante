# Guía Rápida de Despliegue en Vercel

## Método Rápido (Vercel CLI)

### 1. Instalar Vercel CLI
```bash
npm install -g vercel
```

### 2. Iniciar sesión
```bash
vercel login
```

### 3. Desplegar
```bash
vercel
```

Sigue las instrucciones en pantalla:
- Set up and deploy? → Yes
- Which scope? → Selecciona tu cuenta
- Link to existing project? → No
- What's your project's name? → (presiona Enter para usar el nombre por defecto)
- In which directory is your code located? → ./ (presiona Enter)

### 4. Desplegar a Producción
```bash
vercel --prod
```

## Método con GitHub

### 1. Crear repositorio en GitHub
Ve a https://github.com/new y crea un nuevo repositorio

### 2. Subir código
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

### 3. Conectar con Vercel
1. Ve a https://vercel.com/new
2. Importa tu repositorio de GitHub
3. Vercel detectará automáticamente la configuración
4. Haz clic en "Deploy"

## Configuración Automática

El proyecto ya incluye `vercel.json` con la configuración necesaria:
- Build Command: `npm run build`
- Output Directory: `dist`
- Framework: Vite
- Rewrites para SPA (Single Page Application)

## URLs después del despliegue

Después del despliegue, recibirás:
- URL de preview: `https://tu-proyecto-hash.vercel.app`
- URL de producción: `https://tu-proyecto.vercel.app`

## Actualizaciones Automáticas

Si usas GitHub:
- Cada push a `main` desplegará automáticamente a producción
- Cada push a otras ramas creará un preview deployment

## Comandos Útiles

```bash
# Ver lista de despliegues
vercel ls

# Ver logs del último despliegue
vercel logs

# Eliminar un despliegue
vercel rm [deployment-url]

# Abrir el proyecto en el navegador
vercel open
```

## Solución de Problemas

### Error: "Command failed"
- Verifica que `npm run build` funcione localmente
- Revisa los logs en el dashboard de Vercel

### Error: "404 Not Found" en rutas
- El archivo `vercel.json` ya incluye los rewrites necesarios
- Si persiste, verifica que el archivo esté en la raíz del proyecto

### Error de dependencias
- Asegúrate de que todas las dependencias estén en `package.json`
- Ejecuta `npm install` localmente para verificar
