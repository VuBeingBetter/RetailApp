import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
// import App from './App'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Tùy chọn: không tự refetch khi chuyển tab trình duyệt
      retry: 1, // Số lần thử lại nếu API bị lỗi
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App/> */}
    <QueryClientProvider client={queryClient}>
      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
            borderRadius: '8px',
            fontSize: '14px',
          },
          success: {
            style: {
              background: '#10B981', 
            },
          },
          error: {
            style: {
              background: '#EF4444',
            },
          },
        }}
      />
      <AppRoutes />
    </QueryClientProvider>
  </StrictMode>,
)
