"""Photo upload signing route."""

from flask import Blueprint, current_app, g, jsonify

from app.auth.decorators import require_auth
from app.services.cloudinary_service import make_upload_signature

photo = Blueprint("photo", __name__)


@photo.post("/photo/upload-signature")
@require_auth
def upload_signature():
    """Return signed direct-upload parameters scoped to the current user."""
    signed = make_upload_signature(g.user_id)
    cloud_name = current_app.config["CLOUDINARY_CLOUD_NAME"]
    return jsonify(
        {
            **signed,
            "api_key": current_app.config["CLOUDINARY_API_KEY"],
            "cloud_name": cloud_name,
            "upload_url": (
                f"https://api.cloudinary.com/v1_1/{cloud_name}/image/upload"
            ),
        }
    ), 200
