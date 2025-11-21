from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.login_routes import router as login_router
from routes.dashboard_routes import router as dashboard_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(login_router)
app.include_router(dashboard_router)