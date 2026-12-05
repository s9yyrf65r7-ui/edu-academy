create index if not exists edu_store_inventory_item_id_idx
  on public.edu_store_inventory (item_id);

create index if not exists edu_store_transactions_item_id_idx
  on public.edu_store_transactions (item_id);
