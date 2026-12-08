import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
    validate,
    credentialsMatch,
    demoEmail,
    demoPassword,
    saveSession,
    readSession,
    clearSession,
} from '../src/auth.ts';

function createStorage() {
    const data = new Map<string, string>();
    return {
        getItem: (key: string) => data.get(key) ?? null,
        setItem: (key: string, value: string) => {
            data.set(key, value);
        },
        removeItem: (key: string) => {
            data.delete(key);
        },
        data,
    };
}

test('проверка корректного ввода', () => {
    assert.deepEqual(validate({ email: demoEmail, password: demoPassword }), {
        email: '',
        password: '',
    });
});

test('некорректные данные вызывают ошибки', () => {
    const errors = validate({ email: 'incorrect', password: '123' });
    assert.ok(errors.email);
    assert.ok(errors.password);
});

test('проверка тестовых учётных данных', () => {
    assert.equal(credentialsMatch({ email: demoEmail, password: demoPassword }), true);
    assert.equal(credentialsMatch({ email: demoEmail, password: 'Wrong123' }), false);
});

test('сессия с запоминанием хранит только email', () => {
    const local = createStorage();
    const session = createStorage();
    saveSession({ email: demoEmail, remember: true }, local, session);
    assert.deepEqual(readSession(local, session), { email: demoEmail, remember: true });
    assert.deepEqual([...local.data.values()], [demoEmail]);
    assert.equal(session.data.size, 0);
});

test('обычная сессия и выход', () => {
    const local = createStorage();
    const session = createStorage();
    saveSession({ email: demoEmail, remember: false }, local, session);
    assert.deepEqual(readSession(local, session), { email: demoEmail, remember: false });
    assert.equal(local.data.size, 0);
    clearSession(local, session);
    assert.equal(readSession(local, session), null);
});
