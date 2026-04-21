from .oltp_models import db
from datetime import datetime
import uuid

# Star Schema Models
class DimProperty(db.Model):
    __tablename__ = 'dim_properties'
    property_key = db.Column(db.Integer, primary_key=True)
    property_id = db.Column(db.String(36), unique=True)
    title = db.Column(db.String(200))
    city = db.Column(db.String(100))
    locality = db.Column(db.String(100))
    property_type = db.Column(db.String(50))
    rent_amount = db.Column(db.Numeric(10, 2))

class DimTenant(db.Model):
    __tablename__ = 'dim_tenants'
    tenant_key = db.Column(db.Integer, primary_key=True)
    tenant_id = db.Column(db.String(36), unique=True)
    full_name = db.Column(db.String(100))
    occupation = db.Column(db.String(100))

class DimDate(db.Model):
    __tablename__ = 'dim_dates'
    date_key = db.Column(db.Integer, primary_key=True) # YYYYMMDD
    full_date = db.Column(db.Date, unique=True)
    day = db.Column(db.Integer)
    month = db.Column(db.Integer)
    year = db.Column(db.Integer)
    quarter = db.Column(db.Integer)

class FactRentPayment(db.Model):
    __tablename__ = 'fact_rent_payments'
    payment_key = db.Column(db.Integer, primary_key=True)
    property_key = db.Column(db.Integer, db.ForeignKey('dim_properties.property_key'))
    tenant_key = db.Column(db.Integer, db.ForeignKey('dim_tenants.tenant_key'))
    date_key = db.Column(db.Integer, db.ForeignKey('dim_dates.date_key'))
    amount_paid = db.Column(db.Numeric(10, 2))
    payment_status = db.Column(db.String(20))
    is_late = db.Column(db.Boolean)

class FactComplaint(db.Model):
    __tablename__ = 'fact_complaints'
    complaint_key = db.Column(db.Integer, primary_key=True)
    property_key = db.Column(db.Integer, db.ForeignKey('dim_properties.property_key'))
    date_key = db.Column(db.Integer, db.ForeignKey('dim_dates.date_key'))
    complaint_type = db.Column(db.String(50))
    resolution_time_days = db.Column(db.Integer)
    severity_score = db.Column(db.Integer)
