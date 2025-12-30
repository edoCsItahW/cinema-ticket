import { render, screen } from '@testing-library/react';
import App from './App';

test('渲染学习React链接', () => {
  render(<App />);
  const linkElement = screen.getByText(/学习react/i);
  expect(linkElement).toBeInTheDocument();
});
