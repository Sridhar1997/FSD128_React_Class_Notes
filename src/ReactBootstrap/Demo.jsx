import React from 'react';
import Button from 'react-bootstrap/Button';
import { BiAlarm } from "react-icons/bi";
import { CiBadgeDollar } from "react-icons/ci";

function Demo() {
  return (
    <>
     &nbsp;

      <Button variant="primary"><BiAlarm /> Primary</Button>   &nbsp;
      <Button variant="secondary"> <CiBadgeDollar /> Secondary</Button>  &nbsp;
      <Button variant="success">Success</Button> &nbsp;
      <Button variant="warning">Warning</Button> &nbsp;
      <Button variant="danger">Danger</Button> &nbsp;
      <Button variant="info">Info</Button> &nbsp;
      <Button variant="light">Light</Button> &nbsp;
      <Button variant="dark">Dark</Button> &nbsp;
      <Button variant="link">Link</Button> &nbsp;
    </>
  );
}

export default Demo;