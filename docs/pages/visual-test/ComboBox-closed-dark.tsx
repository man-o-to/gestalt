import { ColorSchemeProvider, DesignTokensProvider } from 'morphe';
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
