import api from './api';

// Description: Get all design projects
// Endpoint: GET /api/design
// Request: {}
// Response: { projects: Array<{ id: string, title: string, status: string, createdAt: string, lastUpdated: string, previewImage: string }> }
export const getDesignProjects = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        projects: [
          {
            _id: "1",
            title: "E-commerce Website Redesign",
            status: "in-progress",
            createdAt: "2023-09-10T08:30:00Z",
            lastUpdated: "2023-09-18T14:20:00Z",
            previewImage: "https://placehold.co/600x400/6366f1/ffffff?text=E-commerce+Design"
          },
          {
            _id: "2",
            title: "Mobile Banking App UI",
            status: "review",
            createdAt: "2023-09-05T11:45:00Z",
            lastUpdated: "2023-09-15T09:30:00Z",
            previewImage: "https://placehold.co/600x400/22c55e/ffffff?text=Banking+App+UI"
          },
          {
            _id: "3",
            title: "Healthcare Dashboard",
            status: "completed",
            createdAt: "2023-08-20T10:15:00Z",
            lastUpdated: "2023-09-01T16:40:00Z",
            previewImage: "https://placehold.co/600x400/ef4444/ffffff?text=Healthcare+Dashboard"
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/design');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get design project by ID
// Endpoint: GET /api/design/:id
// Request: {}
// Response: { project: { id: string, title: string, brief: string, references: Array<{ url: string, description: string }>, concepts: Array<{ id: string, imageUrl: string, description: string, feedback: string }>, status: string, createdAt: string, lastUpdated: string } }
export const getDesignProjectById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        project: {
          _id: "1",
          title: "E-commerce Website Redesign",
          brief: "Redesign an existing e-commerce website to improve user experience, increase conversion rates, and implement modern design trends. Focus on mobile responsiveness and streamlined checkout process.",
          references: [
            {
              url: "https://www.example.com/inspiration1",
              description: "Example of clean product grid layout"
            },
            {
              url: "https://www.example.com/inspiration2",
              description: "Checkout process with good UX"
            }
          ],
          concepts: [
            {
              id: "concept1",
              imageUrl: "https://placehold.co/800x600/6366f1/ffffff?text=Homepage+Concept",
              description: "Homepage with hero section and featured products",
              feedback: "Great layout, but consider different color scheme"
            },
            {
              id: "concept2",
              imageUrl: "https://placehold.co/800x600/22c55e/ffffff?text=Product+Page+Concept",
              description: "Product detail page with gallery and specifications",
              feedback: "Excellent use of space, add more prominent CTA"
            }
          ],
          status: "in-progress",
          createdAt: "2023-09-10T08:30:00Z",
          lastUpdated: "2023-09-18T14:20:00Z"
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/design/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new design project
// Endpoint: POST /api/design
// Request: { title: string, brief: string, references: Array<{ url: string, description: string }> }
// Response: { success: boolean, message: string, projectId: string }
export const createDesignProject = (data: { 
  title: string; 
  brief: string; 
  references: Array<{ url: string; description: string }> 
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Design project created successfully",
        projectId: "des_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/design', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Add feedback to a design concept
// Endpoint: POST /api/design/:projectId/concepts/:conceptId/feedback
// Request: { feedback: string }
// Response: { success: boolean, message: string }
export const addConceptFeedback = (projectId: string, conceptId: string, feedback: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Feedback added successfully"
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/design/${projectId}/concepts/${conceptId}/feedback`, { feedback });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};