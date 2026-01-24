// eslint-disable-next-line import/no-relative-packages
import { acornInjectPlugins, plugins } from '../morphe-core/build';

const rollupConfig = {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/morphe-charts.js',
      format: 'umd',
      name: 'morphe-charts',
      exports: 'named',
      globals: {
        react: 'React',
        classnames: 'classnames',
        'classnames/bind': 'classnames',
        'react-dom': 'ReactDOM',
        'recharts': 'Recharts',
      },
      sourcemap: true,
    },
    {
      file: 'dist/morphe-charts.es.js',
      format: 'es',
      name: 'morphe-charts',
      exports: 'named',
      globals: {
        react: 'React',
        classnames: 'classnames',
        'classnames/bind': 'classnames',
        'react-dom': 'ReactDOM',
        'recharts': 'Recharts',
      },
      sourcemap: true,
    },
  ],
  external: [
    'react',
    'react/jsx-runtime',
    'react-dom/client',
    'classnames/bind',
    'classnames',
    'react-dom',
    'recharts',
    'morphe',
  ],
  acornInjectPlugins,
  plugins: plugins('morphe-charts'),
};

export default rollupConfig;
