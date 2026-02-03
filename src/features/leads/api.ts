import { Lead, LeadEvent } from './types';

const mockLeads: Lead[] = [
  {
    id: '1',
    fullName: 'Джефри Эпштейн',
    phone: '+7 (999) 123-45-67',
    email: 'epstein67@example.com',
    status: 'new',
    tags: ['frontend', 'vip'],
    note: 'Интересуется React',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    fullName: 'Сатеров Айбар',
    phone: '+7 (999) 234-56-78',
    email: 'aibarsaterov667@example.com',
    status: 'contacted',
    tags: ['backend'],
    note: 'Хочет изучать Nodejs',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    fullName: 'Антон Чигур',
    phone: '+7 (999) 345-67-89',
    status: 'trial',
    tags: ['design', 'vip'],
    note: 'Проходти урок по Фигме',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    fullName: 'Сатеров Габар младший',
    phone: '+7 (999) 456-78-90',
    email: 'gabarshegol667@example.com',
    status: 'paid',
    tags: ['frontend', 'kids'],
    note: 'Проходит курс для детей по JavaScript',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    fullName: 'Ховин Кирилл',
    phone: '+7 (999) 567-89-01',
    status: 'archived',
    tags: ['backend'],
    note: 'Не вышел на связь',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    fullName: 'Елбанов Евлампий',
    phone: '+7 (999) 678-90-12',
    email: 'elbanovevlampiy2@example.com',
    status: 'new',
    tags: ['design', 'vip'],
    note: 'Интересуется дизайном',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const mockEvents: LeadEvent[] = [
  {
    id: 'e1',
    leadId: '1',
    type: 'created',
    at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'e2',
    leadId: '2',
    type: 'created',
    at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'e3',
    leadId: '2',
    type: 'status_changed',
    at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    payload: { from: 'new', to: 'contacted' },
  },
  {
    id: 'e4',
    leadId: '3',
    type: 'created',
    at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'e5',
    leadId: '3',
    type: 'status_changed',
    at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    payload: { from: 'contacted', to: 'trial' },
  },
];

export const fakeApi = {
  fetchLeads: (): Promise<Lead[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...mockLeads]), 500);
    });
  },
  
  fetchEvents: (): Promise<LeadEvent[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...mockEvents]), 500);
    });
  },
};
