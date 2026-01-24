import classicDark from 'morphe-design-tokens/dist/json/classic/variables-dark.json';
import classicLight from 'morphe-design-tokens/dist/json/classic/variables-light.json';
import vrDark from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-dark.json';
import vrCk from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-font-lineheight-ck.json';
import vrDefault from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-font-lineheight-default.json';
import vrJa from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-font-lineheight-ja.json';
import vrTall from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-font-lineheight-tall.json';
import vrTh from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-font-lineheight-th.json';
import vrVi from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-font-lineheight-vi.json';
import vrLight from 'morphe-design-tokens/dist/json/vr-theme-web-mapping/variables-light.json';
import useExperimentalTheme from '../utils/useExperimentalTheme';

const themes = {
  classic: { name: 'classic', light: classicLight, dark: classicDark },
  visualrefresh: {
    name: 'visualrefresh',
    light: vrLight,
    dark: vrDark,
    default: vrDefault,
    tall: vrTall,
    ck: vrCk,
    ja: vrJa,
    th: vrTh,
    vi: vrVi,
  },
  calico01: {
    name: 'calico01',
    light: vrLight,
    dark: vrDark,
    default: vrDefault,
    tall: vrTall,
    ck: vrCk,
    ja: vrJa,
    th: vrTh,
    vi: vrVi,
  },
} as const;

const useDesignTokens = ({
  forceTheme,
}: {
  forceTheme?: 'classic' | 'visualrefresh' | 'calico01';
}) => {
  const theme = useExperimentalTheme();

  let selectedTheme: 'classic' | 'visualrefresh' | 'calico01' = forceTheme ?? 'classic';

  if (!forceTheme && theme.VR01) {
    selectedTheme = 'visualrefresh';
  }
  if (!forceTheme && theme.CA01) {
    selectedTheme = 'calico01';
  }

  return themes[selectedTheme];
};

export default useDesignTokens;
