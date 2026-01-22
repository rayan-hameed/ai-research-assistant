from app.agents.researcher import research_topic
from app.agents.analyzer import analyze_data
from app.agents.writer import write_report
import asyncio

async def run_research_workflow(topic: str):
    """
    Coordinators the research, analysis, and writing agents.
    """
    # Step 1: Research
    print(f"Starting research on: {topic}")
    raw_data = research_topic(topic)
    
    # Step 2: Analyze
    print("Analyzing data...")
    analysis = analyze_data(raw_data, topic)
    
    # Step 3: Write
    print("Writing report...")
    report = write_report(analysis, topic)
    
    return {
        "topic": topic,
        "final_report": report,
        "sources": [] # Extract sources from raw_data if needed
    }
