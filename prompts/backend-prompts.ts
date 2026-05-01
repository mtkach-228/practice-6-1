export const BackendPrompts = {
  // 1. Generation: Express.js route (Role-based)
  generateRoute: (entity: string, fields: string[]) => `
    Act as an expert Node.js developer. 
    Create an Express.js router for "${entity}" with the following fields: ${fields.join(', ')}.
    Include Joi validation middleware and error handling.
  `,

  // 2. Generation: Prisma schema (Zero-shot)
  generatePrismaSchema: (modelName: string, attributes: string) => `
    Generate a Prisma model named "${modelName}" with these attributes: ${attributes}.
    Use PostgreSQL as the provider.
  `,

  // 3. Code Review: Security audit (Role-based)
  securityReview: (code: string) => `
    Act as a Senior Security Engineer. 
    Perform a security audit on the following middleware code:
    ---
    ${code}
    ---
    Identify vulnerabilities like SQL injection, XSS, or broken access control.
  `,

  // 4. Testing: Unit tests (Few-shot)
  generateUnitTests: (className: string, methods: string[]) => `
    Generate Jest unit tests for the class "${className}".
    
    Example:
    Input: UserService, methods: [createUser]
    Output: describe('UserService', () => { it('should create a user', ... ) });

    Input: ${className}, methods: ${methods.join(', ')}
    Output:
  `,

  // 5. Documentation: Explaining code (CoT - Chain of Thought)
  explainCode: (code: string) => `
    Explain the following code step-by-step:
    ---
    ${code}
    ---
    Think logically:
    1. What is the main purpose?
    2. How do the data flows work?
    3. What are the dependencies?
  `,

  // 6. Transformation: SQL to Prisma (Zero-shot)
  sqlToPrisma: (sql: string) => `Convert this SQL query to a Prisma Client query: ${sql}`,

  // 7. DevOps: Dockerfile (Role-based)
  generateDockerfile: (appType: string) => `
    Act as a DevOps Engineer. 
    Create a production-ready multi-stage Dockerfile for a ${appType} application using Node.js 20-alpine.
  `,

  // 8. API: OpenAPI spec (Zero-shot)
  generateOpenAPI: (routes: string) => `Generate an OpenAPI 3.0 specification for these routes: ${routes}`,

  // 9. Debugging: Compile error (Zero-shot)
  debugError: (error: string) => `Analyze and fix this TypeScript compile error: ${error}`,

  // 10. Refactoring: Code smells (Role-based)
  identifyCodeSmells: (code: string) => `
    Act as a Senior Architect. 
    Identify code smells in this snippet and suggest refactoring:
    ---
    ${code}
    ---
  `
};