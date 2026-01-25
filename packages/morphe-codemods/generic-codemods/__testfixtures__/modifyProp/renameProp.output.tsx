// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { Box, Flex } from '@swipebox/morphe';

export default function TestComp() {
  return (
    <Box width="100%" renameHeight={200}>
      <Box/>
      <Flex width="100%" height={200}/>
    </Box>
  );
}
