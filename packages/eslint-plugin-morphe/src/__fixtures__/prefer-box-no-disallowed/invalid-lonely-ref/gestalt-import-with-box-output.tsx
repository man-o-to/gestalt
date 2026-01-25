// @ts-nocheck
import { useRef } from 'react';
import { Box } from '@swipebox/morphe';
export default function TestElement() {
  const ref = useRef(null);
  return (
    <Box>
      <Box ref={ref}>
        <Box />
      </Box>
    </Box>
  );
}
