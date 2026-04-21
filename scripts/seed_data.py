import sys
import os

# Add the backend directory to sys.path
backend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend'))
sys.path.append(backend_path)

from src.app import create_app
from src.app import bcrypt

def seed():
    app = create_app()
    # Get the db and models from the app context/extensions to ensure same instance
    from src.models.oltp_models import db, User, Role, TenantProfile, LandlordProfile, AdminProfile, Property
    
    with app.app_context():
        print("Seeding initial data...")
        
        # 1. Ensure Roles exist
        roles = ['tenant', 'landlord', 'admin']
        for i, r_name in enumerate(roles):
            if not Role.query.filter_by(role_name=r_name).first():
                db.session.add(Role(role_id=i+1, role_name=r_name))
        db.session.commit()

        hashed_pw = bcrypt.generate_password_hash('password123').decode('utf-8')
        
        # 2. Create Landlord
        if not User.query.filter_by(email='landlord@example.com').first():
            l_user = User(full_name='Alice Landlord', email='landlord@example.com', phone='9876543210', password_hash=hashed_pw, role_id=2, is_verified=True)
            db.session.add(l_user)
            db.session.commit()
            
            l_profile = LandlordProfile(user_id=l_user.user_id, address='123 Maple Ave', verification_status='verified')
            db.session.add(l_profile)
            db.session.commit()
        
        # 3. Create Tenant
        if not User.query.filter_by(email='tenant@example.com').first():
            t_user = User(full_name='Bob Tenant', email='tenant@example.com', phone='9876543211', password_hash=hashed_pw, role_id=1, is_verified=True)
            db.session.add(t_user)
            db.session.commit()
            db.session.add(TenantProfile(user_id=t_user.user_id, occupation='Engineer'))
            db.session.commit()

        # 4. Create Admin
        if not User.query.filter_by(email='admin@example.com').first():
            a_user = User(full_name='System Admin', email='admin@example.com', phone='9876543212', password_hash=hashed_pw, role_id=3, is_verified=True)
            db.session.add(a_user)
            db.session.commit()
            db.session.add(AdminProfile(user_id=a_user.user_id, designation='Head Administrator'))
            db.session.commit()

        print("Seeding complete successfully!")

if __name__ == "__main__":
    seed()
