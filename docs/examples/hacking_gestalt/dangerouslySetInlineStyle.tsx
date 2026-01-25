import { Box, Flex } from '@swipebox/morphe';
import { TOKEN_COLOR_PINK_FLAMINGLOW_400 } from '@swipebox/morphe-design-tokens';

export default function Example() {
  return (
    <Flex alignItems="center" height="100%" justifyContent="center" width="100%">
      <Box
        dangerouslySetInlineStyle={{
          __style: {
            backgroundColor: TOKEN_COLOR_PINK_FLAMINGLOW_400,
          },
        }}
        height={100}
        width={100}
      />
    </Flex>
  );
}
