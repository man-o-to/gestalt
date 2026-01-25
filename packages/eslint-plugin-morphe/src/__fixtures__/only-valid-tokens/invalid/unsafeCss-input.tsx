// @ts-nocheck
import { Box } from '@swipebox/morphe';

export default function TestElement() {
  const getTableInlineStyle = () => `
.CustomColor tbody tr td > button[aria-label="collapse"] {
  background-color: var(--color-background-default);
}
`;

  return <div />;
}
