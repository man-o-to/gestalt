import { Box, Flex, Spinner, useReducedMotion } from '@swipebox/morphe';

export default function Example() {
  const reduced = useReducedMotion();
  return (
    <Box color="inverse" height="100%" width="100%">
      <Flex alignItems="center" height="100%" justifyContent="center" width="100%">
        <Spinner color="white" show={!reduced} />
      </Flex>
    </Box>
  );
}
