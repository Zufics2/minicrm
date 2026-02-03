import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Lead, LeadEvent, LeadsState, LeadStatus, LeadTag } from './types';
import { generateId } from '../../shared/lib/id';

const initialState: LeadsState = {
  items: [],
  events: [],
  loading: false,
  error: undefined,
  filters: {
    query: '',
    status: 'all',
    tag: 'all',
    sort: 'created_desc',
  },
};

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | undefined>) => {
      state.error = action.payload;
    },
    
    setLeads: (state, action: PayloadAction<Lead[]>) => {
      state.items = action.payload;
      state.loading = false;
    },
    
    setEvents: (state, action: PayloadAction<LeadEvent[]>) => {
      state.events = action.payload;
    },
    
    addLead: (state, action: PayloadAction<Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const now = new Date().toISOString();
      const newLead: Lead = {
        ...action.payload,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      state.items.push(newLead);
      
      const event: LeadEvent = {
        id: generateId(),
        leadId: newLead.id,
        type: 'created',
        at: now,
      };
      state.events.push(event);
    },
    
    updateLead: (state, action: PayloadAction<{ id: string; data: Partial<Lead> }>) => {
      const index = state.items.findIndex(lead => lead.id === action.payload.id);
      if (index !== -1) {
        const oldLead = state.items[index];
        const now = new Date().toISOString();
        
        state.items[index] = {
          ...oldLead,
          ...action.payload.data,
          updatedAt: now,
        };
        
        if (action.payload.data.status && action.payload.data.status !== oldLead.status) {
          const event: LeadEvent = {
            id: generateId(),
            leadId: action.payload.id,
            type: 'status_changed',
            at: now,
            payload: { from: oldLead.status, to: action.payload.data.status },
          };
          state.events.push(event);
        } else if (action.payload.data.note && action.payload.data.note !== oldLead.note) {
          const event: LeadEvent = {
            id: generateId(),
            leadId: action.payload.id,
            type: 'note_changed',
            at: now,
          };
          state.events.push(event);
        } else {
          const event: LeadEvent = {
            id: generateId(),
            leadId: action.payload.id,
            type: 'edited',
            at: now,
          };
          state.events.push(event);
        }
      }
    },
    
    deleteLead: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(lead => lead.id !== action.payload);
      state.events = state.events.filter(event => event.leadId !== action.payload);
    },
    
    setFilterQuery: (state, action: PayloadAction<string>) => {
      state.filters.query = action.payload;
    },
    
    setFilterStatus: (state, action: PayloadAction<LeadStatus | 'all'>) => {
      state.filters.status = action.payload;
    },
    
    setFilterTag: (state, action: PayloadAction<LeadTag | 'all'>) => {
      state.filters.tag = action.payload;
    },
    
    setSort: (state, action: PayloadAction<'created_desc' | 'created_asc' | 'name_asc'>) => {
      state.filters.sort = action.payload;
    },
  },
});

export const {
  setLoading,
  setError,
  setLeads,
  setEvents,
  addLead,
  updateLead,
  deleteLead,
  setFilterQuery,
  setFilterStatus,
  setFilterTag,
  setSort,
} = leadsSlice.actions;

export default leadsSlice.reducer;
