export const demoEmail = 'student@example.com';
export const demoPassword = 'Demo1234';

export interface Credentials {
    email: string;
    password: string;
}

export interface FieldErrors {
    email: string;
    password: string;
}

export interface Session {
    email: string;
    remember: boolean;
}

export type MessageType = 'info' | 'error' | 'success';

export const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const isValidPassword = (password: string): boolean => password.length >= 8;

export function validate(credentials: Credentials): FieldErrors {
    return {
        email: isValidEmail(credentials.email) ? '' : 'Введите корректную электронную почту.',
        password: isValidPassword(credentials.password)
            ? ''
            : 'Пароль должен содержать минимум 8 символов.',
    };
}

export function credentialsMatch(credentials: Credentials): boolean {
    return credentials.email === demoEmail && credentials.password === demoPassword;
}

const sessionKey = 'lyapidevskii-session';

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export function clearSession(local: StorageLike, session: StorageLike): void {
    local.removeItem(sessionKey);
    session.removeItem(sessionKey);
}

export function saveSession(data: Session, local: StorageLike, session: StorageLike): void {
    clearSession(local, session);
    (data.remember ? local : session).setItem(sessionKey, data.email);
}

export function readSession(local: StorageLike, session: StorageLike): Session | null {
    if (local.getItem(sessionKey) === demoEmail) return { email: demoEmail, remember: true };
    if (session.getItem(sessionKey) === demoEmail) return { email: demoEmail, remember: false };
    return null;
}
