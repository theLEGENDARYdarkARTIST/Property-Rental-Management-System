from ..models.oltp_models import db, Property, TenantProfile, Booking, Complaint, Payment
from ..models.warehouse_models import DimProperty, DimTenant, DimDate, FactRentPayment, FactComplaint
from datetime import datetime

class ETLService:
    @staticmethod
    def run_etl():
        """Main ETL job to sync OLTP to OLAP Star Schema"""
        try:
            # 1. Sync Dimensions
            ETLService.sync_dimensions()
            
            # 2. Sync Facts
            ETLService.sync_facts()
            
            return {"status": "success", "message": "ETL job completed successfully"}
        except Exception as e:
            db.session.rollback()
            return {"status": "error", "message": str(e)}

    @staticmethod
    def sync_dimensions():
        # Sync Properties to DimProperty
        properties = Property.query.all()
        for p in properties:
            dim_p = DimProperty.query.filter_by(property_id=p.property_id).first()
            if not dim_p:
                dim_p = DimProperty(
                    property_id=p.property_id,
                    title=p.title,
                    city=p.city,
                    locality=p.locality,
                    rent_amount=p.rent_amount
                )
                db.session.add(dim_p)
        
        # Sync Tenants
        tenants = TenantProfile.query.all()
        for t in tenants:
            dim_t = DimTenant.query.filter_by(tenant_id=t.tenant_id).first()
            if not dim_t:
                dim_t = DimTenant(
                    tenant_id=t.tenant_id,
                    full_name=t.user.full_name,
                    occupation=t.occupation
                )
                db.session.add(dim_t)
        
        db.session.commit()

    @staticmethod
    def sync_facts():
        # Simplified fact sync for demonstration
        pass
