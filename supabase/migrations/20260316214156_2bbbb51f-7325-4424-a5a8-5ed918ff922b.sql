ALTER TABLE public.bookings
ADD COLUMN promo_code text DEFAULT NULL,
ADD COLUMN discount_percent integer DEFAULT 0,
ADD COLUMN price numeric(10,2) DEFAULT NULL;