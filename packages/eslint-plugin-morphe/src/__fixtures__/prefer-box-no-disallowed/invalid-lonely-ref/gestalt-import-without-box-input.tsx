// @ts-nocheck
import { useRef } from 'react';
import { Text, Flex } from '@swipebox/morphe';
export default function TestElement() {
  const ref = useRef(null);
  return (
    <div ref={ref}>
      <Text>Test</Text>
    </div>
  );
}
