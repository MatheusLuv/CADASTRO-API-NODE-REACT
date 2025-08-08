import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Cadastro from "../pages/Cadastro";
import Login from "../pages/Login";
import ListarUsuarios from "../pages/Lista";


const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Cadastro />} />
                <Route path="/login" element={<Login />} />
                <Route path="/listar-usuarios" element={<ListarUsuarios />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter;