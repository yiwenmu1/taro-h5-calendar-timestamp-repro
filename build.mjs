import { build } from 'esbuild';

await build({
  entryPoints: ['calendar.jsx'],
  bundle: true,
  outfile: 'bundle.js',
  define: {
    'process.env.TARO_ENV': '"h5"',
    'process.env.TARO_PLATFORM': '"web"',
    'process.env.NODE_ENV': '"production"'
  }
});
