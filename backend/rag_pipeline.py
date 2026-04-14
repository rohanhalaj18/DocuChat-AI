import os
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_ollama import OllamaLLM


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_FAISS_PATH = os.path.join(BASE_DIR, "faiss_index")

# Initialize global LLM and Embeddings to avoid reloading
embeddings = HuggingFaceEmbeddings()
llm = OllamaLLM(model="gemma4:e2b")

# Maintain a global conversation memory for simplicity
# In a real app, this would be scoped to user sessions
chat_history = []

# Expose 'memory' simply to allow app.py to clear it
class SimpleMemory:
    def clear(self):
        global chat_history
        chat_history = []

memory = SimpleMemory()

def process_and_index_pdf(file_path):
    global chat_history
    chat_history = [] # clear memory on new document
    
    loader = PyPDFLoader(file_path)
    documents = loader.load()
    
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    docs = text_splitter.split_documents(documents)
    
    db = FAISS.from_documents(docs, embeddings)
    db.save_local(DB_FAISS_PATH)
    return True

def chat_with_pdf(query):
    global chat_history
    if not os.path.exists(DB_FAISS_PATH):
        return "Please upload a PDF first."
        
    db = FAISS.load_local(DB_FAISS_PATH, embeddings, allow_dangerous_deserialization=True)
    retriever = db.as_retriever(search_kwargs={"k": 3})
    
    # Retrieve relevant documents
    docs = retriever.invoke(query)
    context = "\n\n".join([doc.page_content for doc in docs])
    
    # Format chat history to inject into prompt
    formatted_history = "\n".join([f"{msg['role']}: {msg['content']}" for msg in chat_history])
    
    prompt = f"""
    You are a helpful UI assistant answering questions about a document. Answer the user based ONLY on the provided context and prior chat history. If you are unsure, just say you don't know based on the provided document.
    
    ==== CONTEXT FROM DOCUMENT ====
    {context}
    
    ==== PRIOR CHAT HISTORY ====
    {formatted_history}
    
    Question: {query}
    Answer:
    """
    
    response = llm.invoke(prompt)
    
    # Store interaction in memory
    chat_history.append({"role": "User", "content": query})
    chat_history.append({"role": "AI", "content": response})
    
    return response