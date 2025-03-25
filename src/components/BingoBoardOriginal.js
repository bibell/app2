import React from "react";
import _ from "underscore";

class BingoBoard extends React.Component {
  render() {
    const { balls, currentCalledBall,bgcolors } = this.props;
    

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
        borderRadius: "8px", // Square with slight rounding
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "20px",
        fontWeight: "bold",
        textAlign: "center",
        boxSizing: "border-box",
        backgroundColor: ball.called ? "yellow" : "red",
        color: ball.called ? "black" : "white",
        border: "2px solid black",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
      };

      // Apply animation for the currently called ball
      if (
        currentCalledBall &&
        ball.letter === currentCalledBall.letter &&
        ball.number === currentCalledBall.number
      ) {
        style.animation = "blinkRotate 1s infinite";
      }

      return style;
    };

    const styles = {
      container: {
        textAlign: "center",
        backgroundColor: bgcolors.theme,
        padding: "20px",
        minHeight: "100vh",
        marginLeft:'20px',
        //width:'100%'
      },
      header: {
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        alignItems: "center",
        marginBottom: "20px",
      },
      gameText: {
        fontSize: "35px",
        fontWeight: "bold",
        color: "yellow",
      },
      statusText: {
        fontSize: "20px",
        backgroundColor: "yellow",
        color: "black",
        padding: "15px 20px",
        borderRadius: "5px",
        fontWeight: "bold",
      },
      moneyText: {
        fontSize: "20px",
        backgroundColor: "yellow",
        color: "black",
        padding: "5px 10px",
        borderRadius: "5px",
        fontWeight: "bold",
      },
      calledText: {
        fontSize: "20px",
        backgroundColor: "yellow",
        color: "black",
        padding: "5px 10px",
        borderRadius: "5px",
        fontWeight: "bold",
      },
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
        gap: "15px",
        fontWeight: "bold",
      },
      letterStyle: (index) => {
        const colors = ["blue", "red", "black", "green", "gold"];
        return {
          fontSize: "30px",
          fontWeight: "bold",
          color: colors[index],
          backgroundColor: "white",
          padding: "10px",
          borderRadius: "5px",
          width: "50px",
          height: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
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
      newGameButton: {
        marginTop: "20px",
        padding: "10px 20px",
        fontSize: "20px",
        backgroundColor: "orange",
        color: "black",
        fontWeight: "bold",
        border: "none",
        cursor: "pointer",
        borderRadius: "5px",
      },
    };

    return (
      <div style={styles.container}>
        {/* Game Info Section */}
        

        {/* Main Board Section */}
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



// CSS animation for blinking and rotating effect
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(
  `
  @keyframes blinkRotate {
    0% { opacity: 1; transform: rotate(0deg); }
    50% { opacity: 0.5; transform: rotate(180deg); }
    100% { opacity: 1; transform: rotate(360deg); }
  }
`,
  styleSheet.cssRules.length
);

export default BingoBoard;
