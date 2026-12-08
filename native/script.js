// Учебные данные, не предназначенные для настоящей авторизации.
const demoEmail = 'student@example.com';
const demoPassword = 'Demo1234';
const sessionKey = 'lyapidevskii-native-session';

const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberInput = document.getElementById('remember');
const message = document.getElementById('form-message');
const logoutButton = document.getElementById('logout-button');

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPassword = (password) => password.length >= 8;
const credentialsMatch = (email, password) =>
    email === demoEmail && password === demoPassword;

function showMessage(text, type = 'info') {
    message.textContent = text;
    message.dataset.type = type;
}

function showFieldError(input, text) {
    document.getElementById(input.id + '-error').textContent = text;
    input.setAttribute('aria-invalid', String(Boolean(text)));
    if (text) {
        input.classList.remove('invalid-shake');
        void input.offsetWidth;
        input.classList.add('invalid-shake');
    }
}

function clearSession() {
    localStorage.removeItem(sessionKey);
    sessionStorage.removeItem(sessionKey);
}

function saveSession(email, remember) {
    clearSession();
    const storage = remember ? localStorage : sessionStorage;
    // Сохраняем только логин, пароль не записываем в браузер.
    storage.setItem(sessionKey, email);
}

function renderSession(email, remember) {
    emailInput.value = email;
    passwordInput.value = '';
    rememberInput.checked = remember;
    logoutButton.hidden = false;
    showMessage('Вход выполнен: ' + email, 'success');
}

function handleSubmit(event) {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const emailError = isValidEmail(email) ? '' : 'Введите корректную электронную почту.';
    const passwordError = isValidPassword(password) ? '' : 'Пароль должен содержать минимум 8 символов.';

    showFieldError(emailInput, emailError);
    showFieldError(passwordInput, passwordError);

    if (emailError || passwordError) {
        showMessage('Проверьте введённые данные.', 'error');
        (emailError ? emailInput : passwordInput).focus();
        return;
    }

    if (!credentialsMatch(email, password)) {
        showMessage('Неверный логин или пароль.', 'error');
        return;
    }

    try {
        saveSession(email, rememberInput.checked);
    } catch {
        // Если браузер запретил хранилище, вход всё равно работает до обновления страницы.
        renderSession(email, rememberInput.checked);
        showMessage('Вход выполнен, но браузер не разрешил сохранить сессию.', 'info');
        return;
    }
    renderSession(email, rememberInput.checked);
}

form.addEventListener('submit', handleSubmit);

[emailInput, passwordInput].forEach((input) => {
    input.addEventListener('input', () => {
        showFieldError(input, '');
        if (message.dataset.type === 'error') showMessage('');
    });
});

document.querySelectorAll('[data-provider]').forEach((button) => {
    button.addEventListener('click', () => {
        showMessage('Вход через ' + button.dataset.provider + ' недоступен в учебной версии.');
    });
});

document.getElementById('forgot-password').addEventListener('click', () => {
    showMessage('Тестовый логин: ' + demoEmail + ', пароль: ' + demoPassword);
});

logoutButton.addEventListener('click', () => {
    try { clearSession(); } catch { /* Хранилище может быть недоступно. */ }
    form.reset();
    showFieldError(emailInput, '');
    showFieldError(passwordInput, '');
    logoutButton.hidden = true;
    showMessage('Вы вышли из аккаунта.');
    emailInput.focus();
});

try {
    const savedEmail = localStorage.getItem(sessionKey);
    const activeEmail = sessionStorage.getItem(sessionKey);
    if (savedEmail === demoEmail || activeEmail === demoEmail) {
        renderSession(demoEmail, savedEmail === demoEmail);
    }
} catch {
    // Приложение доступно даже при отключённом хранилище.
}
