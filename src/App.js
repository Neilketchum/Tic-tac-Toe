import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('playerForm'); // 'playerForm', 'playing', 'gameOver'
  const [players, setPlayers] = useState({ player1: { firstName: '', lastName: '' }, player2: { firstName: '', lastName: '' } });
  const [scores, setScores] = useState({ player1: 0, player2: 0 });
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [board, setBoard] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);
  const [gameHistory, setGameHistory] = useState([]);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedPlayers = localStorage.getItem('ticTacToePlayers');
    const savedScores = localStorage.getItem('ticTacToeScores');
    
    if (savedPlayers) {
      setPlayers(JSON.parse(savedPlayers));
    }
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
    if (savedPlayers && savedScores) {
      setGameState('playing');
    }
  }, []);

  // Save to localStorage whenever players or scores change
  useEffect(() => {
    if (gameState === 'playing' || gameState === 'gameOver') {
      localStorage.setItem('ticTacToePlayers', JSON.stringify(players));
      localStorage.setItem('ticTacToeScores', JSON.stringify(scores));
    }
  }, [players, scores, gameState]);

  const handlePlayerSubmit = (player1Data, player2Data) => {
    setPlayers({
      player1: { firstName: player1Data.firstName, lastName: player1Data.lastName },
      player2: { firstName: player2Data.firstName, lastName: player2Data.lastName }
    });
    setGameState('playing');
    resetGame();
  };

  const handleStartNewGame = () => {
    localStorage.removeItem('ticTacToePlayers');
    localStorage.removeItem('ticTacToeScores');
    setPlayers({ player1: { firstName: '', lastName: '' }, player2: { firstName: '', lastName: '' } });
    setScores({ player1: 0, player2: 0 });
    setGameState('playerForm');
    setGameHistory([]);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer(1);
    setWinner(null);
  };

  const handlePlayAgain = () => {
    resetGame();
    setGameState('playing');
  };

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleCellClick = (index) => {
    if (board[index] || winner || gameState !== 'playing') return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer === 1 ? 'X' : 'O';
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      const winnerPlayer = gameWinner === 'X' ? 1 : 2;
      setWinner(winnerPlayer);
      setScores(prev => ({
        ...prev,
        [`player${winnerPlayer}`]: prev[`player${winnerPlayer}`] + 1
      }));
      setGameHistory(prev => [...prev, { winner: winnerPlayer, board: newBoard }]);
      setGameState('gameOver');
    } else if (newBoard.every(cell => cell !== null)) {
      setWinner('tie');
      setGameHistory(prev => [...prev, { winner: 'tie', board: newBoard }]);
      setGameState('gameOver');
    } else {
      setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
    }
  };

  const getPlayerName = (playerNum) => {
    if (!playerNum || !players[`player${playerNum}`]) {
      return 'Unknown Player';
    }
    const player = players[`player${playerNum}`];
    return `${player.firstName} ${player.lastName}`.trim();
  };

  const renderCell = (index) => {
    const isWinningCell = winner && winner !== 'tie' && gameHistory.length > 0 && 
      gameHistory[gameHistory.length - 1].board[index] === (winner === 1 ? 'X' : 'O');

    return (
      <button
        key={index}
        className={`cell ${board[index] ? `cell-${board[index].toLowerCase()}` : ''} ${isWinningCell ? 'winning-cell' : ''}`}
        onClick={() => handleCellClick(index)}
        disabled={board[index] || winner || gameState !== 'playing'}
      >
        {board[index]}
      </button>
    );
  };

  if (gameState === 'playerForm') {
    return <PlayerForm onSubmit={handlePlayerSubmit} />;
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Tic Tac Toe</h1>
        <div className="scoreboard">
          <div className={`player-info ${currentPlayer === 1 ? 'active' : ''}`}>
            <span className="player-name">{getPlayerName(1)}</span>
            <span className="player-symbol">(X)</span>
            <span className="score">{scores.player1}</span>
          </div>
          <div className="vs">VS</div>
          <div className={`player-info ${currentPlayer === 2 ? 'active' : ''}`}>
            <span className="player-name">{getPlayerName(2)}</span>
            <span className="player-symbol">(O)</span>
            <span className="score">{scores.player2}</span>
          </div>
        </div>
      </div>

      <div className="game-container">
        <div className="current-player">
          {winner ? (
            <div className="game-result">
              {winner === 'tie' ? (
                <h2>It's a Tie! 🤝</h2>
              ) : (
                <h2>🎉 {getPlayerName(winner)} Wins! 🎉</h2>
              )}
            </div>
          ) : (
            <h2>{getPlayerName(currentPlayer)}'s Turn</h2>
          )}
        </div>

        <div className="board">
          {Array(9).fill(null).map((_, index) => renderCell(index))}
        </div>

        <div className="game-controls">
          {gameState === 'gameOver' ? (
            <>
              <button className="btn btn-primary" onClick={handlePlayAgain}>
                Play Again
              </button>
              <button className="btn btn-secondary" onClick={handleStartNewGame}>
                Start New Game
              </button>
            </>
          ) : (
            <button className="btn btn-secondary" onClick={handleStartNewGame}>
              Start New Game
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// PlayerForm Component
function PlayerForm({ onSubmit }) {
  const [player1, setPlayer1] = useState({ firstName: '', lastName: '' });
  const [player2, setPlayer2] = useState({ firstName: '', lastName: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (player1.firstName.trim() && player1.lastName.trim() && 
        player2.firstName.trim() && player2.lastName.trim()) {
      onSubmit(player1, player2);
    }
  };

  return (
    <div className="player-form-container">
      <h1>Tic Tac Toe</h1>
      <p className="form-subtitle">Enter player names to start the game</p>
      
      <form onSubmit={handleSubmit} className="player-form">
        <div className="form-group">
          <h3>Player 1 (X)</h3>
          <div className="input-group">
            <input
              type="text"
              placeholder="First Name"
              value={player1.firstName}
              onChange={(e) => setPlayer1(prev => ({ ...prev, firstName: e.target.value }))}
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={player1.lastName}
              onChange={(e) => setPlayer1(prev => ({ ...prev, lastName: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <h3>Player 2 (O)</h3>
          <div className="input-group">
            <input
              type="text"
              placeholder="First Name"
              value={player2.firstName}
              onChange={(e) => setPlayer2(prev => ({ ...prev, firstName: e.target.value }))}
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={player2.lastName}
              onChange={(e) => setPlayer2(prev => ({ ...prev, lastName: e.target.value }))}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-large">
          Start Game
        </button>
      </form>
    </div>
  );
}

export default App;
