import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Download, Clock, Target, Search, Filter } from "lucide-react"
import { useToast } from "@/hooks/useToast"
import { getMeditationPresets, type MeditationPreset } from "@/api/meditation"

export function MeditationPresets() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [presets, setPresets] = useState<MeditationPreset[]>([])
  const [filteredPresets, setFilteredPresets] = useState<MeditationPreset[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [durationFilter, setDurationFilter] = useState<string>('all')
  const [goalFilter, setGoalFilter] = useState<string>('all')

  useEffect(() => {
    loadPresets()
  }, [])

  useEffect(() => {
    filterPresets()
  }, [presets, searchTerm, durationFilter, goalFilter])

  const loadPresets = async () => {
    try {
      console.log('Loading meditation presets...')
      setLoading(true)
      const result = await getMeditationPresets()
      setPresets(result.presets)
    } catch (error) {
      console.error('Error loading presets:', error)
      toast({
        title: "Error",
        description: "Failed to load meditation presets. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const filterPresets = () => {
    let filtered = presets

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(preset =>
        preset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        preset.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Duration filter
    if (durationFilter !== 'all') {
      const duration = parseInt(durationFilter)
      filtered = filtered.filter(preset => preset.duration === duration)
    }

    // Goal filter
    if (goalFilter !== 'all') {
      filtered = filtered.filter(preset => preset.goal === goalFilter)
    }

    setFilteredPresets(filtered)
  }

  const handlePlay = (preset: MeditationPreset) => {
    console.log('Playing preset:', preset._id)
    navigate(`/player/${preset._id}`)
  }

  const handleDownload = (preset: MeditationPreset) => {
    console.log('Downloading preset:', preset._id)
    toast({
      title: "Download Started",
      description: `Downloading "${preset.title}"...`,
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

  const popularPresets = filteredPresets.filter(preset => preset.isPopular)
  const otherPresets = filteredPresets.filter(preset => !preset.isPopular)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Free Meditation Presets</h1>
          <div className="text-muted-foreground">Loading meditations...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Free Meditation Presets</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our collection of professionally crafted meditation sessions, ready to play instantly.
        </p>
      </div>

      {/* Filters */}
      <Card className="glass">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search meditations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={durationFilter} onValueChange={setDurationFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Durations</SelectItem>
                <SelectItem value="5">5 minutes</SelectItem>
                <SelectItem value="10">10 minutes</SelectItem>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="20">20 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
              </SelectContent>
            </Select>
            <Select value={goalFilter} onValueChange={setGoalFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Goal" />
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
          </div>
        </CardContent>
      </Card>

      {/* Popular Meditations */}
      {popularPresets.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            ⭐ Popular Meditations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularPresets.map((preset) => (
              <Card key={preset._id} className="meditation-card group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="text-3xl mb-2">{getGoalIcon(preset.goal)}</div>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      Popular
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {preset.title}
                  </CardTitle>
                  <CardDescription>{preset.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {preset.duration} min
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4" />
                      {getGoalLabel(preset.goal)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handlePlay(preset)}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Play
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDownload(preset)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Other Meditations */}
      {otherPresets.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">All Meditations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPresets.map((preset) => (
              <Card key={preset._id} className="meditation-card group">
                <CardHeader>
                  <div className="text-3xl mb-2">{getGoalIcon(preset.goal)}</div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {preset.title}
                  </CardTitle>
                  <CardDescription>{preset.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {preset.duration} min
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4" />
                      {getGoalLabel(preset.goal)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handlePlay(preset)}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Play
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDownload(preset)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {filteredPresets.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No meditations found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  )
}