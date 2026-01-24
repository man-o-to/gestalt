// eslint-disable-next-line import/no-relative-packages
import { acornInjectPlugins, plugins } from '../morphe-core/build';

const rollupConfig = {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/morphe-datepicker.js',
      format: 'umd',
      name: 'morphe-datepicker',
      exports: 'named',
      globals: {
        react: 'React',
        classnames: 'classnames',
        'classnames/bind': 'classnames',
        'react-dom': 'ReactDOM',
        'react-datepicker': 'ReactDatePicker',
      },
      sourcemap: true,
    },
    {
      file: 'dist/morphe-datepicker.es.js',
      format: 'es',
      name: 'morphe-datepicker',
      exports: 'named',
      globals: {
        react: 'React',
        classnames: 'classnames',
        'classnames/bind': 'classnames',
        'react-dom': 'ReactDOM',
        'react-datepicker': 'ReactDatePicker',
      },
      sourcemap: true,
    },
  ],
  external: [
    'react',
    'react',
    'react/jsx-runtime',
    'react-dom/client',
    'classnames/bind',
    'classnames',
    'react-dom',
    'react-datepicker',
    'morphe',
  ],
  acornInjectPlugins,
  plugins: plugins('morphe-datepicker'),
};

export default rollupConfig;
