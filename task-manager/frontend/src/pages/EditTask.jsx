import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import taskService from '../services/taskService';
import toast from 'react-hot-toast';

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact]   = useState(null);
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving]     = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await taskService.getById(id);
        setContact(result.data);
      } catch (err) {
        toast.error('Contact not found');
        navigate('/');
      } finally {
        setFetching(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      await taskService.update(id, formData);
      toast.success('Contact updated successfully ✅');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Failed to update contact');
    } finally {
      setSaving(false);
    }
  };

  if (fetching) {
    return (
      <div className="page-wrapper">
        <main className="content-area">
          <div className="container">
            <div className="state-card">
              <div className="spinner" />
              <p className="state-desc">Loading contact…</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="hero-banner">
        <div className="container">
          <h1 className="hero-title">Edit Contact</h1>
          <p className="hero-subtitle">
            Updating details for {contact?.firstName} {contact?.lastName}
          </p>
        </div>
      </div>

      <main className="content-area">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">All Contacts</Link>
            <span>›</span>
            <span>Edit Contact</span>
          </div>

          <TaskForm
            onSubmit={handleSubmit}
            initialData={contact}
            isEditing={true}
            loading={saving}
          />
        </div>
      </main>
    </div>
  );
};

export default EditTask;
