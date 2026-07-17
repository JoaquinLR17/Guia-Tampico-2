# Guía Tampico

App de una sola página (React + Vite) con recomendaciones para nuestra boda en Tampico: eventos, hospedaje, qué hacer, escapadas, qué comer, cosas que probar, vida nocturna, itinerarios y consideraciones.

Construida con una arquitectura de componentes reutilizables, con identidad visual y contenido propios de Tampico, Tamaulipas.

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Desplegar en Vercel

1. Sube este proyecto a un repositorio de GitHub/GitLab/Bitbucket (o usa `vercel` CLI directo desde esta carpeta).
2. En Vercel: "Add New Project" → importa el repositorio.
3. Vercel detecta automáticamente Vite gracias a `vercel.json`. No se requiere configuración adicional.
4. Deploy.

Si usas la CLI de Vercel en vez de Git:

```bash
npm install -g vercel
vercel
```

## Imágenes

Coloca las imágenes finales en `public/images/` con los nombres exactos listados en `public/images/IMAGENES_PENDIENTES.txt` (60 archivos). Mientras una imagen no exista, la tarjeta muestra automáticamente un ícono de respaldo — no hay que tocar código para sustituirlas, solo colocar el archivo con el nombre correcto.

## Notas

- Todo el contenido vive en arreglos de JavaScript dentro de `src/App.jsx`.
- La paleta de colores (azul, verde, naranja, dorado, coral) está definida en variables CSS (`:root`) dentro de `App.jsx`.
- Sin dependencias de backend ni variables de entorno — es un sitio 100% estático.
