import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ChevronLeft, ChevronRight, Shuffle, Star } from "lucide-react"
import { useToast } from "@/hooks/useToast"
import { getAffirmationCategories, getAffirmations, toggleAffirmationFavorite, getDailyAffirmation, type Affirmation, type AffirmationCategory } from "@/api/affirmations"

export function VisualAffirmations() {
  const { toast } = useToast()
  const [categories, setCategories] = useState<AffirmationCategory[]>([])
  const [affirmations, setAffirmations] = useState<Affirmation[]>([])
  const [currentAffirmation, setCurrentAffirmation] = useState<Affirmation | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [dailyAffirmation, setDailyAffirmation] = useState<Affirmation | null>(null)
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'categories' | 'viewer'>('categories')

  useEffect(() => {
    loadInitialData()
  }, [])

  useEffect(() => {
    if (selectedCategory && viewMode === 'viewer') {
      loadAffirmations(selectedCategory === 'all' ? undefined : selectedCategory)
    }
  }, [selectedCategory, viewMode])

  useEffect(() => {
    if (affirmations.length > 0) {
      setCurrentAffirmation(affirmations[currentIndex])
    }
  }, [affirmations, currentIndex])

  const loadInitialData = async () => {
    try {
      console.log('Loading affirmations data...')
      setLoading(true)
      const [categoriesRes, dailyRes] = await Promise.all([
        getAffirmationCategories(),
        getDailyAffirmation()
      ])

      setCategories(categoriesRes.categories)
      setDailyAffirmation(dailyRes.affirmation)
    } catch (error) {
      console.error('Error loading data:', error)
      toast({
        title: "Error",
        description: "Failed to load affirmations. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const loadAffirmations = async (category?: string) => {
    try {
      console.log('Loading affirmations for category:', category)
      const result = await getAffirmations(category)
      setAffirmations(result.affirmations)
      setCurrentIndex(0)
    } catch (error) {
      console.error('Error loading affirmations:', error)
      toast({
        title: "Error",
        description: "Failed to load affirmations. Please try again.",
        variant: "destructive"
      })
    }
  }

  const handleCategorySelect = (categoryId: string) => {
    console.log('Selected category:', categoryId)
    setSelectedCategory(categoryId)
    setViewMode('viewer')
  }

  const handleNext = () => {
    if (affirmations.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % affirmations.length)
    }
  }

  const handlePrevious = () => {
    if (affirmations.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + affirmations.length) % affirmations.length)
    }
  }

  const handleShuffle = () => {
    if (affirmations.length > 0) {
      const randomIndex = Math.floor(Math.random() * affirmations.length)
      setCurrentIndex(randomIndex)
    }
  }

  const handleToggleFavorite = async () => {
    if (!currentAffirmation) return

    try {
      console.log('Toggling favorite for affirmation:', currentAffirmation._id)
      const newFavoriteStatus = !currentAffirmation.isFavorite

      await toggleAffirmationFavorite(currentAffirmation._id, newFavoriteStatus)

      // Update local state
      setCurrentAffirmation(prev => prev ? { ...prev, isFavorite: newFavoriteStatus } : null)
      setAffirmations(prev => prev.map(aff =>
        aff._id === currentAffirmation._id
          ? { ...aff, isFavorite: newFavoriteStatus }
          : aff
      ))

      toast({
        title: newFavoriteStatus ? "Added to Favorites" : "Removed from Favorites",
        description: newFavoriteStatus ? "This affirmation has been saved to your favorites." : "This affirmation has been removed from your favorites.",
      })
    } catch (error) {
      console.error('Error toggling favorite:', error)
      toast({
        title: "Error",
        description: "Failed to update favorite status. Please try again.",
        variant: "destructive"
      })
    }
  }

  const getCategoryIcon = (categoryId: string) => {
    const icons: Record<string, string> = {
      'self-love': '💖',
      'confidence': '💪',
      'peace': '☮️',
      'gratitude': '🙏',
      'strength': '🦁'
    }
    return icons[categoryId] || '✨'
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Visual Affirmations</h1>
          <div className="text-muted-foreground">Loading affirmations...</div>
        </div>
      </div>
    )
  }

  if (viewMode === 'categories') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Visual Affirmations</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover inspiring quotes and positive affirmations to uplift your spirit and transform your mindset.
          </p>
        </div>

        {/* Daily Affirmation */}
        {dailyAffirmation && (
          <Card className="glass max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="text-3xl mb-2">🌟</div>
              <CardTitle className="text-xl">Today's Affirmation</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <blockquote className="text-lg italic text-foreground mb-4">
                "{dailyAffirmation.text}"
              </blockquote>
              <Button
                onClick={() => handleCategorySelect('all')}
                className="bg-primary hover:bg-primary/90"
              >
                Explore More Affirmations
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Categories */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-center">Choose a Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card
              className="meditation-card cursor-pointer group"
              onClick={() => handleCategorySelect('all')}
            >
              <CardHeader className="text-center">
                <div className="text-4xl mb-2">✨</div>
                <CardTitle className="text-xl">All Affirmations</CardTitle>
                <CardDescription>Explore our complete collection</CardDescription>
              </CardHeader>
            </Card>

            {categories.map((category) => (
              <Card
                key={category.id}
                className="meditation-card cursor-pointer group"
                onClick={() => handleCategorySelect(category.id)}
              >
                <CardHeader className="text-center">
                  <div className="text-4xl mb-2">{getCategoryIcon(category.id)}</div>
                  <CardTitle className="text-xl">{category.name}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setViewMode('categories')}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Categories
        </Button>
        <div className="text-sm text-muted-foreground">
          {currentIndex + 1} of {affirmations.length}
        </div>
      </div>

      {/* Affirmation Viewer */}
      {currentAffirmation && (
        <div className="max-w-4xl mx-auto">
          <Card className="glass min-h-[60vh] flex flex-col justify-center relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 warm-gradient opacity-30" />
            
            <CardContent className="relative z-10 p-12 text-center space-y-8">
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed text-foreground">
                "{currentAffirmation.text}"
              </blockquote>
              
              <div className="flex items-center justify-center gap-4">
                <Badge variant="secondary" className="text-sm">
                  {categories.find(c => c.id === currentAffirmation.category)?.name || currentAffirmation.category}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleToggleFavorite}
                  className={currentAffirmation.isFavorite ? 'text-red-500' : 'text-muted-foreground'}
                >
                  <Heart className={`h-5 w-5 ${currentAffirmation.isFavorite ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrevious}
          disabled={affirmations.length <= 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <Button
          variant="outline"
          onClick={handleShuffle}
          disabled={affirmations.length <= 1}
        >
          <Shuffle className="h-4 w-4 mr-2" />
          Random
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          disabled={affirmations.length <= 1}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Instructions */}
      <Card className="max-w-2xl mx-auto glass">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">
            Take a moment to breathe deeply and let these words resonate within you. 
            Click the heart to save your favorites, or use the arrows to explore more affirmations.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}