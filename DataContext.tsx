
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { MaterialOrder, WorkerLog, Transaction, Vendor } from './types';
import { MATERIAL_ORDERS, WORKER_LOGS, TRANSACTIONS, MOCK_VENDORS } from './constants';

interface DataContextType {
  materials: MaterialOrder[];
  addMaterial: (item: MaterialOrder) => void;
  updateMaterial: (id: string, updates: Partial<MaterialOrder>) => void;
  deleteMaterial: (id: string) => void;

  workerLogs: WorkerLog[];
  addWorkerLog: (log: WorkerLog) => void;
  updateWorkerLog: (id: string, updates: Partial<WorkerLog>) => void;
  deleteWorkerLog: (id: string) => void;

  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;

  vendors: Vendor[];
  addVendor: (v: Vendor) => void;
  deleteVendor: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [materials, setMaterials] = useState<MaterialOrder[]>(MATERIAL_ORDERS);
  const [workerLogs, setWorkerLogs] = useState<WorkerLog[]>(WORKER_LOGS);
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);
  const [vendors, setVendors] = useState<Vendor[]>(MOCK_VENDORS);

  // Materials
  const addMaterial = (item: MaterialOrder) => setMaterials(prev => [item, ...prev]);
  const updateMaterial = (id: string, updates: Partial<MaterialOrder>) => {
    setMaterials(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };
  const deleteMaterial = (id: string) => setMaterials(prev => prev.filter(m => m.id !== id));

  // Workforce
  const addWorkerLog = (log: WorkerLog) => setWorkerLogs(prev => [log, ...prev]);
  const updateWorkerLog = (id: string, updates: Partial<WorkerLog>) => {
    setWorkerLogs(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w));
  };
  const deleteWorkerLog = (id: string) => setWorkerLogs(prev => prev.filter(w => w.id !== id));

  // Transactions
  const addTransaction = (t: Transaction) => setTransactions(prev => [t, ...prev]);

  // Vendors
  const addVendor = (v: Vendor) => setVendors(prev => [...prev, v]);
  const deleteVendor = (id: string) => setVendors(prev => prev.filter(v => v.id !== id));

  return (
    <DataContext.Provider value={{
      materials, addMaterial, updateMaterial, deleteMaterial,
      workerLogs, addWorkerLog, updateWorkerLog, deleteWorkerLog,
      transactions, addTransaction,
      vendors, addVendor, deleteVendor
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
