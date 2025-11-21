import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

async function postLogin(email, senha) {
    const response = await axios.post(
        "http://localhost:8000/loginVal",
        { email, senha }
    );
    return response.data;
}

function LoginPage() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const navigate = useNavigate(); // <- AQUI

    async function handleSubmit(e) {
        e.preventDefault();

        const result = await postLogin(email, senha);
        console.log("Resultado do backend:", result);

        if(result.success){
            localStorage.setItem("token", result.token)
            localStorage.setItem("role", result.role)
            localStorage.setItem("id", result.id)

            navigate("/home");
        } else {
            alert("Credenciais inválidas");
        }
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl">
                
                <h1 className="text-4xl font-bold text-white text-center mb-6">
                    Bem-vindo
                </h1>

                <form className="space-y-5" onSubmit={handleSubmit}>

                    <div>
                        <label className="text-white text-sm font-medium">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite seu email"
                            className="w-full mt-1 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <div>
                        <label className="text-white text-sm font-medium">Senha</label>
                        <input
                            type="password"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            placeholder="Digite sua senha"
                            className="w-full mt-1 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 hover:bg-blue-600 transition text-white font-semibold p-3 rounded-lg"
                    >
                        Entrar
                    </button>

                </form>

            </div>
        </div>
    );
}

export default LoginPage;
