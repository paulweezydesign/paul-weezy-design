import api from './api';

// Description: Get all development projects
// Endpoint: GET /api/development
// Request: {}
// Response: { projects: Array<{ id: string, title: string, technologies: string[], status: string, progress: number, createdAt: string, lastUpdated: string }> }
export const getDevelopmentProjects = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        projects: [
          {
            _id: "1",
            title: "E-commerce Platform Backend",
            technologies: ["Node.js", "Express", "MongoDB"],
            status: "in-progress",
            progress: 65,
            createdAt: "2023-09-05T09:15:00Z",
            lastUpdated: "2023-09-19T16:30:00Z"
          },
          {
            _id: "2",
            title: "Healthcare App Frontend",
            technologies: ["React", "TypeScript", "Tailwind CSS"],
            status: "review",
            progress: 90,
            createdAt: "2023-08-28T11:20:00Z",
            lastUpdated: "2023-09-17T14:45:00Z"
          },
          {
            _id: "3",
            title: "Analytics Dashboard",
            technologies: ["Vue.js", "D3.js", "Firebase"],
            status: "completed",
            progress: 100,
            createdAt: "2023-08-15T08:30:00Z",
            lastUpdated: "2023-09-10T10:15:00Z"
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/development');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get development project by ID
// Endpoint: GET /api/development/:id
// Request: {}
// Response: { project: { id: string, title: string, specification: string, technologies: string[], architecture: string, codeSnippets: Array<{ name: string, language: string, code: string, description: string }>, milestones: Array<{ name: string, status: string, dueDate: string }>, status: string, progress: number, createdAt: string, lastUpdated: string } }
export const getDevelopmentProjectById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        project: {
          _id: "1",
          title: "E-commerce Platform Backend",
          specification: "Build a scalable backend for an e-commerce platform with user authentication, product management, cart functionality, and order processing. Focus on performance and security.",
          technologies: ["Node.js", "Express", "MongoDB", "Redis"],
          architecture: "Microservices architecture with separate services for authentication, product catalog, cart management, and order processing. Uses Redis for caching frequently accessed data.",
          codeSnippets: [
            {
              name: "Authentication Service",
              language: "javascript",
              code: `const express = require('express');\nconst jwt = require('jsonwebtoken');\n\nconst router = express.Router();\n\nrouter.post('/login', async (req, res) => {\n  // Authentication logic\n  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);\n  res.json({ token });\n});\n\nmodule.exports = router;`,
              description: "User authentication endpoint using JWT"
            },
            {
              name: "Product Service",
              language: "javascript",
              code: `const Product = require('../models/Product');\n\nasync function getProducts(filter) {\n  return await Product.find(filter).sort({ createdAt: -1 });\n}\n\nasync function getProductById(id) {\n  return await Product.findById(id);\n}\n\nmodule.exports = { getProducts, getProductById };`,
              description: "Product service with database queries"
            }
          ],
          milestones: [
            {
              name: "Authentication Service",
              status: "completed",
              dueDate: "2023-09-10T00:00:00Z"
            },
            {
              name: "Product Catalog Service",
              status: "completed",
              dueDate: "2023-09-15T00:00:00Z"
            },
            {
              name: "Cart Management Service",
              status: "in-progress",
              dueDate: "2023-09-22T00:00:00Z"
            },
            {
              name: "Order Processing Service",
              status: "pending",
              dueDate: "2023-09-30T00:00:00Z"
            }
          ],
          status: "in-progress",
          progress: 65,
          createdAt: "2023-09-05T09:15:00Z",
          lastUpdated: "2023-09-19T16:30:00Z"
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/development/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new development project
// Endpoint: POST /api/development
// Request: { title: string, specification: string, technologies: string[] }
// Response: { success: boolean, message: string, projectId: string }
export const createDevelopmentProject = (data: { 
  title: string; 
  specification: string; 
  technologies: string[] 
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Development project created successfully",
        projectId: "dev_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/development', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update milestone status
// Endpoint: PUT /api/development/:projectId/milestones/:milestoneName
// Request: { status: 'pending' | 'in-progress' | 'completed' | 'delayed' }
// Response: { success: boolean, message: string }
export const updateMilestoneStatus = (
  projectId: string,
  milestoneName: string,
  status: 'pending' | 'in-progress' | 'completed' | 'delayed'
) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: `Milestone '${milestoneName}' updated to ${status} successfully`
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/development/${projectId}/milestones/${encodeURIComponent(milestoneName)}`, { status });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};