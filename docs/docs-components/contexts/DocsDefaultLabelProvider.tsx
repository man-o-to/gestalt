import { ReactNode } from 'react';
import { DefaultLabelProvider } from 'morphe';

type Props = {
  children: ReactNode;
};

export default function DocsDefaultLabelProvider({ children }: Props) {
  return <DefaultLabelProvider labels={null}>{children}</DefaultLabelProvider>;
}
