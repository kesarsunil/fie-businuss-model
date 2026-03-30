import { render, screen } from '@testing-library/react';
import App from './App';

test('renders sparkles page first', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /SECURE SYSTEM/i });
  expect(headingElement).toBeInTheDocument();
});
