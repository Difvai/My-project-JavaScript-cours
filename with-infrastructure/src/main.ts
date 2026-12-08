import {
    demoEmail,
    demoPassword,
    validate,
    credentialsMatch,
    clearSession,
    saveSession,
    readSession,
} from './auth.ts';
import type { MessageType, Session } from './auth.ts';

function getElement<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);
    if (!element) throw new Error('Не найден элемент: ' + id);
    return element as T;
}

const form = getElement<HTMLFormElement>('login-form');
const emailInput = getElement<HTMLInputElement>('email');
const passwordInput = getElement<HTMLInputElement>('password');
const rememberInput = getElement<HTMLInputElement>('remember');
const message = getElement<HTMLParagraphElement>('form-message');
const logoutButton = getElement<HTMLButtonElement>('logout-button');

function showMessage(text: string, type: MessageType = 'info'): void {
    message.textContent = text;
    message.dataset.type = type;
}

function showFieldError(input: HTMLInputElement, text: string): void {
    getElement(input.id + '-error').textContent = text;
    input.setAttribute('aria-invalid', String(Boolean(text)));
    if (text) {
        input.classList.remove('invalid-shake');
        void input.offsetWidth;
        input.classList.add('invalid-shake');
    }
}

function renderSession(session: Session): void {
    emailInput.value = session.email;
    passwordInput.value = '';
    rememberInput.checked = session.remember;
    logoutButton.hidden = false;
    showMessage('Вход выполнен: ' + session.email, 'success');
}

function handleSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const credentials = {
        email: emailInput.value.trim().toLowerCase(),
        password: passwordInput.value,
    };
    const errors = validate(credentials);
    showFieldError(emailInput, errors.email);
    showFieldError(passwordInput, errors.password);

    if (errors.email || errors.password) {
        showMessage('Проверьте введённые данные.', 'error');
        (errors.email ? emailInput : passwordInput).focus();
        return;
    }

    if (!credentialsMatch(credentials)) {
        showMessage('Неверный логин или пароль.', 'error');
        return;
    }

    const session: Session = { email: credentials.email, remember: rememberInput.checked };
    renderSession(session);
    try {
        saveSession(session, localStorage, sessionStorage);
    } catch {
        showMessage('Вход выполнен, но браузер не разрешил сохранить сессию.');
    }
}

form.addEventListener('submit', handleSubmit);
[emailInput, passwordInput].forEach((input) => {
    input.addEventListener('input', () => {
        showFieldError(input, '');
        if (message.dataset.type === 'error') showMessage('');
    });
});

document.querySelectorAll<HTMLButtonElement>('[data-provider]').forEach((button) => {
    button.addEventListener('click', () => {
        showMessage('Вход через ' + button.dataset.provider + ' недоступен в учебной версии.');
    });
});

getElement('forgot-password').addEventListener('click', () => {
    showMessage('Тестовый логин: ' + demoEmail + ', пароль: ' + demoPassword);
});

logoutButton.addEventListener('click', () => {
    try {
        clearSession(localStorage, sessionStorage);
    } catch {
        /* Хранилище может быть недоступно. */
    }
    form.reset();
    showFieldError(emailInput, '');
    showFieldError(passwordInput, '');
    logoutButton.hidden = true;
    showMessage('Вы вышли из аккаунта.');
    emailInput.focus();
});

try {
    const session = readSession(localStorage, sessionStorage);
    if (session) renderSession(session);
} catch {
    // Хранилище недоступно.
}
