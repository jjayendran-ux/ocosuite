
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Upload, Filter, X, ChevronDown, Check, Mail, Zap, Archive, AlertCircle, Calendar, Search } from './Icons';
import { Period, ChannelType } from '../types';
import { useTranslation } from '../contexts/LanguageContext';
import { TRANSITIONS } from '../constants/theme';

interface SourceNodeProps {
  label: string;
  icon: React.ReactNode;
  totalValue: string;
  effectiveValue: string;
}

const SourceNode: React.FC<SourceNodeProps> = ({ label, icon, totalValue, effectiveValue }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-[#333] p-4 w-[240px] hover:border-brand-medium transition-colors relative z-20 group rounded-lg shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-gray-50 dark:bg-[#262626] flex items-center justify-center text-brand-medium group-hover:bg-brand-medium group-hover:text-white transition-colors">
          {icon}
        </div>
        <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest leading-tight">{label}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-[#333] pt-3">
        <div>
          <p className="text-[9px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">{t('incoming')}</p>
          <p className="text-lg font-medium text-brand-dark dark:text-white leading-none">{totalValue}</p>
        </div>
        <div className="border-l border-gray-100 dark:border-[#333] pl-4">
          <p className="text-[9px] text-brand-medium uppercase font-bold tracking-wider mb-0.5">{t('effective')}</p>
          <p className="text-lg font-medium text-brand-dark dark:text-white leading-none">{effectiveValue}</p>
        </div>
      </div>

      {/* Dot for connection on the right */}
      <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />
    </div>
  );
};

interface InboundNodeProps {
  incomingValue: string;
  outgoingValue: string;
  incomingErrorRate?: string;
  outgoingErrorRate?: string;
}

const InboundNode: React.FC<InboundNodeProps> = ({ incomingValue, outgoingValue, incomingErrorRate, outgoingErrorRate }) => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center gap-4 relative group z-20">
      {/* Connection Dots - Centered vertically relative to the boxes */}
      <div className="absolute left-[-5px] top-[42px] -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />
      <div className="absolute right-[-5px] top-[42px] -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />

      {/* Unified Split Box Container */}
      <div className="bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-[#333] rounded-lg flex hover:border-brand-medium transition-colors shadow-sm overflow-hidden">

        {/* Left Section: Intake */}
        <div className="w-[180px] p-4 flex flex-col justify-between relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-medium" />
            <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('intake_volume')}</p>
          </div>
          <div>
            <div className="flex items-baseline justify-between mb-1">
              <p className="text-2xl font-medium tracking-tight text-brand-dark dark:text-white leading-none">{incomingValue}</p>
              {incomingErrorRate && (
                <div className="flex items-center gap-1 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/10 px-1.5 py-0.5 rounded-[4px] border border-red-100 dark:border-red-900/20">
                  <AlertCircle size={8} strokeWidth={3} />
                  <span className="text-[8px] font-bold">{incomingErrorRate}</span>
                </div>
              )}
            </div>
            <p className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">{t('raw_input')}</p>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="w-px bg-gray-100 dark:bg-[#333]"></div>

        {/* Right Section: Effective Counting */}
        <div className="w-[180px] p-4 flex flex-col justify-between relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{t('outbound_count')}</p>
          </div>
          <div>
            <div className="flex items-baseline justify-between mb-1">
              <p className="text-2xl font-medium tracking-tight text-brand-dark dark:text-white leading-none">{outgoingValue}</p>
              {outgoingErrorRate && (
                <div className="flex items-center gap-1 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/10 px-1.5 py-0.5 rounded-[4px] border border-red-100 dark:border-red-900/20">
                  <AlertCircle size={8} strokeWidth={3} />
                  <span className="text-[8px] font-bold">{outgoingErrorRate}</span>
                </div>
              )}
            </div>
            <p className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">{t('net_processed')}</p>
          </div>
        </div>

      </div>

      <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/10 px-3 py-1.5 rounded-full border border-green-100 dark:border-green-900/20">
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
        <span className="text-[9px] font-bold uppercase tracking-widest text-green-700 dark:text-green-400">{t('ready_to_route')}</span>
      </div>
    </div>
  );
};

interface OutboundNodeProps {
  label: string;
  totalValue: string;
  effectiveValue: string;
  statusColor?: string;
  fallbackValue?: string;
  errorValue?: string;
}

