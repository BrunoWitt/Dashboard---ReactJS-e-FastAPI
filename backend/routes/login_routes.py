from fastapi import APIRouter, Request
from pydantic import BaseModel
from services.validar_login import validar_login
import jwt

SECRET = "9f17c3b8f3514cb7b92aa234d6061113e9ad8a84acaa6c2"
router = APIRouter(prefix="")

class LoginData(BaseModel):
    email: str
    senha: str

@router.post("/loginVal")
async def validarLogin(data: LoginData):
    role, id = validar_login(data.email, data.senha)
    
    
    if role is None:
        return {"success": False, "message": "Credencias inválidas"}
    
    token = jwt.encode(
        {
            "id": id,
            "role": role
        },
        SECRET,
        algorithm="HS256"
    )

    return {
        "success": True,
        "token": token,
        "role": role,
        "id": id
    }