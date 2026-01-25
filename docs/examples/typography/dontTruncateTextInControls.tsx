import { Box, Button } from '@swipebox/morphe';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Box width={100}>
        <Button color="red" text="Go to..." />
      </Box>
    </Box>
  );
}
