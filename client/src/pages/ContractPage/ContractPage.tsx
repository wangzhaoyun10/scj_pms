/**
 * 合同管理页面
 */

import React, { useState, useEffect } from 'react';
import { FileTextIcon, PlusIcon, EditIcon, Trash2Icon } from 'lucide-react';
import type { Contract, ContractFormData, ContractStatus } from '@/types/base-data.types';
import { contractApi, referenceDataApi } from '@/services/base-data.api';
import { validateRequired, validateNonNegative, validateDateRange } from '@/utils/validators';
import { IDGenerators } from '@/utils/idGenerator';
import './ContractPage.css';

interface CustomerOption {
  id: string;
  name: string;
}

const ContractPage: React.FC = () => {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingContract, setEditingContract] = useState<Contract | null>(null);
  const [formData, setFormData] = useState<ContractFormData>({
    code: '',
    name: '',
    customer_id: '',
    amount: 0,
    sign_date: '',
    start_date: '',
    end_date: '',
    status: '草稿',
    description: '',
    is_active: true,
  });

  useEffect(() => {
    loadContracts();
    loadCustomers();
  }, []);

  const loadContracts = async () => {
    setLoading(true);
    try {
      const response = await contractApi.getList();
      if (response.success && response.data) {
        setContracts(response.data);
      }
    } catch (error) {
      console.error('加载合同失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCustomers = async () => {
    try {
      const response = await referenceDataApi.getCustomers();
      if (response.success && response.data) {
        const options: CustomerOption[] = response.data.map(cust => ({
          id: cust.id,
          name: cust.name,
        }));
        setCustomers(options);
      }
    } catch (error) {
      console.error('加载客户失败:', error);
    }
  };

  const handleAdd = () => {
    setEditingContract(null);
    const today = new Date().toISOString().split('T')[0];
    setFormData({
      code: '',
      name: '',
      customer_id: '',
      amount: 0,
      sign_date: today,
      start_date: today,
      end_date: today,
      status: '草稿',
      description: '',
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (contract: Contract) => {
    setEditingContract(contract);
    setFormData({
      code: contract.code,
      name: contract.name,
      customer_id: contract.customer_id,
      amount: contract.amount,
      sign_date: contract.sign_date,
      start_date: contract.start_date,
      end_date: contract.end_date,
      status: contract.status,
      description: contract.description || '',
      is_active: contract.is_active,
    });
    setShowModal(true);
  };

  const handleDelete = async (contract: Contract) => {
    if (!window.confirm(`确定要删除"${contract.name}"吗?`)) {
      return;
    }
    try {
      const response = await contractApi.delete(contract.id);
      if (response.success) {
        loadContracts();
      } else {
        alert(response.error || '删除失败');
      }
    } catch (error) {
      console.error('删除失败:', error);
      alert('删除失败，请稍后重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 表单验证
    if (!validateRequired(formData.code)) {
      alert('请填写合同编号');
      return;
    }
    if (!validateRequired(formData.name)) {
      alert('请填写合同名称');
      return;
    }
    if (!validateRequired(formData.customer_id)) {
      alert('请选择客户');
      return;
    }
    if (!validateNonNegative(formData.amount)) {
      alert('金额必须为非负数');
      return;
    }
    if (!validateRequired(formData.sign_date)) {
      alert('请填写签订日期');
      return;
    }
    if (!validateRequired(formData.start_date)) {
      alert('请填写起始日期');
      return;
    }
    if (!validateRequired(formData.end_date)) {
      alert('请填写结束日期');
      return;
    }
    if (!validateDateRange(formData.start_date, formData.end_date)) {
      alert('结束日期不能早于起始日期');
      return;
    }

    try {
      let response;
      if (editingContract) {
        response = await contractApi.update(editingContract.id, formData);
      } else {
        // 新增 - 使用统一ID生成工具
        response = await contractApi.create({
          ...formData,
          id: IDGenerators.contract(),
        });
      }

      if (response.success) {
        setShowModal(false);
        loadContracts();
      } else {
        alert(response.error || '保存失败');
      }
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请稍后重试');
    }
  };

  const getStatusColor = (status: ContractStatus) => {
    switch (status) {
      case '草稿':
        return 'status-draft';
      case '已签订':
        return 'status-signed';
      case '执行中':
        return 'status-executing';
      case '已完成':
        return 'status-completed';
      case '已终止':
        return 'status-terminated';
      default:
        return '';
    }
  };

  const formatAmount = (amount: number) => {
    return `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="contract-page base-data-page">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <FileTextIcon className="w-5 h-5" />
          <h2>合同管理</h2>
        </div>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增合同
        </button>
      </div>

      {/* 页面内容 */}
      <div className="page-content">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>合同编号</th>
                <th>合同名称</th>
                <th>客户</th>
                <th>金额</th>
                <th>签订日期</th>
                <th>起止日期</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((contract) => (
                <tr key={contract.id}>
                  <td><span className="code-badge">{contract.code}</span></td>
                  <td>{contract.name}</td>
                  <td>{contract.customer_name || '-'}</td>
                  <td className="amount">{formatAmount(contract.amount)}</td>
                  <td>{contract.sign_date}</td>
                  <td>{contract.start_date} ~ {contract.end_date}</td>
                  <td>
                    <span className={`contract-status ${getStatusColor(contract.status)}`}>
                      {contract.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" onClick={() => handleEdit(contract)} title="编辑">
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button className="btn-icon btn-danger" onClick={() => handleDelete(contract)} title="删除">
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 新增/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingContract ? '编辑合同' : '新增合同'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>合同编号 *</label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="请输入合同编号"
                  />
                </div>
                <div className="form-group">
                  <label>合同名称 *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="请输入合同名称"
                  />
                </div>
                <div className="form-group">
                  <label>客户 *</label>
                  <select
                    value={formData.customer_id}
                    onChange={(e) => setFormData({ ...formData, customer_id: e.target.value })}
                  >
                    <option value="">请选择客户</option>
                    {customers.map((cust) => (
                      <option key={cust.id} value={cust.id}>
                        {cust.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>金额 *</label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                    min="0"
                    step="0.01"
                    placeholder="请输入金额"
                  />
                </div>
                <div className="form-group">
                  <label>签订日期 *</label>
                  <input
                    type="date"
                    value={formData.sign_date}
                    onChange={(e) => setFormData({ ...formData, sign_date: e.target.value })}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>起始日期 *</label>
                    <input
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>结束日期 *</label>
                    <input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>状态 *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as ContractStatus })}
                  >
                    <option value="草稿">草稿</option>
                    <option value="已签订">已签订</option>
                    <option value="执行中">执行中</option>
                    <option value="已完成">已完成</option>
                    <option value="已终止">已终止</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    placeholder="请输入描述"
                  />
                </div>
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    />
                    启用
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContractPage;
