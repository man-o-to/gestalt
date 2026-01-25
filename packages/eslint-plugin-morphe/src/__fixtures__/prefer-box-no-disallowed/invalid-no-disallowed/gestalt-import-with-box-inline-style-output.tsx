// @ts-nocheck
import { Box } from '@swipebox/morphe';
export default function TestElement() {
  return (
    <Box>
      <Box onBlur={() => {}} dangerouslySetInlineStyle={{ __style: { marginTop: 200 } }}>
        <Box />
      </Box>
    </Box>
  );
}
