import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import FormUpload from '../pages/FormUpload';
import AutoAssignEmail from '../pages/AutoAssignEmail';
import Evaluation from '../pages/Evaluation';
import Meeting from '../pages/Meeting';
import Approval from '../pages/Approval';
import FinanceApproval from '../pages/FinanceApproval';
import Reports from '../pages/Reports';
import Settings from '../pages/Settings';
import PublicForm from '../pages/PublicForm';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public form route — no layout, no sidebar, no login */}
      <Route path="/form/:slug" element={<PublicForm />} />

      {/* Admin routes — wrapped in MainLayout */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="form-upload" element={<FormUpload />} />
        <Route path="auto-assign-email" element={<AutoAssignEmail />} />
        <Route path="evaluation" element={<Evaluation />} />
        <Route path="meeting" element={<Meeting />} />
        <Route path="approval" element={<Approval />} />
        <Route path="finance-approval" element={<FinanceApproval />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
