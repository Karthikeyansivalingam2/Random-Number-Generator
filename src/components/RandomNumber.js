
import React, { useState } from 'react';
import './RandomNumber.css';

function RandomNumber() {
    // State to store the generated random number
    // Initialize with null to indicate no number has been generated yet
    const [num, setNum] = useState(null);

    // Function to generate a random number between 1 and 100
    const generateRandom = () => {
        const randomNum = Math.floor(Math.random() * 100) + 1;
        setNum(randomNum);
    };

    return (
        <div className="container">
            <h1 className="title">Random Number Generator</h1>
            <div className="display-area">
                {/* Conditional rendering: if num is null, show placeholder, otherwise show number */}
                {num === null ? (
                    <p className="placeholder">No number generated yet</p>
                ) : (
                    <p className="generated-number">{num}</p>
                )}
            </div>
            <button className="generate-btn" onClick={generateRandom}>
                Generate Random Number
            </button>
        </div>
    );
}

export default RandomNumber;
