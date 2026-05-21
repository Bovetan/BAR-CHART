// URL del dataset oficial de FreeCodeCamp con datos del PIB de Estados Unidos
const url =
  "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json";

// Se solicita el archivo JSON usando fetch
fetch(url)
  .then(response => response.json())
  .then(data => {

    // El arreglo principal de datos viene dentro de data.data
    // Cada elemento tiene este formato: [fecha, valorGDP]
    const dataset = data.data;

    // Dimensiones del gráfico SVG
    const w = 900;
    const h = 500;
    const padding = 60;

    // Se crea el contenedor SVG donde se dibujará el gráfico
    const svg = d3
      .select("#chart")
      .append("svg")
      .attr("width", w)
      .attr("height", h);

    // Se crea el tooltip que aparecerá al pasar el mouse sobre una barra
    const tooltip = d3
      .select("body")
      .append("div")
      .attr("id", "tooltip");

    // Escala para el eje X basada en fechas
    const xScale = d3
      .scaleTime()
      .domain([
        d3.min(dataset, d => new Date(d[0])),
        d3.max(dataset, d => new Date(d[0]))
      ])
      .range([padding, w - padding]);

    // Escala para el eje Y basada en los valores del GDP
    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(dataset, d => d[1])])
      .range([h - padding, padding]);

    // Se crea el eje X usando la escala de tiempo
    const xAxis = d3.axisBottom(xScale);

    // Se crea el eje Y usando la escala lineal
    const yAxis = d3.axisLeft(yScale);

    // Se agrega el eje X al SVG
    svg
      .append("g")
      .attr("id", "x-axis")
      .attr("transform", `translate(0, ${h - padding})`)
      .call(xAxis);

    // Se agrega el eje Y al SVG
    svg
      .append("g")
      .attr("id", "y-axis")
      .attr("transform", `translate(${padding}, 0)`)
      .call(yAxis);

    // Se crean las barras del gráfico
    svg
      .selectAll("rect")
      .data(dataset)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("data-date", d => d[0])
      .attr("data-gdp", d => d[1])
      .attr("x", d => xScale(new Date(d[0])))
      .attr("y", d => yScale(d[1]))
      .attr("width", 3)
      .attr("height", d => h - padding - yScale(d[1]))

      // Evento al pasar el mouse sobre una barra
      .on("mouseover", function(event, d) {
        tooltip
          .style("opacity", 1)
          .attr("data-date", d[0])
          .html(`
            Fecha: ${d[0]}<br>
            GDP: ${d[1]}
          `)
          .style("left", event.pageX + 10 + "px")
          .style("top", event.pageY - 30 + "px");
      })

      // Evento al quitar el mouse de la barra
      .on("mouseout", function() {
        tooltip.style("opacity", 0);
      });

  });