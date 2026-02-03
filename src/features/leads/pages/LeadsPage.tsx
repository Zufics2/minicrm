import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { setLoading, setLeads, setEvents, addLead } from '../leadsSlice';
import { selectFilteredLeads, selectLeadsLoading } from '../leadsSelectors';
import { fakeApi } from '../api';
import { FiltersBar } from '../components/FiltersBar';
import { LeadsTable } from '../components/LeadsTable';
import { LeadForm } from '../components/LeadForm';
import { Modal } from '../../../shared/ui/Modal';

export const LeadsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const leads = useAppSelector(selectFilteredLeads);
  const loading = useAppSelector(selectLeadsLoading);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      dispatch(setLoading(true));
      try {
        const [leadsData, eventsData] = await Promise.all([
          fakeApi.fetchLeads(),
          fakeApi.fetchEvents(),
        ]);
        dispatch(setLeads(leadsData));
        dispatch(setEvents(eventsData));
      } catch (error) {
        console.error('Failed to load data:', error);
      }
    };

    loadData();
  }, [dispatch]);

  const handleCreateLead = (data: any) => {
    dispatch(addLead(data));
    setIsCreateModalOpen(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Лиды</h1>
          <p className="mt-1 text-sm text-gray-500">
            Управление заявками и студентами
          </p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium transition-colors flex items-center"
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Создать лид
        </button>
      </div>

      <FiltersBar />

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Найдено лидов:</span>
          <span className="text-2xl font-bold text-primary-600">{leads.length}</span>
        </div>
      </div>

      <LeadsTable leads={leads} />

      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Создать нового лида"
      >
        <LeadForm
          onSubmit={handleCreateLead}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
