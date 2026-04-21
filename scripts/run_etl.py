import sys
import os

# Add the backend directory to sys.path
backend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend'))
sys.path.append(backend_path)

from src.app import create_app
from src.services.etl_service import ETLService

def main():
    app = create_app()
    with app.app_context():
        print("Starting ETL Pipeline...")
        result = ETLService.run_etl()
        print(f"DONE: {result['message']}")

if __name__ == "__main__":
    main()
