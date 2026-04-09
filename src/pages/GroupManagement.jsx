import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { Plus, Trash } from 'lucide-react';

const GroupManagement = () => {
  const [groups, setGroups] = useState([]);
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', members: [] });

  const loadGroups = async () => {
    try {
      const { data } = await api.get('/groups');
      setGroups(data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadStudents = async () => {
    try {
      const { data } = await api.get('/users');
      setStudents(data.filter(u => u.role === 'student'));
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadGroups();
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/groups', formData);
      setIsModalOpen(false);
      setFormData({ name: '', members: [] });
      loadGroups();
    } catch (error) {
      alert('Error creating group');
      console.error(error);
    }
  };

  const handleMemberSelect = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setFormData({ ...formData, members: selectedOptions });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Group Management</h1>
          <p className="text-sm text-gray-500 mt-1">Create student groups and assign members.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-indigo-700">
          <Plus size={18} />
          Create Group
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <div key={group._id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
            <h3 className="font-bold text-lg text-gray-900 mb-4">{group.name}</h3>
            <p className="text-xs text-gray-400 mb-2 font-medium">MEMBERS ({group.members.length})</p>
            <ul className="space-y-2 mb-4">
              {group.members.map(member => (
                <li key={member._id} className="text-sm text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                  {member.name}
                </li>
              ))}
              {group.members.length === 0 && <li className="text-sm text-gray-400">No members</li>}
            </ul>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Group">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
            <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border-gray-200 rounded-xl py-2 px-3 focus:ring-indigo-500" placeholder="e.g. Group A" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assign Students</label>
            <p className="text-xs text-gray-500 mb-2">Hold Ctrl/Cmd to select multiple students</p>
            <select multiple value={formData.members} onChange={handleMemberSelect} className="w-full border-gray-200 rounded-xl py-2 px-3 focus:ring-indigo-500 h-32">
              {students.map(student => (
                <option key={student._id} value={student._id}>{student.name} ({student.email})</option>
              ))}
            </select>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-xl hover:bg-indigo-700 transition">
            Create Group
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default GroupManagement;
