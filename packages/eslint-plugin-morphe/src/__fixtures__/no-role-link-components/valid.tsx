// @ts-nocheck
import { Fragment } from 'react';
import { Button, IconButton, TapArea } from '@swipebox/morphe';

export default function TestElement() {
  return (
    <Fragment>
      <TapArea role="button" />
      <IconButton role="button" size="md" />
      <Button />
    </Fragment>
  );
}
