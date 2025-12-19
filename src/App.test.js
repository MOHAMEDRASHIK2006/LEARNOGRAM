import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import axios from 'axios';

// Mock lucide-react icons so the real App can import them safely in tests.
jest.mock('lucide-react', () => {
  const React = require('react');
  const make = (label) => (props) => React.createElement('span', props, label);
  return {
    Search: make('Search'),
    User: make('User'),
    Lock: make('Lock'),
    Film: make('Film'),
    X: make('X'),
    Loader2: (props) => React.createElement('div', props, 'Loading'),
    AlertTriangle: make('Alert'),
    LogIn: make('LogIn'),
  };
});

// Mock axios to avoid network calls during tests.
jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve({ data: { items: [] } })),
}));

test('renders app header', () => {
  render(<App />);
  // App header displays the application name "LEARNOGRAM"
  const headerElement = screen.getByText(/learnogram/i);
  expect(headerElement).toBeInTheDocument();
});

test('login flow navigates to search', async () => {
  render(<App />);

  // Fill in login form
  const username = screen.getByPlaceholderText(/username/i);
  const password = screen.getByPlaceholderText(/password/i);
  await userEvent.type(username, 'alice');
  await userEvent.type(password, 'password123');

  const loginBtn = screen.getByRole('button', { name: /login/i });
  await userEvent.click(loginBtn);

  // After login, the search input should appear
  const searchInput = await screen.findByPlaceholderText(/search for any topic/i);
  expect(searchInput).toBeInTheDocument();
});

test('signup password mismatch shows error', async () => {
  render(<App />);

  // Go to signup page
  const signUpSwitch = screen.getByRole('button', { name: /sign up/i });
  await userEvent.click(signUpSwitch);

  const username = screen.getByPlaceholderText(/username/i);
  const password = screen.getByPlaceholderText(/^password$/i);
  const confirm = screen.getByPlaceholderText(/confirm password/i);

  await userEvent.type(username, 'bob');
  await userEvent.type(password, 'a');
  await userEvent.type(confirm, 'b');

  const signUpBtn = screen.getByRole('button', { name: /sign up/i });
  await userEvent.click(signUpBtn);

  expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
});

test('search displays empty state when API returns no items', async () => {
  render(<App />);

  // Login first to reach search
  await userEvent.type(screen.getByPlaceholderText(/username/i), 'carol');
  await userEvent.type(screen.getByPlaceholderText(/password/i), 'pass');
  await userEvent.click(screen.getByRole('button', { name: /login/i }));

  const searchInput = await screen.findByPlaceholderText(/search for any topic/i);
  // Make sure axios.get resolves with expected shape for this test
  axios.get.mockResolvedValueOnce({ data: { items: [] } });

  await userEvent.type(searchInput, 'react hooks');
  await userEvent.click(screen.getByRole('button', { name: /search/i }));

  // Our axios mock returns empty items; expect the empty state message
  const emptyHeading = await screen.findByText(/start your learning journey/i);
  expect(emptyHeading).toBeInTheDocument();
});
