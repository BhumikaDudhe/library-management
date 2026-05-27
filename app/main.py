from fastapi import FastAPI
from . import models, database
from .routers import books
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Create tables
models.Base.metadata.create_all(bind=database.engine)

# Include router
app.include_router(books.router)

@app.get("/")
def root():
    return {"message": "Library API running 🚀"}