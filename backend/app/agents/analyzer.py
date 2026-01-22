from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
import os

def analyze_data(research_data: str, topic: str):
    """
    Analyze the gathered research data.
    """
    llm = ChatGroq(temperature=0, model_name="llama-3.3-70b-versatile")
    
    prompt = f"""
    You are an expert Research Analyst. 
    Analyze the following research data about "{topic}".
    Identify key trends, important facts, and main arguments.
    Combine conflicting information and highlight gaps if any.
    
    Research Data:
    {research_data}
    """
    
    response = llm.invoke([HumanMessage(content=prompt)])
    return response.content
