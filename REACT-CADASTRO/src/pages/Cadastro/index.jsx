import { useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import './styles.css';

function Cadastro() {
    const nameRef = useRef()
    const emailRef = useRef()
    const passwordRef = useRef()

    async function handleSubmit(event) {
        event.preventDefault();

        try{
        await api.post('/cadastro', {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value
        })
        alert('Usuario Cadastrado com Sucesso')
        } catch (err) {
            alert('Erro ao cadastrar usuário, tente novamente.')
        }
    }

    return (
        <div className='header'>
            <h2 className='text_h2'>Cadastro</h2>
            <form className='formulario' onSubmit={handleSubmit}>
                <input ref={nameRef} className='input' type="Nome" placeholder="Nome" />
                <input ref={emailRef} className='input' type="email" placeholder="Email" />
                <input ref={passwordRef} className='input' type="Password" placeholder="Senha" />
                <button className='button' type="submit">Cadastrar-se</button>
            </form>
            <Link to="/login" className='link'>Já tem uma conta? Faça login</Link>
        </div>
    )
}

export default Cadastro;