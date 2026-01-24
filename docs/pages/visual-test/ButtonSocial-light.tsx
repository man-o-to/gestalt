import { ButtonSocial, ColorSchemeProvider } from 'morphe';

export default function Snapshot() {
  return (
    <ColorSchemeProvider colorScheme="light">
      <ButtonSocial service="apple" type="continue" />
    </ColorSchemeProvider>
  );
}
