import React from 'react';

export interface Project {
  title: string;
  category: string;
  description: string;
  link: string;
  image: string;
}

export interface Metric {
  value: string;
  label: string;
  subtext: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}