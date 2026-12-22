"""Read the current monthly plans from the public StudioMeyer Memory catalog."""

import requests


def monthly_plans() -> list[str]:
    response = requests.get("https://memory.studiomeyer.io/api", timeout=15)
    response.raise_for_status()
    product = response.json()["product"]
    lines = []
    for plan in product["plans"].values():
        amount = plan["monthlyEur"]
        price = plan["availability"] if amount is None else f"€{amount} per month"
        lines.append(f"{plan['name']} · {price}")
    return lines


if __name__ == "__main__":
    print("\n".join(monthly_plans()))
