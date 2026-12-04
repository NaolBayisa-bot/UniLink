"""Verify Cloudinary credentials without printing any credential values."""

import sys
from pathlib import Path

import cloudinary.api

# Allow `python scripts/check_cloudinary.py` from the server directory to
# import the application package at the project root.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.config import Config
from app.services.cloudinary_service import configure_cloudinary


def main():
    try:
        Config.validate()
        configure_cloudinary(Config)
        cloudinary.api.ping()
    except Exception:
        # SDK exceptions can contain request details. Keep output generic so no
        # credential, including the API secret, can be exposed in the message.
        print("Cloudinary connectivity check failed. Check your environment values and network access.")
        return 1

    print("Cloudinary connectivity check succeeded.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
