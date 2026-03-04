
import React, { useState, useMemo } from 'react';
import {
  Send, Calendar, RefreshCw, AlertCircle,
  Check, Search, Filter, SlidersHorizontal,
  ChevronLeft, ChevronRight, User
} from '../components/Icons';
import { BrandLogo } from '../components/BrandLogo';
import { Card, Table, Thead, Tbody, Tr, Th, Td, PageHeader, Input } from '../components/UI';
import { DocumentPreview } from '../components/DocumentPreview';
import { invoiceData } from '../data/invoices';
import { usersData } from '../data/users';
import { useTranslation } from '../contexts/LanguageContext';
import { ChannelType } from '../types';
import { formatDate } from '../utils/dateUtils';

const DebtorsInvoice: React.FC = () => {
  const { t, language } = useTranslation();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [globalSearch, setGlobalSearch] = useState('');

  const tabs = ['All', 'Sent', 'Failed', 'Draft'];

  const formatSwissSwissCurrency = (val: number) => {
    return new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val) + ' CHF';
  };

  const getUserDetails = (userId: string) => {
    return usersData.find(u => u.id === userId);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Filter Logic
  const filteredData = useMemo(() => {
    return invoiceData.filter(item => {
      // 1. Status Tab Filter
      if (activeTab !== 'All') {
        const itemStatus = item.status?.toLowerCase() || 'draft';
        if (activeTab === 'Sent' && itemStatus !== 'completed') return false;
        if (activeTab === 'Failed' && itemStatus !== 'failed' && itemStatus !== 'rejected') return false;
        if (activeTab === 'Draft' && itemStatus !== 'draft' && itemStatus !== 'sendable') return false;
      }

      // 2. Global Search
      if (globalSearch) {
        const searchLower = globalSearch.toLowerCase();
        const matchesGlobal =
          item.number.toLowerCase().includes(searchLower) ||
          item.customer.toLowerCase().includes(searchLower) ||
          item.title.toLowerCase().includes(searchLower) ||
          String(item.net).includes(searchLower);
        if (!matchesGlobal) return false;
      }

      // 3. Column Filters
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;

        // Special handling for assignedTo to filter by user name
        if (key === 'assignedTo') {
          const user = usersData.find(u => u.id === item.assignedTo);
          const userName = user ? user.name.toLowerCase() : '';
          return userName.includes(String(value).toLowerCase());
        }

        const itemValue = String(item[key as keyof typeof item] || '').toLowerCase();
        return itemValue.includes(String(value).toLowerCase());
      });
    });
  }, [invoiceData, activeTab, filters, globalSearch]);

  // Filter out completed items for selection logic
  const selectableItems = filteredData.filter(i => i.status !== 'completed');

  const toggleSelectAll = () => {
    if (selectedIds.size === selectableItems.length && selectableItems.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(selectableItems.map(i => i.id)));
    }
  };

  const toggleSelectRow = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  if (selectedInvoice) {
    return <DocumentPreview type="INVOICE" document={selectedInvoice} onBack={() => setSelectedInvoice(null)} />;
  }

  return (
    <div className="p-6 space-y-6 max-w-[1800px] mx-auto animate-in fade-in duration-500">
      <PageHeader
        title={t('invoice_management')}
        breadcrumbs={[{ label: t('debtors') }, { label: t('invoice') }]}
      />

      {/* Table Container */}
      <Card className="overflow-hidden border-t-4 border-t-brand-medium">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616] flex flex-wrap items-center justify-between gap-4">

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-[#F5F7FA] dark:bg-[#262626] p-1 rounded-md">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`h-8 px-4 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm ${activeTab === tab
                    ? 'bg-white dark:bg-[#161616] text-brand-dark dark:text-white shadow-sm'
                    : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
                  }`}
              >
                {t(tab.toLowerCase() as any)}
              </button>
            ))}
          </div>

          {/* Right Actions & Global Search */}
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-medium transition-colors" />
              <input
                type="text"
                placeholder={t('search_invoices')}
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="h-9 pl-9 pr-4 bg-[#F5F7FA] dark:bg-[#262626] border border-transparent focus:border-brand-medium focus:bg-white dark:focus:bg-[#1F1F1F] rounded-sm text-xs w-64 outline-none transition-all"
              />
            </div>

            <button className="h-9 w-9 flex items-center justify-center bg-[#F5F7FA] dark:bg-[#262626] hover:bg-brand-medium hover:text-white text-gray-500 dark:text-gray-400 rounded-sm transition-colors" title="Advanced Search">
              <SlidersHorizontal size={14} />
            </button>

            <button className="h-9 w-9 flex items-center justify-center bg-[#F5F7FA] dark:bg-[#262626] hover:text-brand-dark dark:hover:text-white text-gray-500 dark:text-gray-400 rounded-sm transition-colors">
              <RefreshCw size={14} />
            </button>

            <div className="h-4 w-px bg-gray-300 dark:bg-gray-700 mx-1"></div>

            <button
              disabled={selectedIds.size === 0}
              className={`h-9 px-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all ${selectedIds.size > 0
                  ? 'bg-brand-dark text-white hover:bg-brand-medium shadow-md'
                  : 'bg-gray-100 dark:bg-[#262626] text-gray-400 cursor-not-allowed'
                }`}
            >
              <Send size={12} /> {t('send')} {selectedIds.size > 0 && `(${selectedIds.size})`}
            </button>
          </div>
        </div>

        <Table>
          <Thead>
            <Tr isHeader>
              <Th className="w-12 !px-6 text-center">
                <input
                  type="checkbox"
                  checked={selectedIds.size === selectableItems.length && selectableItems.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded-sm border-gray-300 text-brand-medium focus:ring-0 cursor-pointer accent-brand-medium"
                />
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('doc_number')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="Filter..."
                    onChange={(e) => handleFilterChange('number', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('customer_name')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="Filter..."
                    onChange={(e) => handleFilterChange('customer', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('assigned_to')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="Filter..."
                    onChange={(e) => handleFilterChange('assignedTo', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('due_date')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="DD.MM.YYYY"
                    onChange={(e) => handleFilterChange('dueBy', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('amount')}</span>
                  <input
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-2 focus:outline-none focus:border-brand-medium transition-colors"
                    placeholder="Filter..."
                    onChange={(e) => handleFilterChange('net', e.target.value)}
                  />
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('channel')}</span>
                  <select
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                    onChange={(e) => handleFilterChange('channel', e.target.value)}
                  >
                    <option value="">{t('all')}</option>
                    {Object.values(ChannelType).filter(c => c !== ChannelType.EDI).map(c => (
                      <option key={c} value={c}>{c.toUpperCase()}</option>
                    ))}
                  </select>
                </div>
              </Th>
              <Th>
                <div className="flex flex-col gap-1.5 pb-1">
                  <span className="text-[10px] font-bold uppercase text-gray-500">{t('status')}</span>
                  <select
                    className="w-full bg-white dark:bg-[#1F1F1F] border border-gray-200 dark:border-gray-700 rounded-sm h-7 text-[10px] px-1 focus:outline-none focus:border-brand-medium transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                  >
                    <option value="">{t('all')}</option>
                    <option value="completed">{t('status_completed').toUpperCase()}</option>
                    <option value="sendable">{t('status_sendable').toUpperCase()}</option>
                    <option value="failed">{t('status_failed').toUpperCase()}</option>
                    <option value="rejected">{t('status_rejected').toUpperCase()}</option>
                  </select>
                </div>
              </Th>
              <Th className="text-right align-bottom pb-3">{t('actions')}</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredData.length > 0 ? filteredData.map((row) => {
              const assignedUser = row.assignedTo ? getUserDetails(row.assignedTo) : null;

              return (
                <Tr key={row.id}>
                  <Td className="!px-6 text-center">
                    <input
                      type="checkbox"
                      disabled={row.status === 'completed'}
                      checked={selectedIds.has(row.id)}
                      onChange={(e) => toggleSelectRow(e as any, row.id)}
                      className={`w-4 h-4 rounded-sm border-gray-300 text-brand-medium focus:ring-0 accent-brand-medium ${row.status === 'completed' ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
                    />
                  </Td>
                  <Td>
                    <div className="flex flex-col">
                      <button
                        onClick={() => setSelectedInvoice(row)}
                        className="text-left font-medium text-[#161616] dark:text-white hover:text-brand-medium cursor-pointer transition-all"
                      >
                        {row.number}
                      </button>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">{formatDate(row.date, language)}</span>
                    </div>
                  </Td>

                  {/* Company Name + Secondary User Text */}
                  <Td>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-[#161616] dark:text-white">{row.customer}</span>
                      {assignedUser && (
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] font-bold text-gray-400 bg-gray-100 dark:bg-[#262626] w-4 h-4 flex items-center justify-center rounded-full">
                            {assignedUser.avatarInitials}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{assignedUser.name}</span>
                        </div>
                      )}
                    </div>
                  </Td>

                  {/* Customer Column (Remaining separate as requested) */}
                  <Td>
                    {assignedUser ? (
                      <span className="text-sm font-medium text-[#161616] dark:text-white">{assignedUser.name}</span>
                    ) : (
                      <span className="text-sm text-gray-400 italic">Unassigned</span>
                    )}
                  </Td>

                  <Td className="text-gray-500 dark:text-gray-400">{formatDate(row.dueBy, language)}</Td>
                  <Td className="text-[#161616] dark:text-white">{formatSwissSwissCurrency(row.net)}</Td>
                  <Td>
                    {row.channel && (
                      <div className="flex items-center gap-2">
                         <BrandLogo type={row.channel} size={20} />
                        <span className="text-[9px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{row.channel}</span>
                      </div>
                    )}
                  </Td>
                  <Td>
                    {row.status === 'completed' ? (
                      <div className="flex items-center gap-1.5 text-green-700 dark:text-green-400 text-[9px] font-bold uppercase tracking-wider">
                        <Check size={12} strokeWidth={4} /> {t('sent')}
                      </div>
                    ) : (row.status === 'failed' || row.status === 'rejected') ? (
                      <div className="flex items-center gap-1.5 text-red-600 dark:text-red-400 text-[9px] font-bold uppercase tracking-wider">
                        <AlertCircle size={12} strokeWidth={4} /> {t('failed')}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-[9px] font-bold uppercase tracking-wider bg-gray-100 dark:bg-[#262626] px-2 py-0.5 rounded-sm">{t('draft')}</span>
                    )}
                  </Td>
                  <Td>
                    <div className="flex items-center justify-end">
                      {row.status !== 'completed' && (
                        <button className="p-1.5 hover:bg-brand-medium hover:text-white text-gray-400 rounded-sm transition-colors">
                          <Send size={14} />
                        </button>
                      )}
                    </div>
                  </Td>
                </Tr>
              );
            }) : (
              <Tr>
                <Td colSpan={9} className="text-center py-12 text-xs text-gray-400 uppercase tracking-widest font-bold bg-[#f4f4f4]/50 dark:bg-[#161616]">
                  {t('no_records_matching')}
                </Td>
              </Tr>
            )}
          </Tbody>
        </Table>

        <div className="px-6 py-4 border-t border-gray-200 dark:border-[#393939] flex items-center justify-between gap-2 bg-gray-50/50 dark:bg-[#161616]">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Showing {filteredData.length} entries
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1.5 text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors"><ChevronLeft size={16} /></button>
            <button className="p-1.5 text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors"><ChevronRight size={16} /></button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DebtorsInvoice;
