// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { Box,ScrollBoundaryContainer } from '@swipebox/morphe';

export default function TestComp() {
  return (
    <ScrollBoundaryContainer height={200} overflow="scrollY">
      <ScrollBoundaryContainer>
        <Box />
      </ScrollBoundaryContainer>
    </ScrollBoundaryContainer>
  );
}
