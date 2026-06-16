import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import taskService from '../services/taskService';
import toast from 'react-hot-toast';

const AddTask = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await taskService.create(formData);
      toast.success('Contact registered successfully! 🎉');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Failed to register contact');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="hero-banner">
        <div className="container">
          <h1 className="hero-title">Register New Contact</h1>
          <p className="hero-subtitle">Fill in the details below to register a new badge holder</p>
        </div>
      </div>

      <main className="content-area">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">All Contacts</Link>
            <span>›</span>
            <span>New Contact</span>
          </div>

          <TaskForm onSubmit={handleSubmit} loading={loading} isEditing={false} />
        </div>
      </main>
    </div>
  );
};

export default AddTask;
