// @ts-nocheck
import { Box } from '@swipebox/morphe';

export default function TestElement() {
  return (
    <Box rounding={2} dangerouslySetInlineStyle={{ __style: { borderRadius: '8px 8px 0 0' } }} />
  );
}
