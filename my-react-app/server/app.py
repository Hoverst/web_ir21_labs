import json
import math
import os
import random
import time
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.exceptions import HTTPException

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

PORT = int(os.getenv("PORT", "5000"))
SIMULATE_DELAY = os.getenv("SIMULATE_DELAY", "false").lower() == "true"
DEBUG = os.getenv("FLASK_DEBUG", "false").lower() in ("1", "true", "yes")

with (BASE_DIR / "data" / "products.json").open(encoding="utf-8") as data_file:
    PRODUCTS = json.load(data_file)

SORTS = {
    "price_asc": ("price", False),
    "price_desc": ("price", True),
    "title_asc": ("title", False),
    "title_desc": ("title", True),
    "popular": ("popular", True),
}

app = Flask(__name__)
app.json.sort_keys = False
CORS(app)


class ApiError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status
        self.message = message


def read_text(value, default=""):
    if isinstance(value, list):
        return " ".join(value).strip()

    if isinstance(value, str):
        return value.strip()

    return default


def parse_price(value, label):
    if value is None or value == "":
        return None

    if isinstance(value, list):
        raise ApiError(400, f"{label} must be a single number.")

    try:
        number = float(value)
    except (TypeError, ValueError):
        raise ApiError(400, f"{label} must be a non-negative number.") from None

    if not math.isfinite(number) or number < 0:
        raise ApiError(400, f"{label} must be a non-negative number.")

    return number


def search_text(product):
    color_names = [color.get("name", "") for color in product.get("colors", [])]

    return " ".join(
        [
            product.get("title", ""),
            product.get("description", ""),
            product.get("details", ""),
            product.get("category", ""),
            product.get("maker", ""),
            *color_names,
        ]
    ).lower()


def sort_products(items, sort):
    if sort == "default":
        return items

    field, reverse = SORTS[sort]

    def sort_key(product):
        value = product.get(field)
        return value.lower() if isinstance(value, str) else value

    return sorted(items, key=sort_key, reverse=reverse)


def filter_products(query):
    q = read_text(query.get("q")).lower()
    category = read_text(query.get("category")).lower()
    maker = read_text(query.get("maker")).lower()
    min_price = parse_price(query.get("minPrice"), "minPrice")
    max_price = parse_price(query.get("maxPrice"), "maxPrice")
    sort = read_text(query.get("sort"), "default") or "default"

    if min_price is not None and max_price is not None and min_price > max_price:
        raise ApiError(400, "minPrice cannot be greater than maxPrice.")

    if sort != "default" and sort not in SORTS:
        raise ApiError(400, f"sort must be one of: {', '.join(SORTS)}.")

    words = q.split()

    def matches(product):
        if category and product.get("category", "").lower() != category:
            return False

        if maker and product.get("maker", "").lower() != maker:
            return False

        if min_price is not None and product.get("price", 0) < min_price:
            return False

        if max_price is not None and product.get("price", 0) > max_price:
            return False

        if words:
            text = search_text(product)

            if not all(word in text for word in words):
                return False

        return True

    return sort_products([product for product in PRODUCTS if matches(product)], sort)


@app.get("/health")
def health():
    return jsonify({"status": "ok", "products": len(PRODUCTS)})


@app.get("/products")
def get_products():
    if SIMULATE_DELAY:
        time.sleep(random.uniform(0.5, 0.8))

    return jsonify(filter_products(request.args))


@app.get("/products/<product_id>")
def get_product(product_id):
    product = next(
        (item for item in PRODUCTS if item.get("id") == str(product_id)),
        None,
    )

    if product is None:
        raise ApiError(404, "Product not found.")

    return jsonify(product)


@app.errorhandler(ApiError)
def handle_api_error(error):
    return jsonify({"error": error.message}), error.status


@app.errorhandler(404)
def handle_not_found(_error):
    return (
        jsonify({"error": f"Route {request.method} {request.path} not found."}),
        404,
    )


@app.errorhandler(405)
def handle_method_not_allowed(_error):
    return jsonify({"error": "Method not allowed."}), 405


@app.errorhandler(Exception)
def handle_unexpected_error(error):
    if isinstance(error, HTTPException):
        return jsonify({"error": error.description}), error.code

    app.logger.exception("Unexpected error")
    return jsonify({"error": "Internal server error."}), 500


if __name__ == "__main__":
    print(f"Aqua Pool Flask API listening on http://localhost:{PORT}")
    print(
        "SIMULATE_DELAY is on: GET /products is delayed by 500-800 ms."
        if SIMULATE_DELAY
        else "SIMULATE_DELAY is off: responses are immediate."
    )
    app.run(host="0.0.0.0", port=PORT, debug=DEBUG)
