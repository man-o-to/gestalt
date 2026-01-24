import { Box } from 'morphe';
import { DatePicker } from 'morphe-datepicker';

export default function Example() {
  return (
    <Box padding={8} width="100%">
      <DatePicker id="datepicker" label="No virtual keyboard" onChange={() => {}} />
    </Box>
  );
}
