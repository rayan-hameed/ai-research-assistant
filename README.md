# Multi-Agent AI Research Assistant

A powerful AI-powered research assistant that leverages a multi-agent architecture to conduct deep research, analyze data, and generate professional reports on any given topic.

![Project Request](https://img.shields.io/badge/Status-Active-success)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20FastAPI%20%7C%20LangChain-blue)

## 🚀 Features

-   **Multi-Agent Architecture**: Utilizes specialized agents for Research, Analysis, and Writing.
-   **Live Web Search**: Integrates **Tavily API** for real-time, accurate web data.
-   **Advanced LLMs**: Powered by **Groq (Llama 3)** for fast and intelligent processing.
-   **Interactive Frontend**: Built with **React** & **Tailwind CSS** for a modern user experience.
-   **Real-time Progress**: Visual tracking of the research workflow (Researching -> Analyzing -> Drafting).

## 🛠️ Tech Stack

### Frontend
-   **React** (Vite)
-   **Tailwind CSS** (Styling)
-   **Framer Motion** (Animations)
-   **Lucide React** (Icons)
-   **Axios** (API Client)

### Backend
-   **FastAPI** (Python Web Framework)
-   **LangChain** (Orchestration)
-   **Groq API** (LLM Inference)
-   **Tavily API** (Web Search)

## 📂 Project Structure

```bash
MultiAgent-using-Langchain/
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── agents/          # Agent Logic (Researcher, Analyzer, Writer)
│   │   ├── models/          # Pydantic Models
│   │   └── main.py          # API Entry Point
│   ├── venv/                # Python Virtual Environment
│   └── requirements.txt     # Python Dependencies
│
└── frontend/                # React Frontend
    ├── src/
    │   ├── components/      # UI Components
    │   ├── api/             # API Integration
    │   └── App.jsx
    └── package.json         # Node Dependencies
```

## ⚙️ Setup & Installation

Follow these steps to run the project locally.

### Prerequisites
-   Node.js & npm installed
-   Python 3.8+ installed
-   API Keys for **Groq** and **Tavily**

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

**Configure Environment Variables:**
Create a `.env` file in the `backend` folder and add your keys:
```env
GROQ_API_KEY=your_groq_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

### 3. Run the Backend Server

Open a new terminal in the `backend` directory and run:
```bash
uvicorn app.main:app --reload
```

## 🚀 Usage

1.  Ensure both Backend (`http://localhost:8000`) and Frontend (`http://localhost:5173`) are running.
2.  Open your browser and navigate to `http://localhost:5173`.
3.  Enter a topic (e.g., "Generative AI Trends 2024") and click **Start Research**.
4.  Watch as the agents collaborate to generate your report!

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository and submit a pull request.

## 📄 License

This project is licensed under the MIT License.
