import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders updated hero and navbar links', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /светлый и живой участок/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Услуги' })).toHaveAttribute('href', '#services');
    expect(screen.getByRole('link', { name: 'Галерея' })).toHaveAttribute('href', '#gallery');
    expect(screen.getByRole('link', { name: 'Проекты' })).toHaveAttribute('href', '#projects');

    const ctaLinks = screen.getAllByRole('link', { name: 'Оставить заявку' });
    expect(ctaLinks[0]).toHaveAttribute('href', '#cta');
  });
});
