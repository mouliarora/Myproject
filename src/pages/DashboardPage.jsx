import React from 'react';
import { Greeting } from '../components/dashboard/Greeting';
import { SubjectTracker } from '../components/dashboard/SubjectTracker';
import { TodayClasses } from '../components/dashboard/TodayClasses';
import { DeadlinesAndExams } from '../components/dashboard/DeadlinesAndExams';

export function DashboardPage() {
  return (
    <>
      <Greeting />
      <SubjectTracker />
      <TodayClasses />
      <DeadlinesAndExams />
    </>
  );
}
