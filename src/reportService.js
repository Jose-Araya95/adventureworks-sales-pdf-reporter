const fs = require('fs');
const path = require('path');

function detectarNavegador() {
  const candidatos = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  return candidatos.find(ruta => ruta && fs.existsSync(ruta));
}

const executablePath = detectarNavegador();

const jsreport = require('jsreport')({
  templatingEngines: { allowedModules: '*' },
  chrome: executablePath ? { launchOptions: { executablePath } } : {}
});

let iniciado = false;

async function generarReportePDF({ fechaInicio, fechaFin, registros, rutaSalida }) {
  if (!iniciado) {
    await jsreport.init();
    iniciado = true;
  }

  const contenidoPlantilla = fs.readFileSync(
    path.join(__dirname, '../templates/reporte-ventas.hbs'),
    'utf8'
  );
  const contenidoHeaderFooter = fs.readFileSync(
    path.join(__dirname, '../templates/header-footer.hbs'),
    'utf8'
  );
  const helpersJs = fs.readFileSync(
    path.join(__dirname, '../templates/helpers.js'),
    'utf8'
  );

  const resultado = await jsreport.render({
    template: {
      content: contenidoPlantilla,
      engine: 'handlebars',
      recipe: 'chrome-pdf',
      helpers: helpersJs,
      chrome: {
        format: 'Letter',
        marginTop: '2.4cm',
        marginBottom: '1.8cm',
        marginLeft: '1.2cm',
        marginRight: '1.2cm'
      },
      pdfOperations: [
        {
          type: 'merge',
          template: {
            content: contenidoHeaderFooter,
            engine: 'handlebars',
            recipe: 'chrome-pdf',
            helpers: helpersJs,
            chrome: {
              format: 'Letter',
              marginTop: '0cm',
              marginBottom: '0cm',
              marginLeft: '0cm',
              marginRight: '0cm'
            }
          },
          mergeWholeDocument: true,
          renderForEveryPage: true
        }
      ]
    },
    data: {
      fechaInicio,
      fechaFin,
      registros
    }
  });

  fs.mkdirSync(path.dirname(rutaSalida), { recursive: true });
  fs.writeFileSync(rutaSalida, resultado.content);
  return rutaSalida;
}

async function cerrarJsreport() {
  if (iniciado) {
    await jsreport.close();
  }
}

module.exports = { generarReportePDF, cerrarJsreport };