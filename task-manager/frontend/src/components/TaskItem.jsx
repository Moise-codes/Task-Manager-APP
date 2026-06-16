import { Link } from 'react-router-dom';

const getInitials = (first, last) =>
  `${(first || '')[0] || ''}${(last || '')[0] || ''}`.toUpperCase();

const TaskItem = ({ contact, onDelete }) => {
  const { _id, title, firstName, lastName, email, company, country, position, createdAt } = contact;
  const fullName = `${title || ''} ${firstName} ${lastName}`.trim();
  const date     = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <tr>
      <td data-label="Contact">
        <div className="contact-cell">
          <div className="avatar">{getInitials(firstName, lastName)}</div>
          <div>
            <div className="contact-name">{fullName}</div>
            <div className="contact-email">{email}</div>
          </div>
        </div>
      </td>
      <td data-label="Company">{company || '—'}</td>
      <td data-label="Position">
        {position ? <span className="badge badge-indigo">{position}</span> : '—'}
      </td>
      <td data-label="Country">{country}</td>
      <td data-label="Registered">
        <span className="badge badge-green">{date}</span>
      </td>
      <td data-label="Actions">
        <div className="action-btns">
          <Link to={`/edit/${_id}`} className="icon-btn icon-btn-edit" title="Edit contact">
            ✏️
          </Link>
          <button
            className="icon-btn icon-btn-delete"
            title="Delete contact"
            onClick={() => onDelete(_id, fullName)}
          >
            🗑️
          </button>
        </div>
      </td>
    </tr>
  );
};

export default TaskItem;
