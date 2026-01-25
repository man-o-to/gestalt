import { Flex, IconButton } from '@swipebox/morphe';

export default function Example() {
  return (
    <Flex alignItems="center" height="100%" justifyContent="center" width="100%">
      <IconButton
        accessibilityLabel="Share"
        icon="share"
        size="lg"
        tooltip={{ text: 'Send pin to others' }}
      />
    </Flex>
  );
}
