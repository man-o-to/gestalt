import { ColorSchemeProvider, DesignTokensProvider } from '@swipebox/morphe';
import ComboBoxClosedSnapshot from './ComboBox-closed';

export default function Snapshot() {
  return (
    <ColorSchemeProvider colorScheme="dark">
      <DesignTokensProvider>
        <ComboBoxClosedSnapshot />
      </DesignTokensProvider>
    </ColorSchemeProvider>
  );
}
