import { LogOut, User, Library } from "lucide-react"
import { Button } from "./ui/button"
import { ThemeToggle } from "./ui/theme-toggle"
import { useAuth } from "@/contexts/AuthContext"
import { useNavigate } from "react-router-dom"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"

export function Header() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  
  const handleLogout = () => {
    console.log('User logging out...');
    logout()
    navigate("/login")
  }

  const handleNavigation = (path: string) => {
    console.log('Navigating to:', path);
    navigate(path);
  }

  return (
    <header className="fixed top-0 z-50 w-full glass border-b border-white/20">
      <div className="flex h-16 items-center justify-between px-6">
        <div
          className="flex items-center gap-3 cursor-pointer text-primary hover:text-primary/80 transition-colors"
          onClick={() => handleNavigation("/")}
        >
          <img 
            src="/logo.svg" 
            alt="Meditation AI Logo" 
            className="h-8 w-8 transition-transform hover:scale-105"
          />
          <span className="text-xl font-bold">Meditation AI</span>
        </div>
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => handleNavigation("/library")}
            className="text-muted-foreground hover:text-foreground"
          >
            <Library className="h-4 w-4 mr-2" />
            My Library
          </Button>
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass">
              <DropdownMenuItem onClick={() => handleNavigation("/library")}>
                <Library className="h-4 w-4 mr-2" />
                My Library
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}