import React, { useState, useEffect } from "react";

// Just tack on whatever genre or question type needed.
// Chain questions by having keys as answer choices
// Ex: Select RPG -> 'What draws you to RPGs'
const QuestionsBank = {
  start: {
    label: "What's your favorite genre?",
    options: ["RPG", "Shooter", "Strategy", "Platformer"],
  },
  RPG: {
    label: "What draws you to RPGs?",
    options: ["Deep lore", "Open exploration", "Character builds", "Story choices"],
  },
  Shooter: {
    label: "What do you love about shooters?",
    options: ["Competitive PvP", "Co-op missions", "Fast movement", "Tactical gameplay"],
  },
};

// Shows the above questionsbank questions
function Question(props) {
  const buttons = props.options.map((option) => (
          <button key={option} type="button" className="btn btn-outline-primary"
          onClick={() => props.onAnswer(option)}>{option}</button>
        ))
  return (
    <div className="mb-3">
      <label htmlFor="questions-label" className="form-label">{props.label}</label>
      <div className="d-flex flex-wrap gap-2">
        {buttons}
      </div>
    </div>
  )
}

function RenderBack(props) {
  if (props.answers.length > 0) {
    return <button type="button" className="btn btn-secondary" onClick={props.onBack}>Back</button>
  };
}

function RenderContent(props) {
    if (props.currKey !== 'done') {
      return (
        <div>
          <Question label={props.currQuestion.label}
          options={props.currQuestion.options} onAnswer={props.onAnswer}/>
          <RenderBack answers={props.answers} onBack={props.onBack}/>
        </div>
      )
    }
    // until we can filter a db for tags
    return (
      <p className="form-label">Recommendations coming soon.</p>
    );
}


export default function GameDiscovery() {
  const [currKey, setCurrKey] = useState('start');
  const [answers, setAnswers] = useState([]);
  const currQuestion = QuestionsBank[currKey];
  
  const handleAnswer = (answer) => {
    setAnswers((prev) => [...prev, { question: currQuestion.label, answer }]);
    setCurrKey(QuestionsBank[answer] ? answer : "done");
  }
  
  const handleBack = () => {
    const prevAnswers = answers.slice(0, -1);
    const prevKey = prevAnswers.length > 0 ? prevAnswers[prevAnswers.length - 1].answer : "start";
    setAnswers(prevAnswers);
    setCurrKey(prevKey);
  }
  //useEffect(() => {console.log(answers);}, [answers]);
  
  // uncomment above line of code if you want to see whats stored
  // in general, it is stored in format: 
  //   [
  //     {
  //         "question": "What's your favorite genre?",
  //         "answer": "RPG"
  //     },
  //     {
  //         "question": "What draws you to RPGs?",
  //         "answer": "Deep lore"
  //     }
  // ]

  return (
      <main className="discovery-page container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <h1 className="text-center">Game Discovery Survey</h1>
          <RenderContent currKey={currKey} currQuestion={currQuestion} 
          answers={answers} onAnswer={handleAnswer} onBack={handleBack}/>
        </div>
      </div>
    </main>
  )
}