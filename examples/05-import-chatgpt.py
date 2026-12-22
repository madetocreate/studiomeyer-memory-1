"""Preview a ChatGPT export. Add --import to save records after analysis."""

import argparse
import os
from pathlib import Path

import requests


def send_export(data: str, action: str) -> dict:
    key = os.getenv("NEX_API_KEY")
    if not key:
        raise ValueError("Set NEX_API_KEY before sending an export.")
    origin = os.getenv("NEX_API_URL", "https://memory.studiomeyer.io").rstrip("/")
    response = requests.post(
        f"{origin}/api/import",
        headers={"Authorization": f"Bearer {key}"},
        json={"data": data, "action": action, "platform": "chatgpt"},
        timeout=120,
    )
    response.raise_for_status()
    result = response.json()
    if not isinstance(result, dict) or result.get("success") is not True:
        raise ValueError(f"Memory rejected the {action} request.")
    for warning in result.get("warnings", []):
        print(f"Warning: {warning}")
    return result


def import_chatgpt(file_path: str, dry_run: bool = True):
    data = Path(file_path).read_text(encoding="utf-8")
    analysis = send_export(data, "analyze")
    total = analysis["stats"]["totalConversations"]
    if type(total) is not int or total < 0:
        raise ValueError("Invalid conversation count.")
    if not total:
        print("No conversations found. Nothing was imported.")
        return
    preview = analysis["preview"]
    if not isinstance(preview, dict) or not all(
        isinstance(preview.get(key), list) for key in ("learnings", "entities")
    ):
        raise ValueError("The server did not return a valid preview.")
    print(f"Found {total} conversations. Analysis covers up to 50.")
    print(f"Preview counts: learnings={len(preview['learnings'])}, entities={len(preview['entities'])}.")
    if dry_run:
        print("Run with --import to save records.")
        return
    result = send_export(data, "import")
    print("Imported counts:", result["imported"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", help="Path to conversations.json")
    parser.add_argument("--import", dest="save", action="store_true")
    args = parser.parse_args()
    try:
        import_chatgpt(args.file, dry_run=not args.save)
    except (OSError, ValueError, KeyError, TypeError) as error:
        parser.exit(1, f"Could not complete the request. {error}\n")
