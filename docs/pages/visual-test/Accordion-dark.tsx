import { ColorSchemeProvider, DesignTokensProvider } from '@swipebox/morphe';
import ModuleVisualTest from './Accordion';

export default function Screenshot() {
  return (
    <ColorSchemeProvider colorScheme="dark">
      <DesignTokensProvider>
        <ModuleVisualTest />
      </DesignTokensProvider>
    </ColorSchemeProvider>
  );
}
