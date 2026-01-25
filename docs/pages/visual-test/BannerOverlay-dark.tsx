import { ColorSchemeProvider, DesignTokensProvider } from '@swipebox/morphe';
import BannerOverlay from './BannerOverlay';

export default function Example() {
  return (
    <ColorSchemeProvider colorScheme="dark">
      <DesignTokensProvider>
        <BannerOverlay />
      </DesignTokensProvider>
    </ColorSchemeProvider>
  );
}
