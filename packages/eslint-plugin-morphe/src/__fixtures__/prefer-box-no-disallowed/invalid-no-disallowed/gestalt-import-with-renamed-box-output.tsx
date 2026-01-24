// @ts-nocheck
import { Box as RenamedBox } from 'morphe';
export default function TestElement() {
  return (
    <RenamedBox>
      <RenamedBox onBlur={() => {}}>
        <RenamedBox />
      </RenamedBox>
    </RenamedBox>
  );
}
