import { api } from './apiClient';

export interface Contract {
  id: string;
  entity: string;
  contractor: string;
  value: number;
  date: string;
  endDate?: string;
  processNumber: string;
  contractType: string;
  flags: string[];
  riskScore: number;
}

export interface RedFlagsSummary {
  totalContracts: number;
  totalRedFlags: number;
  avgRiskScore: number;
  highRiskCount: number;
  flagsDistribution: Record<string, number>;
}

export interface ContractsResponse {
  data: Contract[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ContractsFilters {
  processNumber?: string;
  entity?: string;
  contractor?: string;
  contractType?: string;
  startDate?: string;
  endDate?: string;
  minRisk?: number;
  page?: number;
  limit?: number;
}

// Llamadas reales a API
export const fetchContracts = async (filters: ContractsFilters = {}): Promise<ContractsResponse> => {
  const queryParams = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '') queryParams.append(key, String(value));
  });
  const data = await api.get(`/contracts?${queryParams.toString()}`);
  return data;
};

export const fetchContractById = async (id: string): Promise<Contract> => {
  return api.get(`/contracts/${id}`);
};

export const fetchRedFlagsSummary = async (): Promise<RedFlagsSummary> => {
  return api.get('/summary');
};

export const fetchAlerts = async (): Promise<any[]> => {
  return api.get('/alerts');
};

export const sendChatMessage = async (message: string): Promise<{ reply: string }> => {
  return api.post('/chat', { message });
};