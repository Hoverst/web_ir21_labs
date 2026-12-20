from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

pools = [
    {"id": 1, "address": "10 Shevchenko St, Lviv", "volume": 55000, "maxVisitors": 15},
    {"id": 2, "address": "45 Svobody Ave, Kyiv", "volume": 120000, "maxVisitors": 50},
    {"id": 3, "address": "8 Franko St, Odesa", "volume": 80000, "maxVisitors": 30},
]
next_id = 4


def validate(data):
    if not isinstance(data, dict):
        return None, "Request body must be JSON."

    address = str(data.get("address", "")).strip()
    if not address:
        return None, "Address is required."

    try:
        volume = int(data.get("volume"))
        max_visitors = int(data.get("maxVisitors"))
    except (TypeError, ValueError):
        return None, "Volume and max visitors must be integers."

    if volume < 1 or max_visitors < 1:
        return None, "Numeric values must be greater than 0."

    return {"address": address, "volume": volume, "maxVisitors": max_visitors}, None


def find_pool(pool_id):
    return next((p for p in pools if p["id"] == pool_id), None)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/pools", methods=["GET"])
def get_pools():
    return jsonify(pools), 200


@app.route("/api/pools", methods=["POST"])
def create_pool():
    global next_id

    clean, error = validate(request.get_json(silent=True))
    if error:
        return jsonify({"error": error}), 400

    pool = {"id": next_id, **clean}
    next_id += 1
    pools.append(pool)
    return jsonify(pool), 201


@app.route("/api/pools/<int:pool_id>", methods=["PUT"])
def update_pool(pool_id):
    pool = find_pool(pool_id)
    if pool is None:
        return jsonify({"error": "Pool not found."}), 404

    clean, error = validate(request.get_json(silent=True))
    if error:
        return jsonify({"error": error}), 400

    pool.update(clean)
    return jsonify(pool), 200


@app.route("/api/pools/<int:pool_id>", methods=["DELETE"])
def delete_pool(pool_id):
    pool = find_pool(pool_id)
    if pool is None:
        return jsonify({"error": "Pool not found."}), 404

    pools.remove(pool)
    return "", 204


if __name__ == "__main__":
    app.run(debug=True)
