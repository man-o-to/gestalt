import { Box, Datapoint } from '@swipebox/morphe';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Datapoint size="lg" title="Performance" value="Bad" />
    </Box>
  );
}
