// @ts-nocheck
import { Box, Flex as GestaltFlex } from 'morphe';

export default function TestElement() {
  return (
    <GestaltFlex>
      <Box marginBottom={3} rounding={2} />
      <GestaltFlex alignItems="center" justifyContent="start" />
    </GestaltFlex>
  );
}
