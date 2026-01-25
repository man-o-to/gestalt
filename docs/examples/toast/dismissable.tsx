import { Flex, Toast } from '@swipebox/morphe';

export default function Example() {
  return (
    <Flex alignItems="center" height="100%" justifyContent="center" width="100%">
      <Toast dismissButton={{ onDismiss: () => {} }} text="Your Pin was saved" />
    </Flex>
  );
}
