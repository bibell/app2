import { ListItem, Stack } from "@mui/material";
import React from "react";
import _ from "underscore";

const buttonStyle=["rgb(185 28 28)","rgb(0 173 239)","rgb(251 169 25)","rgb(159 77 157)","rgb(0 74 73)"];

const letterToColor = {
  'B': "rgb(185 28 28)",
  'I': "rgb(0 173 239)",
  'N': "rgb(251 169 25)",
  'G': "rgb(159 77 157)",
  'O': "rgb(0 74 73)"
};

class BallDisplay extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      shouldAnimate: false,
      currentBall: null,
      previousBall: null,
      previousBalls: [] // Track all previous balls
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const currentBall = _.where(nextProps.balls, { active: true })[0];
    let previousBall = prevState.currentBall;
    let previousBalls = [...prevState.previousBalls];

    // Check if we have a new ball
    if (currentBall && (!previousBall || currentBall.number !== previousBall.number)) {
      // Add the previous ball to history if it exists
      if (previousBall) {
        previousBalls = [previousBall, ...prevState.previousBalls].slice(0, 2); // Keep last 2 balls
      }
      return {
        shouldAnimate: true,
        currentBall: currentBall,
        previousBall: previousBall,
        previousBalls: previousBalls
      };
    }
    
    return {
      currentBall: currentBall,
      previousBall: previousBall,
      previousBalls: previousBalls
    };
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.shouldAnimate) {
      // Reset animation flag after animation completes
      setTimeout(() => {
        this.setState({ shouldAnimate: false });
      }, 800); // Matches animation duration
    }
  }

  render() {
    const { currentBall, previousBalls, shouldAnimate } = this.state;
    const calledCount = _.where(this.props.balls, { called: true }).length;
    const isWhiteTheme = localStorage.getItem("themeValue") === "White";

    // Get the balls to display
    const previousBall = previousBalls[0]; // Most recent previous ball
    const beforePreviousBall = previousBalls[1]; // Ball before that

    // Determine background based on theme and current ball
    let ballBackground;
    if (isWhiteTheme && currentBall) {
      ballBackground = letterToColor[currentBall.letter] || 'linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)';
    } else {
      ballBackground = 'linear-gradient(to bottom, #ffc839 5%, #e4840c 50%)';
    }

    const ballStyle = {
      background: ballBackground,
      //color:isWhiteTheme ? "#fff" : "black",
      width: '180px',
      height: '180px',
      borderRadius: '50%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'eurosilebold, sans-serif',
      textTransform: 'capitalize',
      position: 'relative',
      transform: shouldAnimate ? 'scale(1.1)' : 'scale(1)',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
      border: '3px solid rgba(255, 215, 0, 0.7)',
      transition: shouldAnimate ? 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)' : 'none',
      opacity: currentBall ? 1 : 0.5,
      marginTop: "-120px"
    };

    // Text styles
    const letterStyle = {
      fontSize: '40px',
      color:isWhiteTheme ? "white" : "black",
      marginTop: '-20px',
      marginBottom: '16px',
      fontWeight: 'bold',
      //color: 'black',
      color:isWhiteTheme ? "#fff" : "black",
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)'
    };

    const numberStyle = {
      fontSize: '90px',
      fontWeight: 'bold',
      //color: 'black',
      color:isWhiteTheme ? "#fff" : "black",
      textShadow: '3px 3px 6px rgba(0, 0, 0, 0.5)'
    };

    const counterStyle = {
      position: 'absolute',
      top: '10px',
      right: '10px',
      color: 'white',
      fontSize: '16px',
      fontWeight: 'bold',
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      borderRadius: '50%',
      width: '30px',
      height: '30px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    };

    // Helper function to get background for previous balls
    const getPreviousBallBackground = (ball) => {
      if (!isWhiteTheme) {
        return "linear-gradient(135deg, #FFD700 0%, #D4AF37 50%, #AA6C39 100%)";
      }
      return ball ? letterToColor[ball.letter] || "white" : "white";
    };

    const previousBallBorder = isWhiteTheme ? "1px solid #ccc" : "1px solid gold";
    const previousBallTextColor = isWhiteTheme ? "black" : "white";

    return (
      <>
        <div className="ball-container" style={ballStyle}>
          {currentBall ? (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                    position:"absolute",
                    background:'linear-gradient(to bottom, #fff521 35%, #9d9302 75%)', 
                    color: 'rgb(31 41 55 / var(--tw-text-opacity))',
                    //color:isWhiteTheme ? "#fff" : "black",
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    textFillColor: 'transparent',
                    display: 'inline-block',
                    padding: '0px 15px',
                    marginTop:"-120px"
                }}>
                  <span>{calledCount} / 75</span>
                </div>
                <span style={letterStyle}>
                  {currentBall.letter}
                </span>
                <span style={numberStyle}>
                  {currentBall.number}
                </span>
              </div>
            </>
          ) : (
            <div style={counterStyle}>
              {calledCount}
            </div>
          )}
        </div>
        
        <div style={{ width: '220px', margin: '0 auto', marginTop: "20px" }}>
          <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
            {/* Display the ball before previous (second most recent) */}
            {beforePreviousBall && (
              <ListItem sx={{
                background: getPreviousBallBackground(beforePreviousBall),
                border: previousBallBorder,

                width: "60px",
                height: "40px",
                borderRadius: "5px",
              //  color: previousBallTextColor,
                color:isWhiteTheme ? "#fff" : "black",
              }}>
                <span style={{
                  fontWeight: 'bold',
                  width: '20px',
                  height: '50px',
                  marginLeft: "-10px",
                  marginTop: "10px"
                }}>
                  {beforePreviousBall.letter}
                </span>
                <span style={{
                  fontWeight: "bold",
                  width: '20px',
                  height: '50px',
                  marginLeft: "2px",
                  marginTop: "10px"
                }}>
                  {beforePreviousBall.number}
                </span>
              </ListItem>
            )}

            {/* Display the previous ball (most recent) */}
            {previousBall && (
              <ListItem sx={{
                background: getPreviousBallBackground(previousBall),
                border: previousBallBorder,
                width: "60px",
                height: "40px",
                borderRadius: "5px",
                //color: previousBallTextColor
                color:isWhiteTheme ? "#fff" : "black",
              }}>
                <span style={{
                  fontWeight: 'bold',
                  width: '20px',
                  height: '50px',
                  marginLeft: "-10px",
                  marginTop: "10px"
                }}>
                  {previousBall.letter}
                </span>
                <span style={{
                  fontWeight: "bold",
                  width: '20px',
                  height: '50px',
                  marginLeft: "2px",
                  marginTop: "10px"
                }}>
                  {previousBall.number}
                </span>
              </ListItem>
            )}
          </Stack>
        </div>
      </>
    );
  }
}

export default BallDisplay;