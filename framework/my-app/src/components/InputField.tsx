interface InputFieldProps {
    id: string;
    label: string;
    type: 'email' | 'password';
    value: string;
    error: string;
    onChange: (value: string) => void;
}

export function InputField({ id, label, type, value, error, onChange }: InputFieldProps) {
    return (
        <div className="field">
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                name={id}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                aria-describedby={id + '-error'}
                aria-invalid={Boolean(error)}
                className={error ? 'invalid-shake' : undefined}
                autoComplete={type === 'email' ? 'username' : 'current-password'}
                placeholder={type === 'email' ? 'example@mail.ru' : 'Введите пароль'}
                minLength={type === 'password' ? 8 : undefined}
                required
            />
            <span className="field-error" id={id + '-error'}>
                {error}
            </span>
        </div>
    );
}
