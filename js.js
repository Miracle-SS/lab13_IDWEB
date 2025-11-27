function mostrarResultado(texto) {
    document.getElementById("resultado").innerHTML = `<strong>Resultado:</strong><br>${texto}`;
  }
  
  function ejecutarSeleccion() {
    const num = parseInt(document.getElementById("selector").value);
    if (!num) return alert("Selecciona un ejercicio primero.");
    ejecutar(num);
  }
  
  function ejecutar(num) {
    switch (num) {
      case 3:
        let arr3 = prompt("Ingrese números separados por comas:").split(",").map(Number);
        let doblados = arr3.map(n => n * 2);
        mostrarResultado("Original: " + arr3 + "<br>Doblados: " + doblados);
        break;
  
      case 4:
        let arr4 = prompt("Ingrese números separados por comas:").split(",").map(Number);
        let positivos = arr4.filter(n => n >= 0);
        let cuadrados = positivos.map(n => n ** 2);
        let suma = cuadrados.reduce((a, b) => a + b, 0);
        mostrarResultado(`Positivos: [${positivos}]<br>Cuadrados: [${cuadrados}]<br>Suma total: ${suma}`);
        break;
  
      case 5:
        let oracion = prompt("Ingrese una oración:");
        let palabras = oracion.split(" ");
        let ordenadas = palabras.map(p => p.toUpperCase()).sort();
        mostrarResultado("Ordenadas: " + JSON.stringify(ordenadas));
        break;
  
      case 6:
        let nombres = prompt("Ingrese nombres separados por comas (algunos repetidos):").split(",");
        let setNombres = new Set(nombres.map(n => n.trim()));
        mostrarResultado("Sin repetidos: " + Array.from(setNombres).join(", "));
        break;
  
      case 7:
        let arr7 = prompt("Ingrese números separados por comas:").split(",").map(Number);
        let tieneDup = new Set(arr7).size !== arr7.length;
        mostrarResultado("¿Tiene duplicados?: " + tieneDup);
        break;
  
      case 8:
        let productos = new Map([
          ["arroz", 4.5],
          ["leche", 3.2],
          ["pan", 2.0],
          ["queso", 8.0]
        ]);
        let lista = prompt("Ingrese productos separados por comas (arroz, leche, pan, queso):").split(",");
        let total = 0;
        lista.forEach(p => {
          if (productos.has(p.trim())) total += productos.get(p.trim());
        });
        mostrarResultado("Total de la compra: S/ " + total.toFixed(2));
        break;
  
      case 9:
        let texto = prompt("Ingrese texto:");
        let palabras9 = texto.toLowerCase().split(/\s+/);
        let mapa = new Map();
        for (let p of palabras9) {
          mapa.set(p, (mapa.get(p) || 0) + 1);
        }
        let resultado = "";
        mapa.forEach((v, k) => resultado += `${k}: ${v}<br>`);
        mostrarResultado(resultado);
        break;
  
      case 10:
        let capitales = new Map([
          ["Perú", "Lima"],
          ["Chile", "Santiago"],
          ["Argentina", "Buenos Aires"]
        ]);
        let invertido = new Map([...capitales].map(([pais, capital]) => [capital, pais]));
        let salida = "";
        invertido.forEach((v, k) => salida += `${k} => ${v}<br>`);
        mostrarResultado(salida);
        break;
  
      case 11:
        let auto = {
          marca: prompt("Marca del auto:"),
          modelo: prompt("Modelo del auto:"),
          año: parseInt(prompt("Año del auto:")),
          detalles() {
            return `${this.marca} ${this.modelo} (${this.año})`;
          }
        };
        mostrarResultado("Detalles del auto: " + auto.detalles());
        break;
  
      case 12:
        let txt = prompt("Ingrese una palabra o frase:");
        txt = txt.toLowerCase().replace(/[^a-z]/g, "");
        let conteo = {};
        for (let letra of txt) conteo[letra] = (conteo[letra] || 0) + 1;
        mostrarResultado(JSON.stringify(conteo));
        break;
  
      case 13:
        const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
        const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };
  
        function combinarCatalogos(a, b) {
          let combinado = { ...a };
          for (let [prod, precio] of Object.entries(b)) {
            combinado[prod] = combinado[prod]
              ? Math.min(combinado[prod], precio)
              : precio;
          }
          for (let k in combinado) combinado[k] = combinado[k].toFixed(2);
          return combinado;
        }
  
        let resultado13 = combinarCatalogos(tiendaA, tiendaB);
        mostrarResultado("Catálogo combinado:<br>" + JSON.stringify(resultado13));
        break;
  
      case 14:
        const empleados = [
          { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
          { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
          { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
          { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
        ];
        function gestionarEmpleados(empleados) {
          const mapaAreas = {};
          for (let emp of empleados) {
            if (!mapaAreas[emp.area]) mapaAreas[emp.area] = { empleados: [], salarios: [] };
            mapaAreas[emp.area].empleados.push(emp.nombre);
            mapaAreas[emp.area].salarios.push(emp.salario);
          }
          for (let area in mapaAreas) {
            let s = mapaAreas[area].salarios;
            let promedio = s.reduce((a, b) => a + b, 0) / s.length;
            mapaAreas[area].promedio = promedio;
            delete mapaAreas[area].salarios;
          }
          return mapaAreas;
        }
        mostrarResultado(JSON.stringify(gestionarEmpleados(empleados), null, 2));
        break;
    }
  }  