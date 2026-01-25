// @ts-nocheck
import { Box as RenamedBox } from '@swipebox/morphe';
export default function TestElement() {
  return (
    <RenamedBox>
      <RenamedBox onBlur={() => {}}>
        <RenamedBox />
      </RenamedBox>
    </RenamedBox>
  );
}
