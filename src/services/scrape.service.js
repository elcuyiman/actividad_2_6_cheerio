const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Descarga el HTML de la URL y extrae datos con Cheerio.
 * Datos extraídos: título, descripción meta, y todos los headings h1/h2.
 *
 * @param {string} url - URL a procesar
 * @returns {object} - Datos estructurados extraídos
 */
const extraerDatos = async (url) => {
  // 1. Obtener el HTML remoto
  let html;
  try {
    const respuesta = await axios.get(url, { timeout: 8000 });
    html = respuesta.data;
  } catch (err) {
    const status = err.response?.status;
    if (status === 404) {
      const error = new Error(`La URL respondió con 404 - No encontrada`);
      error.statusCode = 404;
      throw error;
    }
    throw new Error(`No se pudo obtener el HTML: ${err.message}`);
  }

  // 2. Validar que el HTML no esté vacío
  if (!html || html.trim().length === 0) {
    const error = new Error('El HTML recibido está vacío');
    error.statusCode = 400;
    throw error;
  }

  // 3. Parsear con Cheerio
  const $ = cheerio.load(html);

  // Campo 1: Título de la página
  const titulo = $('title').first().text().trim() || 'Sin título';

  // Campo 2: Meta descripción
  const descripcion =
    $('meta[name="description"]').attr('content')?.trim() || 'Sin descripción';

  // Campo 3: Headings h1 y h2
  const headings = [];
  $('h1, h2').each((i, el) => {
    const texto = $(el).text().trim();
    if (texto) {
      headings.push({ tipo: el.tagName.toUpperCase(), texto });
    }
  });

  // Validar que se extrajo algo útil
  if (headings.length === 0 && titulo === 'Sin título') {
    const error = new Error('No se encontraron datos relevantes en la página');
    error.statusCode = 404;
    throw error;
  }

  return {
    url,
    extraidoEn: new Date().toISOString(),
    datos: {
      titulo,
      descripcion,
      headings,
    },
  };
};

module.exports = { extraerDatos };
