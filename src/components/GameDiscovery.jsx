import React, { useState, useEffect } from "react";
// import gamesJson from '../data/10games.json';
import GameTile from "./GameTile";
import { getDatabase, ref, onValue } from "firebase/database";

// Just tack on whatever genre or question type needed.
// Chain questions by having keys as answer choices
// Ex: Select RPG -> 'What draws you to RPGs'
const QuestionsBank = {
  start: {
    label: "What kind of experience are you after?",
    options: ["Story & World", "Combat & Challenge", "Shooting", "Exploration"],
  },

  "Story & World": {
    label: "What draws you most to a story?",
    options: ["Fantasy", "Mythology", "Mercenary", "Turn-based"],
  },

  "Combat & Challenge": {
    label: "How do you like your combat?",
    options: ["Souls-like", "Action", "Difficult", "Monsters"],
  },

  "Shooting": {
    label: "What's your shooter style?",
    options: ["Survival", "Shooter", "Halo", "Banished"],
  },

  "Exploration": {
    label: "What kind of world do you want to explore?",
    options: ["Open-world", "Kingdom", "Prophecy", "Ruined"],
  },
};

function filterGames(answers, gamesData) {
  const terms = answers.map((a) => a.answer.toLowerCase());

  return gamesData.filter((game) => {
    const genre = game.genre.toLowerCase();
    const summary = game.summary.toLowerCase();

    return terms.some(
      (term) => genre.includes(term) || summary.includes(term)
    );
  });
}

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

    const results = filterGames(props.answers, props.gamesData);
    // until we can filter a db for tags

    const list = props.answers.map((a) => a.answer).join(" -> ");
    let gameContent;
    if (results.length === 0) {
      gameContent = <p className="text-muted">No matching games found.</p>
    } else {
      gameContent = (
        <div className="games-grid">
          {results.map((game) => <GameTile key={game.id} game={game} />)}
        </div>
      )
    }
    return (
      <div>
        <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
          Based on: {list}
        </p>
        {gameContent}
        <button type="button" className="btn btn-secondary mt-2" onClick={props.onRestart}>
          Start over
        </button>
      </div>
    );
}


export default function GameDiscovery() {
  const [currKey, setCurrKey] = useState('start');
  const [answers, setAnswers] = useState([]);
  const [gamesData, setGamesData] = useState([]);
  const currQuestion = QuestionsBank[currKey];

    useEffect(() => {
    const db = getDatabase();
    const gamesRef = ref(db, 'games');

    const unregister = onValue(gamesRef, (snapshot) => {
    const data = snapshot.val();

      const mapped = data.map((game) => ({
        id: game.id,
        title: game.name,
        genre: game.genres ? game.genres.map(g => g.name).join(', ') : '',
        rating: game.rating,
        reviewCount: game.reviews_count,
        img: game.background_image,
        price: game.price,
        summary: game.summary,
      }));
      setGamesData(mapped);
  });

  function cleanup() {
    unregister();
  }

    return cleanup;
  }, []);
  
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

  const handleRestart = () => {
    setAnswers([]);
    setCurrKey('start');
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
          answers={answers} 
          gamesData={gamesData} onAnswer={handleAnswer} onBack={handleBack} onRestart={handleRestart}/>
        </div>
      </div>
    </main>
  )
}