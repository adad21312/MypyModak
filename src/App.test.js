// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MypyModak title', () => {
    render(<App />);
    const titleElement = screen.getByText(/MypyModak/i);
    expect(titleElement).toBeInTheDocument();
});
