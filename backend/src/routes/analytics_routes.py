from flask import Blueprint, jsonify
from ..models.oltp_models import db
from ..models.warehouse_models import FactRentPayment, FactComplaint, DimProperty, DimDate
from sqlalchemy import func

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/overview', methods=['GET'])
def get_overview():
    # Using the unified db
    total_revenue = db.session.query(func.sum(FactRentPayment.amount_paid)).scalar() or 0
    total_complaints = db.session.query(func.count(FactComplaint.complaint_key)).scalar() or 0
    
    return jsonify({
        "total_revenue": float(total_revenue),
        "total_complaints": total_complaints,
        "system_status": "Healthy"
    })

@analytics_bp.route('/revenue-trend', methods=['GET'])
def get_revenue_trend():
    # Simple mock data for now since we simplified the facts
    return jsonify([
        {"month": "Jan", "revenue": 15000},
        {"month": "Feb", "revenue": 18000},
        {"month": "Mar", "revenue": 22000}
    ])
