import './App.css';
import { LoginForm } from './components/LoginForm.js';

function Header() {
    return (
        <header className="site-header">
            <span className="brand">Lyapidevskii</span>
        </header>
    );
}

function Footer() {
    return <footer className="site-footer">© 2026 Lyapidevskii</footer>;
}

export default function App() {
    return (
        <>
            <Header />
            <main className="page-content">
                <LoginForm />
            </main>
            <Footer />
        </>
    );
}
