from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from .config.config import Config
from .models.oltp_models import db

bcrypt = Bcrypt()
jwt = JWTManager()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Initialize extensions
    db.init_app(app)
    bcrypt.init_app(app)
    jwt.init_app(app)
    CORS(app)

    with app.app_context():
        # Register Blueprints
        from .routes.auth_routes import auth_bp
        from .routes.property_routes import property_bp
        from .routes.booking_routes import booking_bp
        from .routes.payment_routes import payment_bp
        from .routes.complaint_routes import complaint_bp
        from .routes.analytics_routes import analytics_bp

        app.register_blueprint(auth_bp, url_prefix='/api/auth')
        app.register_blueprint(property_bp, url_prefix='/api/properties')
        app.register_blueprint(booking_bp, url_prefix='/api/bookings')
        app.register_blueprint(payment_bp, url_prefix='/api/payments')
        app.register_blueprint(complaint_bp, url_prefix='/api/complaints')
        app.register_blueprint(analytics_bp, url_prefix='/api/analytics')

        @app.route('/')
        def index():
            return "<h1>Property Rental Management API is Running!</h1><p>Visit /api/auth/login for endpoints.</p>"

        # Create tables
        db.create_all()
        
        # Seed initial roles if they don't exist
        from .models.oltp_models import Role
        if not Role.query.first():
            roles = [Role(role_name='tenant'), Role(role_name='landlord'), Role(role_name='admin')]
            db.session.bulk_save_objects(roles)
            db.session.commit()

    return app
