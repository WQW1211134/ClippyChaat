// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ClippyChaat title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ClippyChaat/i);
    expect(titleElement).toBeInTheDocument();
});
