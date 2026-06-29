import Modal from '../common/Modal/Modal';
import Button from '../common/Button/Button';
import './ConfirmDelete.css';

const ConfirmDelete = ({ isOpen, onClose, onConfirm, userName }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Delete">
      <div className="confirm-delete">
        <p>Are you sure you want to delete user <strong>{userName}</strong>? This action cannot be undone.</p>
        <div className="delete-actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Delete</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDelete;