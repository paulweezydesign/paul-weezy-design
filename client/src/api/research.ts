import api from './api';

// Description: Get all research requests
// Endpoint: GET /api/research
// Request: {}
// Response: { research: Array<{ id: string, topic: string, depth: string, focusAreas: string[], timeline: string, status: string, createdAt: string, completedAt: string | null }> }
export const getResearchRequests = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        research: [
          {
            _id: "1",
            topic: "Latest trends in e-commerce UX",
            depth: "comprehensive",
            focusAreas: ["Mobile experiences", "Checkout optimization"],
            timeline: "3 days",
            status: "completed",
            createdAt: "2023-09-15T10:30:00Z",
            completedAt: "2023-09-18T09:45:00Z"
          },
          {
            _id: "2",
            topic: "AI implementation in healthcare",
            depth: "thorough",
            focusAreas: ["Patient diagnostics", "Administrative automation"],
            timeline: "5 days",
            status: "in-progress",
            createdAt: "2023-09-20T14:15:00Z",
            completedAt: null
          },
          {
            _id: "3",
            topic: "Sustainable web development practices",
            depth: "exploratory",
            focusAreas: ["Energy efficiency", "Green hosting"],
            timeline: "2 days",
            status: "pending",
            createdAt: "2023-09-22T08:45:00Z",
            completedAt: null
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/research');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get research by ID
// Endpoint: GET /api/research/:id
// Request: {}
// Response: { research: { id: string, topic: string, depth: string, focusAreas: string[], timeline: string, status: string, createdAt: string, completedAt: string | null, findings: string, recommendations: string[] } }
export const getResearchById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        research: {
          _id: "1",
          topic: "Latest trends in e-commerce UX",
          depth: "comprehensive",
          focusAreas: ["Mobile experiences", "Checkout optimization"],
          timeline: "3 days",
          status: "completed",
          createdAt: "2023-09-15T10:30:00Z",
          completedAt: "2023-09-18T09:45:00Z",
          findings: "Our research shows that single-page checkout processes have a 23% higher conversion rate than multi-page processes. Mobile users particularly value streamlined experiences with fewer form fields and alternative payment methods like Apple Pay and Google Pay.",
          recommendations: [
            "Implement a single-page checkout process",
            "Add support for digital wallets",
            "Optimize form fields for mobile input",
            "Add progress indicators for multi-step processes"
          ]
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/research/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new research request
// Endpoint: POST /api/research
// Request: { topic: string, depth: string, focusAreas: string[], timeline: string }
// Response: { success: boolean, message: string, researchId: string }
export const createResearchRequest = (data: { 
  topic: string; 
  depth: string; 
  focusAreas: string[]; 
  timeline: string 
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Research request created successfully",
        researchId: "res_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/research', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Export research as document
// Endpoint: POST /api/research/:id/export
// Request: { format: 'pdf' | 'html' | 'markdown' }
// Response: { success: boolean, message: string, downloadUrl: string }
export const exportResearch = (id: string, format: 'pdf' | 'html' | 'markdown') => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: `Research exported as ${format} successfully`,
        downloadUrl: `/downloads/research_${id}.${format === 'markdown' ? 'md' : format}`
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/research/${id}/export`, { format });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};