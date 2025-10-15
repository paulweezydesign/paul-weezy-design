import api from './api';

// Description: Get all AI agents
// Endpoint: GET /api/agents
// Request: {}
// Response: { success: boolean, agents: Array<{ _id: string, name: string, specialty: string, status: string, performance: number, avatar: string, description: string }> }
export const getAgents = async () => {
  try {
    const response = await api.get('/api/agents');
    return response.data;
  } catch (error) {
    console.error("Error fetching agents:", error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Get agent by ID
// Endpoint: GET /api/agents/:id
// Request: {}
// Response: { success: boolean, agent: { _id: string, name: string, specialty: string, status: string, performance: number, avatar: string, description: string } }
export const getAgentById = async (id: string) => {
  try {
    const response = await api.get(`/api/agents/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching agent with ID ${id}:`, error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Create a new agent
// Endpoint: POST /api/agents
// Request: { name: string, specialty: string, description: string }
// Response: { success: boolean, message: string, agent: { _id: string, name: string, specialty: string, status: string, performance: number, avatar: string, description: string } }
export const createAgent = async (data: { name: string; specialty: string; description: string }) => {
  try {
    const response = await api.post('/api/agents', data);
    return response.data;
  } catch (error) {
    console.error("Error creating agent:", error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Activate an agent
// Endpoint: POST /api/agents/:id/activate
// Request: {}
// Response: { success: boolean, message: string, agent: { _id: string, name: string, specialty: string, status: string, performance: number, avatar: string, description: string } }
export const activateAgent = async (id: string) => {
  try {
    const response = await api.post(`/api/agents/${id}/activate`);
    return response.data;
  } catch (error) {
    console.error(`Error activating agent with ID ${id}:`, error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Deactivate an agent
// Endpoint: POST /api/agents/:id/deactivate
// Request: {}
// Response: { success: boolean, message: string, agent: { _id: string, name: string, specialty: string, status: string, performance: number, avatar: string, description: string } }
export const deactivateAgent = async (id: string) => {
  try {
    const response = await api.post(`/api/agents/${id}/deactivate`);
    return response.data;
  } catch (error) {
    console.error(`Error deactivating agent with ID ${id}:`, error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Save agent configuration
// Endpoint: POST /api/agents/configurations
// Request: { name: string, agentIds: string[] }
// Response: { success: boolean, message: string, configurationId: string }
export const saveAgentConfiguration = async (data: { name: string; agentIds: string[] }) => {
  try {
    const response = await api.post('/api/agents/configurations', data);
    return response.data;
  } catch (error) {
    console.error("Error saving agent configuration:", error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};