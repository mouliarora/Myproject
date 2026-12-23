import React from 'react';
import { Link } from 'react-router-dom';
import { PageTitle } from '../components/ui/Page';

export function NotFoundPage() {
  return (
    <>
      <PageTitle title="This page isn't in your planner">The link may be old or mistyped.</PageTitle>
      <Link to="/" className="link text-base">Go to the dashboard</Link>
    </>
  );
}
