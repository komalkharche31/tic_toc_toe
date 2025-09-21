import { useState } from 'react'
import './App.css'
import Confetti from 'js-confetti'
const confetti = new Confetti()
function App() {
const [board, setboard] = useState(Array(9).fill(null))
  const [isXturn, setIsXturn] = useState(true)  
  const [Winner, setWinner] = useState([])
  
  const renderSquare = (index) => {
    return (
      <button className="Square" onClick={()=>handleClick(index)}>{board[index]}</button>
    )   
  }
  const handleClick = (index)=>{
    console.log("CLick => ",index);
    if(board[index] != null){
      return null;
    }
    const newBoard = [...board];    
    newBoard[index] = isXturn ? 'X':'O';
    setboard(newBoard);
    setIsXturn(!isXturn)
    const WinnerCombination = checkWinner(newBoard);
   
    if (WinnerCombination.length > 0) {
       console.log("return =>",WinnerCombination);
      setWinner(WinnerCombination);
      confetti.addConfetti();
    }
  }

  const checkWinner = (board) =>{
      const Combination= [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
      ];
     const foundWinners = [];
     for (let i = 0; i < Combination.length; i++) {
       const [a, b, c] = [...Combination[i]]
       
       if(board[a] && board[a] == board[b] && board[b] == board[c]){ 
          foundWinners.push(board[a]); //add winner list        
       }
     }
    console.log("foundWinners = > ",[...new Set(foundWinners)] )
    return [...new Set(foundWinners)];
  }
  const handleReset = () =>{    
    setboard(Array(9).fill(null));
    setWinner([])
    
  }
  return (
    <>
      <div className="container">
         <div className="board">
            <div className="board-row"> {renderSquare(0)}</div>
            <div className="board-row"> {renderSquare(1)}</div>
            <div className="board-row"> {renderSquare(2)}</div>
         </div>
        <div className="board">
            <div className="board-row"> {renderSquare(3)}</div>
            <div className="board-row"> {renderSquare(4)}</div>
            <div className="board-row"> {renderSquare(5)}</div>
         </div>
        <div className="board">
            <div className="board-row"> {renderSquare(6)}</div>
            <div className="board-row"> {renderSquare(7)}</div>
            <div className="board-row"> {renderSquare(8)}</div>
         </div> 
        
      </div>
       {
          Winner.length > 0 ? `${Winner.join(' and ')} Winner(s) of the game` : null
        } <br></br>
      <button className="ResetBtn" onClick={handleReset}>
         Reset
       
      </button>
       
    </>
  )

}

export default App
