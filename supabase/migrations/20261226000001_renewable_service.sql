ALTER TABLE public.quotes DROP CONSTRAINT IF EXISTS quotes_service_check;
ALTER TABLE public.quotes
  ADD CONSTRAINT quotes_service_check
  CHECK (service IN ('renewable','distribution','home','logistics','concierge','maint','elec','plumb','deco','dry'));
