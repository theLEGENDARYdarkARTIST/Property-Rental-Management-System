from flask import Blueprint, jsonify

booking_bp = Blueprint('bookings', __name__)

@booking_bp.route('/', methods=['GET'])
def get_bookings():
    return jsonify({"message": "Booking List"}), 200
