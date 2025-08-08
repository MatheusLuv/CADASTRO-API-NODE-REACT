import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './styles.css';

function Login() {
    const emailRef = useRef()
    const passwordRef = useRef()
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault();

        try{
        const { data:token } = await api.post('/login', {
            email: emailRef.current.value,
            password: passwordRef.current.value
        })

        localStorage.setItem('token', token)
        console.log(token)

        navigate('/listar-usuarios')

        } catch (err) {
            alert('Senha ou email incorretos.')
        }
    }

    return (
        <div className='header'>
            <h2 className='text_h2'>Login</h2>
            <form className='formulario' onSubmit={handleSubmit}><input ref={emailRef} className='input' type="email" placeholder="Email" />
                <input ref={passwordRef} className='input' type="Password" placeholder="Senha" />
                <button className='button' type="submit">Login</button>
            </form>
            <Link to="/" className='link'>Não tem uma conta? Cadastre-se</Link>
        </div>
    )
}

export default Login;