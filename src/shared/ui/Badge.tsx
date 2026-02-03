import React from 'react';
import { LeadStatus, LeadTag } from '../../features/leads/types';

type BadgeProps = {
  type: 'status' | 'tag';
  value: LeadStatus | LeadTag;
  size?: 'sm' | 'md';
};

const statusColors: Record<LeadStatus, string> = {
  new: 'bg-blue-100 text-blue-800 border-blue-200',
  contacted: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  trial: 'bg-purple-100 text-purple-800 border-purple-200',
  paid: 'bg-green-100 text-green-800 border-green-200',
  archived: 'bg-gray-100 text-gray-800 border-gray-200',
};

const tagColors: Record<LeadTag, string> = {
  frontend: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  backend: 'bg-orange-100 text-orange-800 border-orange-200',
  design: 'bg-pink-100 text-pink-800 border-pink-200',
  kids: 'bg-lime-100 text-lime-800 border-lime-200',
  vip: 'bg-amber-100 text-amber-800 border-amber-200',
};

const statusLabels: Record<LeadStatus, string> = {
  new: 'Новый',
  contacted: 'Связались',
  trial: 'Пробный урок',
  paid: 'Оплатил',
  archived: 'Архив',
};

const tagLabels: Record<LeadTag, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  design: 'Design',
  kids: 'Дети',
  vip: 'VIP',
};

export const Badge: React.FC<BadgeProps> = ({ type, value, size = 'md' }) => {
  const colors = type === 'status' ? statusColors[value as LeadStatus] : tagColors[value as LeadTag];
  const label = type === 'status' ? statusLabels[value as LeadStatus] : tagLabels[value as LeadTag];
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-2.5 py-1';
  
  return (
    <span className={`inline-flex items-center rounded-md border font-medium ${colors} ${sizeClasses}`}>
      {label}
    </span>
  );
};
