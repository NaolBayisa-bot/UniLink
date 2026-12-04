"""Tests for caller-scoped Cloudinary upload signatures."""

import json

import cloudinary.utils


def _signature(client, token, body=None):
    return client.post(
        "/photo/upload-signature",
        json=body,
        headers={"Authorization": f"Bearer {token}"},
    )


def test_upload_signature_requires_token(client):
    response = client.post("/photo/upload-signature", json={})
    assert response.status_code == 401


def test_upload_signature_uses_authenticated_user_and_ignores_body(
    client, make_user, app
):
    user, token = make_user(telegram_id=7101001)
    other, _ = make_user(telegram_id=7101002)

    response = _signature(client, token, {"user_id": str(other["id"])})

    assert response.status_code == 200
    data = response.get_json()
    assert data["folder"] == f"unilink/users/{user['id']}"
    assert str(other["id"]) not in data["folder"]
    assert data["type"] == "authenticated"
    assert data["allowed_formats"] == "jpg,jpeg,png,webp"
    signed_params = {
        key: data[key]
        for key in ("folder", "type", "timestamp", "allowed_formats")
    }
    assert data["signature"] == cloudinary.utils.api_sign_request(
        signed_params, app.config["CLOUDINARY_API_SECRET"]
    )
    assert data["api_key"] == app.config["CLOUDINARY_API_KEY"]
    assert data["cloud_name"] == app.config["CLOUDINARY_CLOUD_NAME"]
    assert data["upload_url"] == (
        "https://api.cloudinary.com/v1_1/"
        f"{app.config['CLOUDINARY_CLOUD_NAME']}/image/upload"
    )
    assert app.config["CLOUDINARY_API_SECRET"] not in json.dumps(data)


def test_upload_signatures_use_distinct_user_folders(client, make_user):
    user_a, token_a = make_user(telegram_id=7101003)
    user_b, token_b = make_user(telegram_id=7101004)

    response_a = _signature(client, token_a)
    response_b = _signature(client, token_b)

    assert response_a.status_code == response_b.status_code == 200
    folder_a = response_a.get_json()["folder"]
    folder_b = response_b.get_json()["folder"]
    assert folder_a == f"unilink/users/{user_a['id']}"
    assert folder_b == f"unilink/users/{user_b['id']}"
    assert folder_a != folder_b
