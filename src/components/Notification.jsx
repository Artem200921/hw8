import React from "react";
import { Notification as NotificationStyled } from "../styles/Notification";

export class Notification extends React.Component {
  render() {
    return <NotificationStyled>{this.props.message}</NotificationStyled>;
  }
}
