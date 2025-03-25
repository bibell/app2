import React from "react";
import _ from "underscore";

class BingoBoard extends React.Component {
  render() {
    const { balls, currentCalledBall, bgcolors } = this.props;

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
    const getBallStyle = (balls) => {
       // Apply animation for the currently called ball
      let isCurrentBall=false;
       const currentCalledBall = _.where(this.props.balls, { active: true })[0];
      // console.log(currentCalledBall)
       if (balls.number === currentCalledBall?.number) {
              isCurrentBall = true;
          }

      // Set dynamic background color
      const backgroundColor = balls.called
        ? bgcolors==="White"? "black" : "yellow"
        : bgcolors === "black"
        ? "#a31a1a"
        : bgcolors === "red"
        ? "#a31a1a"
        : bgcolors
        

      // Set dynamic text color based on background
      const textColor = balls.called
        ? bgcolors==="White"?"White":"black"
        : bgcolors === "black"
        ? "white"
        : bgcolors === "yellow"
        ? "black"
        : bgcolors === "red"
        ? "#fff"
        : bgcolors === "white"
        ? "#fff"
        : "black";

      return {
        width: "50px",
        height: "40px",
        borderRadius: "4px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "20px",
        fontWeight: "bold",
        textAlign: "center",
        backgroundColor: backgroundColor,
        color: textColor,
        border: bgcolors==="White" ? "0.2px solid black" : "1px solid red",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
        animation: isCurrentBall ? "blink 1s infinite" : "none", // Blinking animation for the current called ball
      };
    };

    const styles = {
      container: {
        textAlign: "center",
        backgroundColor: bgcolors,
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
      },
      letterColumn: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      },
      letterStyle: (index) => {
        const colorArray = ["blue", "red", "gray", "green", "yellow"];
        return {
          fontSize: "15px",
          fontWeight: "bold",
          color: bgcolors==="White" ? "#fff" : "black",
          backgroundColor: bgcolors === "White" ? colorArray[index] : "#FF9800",
          padding: "10px",
          borderRadius: bgcolors==="White"? "10px" : "5px",
          border: "1px solid yellow",
          borderTop: "none",
          width: "40px",
          height: "35px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        };
      },
      board: {
        display: "grid",
        gap: "5px",
        padding: "15px",
        marginLeft: "50px",
      },
      row: {
        display: "flex",
        justifyContent: "center",
        gap: "5px",
        backgroundColor: bgcolors,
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
                {row.map((balls) => (
                  <div key={balls.number} style={getBallStyle(balls)}>
                    {balls.number}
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

// Add the blinking animation to the global styles
const styleSheet = document.styleSheets[0];
if (styleSheet) {
  styleSheet.insertRule(
    `
    @keyframes blink {
      0% { opacity: 1; }
      50% { opacity: 0.5; }
      100% { opacity: 1; }
    }
  `,
    styleSheet.cssRules.length
  );
} else {
  console.error("Stylesheet not found. Blinking animation may not work.");
}

export default BingoBoard;
