import { ButtonSocial, ColorSchemeProvider } from '@swipebox/morphe';

export default function Snapshot() {
  return (
    <ColorSchemeProvider colorScheme="dark">
      <ButtonSocial service="apple" type="continue" />
    </ColorSchemeProvider>
  );
}
