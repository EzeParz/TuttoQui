import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { Navigate } from 'react-router';
import './Login.css';
const logoLogin = '/img/logo/logo-tuttoqui-redisenado.png';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, user, loading } = useAuth();
    const [enviando, setEnviando] = useState(false);
    const [errorLogin, setErrorLogin] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (enviando) return;

        setEnviando(true);
        setErrorLogin('');

        login(email, password).catch((error) => {
            console.error('Error al iniciar sesión:', error.code);
            setErrorLogin('No se pudo iniciar sesión. Revisá tus datos e intentá de nuevo.');
            setEnviando(false);
        });
    };

    if (!loading && user) {
        return <Navigate to={'/'} replace />;
    }

    if (loading || enviando) {
        return <p className='textVerif' role="status">Verificando usuario…</p>;
    }

    return (
        <>
            <div className='login'>
                <div>
                    <img className='logoLogin' src={logoLogin} alt="Logo TuttoQui" />
                    <h2>Iniciar Sesion</h2>
                    <form onSubmit={handleLogin}>
                        <input
                            type="email"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {errorLogin && <p role="alert">{errorLogin}</p>}
                        <button type="submit">Iniciar sesión</button>
                    </form>
                </div>
            </div>
        </>

    )
}

export default Login;