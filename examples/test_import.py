"""Exercise the import example with synthetic data and no network traffic."""

from contextlib import redirect_stdout
import io
import os
from pathlib import Path
import runpy
import unittest
from unittest.mock import Mock, patch

import requests


EXAMPLE = Path(__file__).with_name("05-import-chatgpt.py")
run_import = runpy.run_path(str(EXAMPLE))["import_chatgpt"]
PREVIEW = {
    "success": True,
    "stats": {"totalConversations": 12},
    "preview": {"learnings": [{}], "entities": [{}, {}]},
}


def response(body):
    return Mock(json=Mock(return_value=body))


@patch.dict(os.environ, {"NEX_API_KEY": "test-key"})
@patch.object(Path, "read_text", return_value="[]")
@patch("requests.post")
class ImportTest(unittest.TestCase):
    def test_preview_only(self, post, _read):
        post.return_value = response(PREVIEW)
        with redirect_stdout(io.StringIO()) as out:
            run_import("synthetic.json")
        self.assertIn("12 conversations", out.getvalue())
        self.assertIn("learnings=1, entities=2", out.getvalue())
        post.assert_called_once()
        self.assertEqual(post.call_args.kwargs["json"]["action"], "analyze")

    def test_import_only_after_analysis(self, post, _read):
        saved = {"success": True, "imported": {"entities": 1}, "warnings": ["Limit reached"]}
        post.side_effect = [response(PREVIEW), response(saved)]
        with redirect_stdout(io.StringIO()) as out:
            run_import("synthetic.json", dry_run=False)
        self.assertIn("Limit reached", out.getvalue())
        self.assertEqual([c.kwargs["json"]["action"] for c in post.call_args_list], ["analyze", "import"])

    def test_no_write_on_failure(self, post, _read):
        unauthorized = Mock()
        unauthorized.raise_for_status.side_effect = requests.HTTPError("401")
        malformed = Mock()
        malformed.json.side_effect = ValueError("invalid JSON")
        for reply in (unauthorized, malformed, response({"success": False}),
                      response({**PREVIEW, "preview": None})):
            post.reset_mock()
            post.return_value = reply
            with self.assertRaises((requests.HTTPError, ValueError)):
                run_import("synthetic.json", dry_run=False)
            post.assert_called_once()

    def test_empty_export(self, post, _read):
        post.return_value = response({"success": True, "stats": {"totalConversations": 0}, "preview": None})
        with redirect_stdout(io.StringIO()):
            run_import("synthetic.json", dry_run=False)
        post.assert_called_once()
