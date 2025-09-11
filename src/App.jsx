import "./App.css";
import React from "react";
import { Feedback } from "./components/Feedback";
import { Statistic } from "./components/Statistic";
import { Notification } from "./components/Notification";

class App extends React.Component {
  state = {
    good: 0,
    neutral: 0,
    bad: 0,
    total: 0,
  };
  options = {
    good: () => {
      this.setState((prevState) => {
        return {
          good: prevState.good + 1,
          total: prevState.total + 1,
        };
      });
    },
    neutral: () => {
      this.setState((prevState) => {
        return {
          neutral: prevState.neutral + 1,
          total: prevState.total + 1,
        };
      });
    },
    bad: () => {
      this.setState((prevState) => {
        return {
          bad: prevState.bad + 1,
          total: prevState.total + 1,
        };
      });
    },
  };

  countPositiveFeedbackPercentage() {
    return this.state.good
      ? Math.round((this.state.good / this.state.total) * 100)
      : 0;
  }
  countTotalFeedback = (prev) => {
    this.setState(() => {
      return { total: prev.total + 1 };
    });
  };

  render() {
    return (
      <>
        <Feedback options={this.options} />
        {this.state.total === 0 ? (
          <Notification message="There is no feedback" />
        ) : (
          <Statistic
            good={this.state.good}
            neutral={this.state.neutral}
            bad={this.state.bad}
            total={this.state.total}
            positive={this.countPositiveFeedbackPercentage()}
          />
        )}
      </>
    );
  }
}

export default App;
