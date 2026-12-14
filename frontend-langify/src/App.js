import { useState } from 'react';
import './App.css';

const cards = [
  { word: 'hola', answer: 'hello', options: ['hello', 'goodbye', 'please'] },
  { word: 'gracias', answer: 'thank you', options: ['sorry', 'thank you', 'water'] },
  { word: 'agua', answer: 'water', options: ['bread', 'milk', 'water'] },
  { word: 'libro', answer: 'book', options: ['book', 'house', 'school'] },
  { word: 'perro', answer: 'dog', options: ['cat', 'dog', 'bird'] },
  { word: 'manzana', answer: 'apple', options: ['orange', 'pear', 'apple'] },
  { word: 'escuela', answer: 'school', options: ['school', 'street', 'store'] },
  { word: 'amigo', answer: 'friend', options: ['teacher', 'friend', 'family'] },
];

function App() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [missed, setMissed] = useState([]);
  const done = index === cards.length;
  const card = cards[index];

  function choose(option) {
    if (selected !== null || done) return;
    setSelected(option);
    if (option === card.answer) {
      setPoints(p => p + 10);
      setStreak(s => s + 1);
    } else {
      setMissed(m => [...m, card]);
      setStreak(0);
    }
  }
  function next() {
    if (selected === null || done) return;
    setIndex(i => i + 1);
    setSelected(null);
  }
  function restart() {
    setIndex(0);
    setSelected(null);
    setPoints(0);
    setStreak(0);
    setMissed([]);
  }

  return (
    <main className="app">
      <header><span className="eyebrow">SPANISH · BEGINNER</span><h1>Langify</h1>
        <p>Build vocabulary, one small win at a time.</p></header>
      <section className="stats" aria-label="Progress">
        <div><strong>{points}</strong><span>Points</span></div>
        <div><strong>{streak}</strong><span>Streak</span></div>
        <div><strong>{index}/{cards.length}</strong><span>Completed</span></div>
      </section>
      <progress aria-label="Lesson progress" value={index} max={cards.length} />
      {done ? <section className="lesson">
        <h2>Lesson complete!</h2>
        <p>Score: {points} of {cards.length * 10} points.</p>
        {missed.length > 0 && <><h3>Words to review</h3><ul>{missed.map(m => <li key={m.word}>{m.word} — {m.answer}</li>)}</ul></>}
        <button onClick={restart}>Practice again</button>
      </section> : <section className="lesson">
        <p className="eyebrow">QUESTION {index + 1} OF {cards.length}</p>
        <h2>What does <span lang="es">{card.word}</span> mean?</h2>
        <div className="options">{card.options.map(option => (
          <button key={option} className={selected === option ? 'selected' : ''} disabled={selected !== null} onClick={() => choose(option)}>{option}</button>
        ))}</div>
        {selected !== null && <><p role="status">{selected === card.answer ? 'Correct! +10 points' : 'The answer is ' + card.answer + '.'}</p>
          <button className="next" onClick={next}>Continue</button></>}
      </section>}
    </main>
  );
}

export default App;
