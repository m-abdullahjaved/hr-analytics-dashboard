from flask import Blueprint, jsonify

healthBlueprint = Blueprint("health", __name__)


@healthBlueprint.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})
