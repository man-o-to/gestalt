import { Box } from '@swipebox/morphe';
import { DatePicker } from '@swipebox/morphe-datepicker';

export default function Example() {
  return (
    <Box padding={8} width="100%">
      <DatePicker id="datepicker" label="No virtual keyboard" onChange={() => {}} />
    </Box>
  );
}
