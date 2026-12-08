import { afterEach, beforeEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { LoginForm } from '../src/components/LoginForm.js';
import { demoEmail, demoPassword } from '../src/auth.js';

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
});

afterEach(cleanup);

test('пустые поля вызывают сообщения об ошибках', () => {
    render(<LoginForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Войти', exact: true }));
    expect(screen.getByText('Введите корректную электронную почту.')).toBeTruthy();
    expect(screen.getByText('Пароль должен содержать минимум 8 символов.')).toBeTruthy();
});

test('неверный пароль не позволяет войти', () => {
    render(<LoginForm />);
    fireEvent.change(screen.getByLabelText('Электронная почта'), { target: { value: demoEmail } });
    fireEvent.change(screen.getByLabelText('Пароль'), { target: { value: 'Wrong123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Войти', exact: true }));
    expect(screen.getByRole('status').textContent).toBe('Неверный логин или пароль.');
});

test('успешный вход, восстановление и выход', () => {
    const first = render(<LoginForm />);
    fireEvent.change(screen.getByLabelText('Электронная почта'), { target: { value: demoEmail } });
    fireEvent.change(screen.getByLabelText('Пароль'), { target: { value: demoPassword } });
    fireEvent.click(screen.getByLabelText('Запомнить меня'));
    fireEvent.click(screen.getByRole('button', { name: 'Войти', exact: true }));
    expect(screen.getByRole('status').textContent).toBe('Вход выполнен: ' + demoEmail);
    expect(localStorage.getItem('lyapidevskii-session')).toBe(demoEmail);
    expect((screen.getByLabelText('Пароль') as HTMLInputElement).value).toBe('');
    first.unmount();
    render(<LoginForm />);
    expect(screen.getByRole('status').textContent).toBe('Вход выполнен: ' + demoEmail);
    fireEvent.click(screen.getByRole('button', { name: 'Выйти из аккаунта' }));
    expect(localStorage.getItem('lyapidevskii-session')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe('Вы вышли из аккаунта.');
});

test('кнопки соцсетей показывают честное сообщение об имитации входа', () => {
    render(<LoginForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Войти через Google' }));
    expect(screen.getByRole('status').textContent).toContain('недоступен');
});
