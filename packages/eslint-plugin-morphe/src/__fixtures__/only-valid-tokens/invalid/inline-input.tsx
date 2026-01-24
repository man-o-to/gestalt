// @ts-nocheck
import { Box } from 'morphe';

export default function TestElement() {
  return (
    <Box>
      <div
        className="appContent"
        role="main"
        style={{
          backgroundColor: 'var(--color-border-error)',
        }}
      />
    </Box>
  );
}
