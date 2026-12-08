interface SocialButtonsProps {
    onSelect: (provider: string) => void;
}

export function SocialButtons({ onSelect }: SocialButtonsProps) {
    return (
        <div className="social-buttons">
            {['Google', 'Apple'].map((provider) => (
                <button
                    key={provider}
                    className="social-button"
                    type="button"
                    onClick={() => onSelect(provider)}
                >
                    Войти через {provider}
                </button>
            ))}
        </div>
    );
}
