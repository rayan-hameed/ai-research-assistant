from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage

def write_report(analysis: str, topic: str):
    """
    Write a professional report based on the analysis.
    """
    llm = ChatGroq(temperature=0.7, model_name="llama-3.3-70b-versatile")
    
    prompt = f"""
    You are a professional Technical Writer.
    Write a comprehensive research report on "{topic}" based on the following analysis.
    The report should be well-structured with:
    - Executive Summary
    - Key Findings
    - Detailed Analysis
    - Conclusion
    
    Analysis:
    {analysis}
    """
    
    response = llm.invoke([HumanMessage(content=prompt)])
    return response.content
