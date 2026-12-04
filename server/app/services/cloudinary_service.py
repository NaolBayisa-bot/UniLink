"""Cloudinary SDK configuration shared by the application and utilities."""

import time

import cloudinary
import cloudinary.utils


def configure_cloudinary(config):
    """Configure the Cloudinary SDK from a Flask config mapping or Config class."""
    def setting(name):
        if hasattr(config, "get"):
            return config.get(name)
        return getattr(config, name)

    cloudinary.config(
        cloud_name=setting("CLOUDINARY_CLOUD_NAME"),
        api_key=setting("CLOUDINARY_API_KEY"),
        api_secret=setting("CLOUDINARY_API_SECRET"),
        secure=True,
    )


def make_upload_signature(user_id):
    """Build a caller-scoped authenticated upload payload and its signature."""
    params = {
        "folder": f"unilink/users/{user_id}",
        "type": "authenticated",
        "timestamp": int(time.time()),
        "allowed_formats": "jpg,jpeg,png,webp",
    }
    signature = cloudinary.utils.api_sign_request(
        params, cloudinary.config().api_secret
    )
    return {**params, "signature": signature}
