# 💖 Página de Sorpresa - Collage de Amor

Una hermosa página web con colores pasteles para sorprender a alguien especial.

## 📝 Personalización

### 1. Cambiar la fecha de inicio
En el archivo `script.js`, línea 2:
```javascript
const startDate = new Date('2024-01-01'); // Cambia esta fecha
```

### 2. Agregar tus fotos
- Crea una carpeta llamada `images` en este directorio
- Agrega tus fotos con nombres como: `foto1.jpg`, `foto2.jpg`, etc.
- En `index.html`, reemplaza los `<div class="photo-placeholder">` con:
```html
<img src="images/foto1.jpg" alt="Foto 1" style="width: 100%; height: 300px; object-fit: cover;">
```

### 3. Personalizar mensajes
- **Captions de fotos**: Edita el array `photoCaptions` en `script.js`
- **Razones por las que amas**: Edita las secciones `.reason-card` en `index.html`
- **Mensaje final**: Edita la sección `.message-box` en `index.html`
- **Tu nombre**: Busca "Tu nombre aquí" en `index.html` y cámbialo

## 🚀 Ver la página localmente

1. Abre el archivo `index.html` en tu navegador
2. O usa Live Server en VS Code

## 🌐 Deploy Gratuito

### Opción 1: GitHub Pages (Recomendado)
1. Crea un repositorio en GitHub
2. Sube todos los archivos
3. Ve a Settings → Pages
4. Selecciona la rama "main" y carpeta "root"
5. ¡Listo! Tu página estará en: `tuusuario.github.io/nombre-repo`

### Opción 2: Netlify
1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta del proyecto
3. ¡Deploy automático!

### Opción 3: Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu GitHub o sube los archivos
3. Deploy instantáneo

## 📱 Características

✨ Diseño responsivo (se ve bien en móvil y desktop)
💝 Colores pasteles suaves y románticos
⏱️ Contador de tiempo de relación
📷 Galería de fotos con modal
💖 Animaciones suaves y corazones flotantes
🎊 Efecto confetti
🎨 Totalmente personalizable

## 🎨 Colores Pasteles Usados

- Rosa pastel: #FFD6E8
- Lavanda pastel: #E5D4FF
- Azul pastel: #D4E5FF
- Menta pastel: #D4FFEA
- Durazno pastel: #FFE5D4
- Amarillo pastel: #FFF9D4

## 💡 Tips

- Usa fotos de buena calidad para mejor resultado
- Las fotos se recomienda que sean cuadradas o del mismo tamaño
- Puedes agregar más fotos duplicando las tarjetas `.photo-card`
- Prueba la página en tu móvil antes de compartirla

## ❤️ ¡Disfruta la sorpresa!

Hecho con amor 💕
