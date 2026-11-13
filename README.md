# Portfolio - Simon Flomenboim

Landing page moderna desarrollada con **React**, **Vite** y **Tailwind CSS**, diseñada fielmente a la propuesta gráfica.

---

## 🚀 Cómo ejecutar en desarrollo

Para probar y ver los cambios en tiempo real en tu navegador:

```bash
npm run dev
```

Esto abrirá la consola con un enlace local (por ejemplo `http://localhost:5173`).

Para generar la versión de producción optimizada:

```bash
npm run build
```

---

## ⚙️ Dónde cambiar los links y datos (¡Súper fácil!)

Todos los enlaces, redes sociales, textos y configuración están centralizados en un solo archivo:

📂 **[`src/data/portfolioData.js`](file:///c:/Users/simon/Documents/portfolio-simf/src/data/portfolioData.js)**

### 1. Links de Página 1 (RouteFlix) y Página 2
Dentro de `portfolioConfig.projects`:
```javascript
projects: [
  {
    id: "pagina-1",
    title: "RouteFlix",
    description: "Plataforma interactiva multimedia...",
    projectUrl: "https://TU-LINK-DE-ROUTEFLIX-AQUI.com", // 👈 Tu enlace aquí
    imageKey: "fotopagina1",
  },
  {
    id: "pagina-2",
    title: "Real Estate & Analytics Platform",
    description: "Dashboard inteligente y plataforma de gestión...",
    projectUrl: "https://TU-LINK-DE-PAGINA-2-AQUI.com",   // 👈 Tu enlace aquí
    imageKey: "fotopagina2",
  },
]
```

### 2. Tu Email de Recepción de Propuestas
En la propiedad `contactEmail`:
```javascript
contactEmail: "simonflomenboim@gmail.com", // 👈 Tu correo para recibir el draft
```

### 3. Redes Sociales (LinkedIn & GitHub)
En `socialLinks`:
```javascript
socialLinks: {
  linkedin: "https://www.linkedin.com/in/simon-flomenboim/",
  github: "https://github.com/Simiraider",
}
```

---

## ✉️ Funcionamiento del Draft de Contratación (Hire Me)

- Cuando un visitante/reclutador completa el formulario y presiona **"Send"**:
  1. Si faltan campos obligatorios, el botón cambia dinámicamente al estado de error (**"Error Sending ✕"** en rojo), tal como se especifica en el diseño.
  2. Si está completo, se redacta automáticamente una propuesta formal de contratación con todos los datos suministrados (Nombre, Email, Teléfono, Rol solicitado, Detalles del proyecto) y se abre su cliente de correo predeterminado dirigido a tu casilla con el asunto y cuerpo listos para enviar.
  3. El botón pasa al estado de confirmación (**"Sent ✓"** en verde).
  4. Además, se incluye la opción rápida de **"Copiar borrador de contratación"** al portapapeles por si el usuario prefiere pegarlo manualmente en Gmail, Outlook o webmail.
