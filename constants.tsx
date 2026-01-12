
import React from 'react';
import { ModuleId, ModuleInfo } from './types';

export const MODULES: ModuleInfo[] = [
  {
    id: ModuleId.M1_R5,
    title: 'M1-R5',
    fullName: 'IT Tools and Network Basics',
    description: 'Fundamental concepts of IT, Operating Systems, Word Processing, Spreadsheets, and Presentation tools.',
    icon: '💻',
    color: 'bg-blue-500'
  },
  {
    id: ModuleId.M2_R5,
    title: 'M2-R5',
    fullName: 'Web Designing & Publishing',
    description: 'HTML5, CSS3, JavaScript, Photo Editing, and Web Publishing concepts.',
    icon: '🌐',
    color: 'bg-emerald-500'
  },
  {
    id: ModuleId.M3_R5,
    title: 'M3-R5',
    fullName: 'Problem Solving through Python',
    description: 'Programming logic, Python syntax, Control Structures, Functions, and Libraries.',
    icon: '🐍',
    color: 'bg-yellow-500'
  },
  {
    id: ModuleId.M4_R5,
    title: 'M4-R5',
    fullName: 'Internet of Things (IoT)',
    description: 'IoT ecosystem, Arduino, Sensors, Communication protocols, and Security.',
    icon: '📡',
    color: 'bg-purple-500'
  }
];
