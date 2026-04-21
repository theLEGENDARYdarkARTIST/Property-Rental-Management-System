from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from ..models.oltp_models import db, User, Role, TenantProfile, LandlordProfile, AdminProfile, OTPVerification
from ..app import bcrypt
from datetime import datetime, timedelta
import random

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    role_name = data.get('role') # tenant, landlord, admin
    
    if User.query.filter_by(email=data.get('email')).first():
        return jsonify({"message": "User already exists"}), 400

    role = Role.query.filter_by(role_name=role_name).first()
    if not role:
        return jsonify({"message": "Invalid role"}), 400

    hashed_pw = bcrypt.generate_password_hash(data.get('password')).decode('utf-8')
    
    new_user = User(
        full_name=data.get('full_name'),
        email=data.get('email'),
        phone=data.get('phone'),
        password_hash=hashed_pw,
        role_id=role.role_id
    )
    
    db.session.add(new_user)
    db.session.flush() # Get user_id

    # Create profile based on role
    if role_name == 'tenant':
        profile = TenantProfile(user_id=new_user.user_id, occupation=data.get('occupation'))
        db.session.add(profile)
    elif role_name == 'landlord':
        profile = LandlordProfile(user_id=new_user.user_id, address=data.get('address'))
        db.session.add(profile)
    elif role_name == 'admin':
        profile = AdminProfile(user_id=new_user.user_id, designation=data.get('designation'))
        db.session.add(profile)

    # Mock OTP Generation
    otp_code = str(random.randint(100000, 999999))
    otp = OTPVerification(
        user_id=new_user.user_id,
        otp_code=otp_code,
        expiry_time=datetime.utcnow() + timedelta(minutes=10)
    )
    db.session.add(otp)
    
    db.session.commit()
    
    return jsonify({
        "message": f"User registered successfully. Use OTP {otp_code} to verify.",
        "user_id": new_user.user_id
    }), 201

@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    data = request.get_json()
    user_id = data.get('user_id')
    otp_code = data.get('otp_code')
    
    otp = OTPVerification.query.filter_by(user_id=user_id, otp_code=otp_code, is_used=False).first()
    
    if not otp or otp.expiry_time < datetime.utcnow():
        return jsonify({"message": "Invalid or expired OTP"}), 400
    
    otp.is_used = True
    user = User.query.get(user_id)
    user.is_verified = True
    db.session.commit()
    
    return jsonify({"message": "Account verified successfully"}), 200

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data.get('email')).first()
    
    if not user or not bcrypt.check_password_hash(user.password_hash, data.get('password')):
        return jsonify({"message": "Invalid credentials"}), 401
    
    if not user.is_verified:
        return jsonify({"message": "Account not verified"}), 403

    role = Role.query.get(user.role_id)
    
    # Get profile ID for the frontend
    profile_id = None
    if role.role_name == 'tenant':
        profile_id = user.tenant_profile.tenant_id
    elif role.role_name == 'landlord':
        profile_id = user.landlord_profile.landlord_id
    elif role.role_name == 'admin':
        profile_id = user.admin_profile.admin_id

    access_token = create_access_token(identity={
        "user_id": user.user_id,
        "role": role.role_name,
        "profile_id": profile_id
    })
    
    return jsonify({
        "access_token": access_token,
        "role": role.role_name,
        "profile_id": profile_id,
        "full_name": user.full_name
    }), 200
