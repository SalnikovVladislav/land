import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders hero heading and navbar links', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /проектируем и обустраиваем участок/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Услуги' })).toHaveAttribute('href', '#services');
    expect(screen.getByRole('link', { name: 'Проекты' })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('link', { name: 'Вопросы' })).toHaveAttribute('href', '#faq');
    expect(screen.getByRole('link', { name: 'Оставить заявку' })).toHaveAttribute('href', '#cta');
  });
});
