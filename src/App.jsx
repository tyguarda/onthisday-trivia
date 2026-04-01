// Step 1: Import useState from 'react'
// Step 2: Import questions from './questions'
import { useState } from 'react'
import { questions } from './questions'
import QuestionCard from './QuestionCard'

function App() {

  // Step 3: Create state for currentQuestionIndex (starts at 0)
  // Step 4: Create state for score (starts at 0)
  // Step 5: Create state for gamePhase (starts at 'playing')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [gamePhase, setGamePhase] = useState("playing")
  // Step 6: Derive the current question from questions array using currentQuestionIndex
const currentQuestion = questions[currentQuestionIndex]
  // Step 7: Write a handleAnswer(points) function that:
  //   - adds points to score
  //   - if it was the last question, set gamePhase to 'finished'
  //   - otherwise, move to the next question
  function handleAnswer(points) {
    const newScore = score + points
    setScore(newScore)
    if (currentQuestionIndex + 1 >= questions.length) {
      setGamePhase("finished")
    } else{
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }
  // Step 8: If gamePhase is 'finished', return a <h1> showing the final score
if (gamePhase === "finished") {
  return <h1>GAME OVER!</h1>
}
  // Step 9: Return some JSX showing:
  //   - A heading "On This Day"
  //   - The current question number out of total (e.g. "Question 1 of 12")
  //   - The current score
  //   - The current question text
return (
  <div>
    <h1>On This Day</h1>
    <p>Question {currentQuestionIndex + 1} of {questions.length} </p>
    <p>Score: {score} </p>
    <QuestionCard question={currentQuestion} onAnswer={handleAnswer}/>
  </div>
)

}
export default App
