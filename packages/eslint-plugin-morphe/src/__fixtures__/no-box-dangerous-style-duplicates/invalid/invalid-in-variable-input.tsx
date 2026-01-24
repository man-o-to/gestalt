// @ts-nocheck
import { Box } from 'morphe';

const invalidStyle = { __style: { backgroundColor: 'white' } };

export default function TestElement() {
  return <Box dangerouslySetInlineStyle={invalidStyle} />;
}
