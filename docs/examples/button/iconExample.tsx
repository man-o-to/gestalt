import { Button, Flex } from '@swipebox/morphe';

export default function Example() {
  return (
    <Flex alignItems="center" height="100%" justifyContent="center" width="100%">
      <Button
        accessibilityLabel="Notifications"
        iconEnd="arrow-down"
        iconStart="bell"
        size="lg"
        text="Notifications"
      />
    </Flex>
  );
}
