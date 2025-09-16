import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Download, Clock, Target, Search, Plus, Calendar } from "lucide-react"
import { useToast } from "@/hooks/useToast"
import { getUserMeditationLibrary, type CustomMeditation } from "@/api/meditation"

export function MeditationLibrary() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [meditations, setMeditations] = useState<CustomMeditation[]>([])
  const [filteredMeditations, setFilteredMeditations] = useState<CustomMeditation[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [goalFilter, setGoalFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('newest')

  useEffect(() => {
    loadLibrary()
  }, [])

  useEffect(() => {
    filterAndSortMeditations()
  }, [meditations, searchTerm, goalFilter, sortBy])

  const loadLibrary = async () => {
    try {
      console.log('Loading user meditation library...')
      setLoading(true)
      const result = await getUserMeditationLibrary()
      setMeditations(result.meditations)
    } catch (error) {
      console.error('Error loading library:', error)
      toast({
        title: "Error",
        description: "Failed to load your meditation library. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortMeditations = () => {
    let filtered = meditations

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(meditation =>
        meditation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        meditation.goal.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Goal filter
    if (goalFilter !== 'all') {
      filtered = filtered.filter(meditation => meditation.goal === goalFilter)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case 'duration-asc':
          return a.duration - b.duration
        case 'duration-desc':
          return b.duration - a.duration
        case 'title':
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

    setFilteredMeditations(filtered)
  }

  const handlePlay = (meditation: CustomMeditation) => {
    console.log('Playing meditation:', meditation._id)
    navigate(`/player/${meditation._id}`)
  }

  const handleDownload = (meditation: CustomMeditation) => {
    console.log('Downloading meditation:', meditation._id)
    toast({
      title: "Download Started",
      description: `Downloading "${meditation.title}"...`,
    })
  }

  const getGoalIcon = (goal: string) => {
    const icons: Record<string, string> = {
      'stress-relief': '💆‍♀️',
      'better-sleep': '🌙',
      'focus-concentration': '🎯',
      'anxiety-management': '🛡️',
      'self-confidence': '⭐',
      'gratitude-practice': '🙏',
      'morning-energy': '🌅',
      'evening-winddown': '🌇'
    }
    return icons[goal] || '🧘‍♀️'
  }

  const getGoalLabel = (goal: string) => {
    const labels: Record<string, string> = {
      'stress-relief': 'Stress Relief',
      'better-sleep': 'Better Sleep',
      'focus-concentration': 'Focus & Concentration',
      'anxiety-management': 'Anxiety Management',
      'self-confidence': 'Self-Confidence',
      'gratitude-practice': 'Gratitude Practice',
      'morning-energy': 'Morning Energy',
      'evening-winddown': 'Evening Wind-down'
    }
    return labels[goal] || goal
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">My Meditation Library</h1>
          <div className="text-muted-foreground">Loading your meditations...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Meditation Library</h1>
          <p className="text-muted-foreground">
            {meditations.length} meditation{meditations.length !== 1 ? 's' : ''} in your collection
          </p>
        </div>
        <Button
          onClick={() => navigate('/create')}
          className="bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create New Meditation
        </Button>
      </div>

      {meditations.length === 0 ? (
        /* Empty State */
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🧘‍♀️</div>
          <h3 className="text-xl font-semibold mb-2">Your library is empty</h3>
          <p className="text-muted-foreground mb-6">
            Create your first custom meditation to get started on your mindfulness journey.
          </p>
          <Button
            onClick={() => navigate('/create')}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Meditation
          </Button>
        </div>
      ) : (
        <>
          {/* Filters */}
          <Card className="glass">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search your meditations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={goalFilter} onValueChange={setGoalFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Goals</SelectItem>
                    <SelectItem value="stress-relief">Stress Relief</SelectItem>
                    <SelectItem value="better-sleep">Better Sleep</SelectItem>
                    <SelectItem value="focus-concentration">Focus & Concentration</SelectItem>
                    <SelectItem value="morning-energy">Morning Energy</SelectItem>
                    <SelectItem value="evening-winddown">Evening Wind-down</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="duration-asc">Duration (Short)</SelectItem>
                    <SelectItem value="duration-desc">Duration (Long)</SelectItem>
                    <SelectItem value="title">Title (A-Z)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Meditations Grid */}
          {filteredMeditations.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No meditations found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMeditations.map((meditation) => (
                <Card key={meditation._id} className="meditation-card group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="text-3xl mb-2">{getGoalIcon(meditation.goal)}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(meditation.createdAt)}
                      </div>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {meditation.title}
                    </CardTitle>
                    <CardDescription>
                      Custom meditation for {getGoalLabel(meditation.goal).toLowerCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {meditation.duration} min
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {getGoalLabel(meditation.goal)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handlePlay(meditation)}
                        className="flex-1 bg-primary hover:bg-primary/90"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Play
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDownload(meditation)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}