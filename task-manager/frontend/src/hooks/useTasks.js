import { useState, useEffect, useCallback } from 'react';
import taskService from '../services/taskService';
import toast from 'react-hot-toast';

const useTasks = (params = {}) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [total, setTotal]       = useState(0);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await taskService.getAll(params);
      setContacts(result.data);
      setTotal(result.total);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const deleteContact = useCallback(async (id) => {
    try {
      await taskService.delete(id);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      setTotal((prev) => prev - 1);
      toast.success('Contact deleted successfully');
    } catch (err) {
      toast.error(err.message);
    }
  }, []);

  return { contacts, loading, error, total, refetch: fetchContacts, deleteContact };
};

export default useTasks;
