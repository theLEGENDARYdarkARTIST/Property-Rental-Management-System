from flask import Blueprint, jsonify

payment_bp = Blueprint('payments', __name__)

@payment_bp.route('/', methods=['GET'])
def get_payments():
    return jsonify({"message": "Payment List"}), 200
