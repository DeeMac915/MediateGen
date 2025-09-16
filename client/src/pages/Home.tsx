import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Heart, Wind, Eye, Library, Plus } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

export function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const handleNavigation = (path: string) => {
    console.log('Navigating to:', path);
    navigate(path);
  }

  const actionCards = [
    {
      title: "Create Custom Meditation",
      description: "Design a personalized meditation experience tailored to your needs",
      icon: <Plus className="h-8 w-8" />,
      path: "/create",
      primary: true,
      gradient: "from-primary/20 to-accent/20"
    },
    {
      title: "Browse Free Presets",
      description: "Explore our collection of ready-made meditation sessions",
      icon: <Library className="h-8 w-8" />,
      path: "/presets",
      primary: false,
      gradient: "from-secondary/20 to-muted/20"
    },
    {
      title: "Breathing Exercises",
      description: "Practice guided breathing techniques for instant calm",
      icon: <Wind className="h-8 w-8" />,
      path: "/breathing",
      primary: false,
      gradient: "from-blue-100/50 to-cyan-100/50"
    },
    {
      title: "Visual Affirmations",
      description: "Discover inspiring quotes and positive affirmations",
      icon: <Eye className="h-8 w-8" />,
      path: "/affirmations",
      primary: false,
      gradient: "from-purple-100/50 to-pink-100/50"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium">
          <Sparkles className="h-4 w-4 text-primary" />
          Welcome to your mindfulness journey
        </div>
        <h1 className="text-4xl font-bold text-foreground">
          Hello, {user?.name || 'Friend'} 👋
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Create personalized guided meditations, practice breathing exercises, and find your inner peace with AI-powered wellness tools.
        </p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {actionCards.map((card, index) => (
          <Card
            key={card.path}
            className={`meditation-card cursor-pointer group ${
              card.primary ? 'md:col-span-2' : ''
            }`}
            onClick={() => handleNavigation(card.path)}
          >
            <CardHeader className="text-center">
              <div className={`mx-auto w-16 h-16 rounded-full bg-gradient-to-br ${card.gradient} flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </div>
              <CardTitle className="text-xl font-semibold">{card.title}</CardTitle>
              <CardDescription className="text-muted-foreground">
                {card.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button
                variant={card.primary ? "default" : "outline"}
                className={`w-full ${card.primary ? 'bg-primary hover:bg-primary/90' : ''}`}
              >
                {card.primary ? "Get Started" : "Explore"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Features Preview */}
      <div className="max-w-4xl mx-auto">
        <Card className="glass">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Why Choose Meditation AI?</CardTitle>
            <CardDescription>
              Experience the power of personalized mindfulness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <Heart className="h-8 w-8 text-primary mx-auto" />
                <h3 className="font-semibold">Personalized</h3>
                <p className="text-sm text-muted-foreground">
                  AI-generated meditations tailored to your specific needs and preferences
                </p>
              </div>
              <div className="text-center space-y-2">
                <Sparkles className="h-8 w-8 text-primary mx-auto" />
                <h3 className="font-semibold">High Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Professional voice synthesis and carefully crafted background sounds
                </p>
              </div>
              <div className="text-center space-y-2">
                <Library className="h-8 w-8 text-primary mx-auto" />
                <h3 className="font-semibold">Your Library</h3>
                <p className="text-sm text-muted-foreground">
                  Save, organize, and access your meditations anytime, anywhere
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}