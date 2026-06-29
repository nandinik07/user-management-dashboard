import { useState, useEffect } from 'react';
import { validateUser } from '../../utils/validators';
import { DEPARTMENTS } from '../../utils/constants';
import Modal from '../common/Modal/Modal';
import Input from '../common/Input/Input';
import Button from '../common/Button/Button';
import './UserForm.css';

const UserForm = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: DEPARTMENTS[0],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ firstName: '', lastName: '', email: '', department: DEPARTMENTS[0] });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateUser(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      // error handled by hook, but we can show a toast globally
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit User' : 'Add User'}>
      <form onSubmit={handleSubmit} className="user-form">
        <Input 
          label="First Name *" 
          name="firstName" 
          value={formData.firstName} 
          onChange={handleChange}
          error={errors.firstName}
        />
        <Input 
          label="Last Name *" 
          name="lastName" 
          value={formData.lastName} 
          onChange={handleChange}
          error={errors.lastName}
        />
        <Input 
          label="Email *" 
          name="email" 
          value={formData.email} 
          onChange={handleChange}
          error={errors.email}
        />
        
        <div className="form-group">
          <label>Department</label>
          <select name="department" value={formData.department} onChange={handleChange}>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
        
        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UserForm;