"""Check the read-only example against the published Memory manifest."""

import json
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch


EXAMPLES = Path(__file__).parent


class CatalogTest(unittest.TestCase):
    @patch("requests.get")
    def test_public_prices(self, get):
        product = json.loads((EXAMPLES.parent / "product-manifest.json").read_text())
        response = get.return_value
        response.json.return_value = {"product": product}
        example = runpy.run_path(str(EXAMPLES / "06-sdk-usage.py"))
        prices = example["monthly_plans"]()
        get.assert_called_once_with("https://memory.studiomeyer.io/api", timeout=15)
        response.raise_for_status.assert_called_once_with()
        self.assertEqual(len(prices), 4)
        for plan in product["plans"].values():
            if plan["name"] == "Custom":
                self.assertIn("Custom · on request", prices)
            else:
                self.assertIn(f"{plan['name']} · €{plan['monthlyEur']} per month", prices)

        product["plans"]["pro"]["monthlyEur"] = 42
        self.assertIn("Pro · €42 per month", example["monthly_plans"]())
