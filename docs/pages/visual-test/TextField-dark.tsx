import { ColorSchemeProvider, DesignTokensProvider } from 'morphe';
import TextFieldScreenshot from './TextField';

export default function Screenshot() {
  return (
    <ColorSchemeProvider colorScheme="dark">
      <DesignTokensProvider>
        <TextFieldScreenshot />
      </DesignTokensProvider>
    </ColorSchemeProvider>
  );
}
