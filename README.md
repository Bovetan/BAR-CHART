# Bar Chart with D3.js

Proyecto de visualización de datos desarrollado con D3.js para el curso de FreeCodeCamp Data Visualization.

## Descripción

Este proyecto consume datos del PIB de Estados Unidos desde una API JSON y los representa mediante un gráfico de barras interactivo usando SVG y D3.js.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- D3.js

## Características implementadas

### Historia de usuario #1
La gráfica contiene un título principal con el id:

```html
id="title"
```

### Historia de usuario #2
La gráfica contiene un eje X implementado con:

```html
id="x-axis"
```

### Historia de usuario #3
La gráfica contiene un eje Y implementado con:

```html
id="y-axis"
```

### Historia de usuario #4
Ambos ejes generan automáticamente múltiples etiquetas de marca con la clase:

```html
class="tick"
```

### Historia de usuario #5
Cada dato del dataset se representa mediante un elemento:

```html
<rect class="bar">
```

### Historia de usuario #6
Cada barra contiene atributos personalizados:

```html
data-date
data-gdp
```

### Historia de usuario #7
Los atributos `data-date` mantienen el orden original del dataset.

### Historia de usuario #8
Los atributos `data-gdp` mantienen el orden original del dataset.

### Historia de usuario #9
La altura de cada barra representa proporcionalmente el valor del GDP.

### Historia de usuario #10
Cada barra se posiciona correctamente respecto al eje X usando escalas temporales de D3.

### Historia de usuario #11
Cada barra se posiciona correctamente respecto al eje Y usando escalas lineales de D3.

### Historia de usuario #12
La gráfica incluye un tooltip interactivo con:

```html
id="tooltip"
```

### Historia de usuario #13
El tooltip contiene un atributo `data-date` correspondiente a la barra activa.

## Características técnicas

- Consumo de API JSON
- Renderizado dinámico SVG
- Escalas temporales y lineales
- Ejes automáticos con D3
- Tooltip dinámico
- Eventos hover
- Manipulación dinámica del DOM

## Ejecución

1. Abrir el proyecto en Visual Studio Code.
2. Ejecutar `index.html`.
3. Abrir el navegador.

## Autor

Boris Canto