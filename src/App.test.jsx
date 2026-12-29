import { beforeEach, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

test('renders every section', () => {
  const { container } = render(<App />);
  for (const id of ['home', 'about', 'experience', 'apps', 'projects', 'education', 'contact']) {
    expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
  }
});

test('links to the Riceey pages', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Website & support' })).toHaveAttribute('href', '/riceey/');
  expect(screen.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '/riceey/privacy/');
});

test('toggles dark mode and remembers it', async () => {
  const { unmount } = render(<App />);
  const root = document.documentElement;
  expect(root).toHaveAttribute('data-bs-theme', 'light');

  await userEvent.click(screen.getByLabelText('Switch to dark mode'));
  expect(root).toHaveAttribute('data-bs-theme', 'dark');

  unmount();
  render(<App />);
  expect(root).toHaveAttribute('data-bs-theme', 'dark');

  await userEvent.click(screen.getByLabelText('Switch to light mode'));
  expect(root).toHaveAttribute('data-bs-theme', 'light');
});

test('expands an experience card', async () => {
  render(<App />);
  const header = screen.getByText('Kttipay | Sydney').closest('[aria-expanded]');
  expect(header).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(header);
  expect(header).toHaveAttribute('aria-expanded', 'true');
});

test('nav links scroll to their section', async () => {
  render(<App />);
  await userEvent.click(screen.getByText('Projects', { selector: '.nav-link' }));
  expect(window.scrollTo).toHaveBeenCalled();
});
