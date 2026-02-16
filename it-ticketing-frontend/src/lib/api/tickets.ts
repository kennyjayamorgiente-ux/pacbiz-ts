import apiClient from './client';

export const ticketsApi = {
  getAll: (params?: any) => apiClient.get('/tickets', { params }),
  
  getById: (id: string) => apiClient.get(`/tickets/${id}`),
  
  getMyTickets: () => apiClient.get('/tickets/my-tickets'),
  
  create: (data: any) => apiClient.post('/tickets', data),
  
  update: (id: string, data: any) => apiClient.put(`/tickets/${id}`, data),
  
  assign: (id: string, technicianId: string) => 
    apiClient.post(`/tickets/${id}/assign`, { technician_id: technicianId }),
  
  close: (id: string) => apiClient.put(`/tickets/${id}/close`),
  
  delete: (id: string) => apiClient.delete(`/tickets/${id}`),
  
  addComment: (id: string, comment: any) => 
    apiClient.post(`/tickets/${id}/comments`, comment),
};
