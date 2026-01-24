// @ts-nocheck
import { Box } from 'morphe';

export default function TestComponent() {
  return (
    <Box
      alignContent="start"
      dangerouslySetInlineStyle={{ __style: { display: true ? 'block' : 'flow-root' } }}
    />
  );
}
