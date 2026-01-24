// @ts-nocheck
import { useRef } from 'react';
import { Box, Flex, Text } from 'morphe';
export default function TestElement() {
  const ref = useRef(null);
  return (
    <Box ref={ref}>
      <Text>Test</Text>
    </Box>
  );
}
