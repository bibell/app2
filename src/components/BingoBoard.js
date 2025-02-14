import React from "react";
import _ from "underscore";

class BingoBoard extends React.Component {
  render() {
    const { balls, currentCalledBall } = this.props;

    // Flatten balls into a single array
    const flattenedBalls = _.flatten(
      Object.keys(balls).map((key) => balls[key])
    );

    // Group balls into rows: 1–15, 16–30, etc.
    const rows = [];
    for (let i = 0; i < flattenedBalls.length; i += 15) {
      rows.push(flattenedBalls.slice(i, i + 15));
    }

    // Get ball style dynamically
    const getBallStyle = (ball) => {
      let style = {
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        boxSizing: "border-box",
        transition: "transform 0.2s, box-shadow 0.2s",
      };

      if (ball.called) {
        // Custom styles based on the letter for called numbers
        if (ball.letter === "N") {
          style.backgroundColor = "white";
          style.color = "black";
        } else if (ball.letter === "G") {
          style.backgroundColor = "green";
          style.color = "white";
        } else if (ball.letter === "O") {
          style.backgroundColor = "gold";
          style.color = "black";
        } else if (ball.letter === "I") {
          style.backgroundColor = "red";
          style.color = "white";
        } else if (ball.letter === "B") {
          style.backgroundColor = "blue";
          style.color = "white";
        }

        // Add white border for called numbers
        style.border = "2px solid white";

        // Apply blink or rotation animation for the current called ball
        if (
          currentCalledBall &&
          ball.letter === currentCalledBall.letter &&
          ball.number === currentCalledBall.number
        ) {
          style.animation = "blinkRotate 1s infinite"; // Apply both blink and rotation
        }
      } else {
        // Default style for uncalled balls
        style.backgroundColor = "black";
        style.color = "gray";
      }

      return style;
    };

    return (
      <div className="board-container" style={styles.boardContainer}>
        <div style={styles.letterColumn}>
          {['B', 'I', 'N', 'G', 'O'].map((letter, index) => (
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
    );
  }
}

const styles = {
  boardContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    flexDirection: "row",
   
  },
  letterColumn: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "20px",
    alignItems: "center",
    height: "90%",
    fontWeight:'bold',
    fontSize:'40px',
    backgroundColor:'#fff',
    marginLeft:'50px'
  },
  letterStyle: (index) => {
    const colors = ["blue", "red", "black", "green", "gold"];
    return {
      fontSize: "30px",      // Font size for the letter
      fontWeight: "bold",
      color: colors[index],  // Specific letter color
      backgroundColor: "white", // White background for all letters
      padding: "10px",        // Padding around the letters
      borderRadius: "5px",    // Optional: rounded corners for better appearance
      textAlign: "center",    // Center text inside the div
      width: "50px",          // Set width for consistent letter size
      height: "50px",         // Set height for consistency
    };
  },
  board: {
    display: "grid",
    gap: "10px",
    justifyContent: "center",
    padding: "20px",
  },
  row: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
};

// CSS animation for blinking and rotating effect (ensure this is in your CSS file)
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes blinkRotate {
    0% { opacity: 1; transform: rotate(0deg); }
    50% { opacity: 0.5; transform: rotate(180deg); }
    100% { opacity: 1; transform: rotate(360deg); }
  }
`, styleSheet.cssRules.length);

export default BingoBoard;
