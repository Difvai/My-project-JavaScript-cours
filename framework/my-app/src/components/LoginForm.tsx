import { useState } from 'react';
import type { FormEvent } from 'react';
import {
    demoEmail,
    demoPassword,
    validate,
    credentialsMatch,
    saveSession,
    readSession,
    clearSession,
} from '../auth.js';
import type { Session, FieldErrors, MessageType } from '../auth.js';
import { InputField } from './InputField.js';
import { SocialButtons } from './SocialButtons.js';

function initialSession(): Session | null {
    try {
        return readSession(localStorage, sessionStorage);
    } catch {
        return null;
    }
}

export function LoginForm() {
    const [session, setSession] = useState<Session | null>(initialSession);
    const [email, setEmail] = useState(session?.email ?? '');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(session?.remember ?? false);
    const [errors, setErrors] = useState<FieldErrors>({ email: '', password: '' });
    const [message, setMessage] = useState<{ text: string; type: MessageType }>({
        text: session ? 'Вход выполнен: ' + session.email : '',
        type: session ? 'success' : 'info',
    });

    function showMessage(text: string, type: MessageType = 'info') {
        setMessage({ text, type });
    }

    function changeField(field: keyof FieldErrors, value: string) {
        if (field === 'email') setEmail(value);
        else setPassword(value);
        setErrors((current) => ({ ...current, [field]: '' }));
        if (message.type === 'error') showMessage('');
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const credentials = { email: email.trim().toLowerCase(), password };
        const fieldErrors = validate(credentials);
        setErrors(fieldErrors);

        if (fieldErrors.email || fieldErrors.password) {
            showMessage('Проверьте введённые данные.', 'error');
            const field = event.currentTarget.elements.namedItem(
                fieldErrors.email ? 'email' : 'password',
            );
            if (field instanceof HTMLInputElement) field.focus();
            return;
        }

        if (!credentialsMatch(credentials)) {
            showMessage('Неверный логин или пароль.', 'error');
            return;
        }

        const newSession = { email: credentials.email, remember };
        setSession(newSession);
        setEmail(credentials.email);
        setPassword('');
        try {
            saveSession(newSession, localStorage, sessionStorage);
            showMessage('Вход выполнен: ' + credentials.email, 'success');
        } catch {
            showMessage('Вход выполнен, но браузер не разрешил сохранить сессию.');
        }
    }

    function handleLogout() {
        try {
            clearSession(localStorage, sessionStorage);
        } catch {
            /* Хранилище недоступно. */
        }
        setSession(null);
        setEmail('');
        setPassword('');
        setRemember(false);
        setErrors({ email: '', password: '' });
        showMessage('Вы вышли из аккаунта.');
        document.getElementById('email')?.focus();
    }

    return (
        <form
            className="login-form"
            id="login-form"
            aria-labelledby="login-title"
            method="post"
            noValidate
            onSubmit={handleSubmit}
        >
            <h1 id="login-title">Вход в аккаунт</h1>
            <p className="subtitle">Добро пожаловать! Учебная форма.</p>
            <SocialButtons
                onSelect={(provider) =>
                    showMessage('Вход через ' + provider + ' недоступен в учебной версии.')
                }
            />
            <div className="separator">или по почте</div>
            <InputField
                id="email"
                label="Электронная почта"
                type="email"
                value={email}
                error={errors.email}
                onChange={(value) => changeField('email', value)}
            />
            <InputField
                id="password"
                label="Пароль"
                type="password"
                value={password}
                error={errors.password}
                onChange={(value) => changeField('password', value)}
            />
            <div className="form-options">
                <label className="remember">
                    <input
                        type="checkbox"
                        name="remember"
                        id="remember"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                    />
                    Запомнить меня
                </label>
                <button
                    className="text-button"
                    id="forgot-password"
                    type="button"
                    onClick={() =>
                        showMessage('Тестовый логин: ' + demoEmail + ', пароль: ' + demoPassword)
                    }
                >
                    Забыли пароль?
                </button>
            </div>
            <button className="submit-button" id="submit-button" type="submit">
                Войти
            </button>
            <button
                className="text-button logout-button"
                id="logout-button"
                type="button"
                hidden={!session}
                onClick={handleLogout}
            >
                Выйти из аккаунта
            </button>
            <p
                className="form-message"
                id="form-message"
                role="status"
                aria-live="polite"
                data-type={message.type}
            >
                {message.text}
            </p>
        </form>
    );
}
