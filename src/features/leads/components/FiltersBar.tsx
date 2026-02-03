import React from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { setFilterQuery, setFilterStatus, setFilterTag, setSort } from '../leadsSlice';
import { selectFilters } from '../leadsSelectors';
import { LeadStatus, LeadTag } from '../types';

const statuses: (LeadStatus | 'all')[] = ['all', 'new', 'contacted', 'trial', 'paid', 'archived'];
const tags: (LeadTag | 'all')[] = ['all', 'frontend', 'backend', 'design', 'kids', 'vip'];

const statusLabels: Record<LeadStatus | 'all', string> = {
  all: 'Все',
  new: 'Новый',
  contacted: 'Связались',
  trial: 'Пробный',
  paid: 'Оплатил',
  archived: 'Архив',
};

const tagLabels: Record<LeadTag | 'all', string> = {
  all: 'Все',
  frontend: 'Frontend',
  backend: 'Backend',
  design: 'Design',
  kids: 'Дети',
  vip: 'VIP',
};

export const FiltersBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Поиск
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={filters.query}
            onChange={(e) => dispatch(setFilterQuery(e.target.value))}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            placeholder="Имя, телефон, email..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Статус
          </label>
          <select
            value={filters.status}
            onChange={(e) => dispatch(setFilterStatus(e.target.value as LeadStatus | 'all'))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
          >
            {statuses.map(status => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Тег
          </label>
          <select
            value={filters.tag}
            onChange={(e) => dispatch(setFilterTag(e.target.value as LeadTag | 'all'))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
          >
            {tags.map(tag => (
              <option key={tag} value={tag}>
                {tagLabels[tag]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Сортировка
          </label>
          <select
            value={filters.sort}
            onChange={(e) => dispatch(setSort(e.target.value as any))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
          >
            <option value="created_desc">Сначала новые</option>
            <option value="created_asc">Сначала старые</option>
            <option value="name_asc">По имени (А-Я)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
