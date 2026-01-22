from langchain_community.tools.tavily_search import TavilySearchResults
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq
import os

def research_topic(topic: str):
    """
    Research a topic using Tavily Search API.
    """
    try:
        search = TavilySearchResults(max_results=5)
        results = search.invoke(topic)
        
        # Format results
        formatted_results = []
        for result in results:
            formatted_results.append(f"Source: {result['url']}\nContent: {result['content']}")
        
        return "\n\n".join(formatted_results)
    except Exception as e:
        return f"Error during research: {str(e)}"
