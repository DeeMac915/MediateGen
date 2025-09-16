import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Layout } from "./components/Layout"
import { BlankPage } from "./pages/BlankPage"
import { Home } from "./pages/Home"
import { CreateMeditation } from "./pages/CreateMeditation"
import { MeditationPresets } from "./pages/MeditationPresets"
import { BreathingExercises } from "./pages/BreathingExercises"
import { VisualAffirmations } from "./pages/VisualAffirmations"
import { MeditationLibrary } from "./pages/MeditationLibrary"
import { MeditationPlayer } from "./pages/MeditationPlayer"

function App() {
  return (
  <AuthProvider>
    <ThemeProvider defaultTheme="light" storageKey="ui-theme">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Home />} />
            <Route path="create" element={<CreateMeditation />} />
            <Route path="presets" element={<MeditationPresets />} />
            <Route path="breathing" element={<BreathingExercises />} />
            <Route path="affirmations" element={<VisualAffirmations />} />
            <Route path="library" element={<MeditationLibrary />} />
            <Route path="player/:id" element={<MeditationPlayer />} />
          </Route>
          <Route path="*" element={<BlankPage />} />
        </Routes>
      </Router>
      <Toaster />
    </ThemeProvider>
  </AuthProvider>
  )
}

export default App