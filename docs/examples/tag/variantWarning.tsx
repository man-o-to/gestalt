import { Flex, Tag } from '@swipebox/morphe';

export default function Example() {
  return (
    <Flex alignItems="center" height="100%" justifyContent="center" width="100%">
      <Tag onRemove={() => {}} text="Warning tag" type="warning" />
    </Flex>
  );
}
