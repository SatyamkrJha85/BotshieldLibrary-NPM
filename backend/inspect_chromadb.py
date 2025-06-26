import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), 'src')))
from vector_store.chromadb_store import ChromaDBStore

# Connect to your ChromaDB collection
store = ChromaDBStore(collection_name="local_docs", persist_directory="chroma_db")

# Get all document IDs
all_ids = store.collection.get()['ids']
print(f"Total documents: {len(all_ids)}")

# Print the first 3 documents (for example)
for doc_id in all_ids[:3]:
    doc = store.get_by_ids([doc_id])[0]
    print("ID:", doc.id)
    print("Text:", doc.text[:200], "..." if len(doc.text) > 200 else "")
    print("Metadata:", doc.metadata)
    print("-" * 40) 