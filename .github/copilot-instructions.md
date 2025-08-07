# GitHub Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is an enterprise-grade Next.js application with production-ready architecture designed for large-scale applications.

## Architecture Principles
- **Modular Design**: Components, utilities, and features are organized in a modular structure
- **Separation of Concerns**: Clear separation between UI components, business logic, and data layers
- **Scalability**: Architecture supports horizontal scaling and team collaboration
- **Performance**: Optimized for performance with proper code splitting and lazy loading
- **Type Safety**: Full TypeScript implementation with strict type checking
- **Testing**: Comprehensive testing strategy with unit, integration, and e2e tests

## Code Style Guidelines
- Use TypeScript for all new files
- Follow functional programming patterns where appropriate
- Implement proper error boundaries and error handling
- Use React Server Components by default, Client Components when needed
- Follow Next.js App Router conventions
- Implement proper SEO and accessibility practices
- Use Tailwind CSS for styling with component-based approach

## Folder Structure Guidelines
- `/src/app` - Next.js App Router pages and layouts
- `/src/components` - Reusable UI components
- `/src/features` - Feature-specific code modules
- `/src/lib` - Shared utilities and configurations
- `/src/hooks` - Custom React hooks
- `/src/store` - State management (Redux Toolkit, Zustand)
- `/src/types` - TypeScript type definitions
- `/src/constants` - Application constants
- `/src/utils` - Utility functions
- `/src/styles` - Global styles and Tailwind configurations

## Best Practices
- Always use proper TypeScript types
- Implement proper loading states and error handling
- Use React.memo() for performance optimization when needed
- Follow atomic design principles for components
- Implement proper authentication and authorization
- Use environment variables for configuration
- Follow security best practices
- Implement proper logging and monitoring
