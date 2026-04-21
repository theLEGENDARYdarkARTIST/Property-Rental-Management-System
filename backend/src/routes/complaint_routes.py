from flask import Blueprint, jsonify

complaint_bp = Blueprint('complaints', __name__)

@complaint_bp.route('/', methods=['GET'])
def get_complaints():
    return jsonify({"message": "Complaint List"}), 200
