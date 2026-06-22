import { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, X, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { equipmentService, requestService } from '../services/api';
import '../styles/Common.css';

const Equipment = () => {
  const { user } = useAuth();
  const [equipment, setEquipment] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Admin Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', category: '', quantity: 1, status: 'Available' });
  
  // Student Request Modal State
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [requestItem, setRequestItem] = useState(null);
  const [requestQty, setRequestQty] = useState(1);
  
  const isAdmin = user?.role === 'Admin';

  const fetchEquipment = async () => {
    try {
      const response = await equipmentService.getAll();
      setEquipment(response.data);
    } catch (error) {
      console.error('Failed to fetch equipment', error);
    }
  };

  useEffect(() => {
    const loadEquipment = async () => {
      await fetchEquipment();
    };

    void loadEquipment();
  }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({ ...item });
    } else {
      setEditingItem(null);
      setFormData({ name: '', category: '', quantity: 1, status: 'Available' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await equipmentService.update(editingItem.id, { ...formData, id: editingItem.id });
      } else {
        await equipmentService.create(formData);
      }
      fetchEquipment();
      handleCloseModal();
    } catch (error) {
      console.error('Save failed', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await equipmentService.delete(id);
        fetchEquipment();
      } catch (error) {
        console.error('Delete failed', error);
      }
    }
  };

  const openRequestModal = (item) => {
    setRequestItem(item);
    setRequestQty(1);
    setIsRequestModalOpen(true);
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!requestItem) return;
    
    try {
      await requestService.create({
        studentName: user?.name || 'Unknown',
        studentId: `STU${user?.id || '001'}`,
        itemOrLab: requestItem.name,
        quantity: requestQty,
        date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        type: 'Equipment'
      });

      alert(`Request for ${requestQty} ${requestItem.name}(s) sent! Admin will review it.`);
      setIsRequestModalOpen(false);
    } catch (error) {
      console.error('Request failed', error);
    }
  };

  const filteredEquipment = equipment.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="header-left">
          <h1>Equipment Inventory</h1>
          <p>{isAdmin ? 'Manage all laboratory assets' : 'Browse and request lab equipment'}</p>
        </div>
        {isAdmin && (
          <button className="btn-primary" onClick={() => handleOpenModal()}>
            <Plus size={18} />
            <span>Add Equipment</span>
          </button>
        )}
      </header>

      <div className="table-actions">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search equipment..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEquipment.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td>
                    <div className="item-name">{item.name}</div>
                  </td>
                  <td>{item.category}</td>
                  <td>{item.quantity}</td>
                  <td>
                    <span className={`status-badge ${item.status.toLowerCase().replace(' ', '-')}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    {isAdmin ? (
                      <>
                        <button className="action-icon-btn edit" onClick={() => handleOpenModal(item)}>
                          <Edit2 size={16} />
                        </button>
                        <button className="action-icon-btn delete" onClick={() => handleDelete(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      </>
                    ) : (
                      <button 
                        className="btn-outline btn-sm" 
                        onClick={() => openRequestModal(item)}
                        disabled={item.status === 'Maintenance'}
                      >
                        Request
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Add/Edit Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass">
            <div className="modal-header">
              <h2>{editingItem ? 'Edit Equipment' : 'Add New Equipment'}</h2>
              <button className="close-btn" onClick={handleCloseModal}><X size={20}/></button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Equipment Name</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <input 
                    type="text" 
                    value={formData.category} 
                    onChange={(e) => setFormData({...formData, category: e.target.value})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Quantity</label>
                  <input 
                    type="number" 
                    value={formData.quantity} 
                    onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})} 
                    required 
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select 
                  value={formData.status} 
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Available">Available</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="In Use">In Use</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn-primary">
                  <Check size={18}/> {editingItem ? 'Update' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Request Modal */}
      {isRequestModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass" style={{maxWidth: '400px'}}>
            <div className="modal-header">
              <h2>Request Equipment</h2>
              <button className="close-btn" onClick={() => setIsRequestModalOpen(false)}><X size={20}/></button>
            </div>
            <form onSubmit={handleRequestSubmit} className="modal-form">
              <div className="form-group">
                <label>Item Name</label>
                <input type="text" value={requestItem?.name} disabled />
              </div>
              <div className="form-group">
                <label>Required Quantity</label>
                <input 
                  type="number" 
                  min="1" 
                  max={requestItem?.quantity} 
                  value={requestQty} 
                  onChange={(e) => setRequestQty(parseInt(e.target.value))}
                  required 
                />
                <small style={{color: 'var(--text-dim)'}}>Available: {requestItem?.quantity}</small>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setIsRequestModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Send Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Equipment;
