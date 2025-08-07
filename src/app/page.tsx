import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Next.js Enterprise App
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          A production-ready Next.js application with enterprise-grade architecture,
          designed for scalability, performance, and maintainability.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/docs">
            <Button variant="outline" size="lg">
              View Documentation
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Enterprise Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>🏗️ Scalable Architecture</CardTitle>
              <CardDescription>
                Modular folder structure with feature-based organization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Clean separation of concerns with components, features, and utilities
                organized for team collaboration and maintainability.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🔐 Authentication & Security</CardTitle>
              <CardDescription>
                NextAuth.js with multiple providers and security middleware
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Secure authentication with JWT tokens, OAuth providers, and
                comprehensive security headers and CSRF protection.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🗃️ State Management</CardTitle>
              <CardDescription>
                Redux Toolkit with proper TypeScript integration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Centralized state management with slices, async actions, and
                type-safe hooks for predictable state updates.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🎨 UI Components</CardTitle>
              <CardDescription>
                Reusable components with Tailwind CSS and Radix UI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Modern, accessible UI components built with Tailwind CSS and
                Radix UI primitives for consistent design.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>✅ Testing & Quality</CardTitle>
              <CardDescription>
                Comprehensive testing with Vitest and quality tools
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Unit tests, integration tests, and code quality tools including
                ESLint, Prettier, and Husky for pre-commit hooks.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🚀 CI/CD Ready</CardTitle>
              <CardDescription>
                GitHub Actions workflow for automated deployment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Automated testing, building, and deployment pipeline with
                security scanning and environment-based deployments.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center">
            {[
              'Next.js 15',
              'TypeScript',
              'Tailwind CSS',
              'Redux Toolkit',
              'Prisma',
              'NextAuth.js',
              'Zod',
              'Vitest',
              'ESLint',
              'Prettier',
              'Husky',
              'GitHub Actions',
            ].map((tech) => (
              <div
                key={tech}
                className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm"
              >
                <span className="text-sm font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20">
        <h2 className="text-3xl font-bold mb-6">Ready to Build?</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Start building your next enterprise application with this proven architecture.
        </p>
        <Link href="/dashboard">
          <Button size="lg">Explore Dashboard</Button>
        </Link>
      </section>
    </div>
  );
}
