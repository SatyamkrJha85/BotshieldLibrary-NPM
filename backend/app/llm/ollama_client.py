"""Ollama LLM client implementation for local model inference."""

from typing import List, Dict, Any, Optional
import logging
import requests
from tenacity import retry, stop_after_attempt, wait_exponential
import json

from .base import LLMClient, Message, CompletionResponse, Role

logger = logging.getLogger(__name__)


class OllamaClient(LLMClient):
    """Ollama client for local LLM operations."""
    
    # Model context lengths (approximate)
    MODEL_CONTEXT_LENGTHS = {
        "llama2": 4096,
        "mistral": 8192,
        "phi": 2048,
        "neural-chat": 4096,
        "starling-lm": 4096,
    }
    
    def __init__(
        self,
        base_url: str = "http://localhost:11434",
        model: str = "llama2"
    ):
        """
        Initialize Ollama client.
        
        Args:
            base_url: Ollama API base URL
            model: Model name to use
        """
        self.base_url = base_url.rstrip('/')
        self.model = model
        
        # Test connection
        try:
            response = requests.get(f"{self.base_url}/api/tags")
            response.raise_for_status()
            logger.info(f"Connected to Ollama at {base_url}")
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to connect to Ollama: {e}")
            raise
        
        logger.info(f"Initialized Ollama client with model: {model}")
    
    @retry(
        stop=stop_after_attempt(3),
        wait=wait_exponential(multiplier=1, min=4, max=10)
    )
    def complete(
        self,
        prompt: str,
        temperature: float = 0.7,
        max_tokens: int = 1000,
        **kwargs
    ) -> CompletionResponse:
        """Generate a completion for a prompt."""
        # Convert to chat format
        messages = [Message(Role.USER, prompt)]
        return self.chat(messages, temperature, max_tokens, **kwargs)
    
    @retry(
        stop=stop_after_attempt(3),
        wait=wait_exponential(multiplier=1, min=4, max=10)
    )
    def chat(
        self,
        messages: List[Message],
        temperature: float = 0.7,
        max_tokens: int = 1000,
        **kwargs
    ) -> CompletionResponse:
        """Generate a chat completion."""
        # Convert messages to Ollama format
        ollama_messages = []
        for msg in messages:
            ollama_messages.append({
                "role": msg.role.value,
                "content": msg.content
            })
        
        # Build request
        request_data = {
            "model": self.model,
            "messages": ollama_messages,
            "options": {
                "temperature": temperature,
                "num_predict": max_tokens,
                "top_p": kwargs.get('top_p', 1.0),
                "top_k": kwargs.get('top_k', 40),
                "stop": kwargs.get('stop', None)
            }
        }
        
        # Make API call
        try:
            response = requests.post(
                f"{self.base_url}/api/chat",
                json=request_data,
                stream=True  # Enable streaming
            )
            response.raise_for_status()
            # Handle multi-line JSON (streaming)
            contents = []
            for line in response.iter_lines():
                if line:
                    try:
                        data = json.loads(line.decode('utf-8'))
                        if 'message' in data and 'content' in data['message']:
                            contents.append(data['message']['content'])
                    except Exception as e:
                        logger.error(f"Ollama streaming JSON parse error: {e}")
                        continue
            full_content = ''.join(contents)
            return CompletionResponse(
                content=full_content,
                tokens_used=0,  # Not available in streaming
                model=self.model,
                finish_reason="stop",
                metadata={}
            )
        except requests.exceptions.RequestException as e:
            logger.error(f"Ollama API call failed: {e}")
            raise
    
    def count_tokens(self, text: str) -> int:
        """
        Count tokens in text.
        
        Note: This is an approximation since Ollama doesn't provide
        a tokenizer API. We estimate based on character count.
        """
        # Rough approximation: ~4 characters per token
        return len(text) // 4
    
    @property
    def model_name(self) -> str:
        """Get the model name."""
        return self.model
    
    @property
    def max_context_length(self) -> int:
        """Get maximum context length."""
        return self.MODEL_CONTEXT_LENGTHS.get(self.model, 4096)
    
    def create_rag_prompt(
        self,
        question: str,
        context: str,
        system_prompt: Optional[str] = None
    ) -> List[Message]:
        """
        Create messages for RAG prompt.
        
        Args:
            question: User question
            context: Retrieved context
            system_prompt: Optional system prompt
            
        Returns:
            List of messages
        """
        messages = []
        
        # Add system prompt
        if system_prompt:
            messages.append(Message(Role.SYSTEM, system_prompt))
        else:
            messages.append(Message(
                Role.SYSTEM,
                """You are an AI assistant that answers questions using ONLY the provided context. Follow these guidelines:

1. **Complete Answers**: If the context contains a complete answer, provide it directly and cite sources.

2. **Partial Answers**: If the context contains partial or related information, provide a summary of what is available and clearly state what is missing. For example: "Based on the available information, [partial answer]. However, the context doesn't include [missing information]."

3. **No Relevant Information**: If the context contains no relevant information, politely explain that you cannot answer and suggest what kind of information would be needed.

4. **Context Quality**: If the retrieved context seems irrelevant or too general, acknowledge this and ask for clarification or more specific questions.

5. **Source Attribution**: Always cite your sources using the format: "Sources: [filename] (chunk [number])"

6. **Natural Language**: Use natural, conversational language. Avoid repetitive phrases like "I cannot answer this question based on the available information."

7. **Helpful Suggestions**: When you cannot provide a complete answer, suggest how the user might rephrase their question or what additional information would be helpful.

Never use external knowledge or make assumptions beyond what is provided in the context."""
            ))
        
        # Add user message with context and question
        user_content = f"""Context:
{context}

Question: {question}

Please provide a clear and accurate answer based on the context above. If the answer is partial, clearly indicate what information is available and what is missing."""
        
        messages.append(Message(Role.USER, user_content))
        
        return messages

    def stream_chat(
        self,
        messages: List[Message],
        temperature: float = 0.7,
        max_tokens: int = 1000,
        **kwargs
    ):
        """Stream chat completion chunks for SSE."""
        ollama_messages = []
        for msg in messages:
            ollama_messages.append({
                "role": msg.role.value,
                "content": msg.content
            })
        request_data = {
            "model": self.model,
            "messages": ollama_messages,
            "options": {
                "temperature": temperature,
                "num_predict": max_tokens,
                "top_p": kwargs.get('top_p', 1.0),
                "top_k": kwargs.get('top_k', 40),
                "stop": kwargs.get('stop', None)
            }
        }
        try:
            response = requests.post(
                f"{self.base_url}/api/chat",
                json=request_data,
                stream=True
            )
            response.raise_for_status()
            for line in response.iter_lines():
                if line:
                    try:
                        data = json.loads(line.decode('utf-8'))
                        if 'message' in data and 'content' in data['message']:
                            yield data['message']['content']
                    except Exception as e:
                        logger.error(f"Ollama streaming JSON parse error: {e}")
                        continue
        except requests.exceptions.RequestException as e:
            logger.error(f"Ollama API call failed: {e}")
            yield f"[Error: {e}]" 