import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend')))

from src.app import create_app
from src.models.oltp_models import db, Role, User

app = create_app()
with app.app_context():
    roles = Role.query.all()
    users = User.query.all()
    print('ROLES:', [(r.role_id, r.role_name) for r in roles])
    print('USERS:', [(u.email, u.role_id) for u in users])
