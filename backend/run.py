import os
import sys

from app import createApp

app = createApp()

if __name__ == "__main__":
    backendPort = os.getenv("BACKEND_PORT")
    if not backendPort:
        print("BACKEND_PORT must be set in the project .env file", file=sys.stderr)
        sys.exit(1)
    app.run(host="0.0.0.0", port=int(backendPort), debug=True)
