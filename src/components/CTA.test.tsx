import { fireEvent, render, screen } from '@testing-library/react';
import CTA from './CTA';

describe('CTA form', () => {
  it('shows validation messages for empty submit', () => {
    render(<CTA />);

    fireEvent.click(screen.getByRole('button', { name: 'Отправить заявку' }));

    expect(screen.getByText('Укажи имя (минимум 2 символа).')).toBeInTheDocument();
    expect(screen.getByText('Укажи телефон в формате +7 (999) 999-99-99.')).toBeInTheDocument();
    expect(screen.getByText('Нужно согласие на обработку данных.')).toBeInTheDocument();
  });

  it('submits form when values are valid', () => {
    render(<CTA />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Имя' }), {
      target: { value: 'Илья' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Телефон' }), {
      target: { value: '+7 (937) 999-39-66' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Комментарий (необязательно)' }), {
      target: { value: 'Нужен автополив и газон' },
    });
    fireEvent.click(screen.getByRole('checkbox', { name: /согласен на обработку/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Отправить заявку' }));

    expect(screen.getByText(/спасибо! заявка отправлена/i)).toBeInTheDocument();
  });
});

