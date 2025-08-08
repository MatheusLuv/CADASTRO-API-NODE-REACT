import { useEffect, useState } from 'react';
import api from '../../services/api';
import './styles.css';

function ListarUsuarios() {
    const [allUsers, setAllUsers] = useState([])

    useEffect(() => {
        async function loaUsers() {

            const token = localStorage.getItem('token');
            const { data: { users }
            } = await api.get('/listar-usuarios', {
                headers: { Authorization: `Bearer ${token}` }
                // headers.authorization
            })
            setAllUsers(users)
        }
        loaUsers()
    }, [])

    return (
        <div className='header_lista'>
            <h2 className='text_h2'>Listar de Usuários</h2>
            <ul className='lista'>
                {allUsers.map(user => (
                    <li className='li' key={user.id}>
                        <p>Name: {user.id}</p>
                        <p>Email: {user.name}</p>
                        <p>Password: {user.email}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ListarUsuarios