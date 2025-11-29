# ad-l10
AD-18-1 WebStorageLab-Individual
# 🎨Almacenamiento Web

Aplicación en JavaScript que obtiene una lista de colores desde una API
pública, los guarda en **LocalStorage** y los muestra como tarjetas en
pantalla.

## ✨ Características

✔️ Consume la API `https://reqres.in/api/unknown`\
✔️ Maneja errores del fetch\
✔️ Guarda los datos en LocalStorage\
✔️ Valida datos corruptos o inexistentes\
✔️ Renderiza tarjetas dinámicamente en el DOM\
✔️ Evita múltiples llamadas a la API

## 🛠 Tecnologías utilizadas

-   HTML
-   CSS
-   JavaScript
-   Fetch API
-   LocalStorage

## 📌 Funcionamiento

1.  Cuando el usuario abre la página:
    -   Se intenta cargar la información desde LocalStorage.
2.  Si no existe:
    -   Se hace una petición GET a la API.
3.  Los datos se guardan en el navegador.
4.  Cada color se muestra en pantalla como una tarjeta:

-   Nombre del color\
-   Código Pantone\
-   Preview del color

## 🗃 Estructura del código

### ▶️ Petición fetch

``` js
const response = await fetch("https://reqres.in/api/unknown", {
  headers: {
    "x-api-key": "reqres-free-v1"
  }
});
```

### ▶️ Guardar datos

``` js
localStorage.setItem("colors", JSON.stringify(data.data));
```

### ▶️ Renderizar tarjetas

``` js
data.data.forEach(item => addItem(item));
```

## 🧠 Manejo de errores incluido

-   401 Unauthorized
-   JSON inválido
-   Datos corruptos
-   LocalStorage vacío

Ejemplo:

``` js
if (!saved || saved === "undefined" || saved === "null") {
  return;
}
```

## 🚀 Cómo ejecutar

1.  Descargar o clonar este repositorio
2.  Abrir el archivo `index.html` en el navegador
3.  Abrir consola para ver mensajes útiles

## 🧩 Posibles mejoras futuras

-   Botón para actualizar colores
-   Botón para limpiar localStorage
-   Manejo por try/catch global
-   Estilización con Bootstrap

## 👩‍💻 Autor

Creado como parte de una práctica para aprender Fetch + LocalStorage.
