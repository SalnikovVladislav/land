import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the new home page with menu and main sections', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getByText('Строители Самара')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /строим бассейны, кровлю, беседки и перголы/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Бассейны' })).toHaveAttribute('href', '/basseyny');
    expect(screen.getByRole('heading', { name: 'Основные направления работ' })).toBeInTheDocument();
  });

  it('renders the pools page when opened by route', () => {
    window.history.pushState({}, '', '/basseyny');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Бассейны под ключ в Самаре' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Типовые сценарии реализации' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Что ещё может сделать наша бригада' })).toBeInTheDocument();
  });
});
