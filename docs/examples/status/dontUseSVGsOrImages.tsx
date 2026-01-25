import { Box, Icon } from '@swipebox/morphe';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Icon accessibilityLabel="This item has an error" icon="workflow-status-problem" size="24" />
    </Box>
  );
}
