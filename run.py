import subprocess
import os
import sys
import time

def run_command(command, cwd=None, name=""):
    print(f"[{name}] Starting...")
    process = subprocess.Popen(command, shell=True, cwd=cwd)
    return process

def main():
    print("Launching Property Rental Management System...")
    
    # Check if backend requirements are likely installed (simple check for flask)
    # If not, the user should have run the install command previously as requested.

    # Start Backend
    backend_proc = run_command(f"{sys.executable} server.py", cwd="backend", name="BACKEND")
    
    # Give backend a moment to initialize
    time.sleep(2)
    
    # Start Tenant Portal
    tenant_dir = "frontend/tenant-portal"
    frontend_proc = run_command("npm run dev", cwd=tenant_dir, name="TENANT-PORTAL")

    print("\nServices are launching!")
    print("Backend: http://localhost:5000")
    print("Tenant Portal: http://localhost:5173")
    print("\nPress Ctrl+C to stop all services.")

    try:
        backend_proc.wait()
        frontend_proc.wait()
    except KeyboardInterrupt:
        print("\nStopping services...")
        backend_proc.terminate()
        frontend_proc.terminate()
        sys.exit(0)

if __name__ == "__main__":
    main()
