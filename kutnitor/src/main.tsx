import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './contexts/AuthContext.tsx'
import { SnackbarProvider } from './contexts/SnackbarContext.tsx'
import { ArticleProvider } from './contexts/ArticleContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <SnackbarProvider>
        <ArticleProvider>
          <App />
        </ArticleProvider>
      </SnackbarProvider>
    </AuthProvider>
  </StrictMode>,
)
