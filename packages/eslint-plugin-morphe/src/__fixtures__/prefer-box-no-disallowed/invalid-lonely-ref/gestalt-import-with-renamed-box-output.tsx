// @ts-nocheck
import { useRef } from 'react';
import { Box as RenamedBox } from '@swipebox/morphe';
export default function TestElement() {
  const ref = useRef(null);
  return (
    <RenamedBox>
      <RenamedBox ref={ref}>
        <RenamedBox />
      </RenamedBox>
    </RenamedBox>
  );
}
