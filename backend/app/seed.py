from datetime import datetime
from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.core.security import hash_password
from app.models.user import User, UserRole, AuthProvider


ADMIN_USERS = [
    {
        "full_name": "Super Admin",
        "email": "admin@cleanmodel.com",
        "password": "Admin@1234",
        "role": UserRole.admin,
    },
    {
        "full_name": "Hafiz Ahsan",
        "email": "hafiz@cleanmodel.com",
        "password": "Hafiz@1234",
        "role": UserRole.admin,
    },
]


def seed_admins():
    db: Session = SessionLocal()
    try:
        for admin_data in ADMIN_USERS:
            existing = db.query(User).filter(User.email == admin_data["email"]).first()
            if not existing:
                user = User(
                    full_name=admin_data["full_name"],
                    email=admin_data["email"],
                    hashed_password=hash_password(admin_data["password"]),
                    role=admin_data["role"],
                    provider=AuthProvider.local,
                    is_active=True,
                    is_verified=True,
                    created_at=datetime.utcnow(),
                )
                db.add(user)
                print(f"[SEED] Created admin: {admin_data['email']}")
            else:
                print(f"[SEED] Admin already exists: {admin_data['email']}")
        db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    seed_admins()
