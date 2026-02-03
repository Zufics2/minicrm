import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { updateLead, deleteLead } from '../leadsSlice';
import { selectLeadById, selectEventsByLeadId } from '../leadsSelectors';
import { LeadCard } from '../components/LeadCard';
import { LeadForm } from '../components/LeadForm';
import { Modal } from '../../../shared/ui/Modal';
import { formatDateTime } from '../../../shared/lib/date';

export const LeadDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const lead = useAppSelector(state => selectLeadById(id!)(state));
  const events = useAppSelector(state => selectEventsByLeadId(id!)(state));
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  if (!lead) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">Лид не найден</h2>
        <button
          onClick={() => navigate('/leads')}
          className="mt-4 text-primary-600 hover:text-primary-800 font-medium"
        >
          ← Вернуться к списку
        </button>
      </div>
    );
  }

  const handleUpdate = (data: any) => {
    dispatch(updateLead({ id: lead.id, data }));
    setIsEditModalOpen(false);
  };

  const handleDelete = () => {
    dispatch(deleteLead(lead.id));
    navigate('/leads');
  };

  const getEventDescription = (event: any) => {
    switch (event.type) {
      case 'created':
        return 'Лид создан';
      case 'status_changed':
        return `Статус изменён: ${event.payload?.from} → ${event.payload?.to}`;
      case 'note_changed':
        return 'Заметка обновлена';
      case 'edited':
        return 'Данные отредактированы';
      default:
        return 'Событие';
    }
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/leads')}
        className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
      >
        <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Назад к списку
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LeadCard
            lead={lead}
            onEdit={() => setIsEditModalOpen(true)}
            onDelete={() => setIsDeleteModalOpen(true)}
          />
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">История событий</h3>
            </div>
            <div className="px-6 py-4">
              {events.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">
                  История пуста
                </p>
              ) : (
                <div className="space-y-4">
                  {events.map((event, index) => (
                    <div key={event.id} className="relative">
                      {index !== events.length - 1 && (
                        <div className="absolute top-8 left-2 w-0.5 h-full bg-gray-200" />
                      )}
                      <div className="flex items-start">
                        <div className="flex-shrink-0 relative z-10">
                          <div className={`h-4 w-4 rounded-full border-2 border-white ${
                            event.type === 'created' ? 'bg-green-500' :
                            event.type === 'status_changed' ? 'bg-blue-500' :
                            event.type === 'note_changed' ? 'bg-yellow-500' :
                            'bg-gray-500'
                          }`} />
                        </div>
                        <div className="ml-4 flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {getEventDescription(event)}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatDateTime(event.at)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Редактировать лид"
      >
        <LeadForm
          initialData={lead}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Подтверждение удаления"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Вы уверены, что хотите удалить лид <strong>{lead.fullName}</strong>?
            Это действие нельзя отменить.
          </p>
          <div className="flex gap-3">
            <button
              onClick={handleDelete}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors"
            >
              Удалить
            </button>
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
            >
              Отмена
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
