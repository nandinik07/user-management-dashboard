import './UserRow.css';

const UserRow = ({ user, onEdit, onDelete }) => {
  return (
    <tr className="user-row">
      <td>{user.id}</td>
      <td>{user.firstName}</td>
      <td>{user.lastName}</td>
      <td>{user.email}</td>
      <td>{user.department}</td>
      <td className="actions">
        <button className="btn-edit" onClick={onEdit}>Edit</button>
        <button className="btn-delete" onClick={onDelete}>Delete</button>
      </td>
    </tr>
  );
};

export default UserRow;