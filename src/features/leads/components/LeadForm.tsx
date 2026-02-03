import React from 'react';
import { useForm } from 'react-hook-form';
import { Lead, LeadStatus, LeadTag } from '../types';

type LeadFormData = {
  fullName: string;
  phone: string;
  email?: string;
  status: LeadStatus;
  tags: LeadTag[];
  note?: string;
};

type LeadFormProps = {
  initialData?: Lead;
  onSubmit: (data: LeadFormData) => void;
  onCancel: () => void;
};

const statuses: LeadStatus[] = ['new', 'contacted', 'trial', 'paid', 'archived'];
const allTags: LeadTag[] = ['frontend', 'backend', 'design', 'kids', 'vip'];

export const LeadForm: React.FC<LeadFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<LeadFormData>({
    defaultValues: initialData || {
      fullName: '',
      phone: '',
      email: '',
      status: 'new',
      tags: [],
      note: '',
    },
  });

  const selectedTags = watch('tags');

  const toggleTag = (tag: LeadTag) => {
    const current = selectedTags || [];
    if (current.includes(tag)) {
      setValue('tags', current.filter(t => t !== tag));
    } else {
      setValue('tags', [...current, tag]);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ФИО <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('fullName', {
            required: 'Обязательное поле',
            minLength: { value: 2, message: 'Минимум 2 символа' },
          })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
          placeholder="Иван Иванов"
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Телефон <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          {...register('phone', {
            required: 'Обязательное поле',
            pattern: {
              value: /^\+?[0-9\s\-\(\)]{10,}$/,
              message: 'Некорректный номер телефона',
            },
          })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
          placeholder="+7 (999) 123-45-67"
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          {...register('email', {
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Некорректный email',
            },
          })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
          placeholder="example@mail.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Статус <span className="text-red-500">*</span>
        </label>
        <select
          {...register('status', { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
        >
          {statuses.map(status => (
            <option key={status} value={status}>
              {status === 'new' && 'Новый'}
              {status === 'contacted' && 'Связались'}
              {status === 'trial' && 'Пробный урок'}
              {status === 'paid' && 'Оплатил'}
              {status === 'archived' && 'Архив'}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Теги
        </label>
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1.5 rounded-lg border-2 text-sm font-medium transition-all ${
                selectedTags?.includes(tag)
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
              }`}
            >
              {tag === 'frontend' && 'Frontend'}
              {tag === 'backend' && 'Backend'}
              {tag === 'design' && 'Design'}
              {tag === 'kids' && 'Дети'}
              {tag === 'vip' && 'VIP'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Заметка
        </label>
        <textarea
          {...register('note')}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition resize-none"
          placeholder="Дополнительная информация..."
        />
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium transition-colors"
        >
          {initialData ? 'Сохранить' : 'Создать'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
        >
          Отмена
        </button>
      </div>
    </form>
  );
};
