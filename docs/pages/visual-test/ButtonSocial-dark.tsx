import { ButtonSocial, ColorSchemeProvider } from 'morphe';

export default function Snapshot() {
  return (
    <ColorSchemeProvider colorScheme="dark">
      <ButtonSocial service="apple" type="continue" />
    </ColorSchemeProvider>
  );
}
