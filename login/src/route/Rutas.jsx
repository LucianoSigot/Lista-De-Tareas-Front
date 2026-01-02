import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoginForm } from "../pages/LoginForm";
import { RegistroForm } from "../pages/RegistroForm";
import { OpcionesCuenta } from "../pages/OpcionesCuenta";
import Home from "../pages/Home";

export default function Rutas() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginForm />} />
                <Route path="/registro" element={<RegistroForm />} />
                <Route path="/opciones" element={<OpcionesCuenta />} />
            </Routes>
        </BrowserRouter>
    )
}