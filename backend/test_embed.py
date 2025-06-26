from sentence_transformers import SentenceTransformer

print("[TEST] Loading model...")
model = SentenceTransformer("paraphrase-MiniLM-L3-v2")
print("[TEST] Model loaded.")
texts = ["hello world"] * 10
print("[TEST] Starting embedding...")
embeddings = model.encode(texts, batch_size=10)
print("[TEST] Embedding complete. Shape:", embeddings.shape) 