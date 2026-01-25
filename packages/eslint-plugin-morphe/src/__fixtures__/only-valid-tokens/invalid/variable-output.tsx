// @ts-nocheck
import { TOKEN_COLOR_WHITE_MOCHIMALIST_0 } from '@swipebox/morphe-design-tokens';
import { Box } from '@swipebox/morphe';

export default function TestElement() {
  const colorToken = `${TOKEN_COLOR_WHITE_MOCHIMALIST_0}` + 'var(--color-white-mochimalist-0)';

  return (
    <Box
      dangerouslySetInlineStyle={{
        __style: {
          backgroundColor: colorToken,
        },
      }}
    />
  );
}
