import { ButtonSocial, ColorSchemeProvider } from '@swipebox/morphe';

export default function Snapshot() {
  return (
    <ColorSchemeProvider colorScheme="light">
      <ButtonSocial service="apple" type="continue" />
    </ColorSchemeProvider>
  );
}
