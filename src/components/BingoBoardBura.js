import React from "react";
import _ from "underscore";

const buttonStyle = ["rgb(185 28 28)", "rgb(0 173 239)", "rgb(251 169 25)", "rgb(159 77 157)", "rgb(0 74 73)"];

class BingoBoard extends React.Component {
  componentDidMount() {
    addBlinkAnimation();
    addBackgroundBlinkAnimation();
  }

  render() {
    const { balls, currentCalledBall, bgcolors } = this.props;

    // Flatten balls into a single array
    const flattenedBalls = _.flatten(
      Object.keys(balls).map((key) => balls[key])
    );

    // Group balls into rows: 1-15, 16-30, etc.
    const rows = [];
    for (let i = 0; i < flattenedBalls.length; i += 15) {
      rows.push(flattenedBalls.slice(i, i + 15));
    }

    // Get ball style dynamically
    const getBallStyle = (ball) => {
      const isCurrentBall = ball.number === currentCalledBall?.number;
      
      const baseStyle = {
        width: "55px",
        backgroundColor: "white",
        height: "40px",
        borderRadius: "4px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: localStorage.getItem("themeValue") === "White" ? "17px" : "20px",
        fontWeight: "bold",
        textAlign: "center",
        transition: "all 0.3s ease",
        cursor: "pointer",
        marginRight: "4px",
        marginBottom: "8px",
        padding: "6px 16px",
      };

      if (isCurrentBall) {
        // Current called ball (continuous blinking)
        return {
          ...baseStyle,
          color: "black",
          border: "2px solid gold",
          animation: "backgroundBlink 0.3s infinite",
          boxShadow: "0 0 8px rgba(255, 215, 0, 0.8)",
          zIndex: 2  // Ensure blinking ball appears above others
        };
      } else if (ball.called) {
        // Previously called balls (no blinking)
        return {
          ...baseStyle,
          background: localStorage.getItem('themeValue') === "White" ? "black" : "linear-gradient(to bottom, #fff521 35%, #9d9302 75%)",
          //background:"#fff",
          color: localStorage.getItem('themeValue') === "White" ? "white" : "black",
          border: "1px solid #ffd700",
          boxShadow: "0 0 4px rgba(255, 215, 0, 0.5)",
          zIndex: 1
        };
      } else {
        // Uncalled balls
        return {
          ...baseStyle,
          //background: localStorage.getItem('themeValue') === "White" ? "#fff" : "linear-gradient(to bottom, #c31504 25%, #870e00 70%",
          background:"#fff",
          //color: localStorage.getItem('themeValue') === "White" ? "black" : "#ffebee",
          color:"black",
          //border: localStorage.getItem('themeValue') === "White" ? "0.5px solid rgb(209 213 219)" : "1px solid #ff2309",
          border:"none",
          zIndex: 0
        };
      }
    };

    const styles = {
      container: {
        textAlign: "center",
        backgroundColor: localStorage.getItem('themeValue'),
        padding: "20px",
        marginTop: "-95px",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
      boardContainer: {
        display: "flex",
        alignItems: "center",
        gap: "20px",
        position: "relative"
      },
      letterColumn: {
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        marginTop: "40px",
        backgroundColor: '#102030',
       
      },
      letterStyle: (index) => {
        /*
        const ballColors = [
          "#e74c3c", // B - Red
          "#3498db", // I - Blue
          "#f1c40f", // N - Yellow
          "#2ecc71", // G - Green
          "#9b59b6"  // O - Purple
        ];
        */
       const ballColors=[
        "#3498db",
        "#3498db",
        "#3498db",
        "#3498db",
        "#3498db"
       ]
        
        return {
          fontSize: "16px",
          fontWeight: "bold",
          color: "white",
          backgroundColor: ballColors[index],
          padding: "10px",
          borderRadius: "50%",
          border: "3px solid rgba(255, 255, 255, 0.7)",
          width: "50px",
          height: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginLeft: "-140px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3), inset 0 -5px 15px rgba(0, 0, 0, 0.4)",
          textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)",
          position: "relative",
          overflow: "hidden",
          ":before": {
            content: '""',
            position: "absolute",
            top: "10px",
            left: "10px",
            width: "15px",
            height: "15px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.4)",
            filter: "blur(1px)"
          }
        };
      },
      board: {
        display: "flex",
        flexDirection: "column",
        gap: "0px",
        padding: "5px",
        marginLeft: "40px",
        marginTop: "30px",
        position: "relative"
      },
      row: {
        display: "flex",
        justifyContent: "center",
        gap: "1px",
        backgroundColor: localStorage.getItem('themeValue'),
        marginBottom: "2px",
        position: "relative"
      },
    };

    return (
      <div style={styles.container}>
        <div style={styles.boardContainer}>
          <div style={styles.letterColumn}>
            {["B", "I", "N", "G", "O"].map((letter, index) => (
              <div key={letter} style={styles.letterStyle(index)}>
                {letter}
              </div>
            ))}
          </div>
          <div className="board" style={styles.board}>
            {rows.map((row, rowIndex) => (
              <div key={`row-${rowIndex}`} style={styles.row}>
                {row.map((ball) => (
                  <div key={ball.number} style={getBallStyle(ball)}>
                    {ball.number}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}

// Enhanced blinking animation
const addBlinkAnimation = () => {
  const styleSheet = document.styleSheets[0];
  if (!styleSheet) {
    console.error("Stylesheet not found. Blinking animation may not work.");
    return;
  }

  // Remove existing blink animation if it exists
  for (let i = 0; i < styleSheet.cssRules.length; i++) {
    if (styleSheet.cssRules[i].name === "blink") {
      styleSheet.deleteRule(i);
      break;
    }
  }

  // Add new enhanced blink animation
  styleSheet.insertRule(`
    @keyframes blink {
      0% {
        opacity: 1;
        transform: scale(1);
        box-shadow: 0 0 15px 8px rgba(255, 215, 0, 0.8);
      }
      50% {
        opacity: 0.8;
        transform: scale(1.05);
        box-shadow: 0 0 25px 15px rgba(255, 215, 0, 0.6);
      }
      100% {
        opacity: 1;
        transform: scale(1);
        box-shadow: 0 0 15px 8px rgba(255, 215, 0, 0.8);
      }
    }
  `, styleSheet.cssRules.length);
};

// First, add this animation definition at the top of your file after the imports
const addBackgroundBlinkAnimation = () => {
  const styleSheet = document.styleSheets[0];
  if (!styleSheet) {
    console.error("Stylesheet not found. Background blinking animation may not work.");
    return;
  }

  // Add background blink animation
  styleSheet.insertRule(`
    @keyframes backgroundBlink {
      0% {
        background: linear-gradient(to bottom, #fff521 35%, #9d9302 75%);
        transform: scale(1);
        box-shadow: 0 0 15px 8px rgba(255, 215, 0, 0.8);
      }
      50% {
        background: linear-gradient(to bottom, #ffd700 35%, #b8860b 75%);
        transform: scale(1.05);
        box-shadow: 0 0 25px 15px rgba(255, 215, 0, 0.6);
      }
      100% {
        background: linear-gradient(to bottom, #fff521 35%, #9d9302 75%);
        transform: scale(1);
        box-shadow: 0 0 15px 8px rgba(255, 215, 0, 0.8);
      }
    }
  `, styleSheet.cssRules.length);
};

export default BingoBoard;