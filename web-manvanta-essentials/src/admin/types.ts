import type { SiteSnapshot } from "@/data/cms";
import type { Guide } from "@/data/guides";
import type { ProductDetail } from "@/data/productDetails";
import type { Item } from "@/data/products";

export type Role = "owner" | "editor" | "viewer";

export interface Me {
  email: string;
  role: Role;
  imported: boolean;
  version: string;
}

export type ProductData = Omit<Item, "key" | "id"> & { detail: ProductDetail };

export interface AdminProduct {
  key: string;
  id: string;
  category: string;
  published: boolean;
  position: number;
  updatedAt: number;
  updatedBy: string;
  supplierIds: number[];
  data: ProductData;
}

export interface AdminCategory {
  slug: string;
  position: number;
  updatedAt: number;
  name: string;
  image: string;
  powder: string;
  summary: string;
  guide?: Guide;
}

export interface Supplier {
  id: number;
  name: string;
  notes: string;
  created_at: number;
}

export interface AdminState {
  role: Role;
  imported: boolean;
  version: string;
  categories: AdminCategory[];
  products: AdminProduct[];
  suppliers: Supplier[];
  site: SiteSnapshot;
  newEnquiries: number;
}

export const STATUSES = ["new", "contacted", "in_progress", "converted", "closed"] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In progress",
  converted: "Converted",
  closed: "Closed",
};

export interface Enquiry {
  id: number;
  created_at: number;
  type: string;
  status: Status;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  notes: string;
  subject: string;
  page: string;
  landing: string;
  referrer: string;
  utm: Record<string, string>;
  lines: { id: string; label: string; origin: string; qty: string }[];
  unit: string;
  files: { name: string; size: number; type: string }[];
  email_status: "pending" | "sent" | "failed" | "whatsapp";
  email_error: string;
  updated_at: number;
}

export interface EnquiryEvent {
  id: number;
  at: number;
  by: string;
  action: string;
  detail: string;
}

export interface MediaFile {
  id: string;
  name: string;
  type: string;
  size: number;
  alt: string;
  width: number;
  height: number;
  created_at: number;
  created_by: string;
  updated_at: number;
  uses: string[];
}

export interface AdminUser {
  email: string;
  role: Role;
  name: string;
  added_at: number;
  added_by: string;
  last_seen: number;
}

export interface Activity {
  id: number;
  at: number;
  email: string;
  action: string;
  target: string;
  detail: string;
}

export interface Version<T = unknown> {
  id: number;
  kind: string;
  ref: string;
  data: T;
  at: number;
  by: string;
}

export const USES = ["Bakery", "Beverages", "Confectionery", "Dairy", "Savoury", "Spreads", "Pharma"] as const;
