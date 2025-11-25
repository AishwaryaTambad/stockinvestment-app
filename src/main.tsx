import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.tsx'
import { FormioProvider } from '@formio/react'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FormioProvider 
    baseUrl="https://your-formio-server.example.com/" 
    projectUrl="https://nvwxdkneowpvwwl.form.io"
  >
    <App />
  </FormioProvider>
    {/* <App /> */}
  </StrictMode>,
)
