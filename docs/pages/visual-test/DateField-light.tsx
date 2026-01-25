import { Box, ColorSchemeProvider, DesignTokensProvider } from '@swipebox/morphe';
import { DateField } from '@swipebox/morphe-datepicker';

export default function Snapshot() {
  return (
    <ColorSchemeProvider colorScheme="light">
      <DesignTokensProvider>
        <Box color="default" padding={1}>
          <DateField
            helperText="Enter your date of birth"
            id="mainExample"
            label="Date of birth"
            name="test"
            onChange={() => {}}
            onClearInput={() => {}}
            onError={() => {}}
            value={null}
          />
        </Box>
      </DesignTokensProvider>
    </ColorSchemeProvider>
  );
}
