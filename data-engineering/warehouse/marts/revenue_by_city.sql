-- Mart for City-wise Revenue and Demand
-- This would be a view or a materialized table in the warehouse

CREATE OR REPLACE VIEW mart_city_revenue_demand AS
SELECT 
    p.city,
    p.locality,
    COUNT(DISTINCT p.property_id) as total_properties,
    SUM(f.amount_paid) as total_revenue,
    AVG(f.collection_efficiency) as avg_collection_efficiency,
    (SELECT COUNT(*) FROM fact_bookings b WHERE b.property_key IN (SELECT property_key FROM dim_property dp WHERE dp.city = p.city)) as total_booking_requests
FROM 
    dim_property p
LEFT JOIN 
    fact_rent_payments f ON p.property_key = f.property_key
GROUP BY 
    p.city, p.locality;
