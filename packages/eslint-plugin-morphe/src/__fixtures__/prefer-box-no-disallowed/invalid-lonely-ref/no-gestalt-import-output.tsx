// @ts-nocheck
import { Box } from '@swipebox/morphe';
import { useRef } from 'react';
export default function TestElement() {
  const ref = useRef(null);
  return (
    <Box ref={ref}>
      <button />
    </Box>
  );
}
