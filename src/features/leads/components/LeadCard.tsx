import React from 'react';
import { Lead } from '../types';
import { Badge } from '../../../shared/ui/Badge';
import { formatDate } from '../../../shared/lib/date';

type LeadCardProps = {
  lead: Lead;
  onEdit: () => void;
  onDelete: () => void;
};

export const LeadCard: React.FC<LeadCardProps> = ({ lead, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4">
        <h2 className="text-2xl font-bold text-white">{lead.fullName}</h2>
        <div className="mt-2">
          <Badge type="status" value={lead.status} />
        </div>
      </div>

      <div className="px-6 py-4 space-y-4">
        <div>
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
            Контактная информация
          </h3>
          <div className="space-y-2">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-gray-900">{lead.phone}</span>
            </div>
            {lead.email && (
              <div className="flex items-center">
                <svg className="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-900">{lead.email}</span>
              </div>
            )}
          </div>
        </div>

        {lead.tags.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
              Теги
            </h3>
            <div className="flex flex-wrap gap-2">
              {lead.tags.map(tag => (
                <Badge key={tag} type="tag" value={tag} />
              ))}
            </div>
          </div>
        )}

        {lead.note && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
              Заметка
            </h3>
            <p className="text-gray-700 whitespace-pre-wrap bg-gray-50 rounded-lg p-4">
              {lead.note}
            </p>
          </div>
        )}

        <div className="border-t border-gray-200 pt-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Создан:</span>
              <span className="ml-2 text-gray-900 font-medium">{formatDate(lead.createdAt)}</span>
            </div>
            <div>
              <span className="text-gray-500">Обновлён:</span>
              <span className="ml-2 text-gray-900 font-medium">{formatDate(lead.updatedAt)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 px-6 py-4 flex gap-3">
        <button
          onClick={onEdit}
          className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium transition-colors flex items-center justify-center"
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Редактировать
        </button>
        <button
          onClick={onDelete}
          className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium transition-colors flex items-center justify-center"
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Удалить
        </button>
      </div>
    </div>
  );
};
