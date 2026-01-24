// @ts-nocheck
import { Box } from 'morphe';
export default function TestElement() {
  return (
    <Box>
      <Box onBlur={() => {}} dangerouslySetInlineStyle={{ __style: { marginTop: 200 } }}>
        <Box />
      </Box>
    </Box>
  );
}
