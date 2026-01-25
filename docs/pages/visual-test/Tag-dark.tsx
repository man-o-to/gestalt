import { ColorSchemeProvider, DesignTokensProvider } from '@swipebox/morphe';
import TagVisualSnapshot from './Tag';

export default function Snapshot() {
  return (
    <ColorSchemeProvider colorScheme="dark">
      <DesignTokensProvider>
        <TagVisualSnapshot />
      </DesignTokensProvider>
    </ColorSchemeProvider>
  );
}