const OutboundNode: React.FC<OutboundNodeProps> = ({ label, totalValue, effectiveValue, statusColor = '#71CFC4', fallbackValue, errorValue }) => (
  <div className="bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-[#333] p-4 w-[280px] hover:border-brand-medium transition-colors relative group z-20 rounded-lg shadow-sm">
    <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-medium rounded-full z-30 hidden lg:block" />
    
    <div className="flex items-center justify-between mb-3">
      <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</p>
      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: statusColor }}></div>
    </div>
    
    <div className={`grid ${fallbackValue || errorValue ? 'grid-cols-3' : 'grid-cols-2'} gap-2 border-t border-gray-100 dark:border-[#333] pt-3`}>
       <div>
          <p className="text-[9px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">TOTAL</p>
          <p className="text-lg font-medium text-brand-dark dark:text-white leading-none">{totalValue}</p>
       </div>
       {(fallbackValue || errorValue) && (
         <div className="border-l border-gray-100 dark:border-[#333] pl-2">
            <p className={`text-[9px] uppercase font-bold tracking-wider mb-0.5 ${errorValue ? 'text-red-500' : 'text-orange-500'}`}>
                {errorValue ? 'ERROR' : 'FALLBACK'}
            </p>
            <p className={`text-lg font-medium leading-none ${errorValue ? 'text-red-500' : 'text-orange-500'}`}>
                {errorValue || fallbackValue}
            </p>
         </div>
       )}
       <div className="border-l border-gray-100 dark:border-[#333] pl-2">
          <p className="text-[9px] text-brand-medium uppercase font-bold tracking-wider mb-0.5">EFFECTIVE</p>
          <p className="text-lg font-medium text-brand-dark dark:text-white leading-none">{effectiveValue}</p>
       </div>
    </div>
  </div>
);

