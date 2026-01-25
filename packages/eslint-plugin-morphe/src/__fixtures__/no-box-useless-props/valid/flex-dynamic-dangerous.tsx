// @ts-nocheck
import { Box } from '@swipebox/morphe';

export default function TestComponent() {
  return (
    <Box
      alignContent="start"
      dangerouslySetInlineStyle={{ __style: { display: true ? 'inline-flex' : 'flow-root' } }}
    />
  );
}
