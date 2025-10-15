import api from './api';

// Description: Get knowledge categories
// Endpoint: GET /api/knowledge/categories
// Request: {}
// Response: { categories: Array<{ id: string, name: string, articleCount: number }> }
export const getKnowledgeCategories = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        categories: [
          {
            _id: "1",
            name: "Design Principles",
            articleCount: 15
          },
          {
            _id: "2",
            name: "Development Best Practices",
            articleCount: 23
          },
          {
            _id: "3",
            name: "Research Methodologies",
            articleCount: 10
          },
          {
            _id: "4",
            name: "Industry Trends",
            articleCount: 18
          },
          {
            _id: "5",
            name: "Tools and Technologies",
            articleCount: 27
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/knowledge/categories');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get articles by category
// Endpoint: GET /api/knowledge/categories/:id/articles
// Request: {}
// Response: { articles: Array<{ id: string, title: string, summary: string, author: string, datePublished: string, readTime: number }> }
export const getArticlesByCategory = (categoryId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        articles: [
          {
            _id: "a1",
            title: "The Principles of User-Centered Design",
            summary: "An overview of key principles that put users at the center of the design process",
            author: "DesignMaster",
            datePublished: "2023-08-15T00:00:00Z",
            readTime: 8
          },
          {
            _id: "a2",
            title: "Color Theory in Digital Products",
            summary: "How to effectively use color theory to create engaging and accessible digital products",
            author: "ContentCrafter",
            datePublished: "2023-08-22T00:00:00Z",
            readTime: 12
          },
          {
            _id: "a3",
            title: "Typography Best Practices for Web",
            summary: "Guidelines for selecting and implementing typography in web design",
            author: "DesignMaster",
            datePublished: "2023-09-05T00:00:00Z",
            readTime: 10
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/knowledge/categories/${categoryId}/articles`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get article by ID
// Endpoint: GET /api/knowledge/articles/:id
// Request: {}
// Response: { article: { id: string, title: string, content: string, author: string, datePublished: string, lastUpdated: string, readTime: number, tags: string[], relatedArticles: Array<{ id: string, title: string }> } }
export const getArticleById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        article: {
          _id: "a1",
          title: "The Principles of User-Centered Design",
          content: `
# The Principles of User-Centered Design

User-centered design (UCD) is a design philosophy and process in which the needs, wants, and limitations of end users are given extensive attention at each stage of the design process.

## Key Principles

### 1. Early Focus on Users and Tasks

Understanding who will use the system and what they will use it for is essential. This involves:
- User research
- Creating user personas
- Defining use cases and scenarios

### 2. Empirical Measurement

Observing and measuring user behavior when interacting with prototypes and the final product:
- Usability testing
- A/B testing
- Analytics tracking

### 3. Iterative Design

Design is refined based on user feedback through multiple iterations:
- Prototyping
- Testing
- Refining
- Repeat

## Benefits of User-Centered Design

- Increased user satisfaction and adoption
- Reduced development costs by identifying issues early
- Improved accessibility and inclusivity
- Higher conversion rates and user retention

## Implementation Process

1. **Research**: Understand user needs, behaviors, and pain points
2. **Analysis**: Synthesize research findings into actionable insights
3. **Design**: Create solutions based on research insights
4. **Evaluation**: Test designs with real users
5. **Implementation**: Develop the final product
6. **Deployment**: Release and monitor performance

## Conclusion

User-centered design is not just a methodology but a mindset that puts users at the heart of the design process. By focusing on users' needs and continuously validating design decisions with them, we create products that are more intuitive, effective, and enjoyable to use.
          `,
          author: "DesignMaster",
          datePublished: "2023-08-15T00:00:00Z",
          lastUpdated: "2023-08-17T00:00:00Z",
          readTime: 8,
          tags: ["design", "UX", "methodology", "user research"],
          relatedArticles: [
            {
              _id: "a2",
              title: "Color Theory in Digital Products"
            },
            {
              _id: "a4",
              title: "Conducting Effective User Research"
            },
            {
              _id: "a7",
              title: "Accessibility in Design Systems"
            }
          ]
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/knowledge/articles/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new article
// Endpoint: POST /api/knowledge/articles
// Request: { title: string, content: string, categoryId: string, tags: string[] }
// Response: { success: boolean, message: string, articleId: string }
export const createArticle = (data: {
  title: string;
  content: string;
  categoryId: string;
  tags: string[]
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Article created successfully",
        articleId: "article_" + Math.random().toString(36).substr(2, 9)
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/knowledge/articles', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get trending topics
// Endpoint: GET /api/knowledge/trending
// Request: {}
// Response: { topics: Array<{ name: string, growth: number, articles: number }> }
export const getTrendingTopics = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        topics: [
          {
            name: "AI in Design",
            growth: 85,
            articles: 12
          },
          {
            name: "Microservices Architecture",
            growth: 62,
            articles: 8
          },
          {
            name: "Design Systems",
            growth: 45,
            articles: 15
          },
          {
            name: "Web Accessibility",
            growth: 38,
            articles: 10
          },
          {
            name: "Serverless Computing",
            growth: 30,
            articles: 7
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/knowledge/trending');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};