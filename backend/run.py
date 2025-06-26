import subprocess
import sys
import os
import time
import signal
import atexit

def run_process(command):
    return subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

def cleanup(processes):
    for p in processes:
        p.terminate()
        p.wait()

def main():
    # Create necessary directories
    os.makedirs('data/pdfs', exist_ok=True)
    os.makedirs('src/templates', exist_ok=True)

    # Start processes
    processes = []
    
    # Start file watcher
    watcher = run_process([sys.executable, 'src/file_watcher.py'])
    processes.append(watcher)
    print("Started file watcher...")
    
    # Start web app
    web_app = run_process([sys.executable, 'src/web_app.py'])
    processes.append(web_app)
    print("Started web app...")
    
    # Register cleanup
    atexit.register(cleanup, processes)
    
    print("\nRAG Chatbot is running!")
    print("Web UI: http://localhost:3000")
    print("Press Ctrl+C to stop all processes")
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nShutting down...")
        cleanup(processes)

if __name__ == "__main__":
    main() 