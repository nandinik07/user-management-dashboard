import { useState } from 'react';
import { DEPARTMENTS } from '../../utils/constants';
import Modal from '../common/Modal/Modal';
import Input from '../common/Input/Input';
import Button from '../common/Button/Button';
import './FilterPopup.css';

const FilterPopup = ({ isOpen, onClose, onApply, initialFilters }) => {
  const [filters, setFilters] = useState(initialFilters || {});

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({ department: '', email: '', firstName: '', lastName: '' });
    onApply({});
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Filter Users">
      <div className="filter-popup">
        <Input 
          label="First Name" 
          name="firstName" 
          value={filters.firstName || ''} 
          onChange={handleChange} 
        />
        <Input 
          label="Last Name" 
          name="lastName" 
          value={filters.lastName || ''} 
          onChange={handleChange} 
        />
        <Input 
          label="Email" 
          name="email" 
          value={filters.email || ''} 
          onChange={handleChange} 
        />
        
        <div className="filter-group">
          <label>Department</label>
          <select name="department" value={filters.department || ''} onChange={handleChange}>
            <option value="">All</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-actions">
          <Button variant="primary" onClick={handleApply}>Apply</Button>
          <Button variant="secondary" onClick={handleReset}>Reset</Button>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
        </div>
      </div>
    </Modal>
  );
};

export default FilterPopup;