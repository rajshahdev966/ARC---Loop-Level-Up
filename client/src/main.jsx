import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes.jsx'
import { ToastContainer } from 'react-toastify'
import store from './app/store/store.jsx'
import { Provider } from 'react-redux'
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from '@vercel/speed-insights/react'

createRoot(document.getElementById('root')).render(
        <Provider store={store}>
            <Analytics />
            <SpeedInsights />
            <AppRoutes/>
            <ToastContainer/>
        </Provider>

)
