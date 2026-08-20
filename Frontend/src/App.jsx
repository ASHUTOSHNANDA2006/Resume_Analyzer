import { RouterProvider } from "react-router"
import { router } from "./app.routes.jsx"
import {AuthProvider} from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/interview/interview.context.jsx"
import Toast from "./components/Toast"
import { SpeedInsights } from '@vercel/speed-insights/react'


function AppContent() {
  return (
    <InterviewProvider>
      <Toast />
      <RouterProvider router={router} />
    </InterviewProvider>
  )
}

function App() {

  return (
    <AuthProvider>
      <AppContent />
      <SpeedInsights />
    </AuthProvider>
  )
}

export default App

