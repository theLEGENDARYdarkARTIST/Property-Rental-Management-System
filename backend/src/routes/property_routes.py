from flask import Blueprint, jsonify

property_bp = Blueprint('properties', __name__)

@property_bp.route('/', methods=['GET'])
def get_all_properties():
    return jsonify({"message": "Property List"}), 200
