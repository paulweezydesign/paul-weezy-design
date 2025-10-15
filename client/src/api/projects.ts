import api from './api';

// Description: Get all projects
// Endpoint: GET /api/projects
// Request: {}
// Response: { projects: Array<{ id: string, name: string, type: string, status: string, progress: number, dueDate: string, assignedAgents: Array<{ id: string, name: string, specialty: string }> }> }
export const getProjects = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        projects: [
          {
            _id: "1",
            name: "Corporate Website Redesign",
            type: "design",
            status: "in-progress",
            progress: 75,
            dueDate: "2023-10-15T00:00:00Z",
            assignedAgents: [
              { _id: "1", name: "DesignMaster", specialty: "design" },
              { _id: "2", name: "CodeGenius", specialty: "development" }
            ]
          },
          {
            _id: "2",
            name: "Market Research: Emerging Tech",
            type: "research",
            status: "pending",
            progress: 30,
            dueDate: "2023-10-20T00:00:00Z",
            assignedAgents: [
              { _id: "3", name: "ResearchPro", specialty: "research" },
              { _id: "6", name: "DataInsight", specialty: "research" }
            ]
          },
          {
            _id: "3",
            name: "E-commerce Platform Development",
            type: "development",
            status: "active",
            progress: 50,
            dueDate: "2023-11-10T00:00:00Z",
            assignedAgents: [
              { _id: "2", name: "CodeGenius", specialty: "development" },
              { _id: "4", name: "ArchitectAI", specialty: "development" }
            ]
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/projects');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get project by ID
// Endpoint: GET /api/projects/:id
// Request: {}
// Response: { project: { id: string, name: string, type: string, description: string, status: string, progress: number, startDate: string, dueDate: string, assignedAgents: Array<{ id: string, name: string, specialty: string }>, tasks: Array<{ id: string, name: string, status: string, assignedTo: string, dueDate: string }>, documents: Array<{ id: string, name: string, type: string, url: string, createdAt: string }>, communicationHistory: Array<{ id: string, sender: string, message: string, timestamp: string }> } }
export const getProjectById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        project: {
          _id: "1",
          name: "Corporate Website Redesign",
          type: "design",
          description: "Complete redesign of the corporate website to improve user experience, modernize the visual design, and optimize for conversions. Project includes research, design, and development phases.",
          status: "in-progress",
          progress: 75,
          startDate: "2023-09-01T00:00:00Z",
          dueDate: "2023-10-15T00:00:00Z",
          assignedAgents: [
            { _id: "1", name: "DesignMaster", specialty: "design" },
            { _id: "2", name: "CodeGenius", specialty: "development" }
          ],
          tasks: [
            {
              _id: "task1",
              name: "User Research",
              status: "completed",
              assignedTo: "ResearchPro",
              dueDate: "2023-09-10T00:00:00Z"
            },
            {
              _id: "task2",
              name: "Wireframing",
              status: "completed",
              assignedTo: "DesignMaster",
              dueDate: "2023-09-20T00:00:00Z"
            },
            {
              _id: "task3",
              name: "Visual Design",
              status: "in-progress",
              assignedTo: "DesignMaster",
              dueDate: "2023-09-30T00:00:00Z"
            },
            {
              _id: "task4",
              name: "Frontend Development",
              status: "pending",
              assignedTo: "CodeGenius",
              dueDate: "2023-10-10T00:00:00Z"
            }
          ],
          documents: [
            {
              _id: "doc1",
              name: "User Research Report",
              type: "pdf",
              url: "/documents/user-research-report.pdf",
              createdAt: "2023-09-10T15:30:00Z"
            },
            {
              _id: "doc2",
              name: "Wireframes",
              type: "figma",
              url: "https://figma.com/file/wireframes",
              createdAt: "2023-09-20T11:45:00Z"
            }
          ],
          communicationHistory: [
            {
              _id: "comm1",
              sender: "Project Manager",
              message: "Kickoff meeting scheduled for tomorrow at 10 AM",
              timestamp: "2023-09-01T09:00:00Z"
            },
            {
              _id: "comm2",
              sender: "DesignMaster",
              message: "User research completed, sharing findings document",
              timestamp: "2023-09-10T16:00:00Z"
            },
            {
              _id: "comm3",
              sender: "CodeGenius",
              message: "Need clarification on responsive breakpoints",
              timestamp: "2023-09-22T14:30:00Z"
            }
          ]
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/projects/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new project
// Endpoint: POST /api/projects
// Request: { name: string, type: string, description: string, dueDate: string, assignedAgents: string[] }
// Response: { success: boolean, message: string, projectId: string }
export const createProject = (data: {
  name: string;
  type: string;
  description: string;
  dueDate: string;
  assignedAgents: string[]
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Project created successfully",
        projectId: "proj_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/projects', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Add task to project
// Endpoint: POST /api/projects/:id/tasks
// Request: { name: string, assignedTo: string, dueDate: string }
// Response: { success: boolean, message: string, taskId: string }
export const addProjectTask = (projectId: string, data: {
  name: string;
  assignedTo: string;
  dueDate: string;
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Task added successfully",
        taskId: "task_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/projects/${projectId}/tasks`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update task status
// Endpoint: PUT /api/projects/:projectId/tasks/:taskId
// Request: { status: 'pending' | 'in-progress' | 'completed' | 'delayed' }
// Response: { success: boolean, message: string }
export const updateTaskStatus = (
  projectId: string,
  taskId: string,
  status: 'pending' | 'in-progress' | 'completed' | 'delayed'
) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: `Task status updated to ${status} successfully`
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/projects/${projectId}/tasks/${taskId}`, { status });
 //  } catch (error) {
 //    throw new Error(error?.response?.data?.error || error.message);
 //  }
};

// Description: Add communication message
// Endpoint: POST /api/projects/:id/communication
// Request: { sender: string, message: string }
// Response: { success: boolean, message: string, communicationId: string }
export const addCommunicationMessage = (projectId: string, data: {
  sender: string;
  message: string;
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Communication message added successfully",
        communicationId: "comm_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/projects/${projectId}/communication`, data);
 //  } catch (error) {
 //    throw new Error(error?.response?.data?.error || error.message);
 //  }
};