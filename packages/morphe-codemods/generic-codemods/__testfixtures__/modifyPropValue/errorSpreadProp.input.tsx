// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { Box, Flex } from '@swipebox/morphe';

export default function TestComp() {
  const props = {}
  return (
    <Box {...props} width={400}>
      <Box {...props} >
        <Box/>
        <Flex {...props} width={400}/>
      </Box>
    </Box>
  );
}
