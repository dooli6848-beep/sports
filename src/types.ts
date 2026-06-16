/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MetricCardProps {
  label: string;
  value: string;
  icon: string;
  unit?: string;
  trend?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  time: string;
  duration: string;
  type: string;
  metrics: {
    label: string;
    value: string;
    unit?: string;
  }[];
}

export interface SleepData {
  score: number;
  message: string;
  bedtime: string;
  wakeup: string;
  duration: string;
  efficiency: string;
  phases: {
    label: string;
    duration: string;
    percent: number;
    color: string;
  }[];
}
