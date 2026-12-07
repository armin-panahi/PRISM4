import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderApp } from '@/test/render';
import ContactForm from './ContactForm';

describe('ContactForm', () => {
  it('shows translated, accessible errors and focuses the first invalid field (Persian)', () => {
    const onSubmit = vi.fn();
    renderApp(<ContactForm onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole('button', { name: 'بررسی در حالت نمایشی' }));

    const name = screen.getByLabelText('نام');
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('نام خود را وارد کنید.');
    expect(name).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows English errors when the language is English', () => {
    renderApp(<ContactForm />, { locale: 'en' });
    fireEvent.click(screen.getByRole('button', { name: 'Validate in Demo Mode' }));
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('Enter your name.');
  });

  it('displays an honest demo message and preserves user input without claiming delivery', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderApp(<ContactForm onSubmit={onSubmit} />, { locale: 'en' });
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Nima' } });
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'nima@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Testing honest demo form validation behavior.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Validate in Demo Mode' }));

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(/demo mode only/i),
    );
    expect(screen.getByRole('status')).toHaveTextContent(/no message was sent/i);
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Nima',
      email: 'nima@example.com',
      message: 'Testing honest demo form validation behavior.',
    });
    expect(screen.getByLabelText('Name')).toHaveValue('Nima');
    expect(screen.getByLabelText('Email')).toHaveValue('nima@example.com');
    expect(screen.getByLabelText('Message')).toHaveValue(
      'Testing honest demo form validation behavior.',
    );
  });

  it('prevents duplicate submits while a validation request is in progress', async () => {
    let resolveSubmit: () => void = () => {};
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        }),
    );

    renderApp(<ContactForm onSubmit={onSubmit} />, { locale: 'en' });
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Nima' } });
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'nima@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Prevent double submit during async call.' },
    });

    const submitButton = screen.getByRole('button', { name: 'Validate in Demo Mode' });
    fireEvent.click(submitButton);
    fireEvent.click(submitButton);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    resolveSubmit();
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(/demo mode only/i),
    );
  });

  it('shows an error message and keeps input values when submission fails', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('network error'));
    renderApp(<ContactForm onSubmit={onSubmit} />, { locale: 'en' });
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Nima' } });
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'nima@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Trigger error state safely.' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Validate in Demo Mode' }));
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(/could not complete/i),
    );
    expect(screen.getByLabelText('Name')).toHaveValue('Nima');
  });
});
