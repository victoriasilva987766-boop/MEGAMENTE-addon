const { addonBuilder, serveHTTP } = require('stremio-addon-sdk');

const manifest = {
  id: 'org.pessoal.megamente',
  version: '1.0.0',
  name: 'Megamente Nuvem',
  resources: ['stream'],
  types: ['series'],
  idPrefixes: ['tt'],
  catalogs: []
};

const episodios = {
  'tt18214172:1:1': 'https://LINK-DIRETO-AQUI/s01e01.mp4',
  'tt18214172:1:2': 'https://LINK-DIRETO-AQUI/s01e02.mp4'
};

const builder = new addonBuilder(manifest);

builder.defineStreamHandler(async ({ type, id }) => {
  const url = episodios[id];
  if (type === 'series' && url) {
    return { streams: [{ title: 'Nuvem', url }] };
  }
  return { streams: [] };
});

const port = process.env.PORT || 7000;
serveHTTP(builder.getInterface(), { port });
