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
  'tt18214172:1:1': 'https://drive.google.com/uc?export=download&id=1gftIuLheEcwl_qatqwgvT-kSLgWmQE9N',
  'tt18214172:1:2': 'https://drive.google.com/uc?export=download&id=1nY1SBl14X4ZorEQkHv7k2TDuA1IykuvX',
  'tt18214172:1:3': 'https://drive.google.com/uc?export=download&id=15GGf6yRB2sWnJGLcAiReAZt8OkOPN-a1',
  'tt18214172:1:4': 'https://drive.google.com/uc?export=download&id=19QbJfnjZw3yePOpSiSFW1tqR7pKCC8j4',
  'tt18214172:1:5': 'https://drive.google.com/uc?export=download&id=19sbG76cpmLG2ftfpD5o73olgqWl_mQel',
  'tt18214172:1:6': 'https://drive.google.com/uc?export=download&id=1qObjWFrO2sUB0CQdHL1TiYQfYIl6lxty',
  'tt18214172:1:7': 'https://drive.google.com/uc?export=download&id=1mkxKWSeLxJuvAGYqeSBeTS3IyZsGaPJu',
  'tt18214172:1:8': 'https://drive.google.com/uc?export=download&id=1nBA3-oY68l5zAc7DET2obhnIpxQMaBRp',
  'tt18214172:1:9': 'https://drive.google.com/uc?export=download&id=19wfVzpghEFBGS7DwVHGgrRKEP5gVpkh9',
  'tt18214172:1:10': 'https://drive.google.com/uc?export=download&id=1qmulRa7u4rSmf9P2bKoXZa2yECMzXAzv',
  'tt18214172:1:11': 'https://drive.google.com/uc?export=download&id=1wMqjBEL9P6dS5Q9bbWcl4Nkr3lnM0r71',
  'tt18214172:1:12': 'https://drive.google.com/uc?export=download&id=1TiKUPE83gsZCW7wqpH8VHGGLl5l_MY8f',
  'tt18214172:1:13': 'https://drive.google.com/uc?export=download&id=19jOVwCdBJmSQLIFGce9YtbM1RLZhmbBj',
  'tt18214172:1:14': 'https://drive.google.com/uc?export=download&id=1ZMAmSr7EMjloohuYacaIg77q1x9P9lVZ',
  'tt18214172:1:15': 'https://drive.google.com/uc?export=download&id=14aYfTkEegCdUC2BiStetoo9NP11nyZqr',
  'tt18214172:1:16': 'https://drive.google.com/uc?export=download&id=1_e66kF7cKai2-jAsUWDnMWa14g-d6BnL'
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
