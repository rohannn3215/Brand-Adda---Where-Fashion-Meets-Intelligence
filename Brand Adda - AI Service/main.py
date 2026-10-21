import os
import logging
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from recommender import handle_user_query, get_db_products, call_gemini

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("brandadda.ai.api")

app = FastAPI(
    title="Brand Adda AI Fashion Stylist API",
    description="Intelligent fashion recommendation & styling engine powered by Gemini API, NLP, and Python constraint filtering.",
    version="2.0.0"
)

# Enable CORS for Vite and Express
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RecommendRequest(BaseModel):
    message: str
    history: Optional[List[Dict[str, str]]] = []
    budget: Optional[int] = None
    current_outfit: Optional[Dict[str, Any]] = None

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[Dict[str, str]]] = []
    context_outfit: Optional[Dict[str, Any]] = None

@app.get("/")
def root():
    return {
        "service": "Brand Adda AI Stylist & Recommendation Engine",
        "status": "online",
        "version": "2.0.0",
        "engine": "Gemini Flash + Python Constraint Solver"
    }

@app.get("/health")
def health_check():
    products = get_db_products()
    return {
        "status": "healthy",
        "catalogue_count": len(products),
        "ai_status": "connected"
    }

@app.get("/api/ai/catalogue")
def get_catalogue():
    """Returns the live product catalogue for the AI studio."""
    try:
        products = get_db_products()
        return {
            "success": True,
            "count": len(products),
            "products": products
        }
    except Exception as e:
        logger.error(f"Error fetching catalogue: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/recommend")
def recommend_endpoint(payload: RecommendRequest):
    """
    Core AI Recommendation & Discussion Endpoint:
    Handles out-of-catalogue detection, continuous stylist discussions, and outfit recommendations.
    """
    if not payload.message or not payload.message.strip():
        raise HTTPException(status_code=400, detail="Search message cannot be empty")

    logger.info(f"Received AI recommendation query: '{payload.message}'")
    try:
        result = handle_user_query(
            query=payload.message,
            history=payload.history,
            current_outfit=payload.current_outfit
        )
        return {
            "success": True,
            **result
        }
    except Exception as e:
        logger.error(f"Recommendation engine error: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"AI Styling Engine Error: {str(e)}")

@app.post("/api/ai/chat")
def chat_endpoint(payload: ChatRequest):
    """Conversational follow-up styling questions with context awareness."""
    if not payload.message or not payload.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    context_str = ""
    if payload.context_outfit:
        top_name = payload.context_outfit.get("top", {}).get("name", "")
        bot_name = payload.context_outfit.get("bottom", {}).get("name", "")
        total_p = payload.context_outfit.get("totalPrice", "")
        context_str = f"\nCurrent Active Outfit: Top '{top_name}' + Bottom '{bot_name}' (Total: ₹{total_p})."

    prompt = f"""You are Aria, Lead AI Fashion Stylist at Brand Adda streetwear.{context_str}
The customer is continuing the conversation:
"{payload.message}"

Give a direct, energetic, and styling-focused response (2-3 short paragraphs).
Provide concrete styling advice (footwear, layers, accessories, sizing) with streetwear authority."""

    ai_reply = call_gemini(prompt)
    if not ai_reply:
        ai_reply = f"For this fit, I recommend pairing it with chunky skate sneakers, a raw silver curb chain, and keeping the drape natural. Let me know if you'd like to adjust any piece or try a different color palette!"

    return {
        "success": True,
        "reply": ai_reply
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
