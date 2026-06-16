import TaskItem from './TaskItem';

const TaskList = ({ contacts, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="state-card">
        <div className="spinner" />
        <p className="state-desc">Loading contacts…</p>
      </div>
    );
  }

  if (!contacts || contacts.length === 0) {
    return (
      <div className="state-card">
        <div className="state-icon">👤</div>
        <h3 className="state-title">No contacts yet</h3>
        <p className="state-desc">Register your first contact using the form above.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="contacts-table">
        <thead>
          <tr>
            <th>Contact</th>
            <th>Company</th>
            <th>Position</th>
            <th>Country</th>
            <th>Registered</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <TaskItem
              key={contact._id}
              contact={contact}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;
