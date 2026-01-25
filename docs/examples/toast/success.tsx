import { Flex, Toast } from '@swipebox/morphe';

export default function Example() {
  return (
    <Flex alignItems="center" height="100%" justifyContent="center" width="100%">
      <Toast text="Password updated" type="success" />
    </Flex>
  );
}
