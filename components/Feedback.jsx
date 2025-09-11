import React from "react";
import { Section } from "./Section";
import { FeedbackDiv } from "../styles/Feedback";
// test
export class Feedback extends React.Component {
  render() {
    return (
      <FeedbackDiv>
        <Section title="Please, leave a feedback">
          <button onClick={this.props.options.good}>Good</button>
          <button onClick={this.props.options.neutral}>Neutral</button>
          <button onClick={this.props.options.bad}>Bad</button>
        </Section>
      </FeedbackDiv>
    );
  }
}
