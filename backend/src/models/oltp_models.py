from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import uuid

db = SQLAlchemy()

class Role(db.Model):
    __tablename__ = 'roles'
    role_id = db.Column(db.Integer, primary_key=True)
    role_name = db.Column(db.String(50), unique=True, nullable=False) # tenant, landlord, admin

class User(db.Model):
    __tablename__ = 'users'
    user_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    role_id = db.Column(db.Integer, db.ForeignKey('roles.role_id'), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    phone = db.Column(db.String(20), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    is_verified = db.Column(db.Boolean, default=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    tenant_profile = db.relationship('TenantProfile', backref='user', uselist=False)
    landlord_profile = db.relationship('LandlordProfile', backref='user', uselist=False)
    admin_profile = db.relationship('AdminProfile', backref='user', uselist=False)

class TenantProfile(db.Model):
    __tablename__ = 'tenant_profiles'
    tenant_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.user_id'), nullable=False)
    occupation = db.Column(db.String(100))
    id_proof = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class LandlordProfile(db.Model):
    __tablename__ = 'landlord_profiles'
    landlord_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.user_id'), nullable=False)
    address = db.Column(db.Text)
    id_proof = db.Column(db.String(255))
    verification_status = db.Column(db.String(20), default='pending')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class AdminProfile(db.Model):
    __tablename__ = 'admin_profiles'
    admin_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.user_id'), nullable=False)
    designation = db.Column(db.String(100))
    access_level = db.Column(db.Integer, default=1)

class Property(db.Model):
    __tablename__ = 'properties'
    property_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    landlord_id = db.Column(db.String(36), db.ForeignKey('landlord_profiles.landlord_id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    city = db.Column(db.String(100), nullable=False)
    locality = db.Column(db.String(100), nullable=False)
    full_address = db.Column(db.Text, nullable=False)
    property_type = db.Column(db.String(50)) # Apartment, Villa, etc.
    bhk = db.Column(db.Integer)
    furnished_status = db.Column(db.String(50)) # Unfurnished, Semi, Full
    rent_amount = db.Column(db.Numeric(10, 2), nullable=False)
    deposit_amount = db.Column(db.Numeric(10, 2), nullable=False)
    available_from = db.Column(db.Date)
    occupancy_status = db.Column(db.String(20), default='vacant') # vacant, occupied
    listing_status = db.Column(db.String(20), default='active') # active, hidden
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class PropertyImage(db.Model):
    __tablename__ = 'property_images'
    image_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    property_id = db.Column(db.String(36), db.ForeignKey('properties.property_id'), nullable=False)
    image_url = db.Column(db.String(255), nullable=False)
    is_primary = db.Column(db.Boolean, default=False)

class PropertyAmenity(db.Model):
    __tablename__ = 'property_amenities'
    amenity_id = db.Column(db.Integer, primary_key=True)
    property_id = db.Column(db.String(36), db.ForeignKey('properties.property_id'), nullable=False)
    amenity_name = db.Column(db.String(100), nullable=False)

class Booking(db.Model):
    __tablename__ = 'bookings'
    booking_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    tenant_id = db.Column(db.String(36), db.ForeignKey('tenant_profiles.tenant_id'), nullable=False)
    property_id = db.Column(db.String(36), db.ForeignKey('properties.property_id'), nullable=False)
    request_date = db.Column(db.DateTime, default=datetime.utcnow)
    booking_status = db.Column(db.String(20), default='pending') # pending, approved, rejected
    preferred_move_in_date = db.Column(db.Date)
    remarks = db.Column(db.Text)

class LeaseAgreement(db.Model):
    __tablename__ = 'lease_agreements'
    lease_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    booking_id = db.Column(db.String(36), db.ForeignKey('bookings.booking_id'), nullable=True)
    property_id = db.Column(db.String(36), db.ForeignKey('properties.property_id'), nullable=False)
    tenant_id = db.Column(db.String(36), db.ForeignKey('tenant_profiles.tenant_id'), nullable=False)
    landlord_id = db.Column(db.String(36), db.ForeignKey('landlord_profiles.landlord_id'), nullable=False)
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=False)
    monthly_rent = db.Column(db.Numeric(10, 2), nullable=False)
    deposit_amount = db.Column(db.Numeric(10, 2), nullable=False)
    lease_status = db.Column(db.String(20), default='active') # active, expired, terminated

class Payment(db.Model):
    __tablename__ = 'payments'
    payment_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    lease_id = db.Column(db.String(36), db.ForeignKey('lease_agreements.lease_id'), nullable=False)
    tenant_id = db.Column(db.String(36), db.ForeignKey('tenant_profiles.tenant_id'), nullable=False)
    landlord_id = db.Column(db.String(36), db.ForeignKey('landlord_profiles.landlord_id'), nullable=False)
    due_date = db.Column(db.Date, nullable=False)
    paid_date = db.Column(db.DateTime)
    amount_due = db.Column(db.Numeric(10, 2), nullable=False)
    amount_paid = db.Column(db.Numeric(10, 2), default=0)
    payment_status = db.Column(db.String(20), default='unpaid') # unpaid, paid, partial, late
    payment_method = db.Column(db.String(50))
    transaction_ref = db.Column(db.String(100))
    late_fee = db.Column(db.Numeric(10, 2), default=0)

class Complaint(db.Model):
    __tablename__ = 'complaints'
    complaint_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    tenant_id = db.Column(db.String(36), db.ForeignKey('tenant_profiles.tenant_id'), nullable=False)
    property_id = db.Column(db.String(36), db.ForeignKey('properties.property_id'), nullable=False)
    lease_id = db.Column(db.String(36), db.ForeignKey('lease_agreements.lease_id'), nullable=False)
    complaint_type = db.Column(db.String(50), nullable=False) # Plumbing, Electrical, etc.
    description = db.Column(db.Text, nullable=False)
    priority = db.Column(db.String(20), default='medium') # low, medium, high, urgent
    complaint_status = db.Column(db.String(20), default='submitted') # submitted, under_review, assigned, in_progress, resolved, closed, escalated, reopened
    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)
    resolved_at = db.Column(db.DateTime)

class MaintenanceLog(db.Model):
    __tablename__ = 'maintenance_logs'
    log_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    complaint_id = db.Column(db.String(36), db.ForeignKey('complaints.complaint_id'), nullable=False)
    updated_by = db.Column(db.String(36), db.ForeignKey('users.user_id'), nullable=False)
    old_status = db.Column(db.String(20))
    new_status = db.Column(db.String(20))
    remarks = db.Column(db.Text)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow)

class Notification(db.Model):
    __tablename__ = 'notifications'
    notification_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.user_id'), nullable=False)
    type = db.Column(db.String(50))
    title = db.Column(db.String(100))
    message = db.Column(db.Text)
    is_read = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class AuditLog(db.Model):
    __tablename__ = 'audit_logs'
    audit_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.user_id'))
    action_type = db.Column(db.String(50))
    module_name = db.Column(db.String(50))
    record_id = db.Column(db.String(36))
    ip_address = db.Column(db.String(45))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class OTPVerification(db.Model):
    __tablename__ = 'otp_verifications'
    otp_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.user_id'), nullable=False)
    otp_code = db.Column(db.String(6), nullable=False)
    expiry_time = db.Column(db.DateTime, nullable=False)
    is_used = db.Column(db.Boolean, default=False)

class UserSession(db.Model):
    __tablename__ = 'user_sessions'
    session_id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.user_id'), nullable=False)
    login_time = db.Column(db.DateTime, default=datetime.utcnow)
    logout_time = db.Column(db.DateTime)
    token_hash = db.Column(db.String(255))
    device_info = db.Column(db.String(255))
    ip_address = db.Column(db.String(45))
