import React, { useState, useEffect } from 'react';
import './newGameStyle.css'; // Import CSS for styling
import {Box,Typography} from '@mui/material'

const BingoGame = () => {
  const [calledNumbers, setCalledNumbers] = useState([]);
  const [selectedNumbers, setSelectedNumbers] = useState([]);
  const [currentRound, setCurrentRound] = useState(11854);
  const [timer, setTimer] = useState(27);

  const numbers = Array.from({ length: 48 }, (_, i) => i + 1);

  useEffect(() => {
    // Timer logic for rounds
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Function to simulate a number being called
  const callNumber = () => {
    const remainingNumbers = numbers.filter((num) => !calledNumbers.includes(num));
    if (remainingNumbers.length) {
      const randomNumber = remainingNumbers[Math.floor(Math.random() * remainingNumbers.length)];
      setCalledNumbers([...calledNumbers, randomNumber]);
    }
  };

  const toggleSelectNumber = (num) => {
    setSelectedNumbers((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  return (
    <div className="bingo-container">
      <header className="bingo-header">
        <div className="round-info">
          <p>Current round: {currentRound}</p>
          <p>Round timer: {timer}s</p>
        </div>
        <div className="jackpot-info">
          <h2>Mystery Jackpot</h2>
          <h1>3,983 Br</h1>
          <p>Color Bonus: 301 Br | No Match Bonus: 200 Br</p>
        </div>
      </header>

      <main className="bingo-main">
        <div className="numbers-board">
          {numbers.map((num) => (
            <div
              key={num}
              className={`number ${
                calledNumbers.includes(num) ? 'called' : ''
              } ${selectedNumbers.includes(num) ? 'selected' : ''}`}
              onClick={() => toggleSelectNumber(num)}
            >
              {num}
            </div>
          ))}
        </div>
      </main>

<Box>

<Box
  sx={{
    backgroundColor: "black",
    height: "90%",
    overflow: "scroll",
    padding: "10px",
    display: "grid",
    gridTemplateColumns: "repeat(10, 1fr)", // 10 buttons per row
    gap: "8px", // Adjusted spacing
  }}
>
  {Array.from({ length: 48 }, (_, index) => index + 1).map((buttonNumber) => {
    // Define the dynamic outer ball colors
    const outerColors = [
      "red",
      "yellow",
      "blue",
      "green",
      "purple",
      "orange",
      "gray",
      "pink",
    ];
    const outerColor = outerColors[(buttonNumber - 1) % outerColors.length];

    return (
      <button
        key={buttonNumber}
        onClick={(event) => this.handleButtonClick(buttonNumber, event)}
        style={{
          backgroundColor: outerColor, // Outer color
          width: "55px", // Reduced size
          height: "55px",
          border: "2px solid white", // Middle white border
          borderRadius: "50%", // Circular shape
          position: "relative",
          cursor: "pointer",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.5)", // Pool ball-like shadow
        }}
      >
        <Typography
          sx={{
            backgroundColor: "white", // Inner white circle
            color: "black", // Text color
            width: "38px", // Slightly smaller inner circle
            height: "38px",
            borderRadius: "50%", // Inner circle
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "bold",
            fontSize: "14px", // Font size matching reduced size
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)", // Centered inner circle
            boxShadow: "inset 0px 2px 4px rgba(0, 0, 0, 0.3)", // Slight shadow for realism
          }}
        >
          {buttonNumber}
        </Typography>
      </button>
    );
  })}
</Box>

</Box>

      <footer className="bingo-footer">
        <button onClick={callNumber}>Call Number</button>
        <div className="selected-numbers">
          <p>Selected Numbers: {selectedNumbers.join(', ')}</p>
        </div>
      </footer>
    </div>
  );
};

export default BingoGame;
