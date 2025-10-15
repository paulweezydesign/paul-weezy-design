import api from './api';

// Description: Get all clients
// Endpoint: GET /api/clients
// Request: {}
// Response: { clients: Array<{ id: string, name: string, company: string, email: string, phone: string, projects: number }> }
export const getClients = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        clients: [
          {
            _id: "1",
            name: "John Smith",
            company: "Tech Innovations Inc.",
            email: "john.smith@techinnovations.com",
            phone: "+1 (555) 123-4567",
            projects: 3
          },
          {
            _id: "2",
            name: "Sarah Johnson",
            company: "Global Healthcare",
            email: "sarah.j@globalhealth.org",
            phone: "+1 (555) 987-6543",
            projects: 1
          },
          {
            _id: "3",
            name: "Michael Chen",
            company: "E-commerce Solutions",
            email: "m.chen@ecomsolutions.com",
            phone: "+1 (555) 456-7890",
            projects: 2
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/clients');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get client by ID
// Endpoint: GET /api/clients/:id
// Request: {}
// Response: { client: { id: string, name: string, company: string, email: string, phone: string, preferences: { designStyle: string, communicationFrequency: string, technicalLevel: string }, projects: Array<{ id: string, name: string, type: string, status: string }>, communicationHistory: Array<{ id: string, type: string, content: string, date: string }> } }
export const getClientById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        client: {
          _id: "1",
          name: "John Smith",
          company: "Tech Innovations Inc.",
          email: "john.smith@techinnovations.com",
          phone: "+1 (555) 123-4567",
          preferences: {
            designStyle: "Modern and minimalist",
            communicationFrequency: "Weekly",
            technicalLevel: "Advanced"
          },
          projects: [
            {
              _id: "1",
              name: "Corporate Website Redesign",
              type: "design",
              status: "in-progress"
            },
            {
              _id: "3",
              name: "E-commerce Platform Development",
              type: "development",
              status: "active"
            },
            {
              _id: "4",
              name: "Mobile App UI Design",
              type: "design",
              status: "completed"
            }
          ],
          communicationHistory: [
            {
              _id: "comm1",
              type: "email",
              content: "Project kickoff meeting scheduled",
              date: "2023-09-01T10:00:00Z"
            },
            {
              _id: "comm2",
              type: "call",
              content: "Discussed website requirements and preferences",
              date: "2023-09-05T14:30:00Z"
            },
            {
              _id: "comm3",
              type: "meeting",
              content: "Presented initial design concepts",
              date: "2023-09-15T11:00:00Z"
            }
          ]
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/clients/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new client
// Endpoint: POST /api/clients
// Request: { name: string, company: string, email: string, phone: string, preferences: { designStyle: string, communicationFrequency: string, technicalLevel: string } }
// Response: { success: boolean, message: string, clientId: string }
export const createClient = (data: {
  name: string;
  company: string;
  email: string;
  phone: string;
  preferences: {
    designStyle: string;
    communicationFrequency: string;
    technicalLevel: string;
  }
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Client created successfully",
        clientId: "client_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/clients', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Add communication record
// Endpoint: POST /api/clients/:id/communication
// Request: { type: string, content: string }
// Response: { success: boolean, message: string, communicationId: string }
export const addClientCommunication = (clientId: string, data: {
  type: string;
  content: string;
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Communication record added successfully",
        communicationId: "comm_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/clients/${clientId}/communication`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};