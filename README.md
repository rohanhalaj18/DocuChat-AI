# DocuChat AI 📄💬

DocuChat AI is a full-stack Retrieval-Augmented Generation (RAG) application that allows you to easily upload any PDF document and interact naturally alongside it using AI. Built with state-of-the-art open-source Large Language Models (LLMs) and Vector stores, DocuChat AI actively uses conversational memory so it never loses context of what you are asking. 

It features a sleek, glassmorphic UI making it simple to navigate your uploaded documents and extract exactly the information you need.

## ✨ Features

- **Document Conversational AI**: Seamlessly chat with your documents using Natural Language.
- **Persistent AI Memory**: Built-in rolling chat history lets you ask contextually aware follow-up questions seamlessly.
- **Local Private Models**: Powered backend using Ollama integrating the `gemma4:e2b` (or swap to another) local model.
- **In-Memory Vector Search**: Employs FAISS vectorstore combined with HuggingFace Semantic Embeddings for lightning-fast and highly accurate document retrieval.
- **Glassmorphic Modern UI**: Beautiful dark-mode styled HTML/CSS frontend UI with smooth micro-animations.
- **Simple Setup**: Packaged completely using pure Python, Langchain core, and a lightweight Flask server. 

## 🛠️ Tech Stack

- **Frontend**: Vanilla JS, HTML5, CSS3 (Custom Glass-theme)
- **Backend Server**: Flask & Flask-CORS
- **Pipeline Orchestration**: Langchain Core (LCEL Setup)
- **Embeddings**: `langchain-huggingface` (`sentence-transformers/all-mpnet-base-v2`)
- **Vector Database**: FAISS CPU 
- **LLM Run Time**: Ollama

## 🚀 Getting Started

### Prerequisites
Make sure you have [Python 3.8+](https://www.python.org/) and [Ollama](https://ollama.com/) installed on your machine.
Ensure you pull the respective LLM model you desire via Ollama (e.g. `ollama run gemma4:e2b`).

### 1. Clone the Repository
```bash
git clone https://github.com/rohanhalaj18/DocuChat-AI.git
cd DocuChat-AI
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```
*(If you do not have a requirements file generated, you can install the stack manually):*
```bash
pip install flask flask-cors werkzeug langchain-community langchain-core langchain-huggingface langchain-text-splitters langchain-ollama faiss-cpu pypdf sentence-transformers
```

### 3. Run the Backend Server
Make sure you are in the project's root directory, then run the Flask app:
```bash
python backend/app.py
```

### 4. Open the Web Application
Open up your web browser and navigate to:
```
http://localhost:5000
```
Click **Choose PDF to Upload**, hit **Process Document**, and begin chatting! 

## 📁 Project Architecture 
```text
DocuChat-AI/
├── backend/
│   ├── app.py               # Flask application server and REST endpoints 
│   ├── rag_pipeline.py      # Core logic for NLP processing, Faiss Vectoring, and Memory
│   └── faiss_index/         # Generated Vector Database (ignored in git)
├── frontend/
│   ├── index.html           # Main UI View
│   ├── style.css            # Dark/Glassmorphism Styles
│   └── chat.js              # Interactivity for Chatting and Async document uploading
├── data/
│   └── uploads/             # Stores users temporarily uploaded PDFs (ignored in git)
├── .gitignore               # Default ignore files
└── README.md
```

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
