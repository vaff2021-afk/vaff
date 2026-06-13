/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface RoadmapStep {
  level: string;
  title: string;
  description: string;
  requirements: string;
  perks: string[];
  reward: string;
  color: string;
}

export interface EnterpriseMetric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export interface AffiliateQuest {
  id: string;
  description: string;
  progress: number;
  total: number;
  expReward: number;
  coinReward: number;
  completed: boolean;
  category: 'video' | 'click' | 'order';
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  ordersCount: number;
  revenue: string;
  level: number;
}

export interface PilotSimulatorInput {
  numberOfAffiliates: number;
  averageOrderValue: number;
  commissionRate: number;
  ordersPerAffiliate: number;
}
