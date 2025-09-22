import { Suspense } from 'react';
import { LoginForm } from '@/components/auth/LoginForm';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-primary-600">
            <svg
              className="h-8 w-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            SGM Maintenance System
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sistema de Gestión de Tareas de Mantenimiento
          </p>
        </div>
        
        <Suspense fallback={<LoadingSpinner />}>
          <LoginForm />
        </Suspense>
        
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Versión 1.0.0 - Desarrollado para Telecomunicaciones
          </p>
        </div>
      </div>
    </div>
  );
}
