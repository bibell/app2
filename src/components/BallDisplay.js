import React from "react";
import _ from "underscore";
import logo from "../logo.svg";

class BallDisplay extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      animate: false, // State to control the animation
    };
  }

  // Trigger animation when a new ball is called
  componentDidUpdate(prevProps) {
    const currentBall = _.where(this.props.balls, { active: true })[0];
    const prevBall = _.where(prevProps.balls, { active: true })[0];

    if (currentBall && (!prevBall || currentBall.number !== prevBall.number)) {
      this.setState({ animate: true }); // Start the animation
      setTimeout(() => this.setState({ animate: false }), 500); // Reset after animation ends
    }
  }

  render() {
    const currentBall = _.where(this.props.balls, { active: true })[0];

    // Inline styles for the ball container
    const ballStyle = {
      backgroundColor: "black",
      position: "relative",
      transform: this.state.animate ? "translateY(-20px)" : "translateY(0)", // Animation effect
      transition: "transform 0.5s ease-out", // Smooth transition
    };

    if (currentBall) {
      let color = "white";
      switch (currentBall.letter) {
        case "B":
          color = "blue";
          break;
        case "I":
          color = "red";
          break;
        case "N":
          color = "white";
          break;
        case "G":
          color = "green";
          break;
        case "O":
          color = "yellow";
          break;
        default:
          break;
      }

      return (
        <div
          id="ball"
          className={`${color} relative notranslate`}
          style={ballStyle} // Apply inline styles
        >
          <div id="ballcount" style={{ color: "gold" }}>
            {_.where(this.props.balls, { called: true }).length}
          </div>
          <div className="content">
            <span>
              <span className="ball-letter">{currentBall.letter}</span>
              <span className="ball-number">{currentBall.number}</span>
            </span>
          </div>
        </div>
      );
    } else {
      return (
        <div id="ball" className="white relative notranslate" style={ballStyle}>
          <div id="ballcount">{_.where(this.props.balls, { called: true }).length}</div>
          <div className="content">
            <span>
              <img src={logo} alt="BingoBet.net" />
            </span>
          </div>
        </div>
      );
    }
  }
}

export default BallDisplay;