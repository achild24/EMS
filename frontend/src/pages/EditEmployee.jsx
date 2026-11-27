import React from 'react';
import { useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';

export default function EditEmployee() {
  const { id } = useParams();
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Employee</h1>
          <p className="page-subtitle">Update the employee's information below.</p>
        </div>
      </div>
      <EmployeeForm editMode={true} employeeId={id} />
    </div>
  );
}
