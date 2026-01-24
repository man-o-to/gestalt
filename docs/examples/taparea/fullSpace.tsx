import { Box, TapArea } from 'morphe';

export default function Example() {
  return (
    <Box color="secondary" height="100%" width="100%">
      <TapArea fullHeight fullWidth onTap={() => {}} />
    </Box>
  );
}
