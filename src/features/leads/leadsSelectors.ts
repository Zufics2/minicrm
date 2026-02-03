import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';

export const selectLeadsState = (state: RootState) => state.leads;

export const selectAllLeads = (state: RootState) => state.leads.items;

export const selectLeadsLoading = (state: RootState) => state.leads.loading;

export const selectLeadsError = (state: RootState) => state.leads.error;

export const selectFilters = (state: RootState) => state.leads.filters;

export const selectAllEvents = (state: RootState) => state.leads.events;

export const selectLeadById = (leadId: string) => 
  (state: RootState) => state.leads.items.find(lead => lead.id === leadId);

export const selectEventsByLeadId = (leadId: string) =>
  createSelector(
    [selectAllEvents],
    (events) => events.filter(event => event.leadId === leadId)
      .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
  );

export const selectFilteredLeads = createSelector(
  [selectAllLeads, selectFilters],
  (leads, filters) => {
    let filtered = [...leads];
    
    if (filters.query) {
      const query = filters.query.toLowerCase();
      filtered = filtered.filter(lead => 
        lead.fullName.toLowerCase().includes(query) ||
        lead.phone.includes(query) ||
        (lead.email?.toLowerCase().includes(query) ?? false)
      );
    }
    
    if (filters.status !== 'all') {
      filtered = filtered.filter(lead => lead.status === filters.status);
    }
    
    //ошибка - исправить
    if (filters.tag !== 'all') {
      const tag = filters.tag;
      filtered = filtered.filter(lead => lead.tags.includes(tag));
    }
    
    switch (filters.sort) {
      case 'created_desc':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'created_asc':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'name_asc':
        filtered.sort((a, b) => a.fullName.localeCompare(b.fullName));
        break;
    }
    
    return filtered;
  }
);

export const selectLeadStats = createSelector(
  [selectAllLeads],
  (leads) => {
    const stats = {
      total: leads.length,
      new: 0,
      contacted: 0,
      trial: 0,
      paid: 0,
      archived: 0,
    };
    
    leads.forEach(lead => {
      stats[lead.status]++;
    });
    
    return stats;
  }
);

export const selectNewLeadsCount = (days: number) =>
  createSelector(
    [selectAllLeads],
    (leads) => {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);
      
      return leads.filter(lead => 
        new Date(lead.createdAt) >= cutoffDate
      ).length;
    }
  );
