# Tic Tac Toe - 2 Player React Game

A fully featured 2-player Tic Tac Toe game built with React, featuring player identification, score keeping, and localStorage persistence.

## 🎮 Complete Game Features

✅ **Player Identification**
- Form prompts for first and last names before game starts
- Full names displayed throughout the game

✅ **Score Keeping**
- Tracks wins for each player
- Scoreboard shows names and current scores
- Scores persist between rounds

✅ **Game Flow**
- Multiple rounds support
- Winner/tie declaration with animations
- "Play Again" button (keeps same players/scores)
- "Start New Game" button (resets everything)

✅ **Local Storage Integration**
- Automatically saves player names and scores
- Loads data on page refresh
- Clears data when "Start New Game" is clicked

✅ **Enhancements**
- Responsive design for mobile play
- Current player highlighting with animations
- Win/tie state animations and color changes
- Modern UI with gradients and smooth transitions

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Game Controls

- **Start Game**: Enter both players' first and last names
- **Play Again**: Restart the current game with same players and scores
- **Start New Game**: Reset everything and ask for new player names

## 📁 Project Structure (5 files total)

- `package.json` - Dependencies and scripts
- `public/index.html` - HTML template
- `src/index.js` - React entry point
- `src/App.js` - Main game component with all logic
- `src/App.css` - Complete styling with responsive design

## Technical Details

- Built with React 18
- Uses functional components with hooks
- localStorage for data persistence
- CSS Grid for responsive board layout
- CSS animations for enhanced UX
- Mobile-first responsive design

Enjoy playing! 🎮
