import React, { ReactNode } from 'react';

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  avatar: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}

export interface QuoteRequest {
  from: string;
  to: string;
  details: string;
}

export interface AIQuoteResponse {
  estimatedVolume: string;
  suggestedVehicle: string;
  packingTips: string[];
  estimatedPriceRange: string;
}