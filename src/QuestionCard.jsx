  import { useState } from "react"
  // Step 1: Create a function component QuestionCard that receives { question, onAnswer }
    function QuestionCard ({question, onAnswer}) {
        // Step 2: Create a state variable for the user's input (starts as empty string "")            
        const [userInput, setUserInput] = useState("")
        // Step 3: Write a handleSubmit() function that:                                               
        //   - calculates points (for now just hardcode 100 — we'll add fuzzy scoring later)
        //   - calls onAnswer(points) to send the result up to App                                     
        //   - resets the input back to ""                                                             
        function handleSubmit() {
            const points = 100
            onAnswer(points)
            setUserInput("")
        }
        // Step 4: Return JSX with:                                                                    
        //   - A <p> showing question.question                  
        //   - An <input> tied to your state value (hint: value={} and onChange={})                    
        //   - A <button> that calls handleSubmit when clicked                                         
       return (
        <div>
        <p>{question.question}</p>
        <input value={userInput} onChange={(e)=>setUserInput(e.target.value)} />
        <button onClick={handleSubmit}>Submit</button>
        </div>
       )

    }   
    
    // Step 5: Export it  
    export default QuestionCard