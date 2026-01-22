from pydantic import BaseModel
from typing import List, Optional

class ResearchRequest(BaseModel):
    topic: str

class AgentStatus(BaseModel):
    agent_name: str
    status: str
    message: str

class ResearchResponse(BaseModel):
    topic: str
    final_report: str
    sources: List[str] = []
