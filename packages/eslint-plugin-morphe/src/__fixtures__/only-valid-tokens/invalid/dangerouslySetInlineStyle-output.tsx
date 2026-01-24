// @ts-nocheck
import { TOKEN_COLOR_BORDER_CONTAINER } from 'morphe-design-tokens';
import { Box } from 'morphe';

export default function TestElement() {
  return (
    <Box
      dangerouslySetInlineStyle={{
        __style: {
          backgroundColor: `${TOKEN_COLOR_BORDER_CONTAINER}` + 'var(--color-border-container)',
        },
      }}
    />
  );
}
