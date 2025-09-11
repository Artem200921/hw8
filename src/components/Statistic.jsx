import React from "react";
import { Section } from "./Section";
import { Statistic as StatisticStyled } from "../styles/Statistic.js";

export class Statistic extends React.Component {
  render() {
    return (
      <StatisticStyled>
        <Section title="Statistic">
          <p>Good: {this.props.good} </p>
          <p>Neutral: {this.props.neutral} </p>
          <p>Bad: {this.props.bad} </p>
          <p>Total: {this.props.total} </p>
          <p>Positive feedback: {this.props.positive}%</p>
        </Section>
      </StatisticStyled>
    );
  }
}
