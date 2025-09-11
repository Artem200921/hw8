import React from 'react';
import { Notification } from "../styles/Notification.js";

export class Notification extends React.Component {
  render() {
    return <Notification>{this.props.message}</Notification>;
  }
}