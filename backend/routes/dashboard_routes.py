from fastapi import APIRouter, Request
from services.getDashboardInfo import getDashBoardInfo

router = APIRouter(prefix="")

@router.get("/dashInfo")
async def getDashInfo():
    data = getDashBoardInfo()
    return data

    #Vai retornar um dicionario de informações do dashboard para o reactJS resgatar