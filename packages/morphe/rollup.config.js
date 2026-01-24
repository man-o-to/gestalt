// eslint-disable-next-line import/no-relative-packages
import { acornInjectPlugins, plugins } from '../morphe-core/build';

const rollupConfig = {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/morphe.js',
      format: 'umd',
      name: 'morphe',
      exports: 'named',
      globals: {
        react: 'React',
        classnames: 'classnames',
        'classnames/bind': 'classnames',
        'react-dom': 'ReactDOM',
      },
      sourcemap: true,
    },
    {
      file: 'dist/morphe.es.js',
      format: 'es',
      name: 'morphe',
      exports: 'named',
      globals: {
        react: 'React',
        classnames: 'classnames',
        'classnames/bind': 'classnames',
        'react-dom': 'ReactDOM',
      },
      sourcemap: true,
    },
  ],
  external: [
    'react',
    'classnames/bind',
    'classnames',
    'react-dom',
    'react/jsx-runtime',
    'react-dom/client',
  ],
  acornInjectPlugins,
  plugins: plugins('morphe'),
};

export default rollupConfig;
