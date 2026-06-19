# Libro interactivo para Akeny

Proyecto preparado para abrirse directamente en Visual Studio Code.

## Estructura

```text
libro-akeny-corregido/
├── index.html
├── css/
│   ├── styles.css
│   ├── pages.css
│   └── animations.css
├── js/
│   ├── script.js
│   ├── pages.js
│   ├── audio-sync.js
│   └── interactions.js
└── assets/
    ├── fotos/
    ├── audio/
    ├── portada/
    └── decor/
```

## Cómo ejecutarlo

1. Extrae el ZIP.
2. Abre la carpeta completa en Visual Studio Code.
3. Instala la extensión **Live Server**.
4. Haz clic derecho en `index.html`.
5. Selecciona **Open with Live Server**.
6. Presiona **Abrir nuestro libro** para iniciar la música.

## Portada

La portada ya está incluida en:

```text
assets/portada/portada.png
```

No debes moverla ni cambiar su nombre, salvo que también cambies la ruta en `index.html`.

## Fotografías

Las fotografías están adaptadas con dos comportamientos:

- `object-fit: cover`: llena marcos fotográficos verticales u horizontales.
- `object-fit: contain`: muestra completa las imágenes tipo collage o con fondo transparente.

## Si no ves cambios

Presiona `Ctrl + F5` en el navegador para limpiar la caché.
Abre la consola con `F12 > Console` para comprobar que no existan errores rojos.
