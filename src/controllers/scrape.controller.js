const scrapeService = require('../services/scrape.service');

/**
 * GET /api/scrape?url=https://...
 * Extrae datos de la URL recibida usando Cheerio
 */
const scrapeUrl = async (req, res, next) => {
  try {
    const { url } = req.query;

    // Validación: url es requerida
    if (!url) {
      return res.status(400).json({
        error: 'Parámetro requerido',
        detalle: 'Debes enviar el parámetro "url". Ej: /api/scrape?url=https://example.com'
      });
    }

    // Validación: debe ser una URL válida
    try {
      new URL(url);
    } catch {
      return res.status(400).json({
        error: 'URL inválida',
        detalle: `"${url}" no es una URL válida. Incluye el protocolo (https://)`
      });
    }

    const resultado = await scrapeService.extraerDatos(url);
    return res.status(200).json(resultado);

  } catch (err) {
    next(err); // Lo pasa al middleware de error global
  }
};

module.exports = { scrapeUrl };
