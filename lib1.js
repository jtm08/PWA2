/*
 * lib1.js
 *
 * Este módulo obtiene los parámetros de la URL (n y d) y utiliza la
 * biblioteca QuickChart.io para generar un diagrama circular.  El diagrama
 * representa una fracción 1/d mediante d sectores iguales.  La imagen
 * resultante se inyecta en el elemento con id «contenido» de la página.
 */

// Extrae los parámetros de la cadena de consulta.  Ambos se convierten a
// enteros porque URLSearchParams devuelve cadenas.
const params = new URLSearchParams(window.location.search);
const n = parseInt(params.get('n'));
const d = parseInt(params.get('d'));

// Clase que crea el código fuente de la gráfica aprovechando QuickChart
class Quickchart {
  constructor(d) {
    this.d = d;
  }

  // Construye una cadena con d repeticiones de «1,» para que QuickChart
  // genere un gráfico de sectores con partes iguales.  Se retira la última
  // coma sobrante.
  crearCadunos() {
    let cadunos = '';
    for (let i = 0; i < this.d; i++) {
      cadunos += '1,';
    }
    // Elimina la coma final
    cadunos = cadunos.slice(0, -1);
    return cadunos;
  }

  // Devuelve la URL de la imagen generada por QuickChart para el valor d.
  generarSrcImg() {
    const datos = this.crearCadunos();
    // chd=t: lista de datos  - chs tamaño de la imagen  - chl etiqueta de leyenda
    const url =
      'https://quickchart.io/chart?cht=p3&chd=t:' +
      datos +
      '&chs=500x250&chl=' +
      '1/' + this.d;
    return url;
  }
}

// Crea una nueva instancia con el parámetro d y actualiza el contenido de la
// página con la imagen generada.
if (!isNaN(d) && d > 0) {
  const q = new Quickchart(d);
  const contenedor = document.getElementById('contenido');
  contenedor.innerHTML = '<img src="' + q.generarSrcImg() + '" alt="Gráfica de fracción" />';
}