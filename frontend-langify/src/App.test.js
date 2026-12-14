import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('shows the first lesson and awards points for a correct answer', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /what does hola mean/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'hello' }));
  expect(screen.getByRole('status')).toHaveTextContent('Correct! +10 points');
  expect(screen.getByRole('button', { name: 'hello' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(screen.getByRole('heading', { name: /what does gracias mean/i })).toBeInTheDocument();
});

test('shows correction when the answer is wrong', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'goodbye' }));
  expect(screen.getByRole('status')).toHaveTextContent('The answer is hello.');
});

test('completes a lesson and resets for another attempt', () => {
  render(<App />);
  ['hello', 'thank you', 'water', 'book', 'dog', 'apple', 'school', 'friend'].forEach(answer => {
    fireEvent.click(screen.getByRole('button', { name: answer }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  });
  expect(screen.getByText('Score: 80 of 80 points.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Practice again' }));
  expect(screen.getByRole('heading', { name: /what does hola mean/i })).toBeInTheDocument();
});
