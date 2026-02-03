export type LeadStatus = "new" | "contacted" | "trial" | "paid" | "archived";

export type LeadTag = "frontend" | "backend" | "design" | "kids" | "vip";

export type Lead = {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  status: LeadStatus;
  tags: LeadTag[];
  note?: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};

export type LeadEvent = {
  id: string;
  leadId: string;
  type: "created" | "status_changed" | "note_changed" | "edited";
  at: string;
  payload?: Record<string, unknown>;
};

export type LeadsState = {
  items: Lead[];
  events: LeadEvent[];
  loading: boolean;
  error?: string;
  filters: {
    query: string;
    status: LeadStatus | "all";
    tag: LeadTag | "all";
    sort: "created_desc" | "created_asc" | "name_asc";
  };
};
