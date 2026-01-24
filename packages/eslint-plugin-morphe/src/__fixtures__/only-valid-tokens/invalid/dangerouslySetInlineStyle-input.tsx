// @ts-nocheck
import { Box } from 'morphe';

export default function TestElement() {
  return (
    <Box
      dangerouslySetInlineStyle={{
        __style: {
          backgroundColor: 'var(--color-border-container)',
        },
      }}
    />
  );
}