const Dropdown: React.FC<{
  label: string;
  value: string;
  options: string[];
  onSelect: (val: string) => void;
  className?: string;
  searchable?: boolean;
}> = ({ label, value, options, onSelect, className, searchable }) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchable) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isOpen, searchable]);

  const filteredOptions = searchable
    ? options.filter(opt => opt.toLowerCase().includes(searchTerm.toLowerCase()))
    : options;

  return (
    <div className={`flex flex-col gap-1.5 flex-1 min-w-[200px] relative ${className}`} ref={dropdownRef}>
      <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</label>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between border px-4 h-10 text-sm font-medium text-[#161616] dark:text-white ${TRANSITIONS} cursor-pointer bg-white dark:bg-[#262626] rounded-[6px] ${isOpen
          ? 'border-[#474D22] ring-1 ring-[#474D22]'
          : 'border-gray-200 hover:border-gray-300 dark:border-gray-700'
          }`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-[#262626] shadow-lg z-[100] border border-gray-200 dark:border-gray-700 mt-1 rounded-[6px] overflow-hidden">
          {searchable && (
            <div className="p-2 border-b border-gray-100 dark:border-[#333]">
              <div className="flex items-center bg-gray-50 dark:bg-[#1A1A1A] rounded-[4px] px-2 h-8 border border-transparent focus-within:border-brand-medium transition-colors">
                <Search size={14} className="text-gray-400 mr-2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  className="bg-transparent border-none outline-none text-xs w-full text-[#161616] dark:text-white placeholder-gray-400"
                  placeholder={`${t('search')}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          )}
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option}
                  onClick={() => {
                    onSelect(option);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className={`px-4 h-10 flex items-center text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-[#353535] ${value === option
                    ? 'bg-[#F4F4F4] dark:bg-[#353535] text-[#474D22] dark:text-white font-bold'
                    : 'text-gray-600 dark:text-gray-300'
                    }`}
                >
                  {option}
                </div>
              ))
            ) : (
              <div className="px-4 h-10 flex items-center text-xs text-gray-400 italic">{t('no_matches_found')}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const DateRangeSelector: React.FC<{
  label: string;
  value: string;
  onSelect: (val: string) => void;
  className?: string;
}> = ({ label, value, onSelect, className }) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const presets = [
    'Last 1 Hour',
    'Last 2 Hours',
    'Last 3 Hours',
    'Today',
    'Last 3 Days',
    'Last 7 Days',
    'Last 30 Days',
    'This Month',
    'Last Month',
    'Year to Date'
  ];

  return (
    <div className={`flex flex-col gap-1.5 flex-[1.5] min-w-[200px] relative ${className}`} ref={wrapperRef}>
      <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</label>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between border px-4 h-10 text-sm font-medium text-[#161616] dark:text-white ${TRANSITIONS} cursor-pointer bg-white dark:bg-[#262626] rounded-[6px] ${isOpen
          ? 'border-[#474D22] ring-1 ring-[#474D22]'
          : 'border-gray-200 hover:border-gray-300 dark:border-gray-700'
          }`}
      >
        <div className="flex items-center gap-2 truncate">
          <Calendar size={16} className="text-gray-500" />
          <span>{value}</span>
        </div>
        <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-[#262626] shadow-lg z-[100] border border-gray-200 dark:border-gray-700 mt-1 rounded-[6px] overflow-hidden p-2 min-w-[280px]">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-2">{t('presets')}</div>
          <div className="grid grid-cols-2 gap-1">
            {presets.map(p => (
              <div
                key={p}
                onClick={() => { onSelect(p); setIsOpen(false); }}
                className={`px-3 py-2 text-sm rounded-[4px] cursor-pointer hover:bg-gray-50 dark:hover:bg-[#353535] ${value === p ? 'bg-[#F4F4F4] dark:bg-[#353535] font-bold text-[#474D22] dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}
              >
                {t(p.toLowerCase().replace(/\b\w/g, char => char.toUpperCase()) as any)}
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 dark:border-[#393939] my-2"></div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-2">{t('custom range')}</div>
          <div className="px-2 pb-2 space-y-3">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] text-gray-400 uppercase font-bold">From</label>
              <input type="datetime-local" className="w-full text-xs p-1.5 border border-gray-200 dark:border-gray-700 rounded bg-transparent dark:text-white dark:[color-scheme:dark]" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[9px] text-gray-400 uppercase font-bold">{t('to')}</label>
              <input type="datetime-local" className="w-full text-xs p-1.5 border border-gray-200 dark:border-gray-700 rounded bg-transparent dark:text-white dark:[color-scheme:dark]" />
            </div>
            <button
              onClick={() => { onSelect('Custom Range'); setIsOpen(false); }}
              className="w-full bg-[#474D22] text-white text-xs font-bold py-2 rounded uppercase tracking-wider hover:bg-[#3A3F1C] transition-colors mt-1"
            >
              {t('apply')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

interface FlowDiagramProps {
  period?: Period | 'Custom';
  onPeriodChange?: (p: Period | 'Custom') => void;
  customNodes?: { label: string; value: string }[];
  customIngestionValue?: string;
  filters?: {
    company: string;
    view: 'debitor' | 'creditor';
    status: string;
    dateRange?: string;
  };
  onFilterChange?: {
    setCompany: (v: string) => void;
    setView: (v: 'debitor' | 'creditor') => void;
    setStatus: (v: string) => void;
    setDateRange?: (v: string) => void;
  };
}

const FlowDiagram: React.FC<FlowDiagramProps> = ({
  period = 'Day',
  customNodes,
  customIngestionValue,
  filters,
  onFilterChange
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState<Set<string>>(new Set(['ebill', 'email', 'print']));
  const filterRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const toggleChannel = (channel: string) => {
    const next = new Set(selectedChannels);
    if (next.has(channel)) next.delete(channel);
    else next.add(channel);
    setSelectedChannels(next);
  };

  const getMultiplier = () => {
    switch (period) {
      case '1h': return 1;
      case '4h': return 3.5;
      case 'Day': return 12;
      case 'Week': return 70;
      case 'Month': return 300;
      case 'Year': return 3600;
      case 'Custom': return 15;
      default: return 12;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    if (isFilterOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isFilterOpen]);

  const m = getMultiplier();
  const formatVal = (n: number) => Math.floor(n * m).toLocaleString().replace(/,/g, '.');

  const nodesToRender = customNodes || [
    { label: t('ebill_network'), value: formatVal(241), color: '#0EA5E9' },
    { label: t('digital_email'), value: formatVal(46), color: '#10B981' },
    { label: t('physical_print'), value: formatVal(20), color: '#8B5CF6' }
  ];

  // Calculate Outgoing and Errors
  const { outgoingTotal, nodesWithMetrics, outgoingErrorRate } = useMemo(() => {
    const withMetrics = nodesToRender.map(node => {
        const totalVal = parseInt(node.value.replace(/\./g, '')) || 0;
        
        let effectiveVal = totalVal;
        let fallbackVal = 0;
        let errorVal = 0;

        if (node.label === 'PHYSICAL PRINT') {
             errorVal = Math.floor(totalVal * 0.012) + (totalVal % 3);
             effectiveVal = totalVal - errorVal;
        } else {
             // For Ebill and Email, calculate fallback
             fallbackVal = Math.floor(totalVal * 0.008) + (totalVal % 2);
             effectiveVal = totalVal - fallbackVal;
        }
        
        return { 
            ...node, 
            totalValue: node.value, 
            effectiveValue: effectiveVal.toLocaleString().replace(/,/g, '.'),
            fallbackValue: fallbackVal > 0 ? fallbackVal.toLocaleString().replace(/,/g, '.') : undefined,
            errorValue: errorVal > 0 ? errorVal.toLocaleString().replace(/,/g, '.') : undefined
        };
    });

    const totalOut = withMetrics.reduce((acc, curr) => {
      return acc + (parseInt(curr.effectiveValue.replace(/\./g, '')) || 0);
    }, 0);

    // Error rate calculation for central node
    const totalAttempted = withMetrics.reduce((acc, curr) => acc + (parseInt(curr.totalValue.replace(/\./g, '')) || 0), 0);
    const totalErrors = totalAttempted - totalOut;
    const rate = totalAttempted > 0 ? (totalErrors / totalAttempted * 100).toFixed(1) + '%' : '0%';

    return {
      outgoingTotal: totalOut.toLocaleString().replace(/,/g, '.'),
      nodesWithMetrics: withMetrics,
      outgoingErrorRate: rate,
    };
  }, [nodesToRender]);

  const ingestionVal = customIngestionValue || formatVal(833);

  // Derive inbound values based on total roughly
  const totalNum = parseInt(ingestionVal.replace(/\./g, '').replace(/,/g, '')) || 833;
  const inboundSftpVal = Math.floor(totalNum * 0.45);
  const inboundEmailVal = Math.floor(totalNum * 0.35);
  const inboundApiVal = Math.floor(totalNum * 0.20);

  // Pseudo-random errors for inbound sources (Total Incoming = Effective + Errors)
  const errSftp = Math.floor(inboundSftpVal * 0.008) + 14;
  const errEmail = Math.floor(inboundEmailVal * 0.015) + 21;
  const errApi = Math.floor(inboundApiVal * 0.002) + 1;

  const sftpMetrics = {
    effective: inboundSftpVal.toLocaleString().replace(/,/g, '.'),
    total: (inboundSftpVal + errSftp).toLocaleString().replace(/,/g, '.')
  };

  const emailMetrics = {
    effective: inboundEmailVal.toLocaleString().replace(/,/g, '.'),
    total: (inboundEmailVal + errEmail).toLocaleString().replace(/,/g, '.')
  };

  const apiMetrics = {
    effective: inboundApiVal.toLocaleString().replace(/,/g, '.'),
    total: (inboundApiVal + errApi).toLocaleString().replace(/,/g, '.')
  };

  return (
    <div className="w-full bg-white dark:bg-[#161616] border border-gray-200 dark:border-[#393939] rounded-[6px] overflow-hidden">

      {/* Integrated Filter Bar */}
      {filters && onFilterChange && (
        <div className="p-8 border-b border-gray-200 dark:border-[#393939] bg-white dark:bg-[#161616]">
          <div className="flex flex-wrap items-end gap-6">
            <Dropdown
              label={t('company')}
              value={filters.company}
              options={['OctoSuite Enterprise', 'Global Admin', 'Partner Hub LLC']}
              onSelect={onFilterChange.setCompany}
              className="flex-[2] min-w-[240px]"
              searchable={true}
            />

            {/* New Date Range Selector */}
            {filters.dateRange && onFilterChange.setDateRange && (
              <DateRangeSelector
                label={t('date range')}
                value={filters.dateRange}
                onSelect={onFilterChange.setDateRange}
              />
            )}

            <Dropdown
              label={t('status')}
              value={filters.status === 'All' ? t('all') : t(filters.status.toLowerCase() as any)}
              options={['All', 'COMPLETED', 'PENDING', 'FAILED', 'REJECTED']}
              onSelect={onFilterChange.setStatus}
            />

            <div className="flex flex-col gap-1.5 relative" ref={filterRef}>
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{t('advanced_filter')}</label>
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center gap-2 h-10 px-4 border text-sm font-medium transition-colors rounded-[6px] ${isFilterOpen
                  ? 'bg-brand-medium text-white border-brand-medium'
                  : 'bg-white dark:bg-[#262626] border-gray-200 dark:border-gray-700 text-[#161616] dark:text-white hover:border-gray-400'
                  }`}
              >
                <Filter size={16} />
                <span className="uppercase text-[10px] font-bold tracking-widest">{t('advanced_filter')}</span>
              </button>

              {isFilterOpen && (
                <div className="absolute top-full right-0 mt-1 w-[360px] bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 shadow-xl z-[110] rounded-[6px]">
                  <div className="p-6 space-y-8">
                    <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4">
                      <div className="flex items-center gap-2">
                        <Filter size={16} className="text-[#161616] dark:text-white" />
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#161616] dark:text-white">Filter Parameters</h4>
                      </div>
                      <button onClick={() => setIsFilterOpen(false)} className="hover:bg-gray-100 dark:hover:bg-[#353535] p-1 rounded-sm text-gray-500 dark:text-gray-400">
                        <X size={16} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Enabled Channels</label>
                      <div className="flex flex-wrap gap-2">
                        {['ebill', 'email', 'print'].map(chan => (
                          <button
                            key={chan}
                            onClick={() => toggleChannel(chan)}
                            className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider border transition-all rounded-[4px] ${selectedChannels.has(chan)
                              ? 'bg-brand-medium text-white border-brand-medium'
                              : 'bg-transparent text-gray-500 dark:text-gray-400 border-gray-300 dark:border-gray-600 hover:border-gray-400'
                              }`}
                          >
                            {t(chan as any)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => setIsFilterOpen(false)}
                        className="flex-1 border border-gray-300 dark:border-gray-600 py-3 text-[11px] font-bold uppercase hover:bg-gray-100 dark:hover:bg-[#353535] text-gray-600 dark:text-white rounded-[6px]"
                      >
                        {t('reset')}
                      </button>
                      <button
                        onClick={() => setIsFilterOpen(false)}
                        className="flex-[2] bg-brand-dark text-white py-3 text-[11px] font-bold uppercase hover:bg-brand-medium transition-colors rounded-[6px]"
                      >
                        {t('update')}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Graph Area */}
      <div className="p-8 lg:p-12 min-h-[500px] flex items-center justify-center relative overflow-hidden">
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-between gap-6 max-w-[1600px]">

          {/* Column 1: Inbound Sources */}
          <div className="flex flex-col gap-4 flex-shrink-0 z-10 justify-center h-[480px]">
            <SourceNode
              label={t('sftp upload')}
              totalValue={sftpMetrics.total}
              effectiveValue={sftpMetrics.effective}
              icon={<Archive size={16} />}
            />
            <SourceNode
              label={t('email gateway')}
              totalValue={emailMetrics.total}
              effectiveValue={emailMetrics.effective}
              icon={<Mail size={16} />}
            />
            <SourceNode
              label={t('api interface')}
              totalValue={apiMetrics.total}
              effectiveValue={apiMetrics.effective}
              icon={<Zap size={16} />}
            />
          </div>

          {/* Lines: Sources -> Total Files */}
          <div className="hidden lg:block flex-1 h-[480px] relative -mx-2">
            <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Converging lines from left 3 nodes to middle center */}
              <path d="M 0 27 C 50 27, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
              <path d="M 0 50 C 50 50, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
              <path d="M 0 73 C 50 73, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
            </svg>
          </div>

          {/* Column 2: Total Files (Middle) - Now Split */}
          <div className="flex-shrink-0 z-10 relative">
            <InboundNode
              incomingValue={ingestionVal}
              outgoingValue={outgoingTotal}
              incomingErrorRate="0.4%"
              outgoingErrorRate={outgoingErrorRate}
            />
          </div>

          {/* Lines: Total Files -> Outbound */}
          <div className="hidden lg:block flex-1 h-[480px] relative -mx-2">
            <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Diverging lines from middle (Y=50) to right 3 nodes */}
              <path d="M 0 50 C 50 50, 50 24, 100 24" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
              <path d="M 0 50 C 50 50, 50 50, 100 50" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
              <path d="M 0 50 C 50 50, 50 76, 100 76" fill="none" stroke="#717C26" strokeWidth="0.2" className="opacity-40" />
            </svg>
          </div>

          {/* Column 3: Outbound Insights with Split Metrics */}
          <div className="flex flex-col gap-4 flex-shrink-0 z-10 h-[480px] justify-center">
            {nodesWithMetrics.map((node: any, i) => (
              <OutboundNode
                key={i}
                label={node.label}
                totalValue={node.totalValue}
                effectiveValue={node.effectiveValue}
                statusColor={node.color}
                fallbackValue={node.fallbackValue}
                 errorValue={node.errorValue}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowDiagram;
