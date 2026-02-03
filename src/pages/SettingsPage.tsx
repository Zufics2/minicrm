import React from 'react';
import { useAppDispatch } from '../app/hooks';
import { setLeads, setEvents } from '../features/leads/leadsSlice';

export const SettingsPage: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleClearData = () => {
    if (window.confirm('Вы уверены? Все данные будут удалены.')) {
      dispatch(setLeads([]));
      dispatch(setEvents([]));
      localStorage.removeItem('mini-crm-state');
      alert('Данные успешно очищены');
    }
  };

  const handleExportData = () => {
    const state = localStorage.getItem('mini-crm-state');
    if (state) {
      const blob = new Blob([state], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mini-crm-backup-${new Date().toISOString()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      alert('Нет данных для экспорта');
    }
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (data.leads && data.leads.items) {
            dispatch(setLeads(data.leads.items));
            dispatch(setEvents(data.leads.events || []));
            alert('Данные успешно импортированы');
          } else {
            alert('Неверный формат файла');
          }
        } catch (error) {
          alert('Ошибка при чтении файла');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Настройки</h1>
        <p className="mt-1 text-sm text-gray-500">
          Управление данными и настройками приложения
        </p>
      </div>

      {/* Settings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Data Management */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <div className="flex-shrink-0 bg-blue-100 rounded-lg p-3">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-gray-900">Управление данными</h2>
            </div>
          </div>
          <div className="space-y-3">
            <button
              onClick={handleExportData}
              className="w-full px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 font-medium transition-colors flex items-center justify-center"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Экспорт данных
            </button>
            <label className="w-full block">
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
              />
              <div className="w-full px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 font-medium transition-colors flex items-center justify-center cursor-pointer">
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Импорт данных
              </div>
            </label>
            <button
              onClick={handleClearData}
              className="w-full px-4 py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 font-medium transition-colors flex items-center justify-center"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Очистить все данные
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <div className="flex-shrink-0 bg-purple-100 rounded-lg p-3">
              <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-gray-900">О приложении</h2>
            </div>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <div>
              <span className="font-medium text-gray-900">Название:</span> Mini CRM
            </div>
            <div>
              <span className="font-medium text-gray-900">Версия:</span> 1.0.0
            </div>
            <div>
              <span className="font-medium text-gray-900">Технологии:</span>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">React</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">TypeScript</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">Redux Toolkit</span>
                <span className="px-2 py-1 bg-pink-100 text-pink-800 rounded text-xs">React Hook Form</span>
                <span className="px-2 py-1 bg-cyan-100 text-cyan-800 rounded text-xs">Tailwind CSS</span>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Учебный проект для демонстрации работы с React, TypeScript, Redux и другими современными технологиями.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Storage Info */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Информация о хранилище</h2>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <span className="text-gray-700">Тип хранилища:</span>
            <span className="font-medium text-gray-900">LocalStorage</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <span className="text-gray-700">Автосохранение:</span>
            <span className="font-medium text-green-600">Включено</span>
          </div>
          <div className="p-3 bg-blue-50 rounded">
            <p className="text-blue-800 text-xs">
              💡 Все данные сохраняются автоматически в браузере. Для переноса данных используйте экспорт/импорт.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
