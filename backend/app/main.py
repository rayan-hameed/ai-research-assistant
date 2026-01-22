from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.models.schemas import ResearchRequest, ResearchResponse
from app.agents.coordinator import run_research_workflow
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(title="AI Research Assistant Platform")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "AI Research Assistant Backend is Running"}

@app.post("/research", response_model=ResearchResponse)
async def create_research(request: ResearchRequest):
    try:
        if not os.getenv("GROQ_API_KEY") or not os.getenv("TAVILY_API_KEY"):
            raise HTTPException(status_code=500, detail="API Keys not configured")
            
        result = await run_research_workflow(request.topic)
        return ResearchResponse(
            topic=result["topic"],
            final_report=result["final_report"],
            sources=result["sources"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
