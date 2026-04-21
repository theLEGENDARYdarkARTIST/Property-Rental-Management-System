# Property Rental Management System - Data Engineering Project

A production-grade property management platform with a strong focus on Data Engineering, ETL pipelines, and role-based analytics.

## 🚀 Features
- **Three Portals**: Dedicated interfaces for Tenants, Landlords, and Admins.
- **Role-Based Access Control**: Strict permissions and separate login systems.
- **Data Pipeline**: Automated ETL from OLTP (Transactional) to OLAP (Warehouse).
- **Dashboards**: Real-time analytics for revenue, occupancy, and complaint resolution.
- **Security**: JWT authentication, password hashing, and audit logging.

## 🏗️ Architecture
- **Frontend**: React (Vite)
- **Backend**: Python (Flask)
- **Database**: PostgreSQL (OLTP & Warehouse)
- **ETL**: Pandas & SQLAlchemy

## 📂 Structure
- `frontend/`: Multi-portal React applications.
- `backend/`: Flask REST API with RBAC.
- `data-engineering/`: ETL scripts and Warehouse DDLs.
- `docs/`: Technical documentation and diagrams.
