import { useState, useEffect, useRef } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, SkipBack, SkipForward, Volume2, Download, Share, ArrowLeft, Mail, MessageSquare } from "lucide-react"
import { useToast } from "@/hooks/useToast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface MeditationData {
  _id: string
  title: string
  goal: string
  duration: number
  voice: string
  backgroundSound: string
  audioUrl: string
  createdAt: string
}

export function MeditationPlayer() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toast } = useToast()
  const audioRef = useRef<HTMLAudioElement>(null)

  const [meditation, setMeditation] = useState<MeditationData | null>(null)
  const [loading, setLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState([75])
  const [shareEmail, setShareEmail] = useState('')
  const [sharePhone, setSharePhone] = useState('')

  useEffect(() => {
    if (id) {
      loadMeditation(id)
    }
  }, [id])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      toast({
        title: "Meditation Complete! 🎉",
        description: "Take a moment to notice how you feel.",
      })
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [meditation])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0] / 100
    }
  }, [volume])

  const loadMeditation = async (meditationId: string) => {
    try {
      console.log('Loading meditation:', meditationId)
      setLoading(true)

      // Mock meditation data - in real app this would be an API call
      const mockMeditation: MeditationData = {
        _id: meditationId,
        title: 'Your Custom Meditation',
        goal: 'stress-relief',
        duration: 10,
        voice: 'sarah-calm',
        backgroundSound: 'rain',
        audioUrl: '/audio/sample-meditation.mp3', // This would be the actual generated audio
        createdAt: new Date().toISOString()
      }

      setMeditation(mockMeditation)
    } catch (error) {
      console.error('Error loading meditation:', error)
      toast({
        title: "Error",
        description: "Failed to load meditation. Please try again.",
        variant: "destructive"
      })
      navigate('/library')
    } finally {
      setLoading(false)
    }
  }

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(error => {
        console.error('Error playing audio:', error)
        toast({
          title: "Playback Error",
          description: "Unable to play audio. Please check your connection.",
          variant: "destructive"
        })
      })
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = (value[0] / 100) * duration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const skipBackward = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = Math.max(0, audio.currentTime - 15)
  }

  const skipForward = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = Math.min(duration, audio.currentTime + 15)
  }

  const handleDownload = () => {
    if (!meditation) return

    console.log('Downloading meditation:', meditation._id)
    toast({
      title: "Download Started",
      description: `Downloading "${meditation.title}"...`,
    })
  }

  const handleEmailShare = () => {
    if (!shareEmail || !meditation) return

    console.log('Sharing meditation via email to:', shareEmail)
    toast({
      title: "Email Sent",
      description: `Meditation shared with ${shareEmail}`,
    })
    setShareEmail('')
  }

  const handleSMSShare = () => {
    if (!sharePhone || !meditation) return

    console.log('Sharing meditation via SMS to:', sharePhone)
    toast({
      title: "SMS Sent",
      description: `Meditation shared with ${sharePhone}`,
    })
    setSharePhone('')
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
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

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Loading Meditation...</h1>
          <div className="text-muted-foreground">Preparing your meditation experience</div>
        </div>
      </div>
    )
  }

  if (!meditation) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😔</div>
        <h3 className="text-xl font-semibold mb-2">Meditation not found</h3>
        <p className="text-muted-foreground mb-6">
          The meditation you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={() => navigate('/library')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Library
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate('/library')}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Now Playing</h1>
          <p className="text-muted-foreground">Your meditation experience</p>
        </div>
      </div>

      {/* Player */}
      <div className="max-w-2xl mx-auto">
        <Card className="glass">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">{getGoalIcon(meditation.goal)}</div>
            <CardTitle className="text-2xl">{meditation.title}</CardTitle>
            <CardDescription className="text-lg">
              {getGoalLabel(meditation.goal)} • {meditation.duration} minutes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Audio Element */}
            <audio
              ref={audioRef}
              src={meditation.audioUrl}
              preload="metadata"
            />

            {/* Progress Bar */}
            <div className="space-y-2">
              <Slider
                value={[duration > 0 ? (currentTime / duration) * 100 : 0]}
                onValueChange={handleSeek}
                max={100}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={skipBackward}
                disabled={!meditation}
              >
                <SkipBack className="h-4 w-4" />
              </Button>

              <Button
                size="lg"
                onClick={togglePlayPause}
                disabled={!meditation}
                className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90"
              >
                {isPlaying ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6 ml-1" />
                )}
              </Button>

              <Button
                variant="outline"
                size="icon"
                onClick={skipForward}
                disabled={!meditation}
              >
                <SkipForward className="h-4 w-4" />
              </Button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-4">
              <Volume2 className="h-5 w-5 text-muted-foreground" />
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                className="flex-1"
              />
              <span className="text-sm text-muted-foreground w-12">{volume[0]}%</span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                onClick={handleDownload}
                variant="outline"
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex-1">
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass">
                  <DialogHeader>
                    <DialogTitle>Share Meditation</DialogTitle>
                    <DialogDescription>
                      Send this meditation to yourself or others
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="flex gap-2">
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter email address"
                          value={shareEmail}
                          onChange={(e) => setShareEmail(e.target.value)}
                        />
                        <Button onClick={handleEmailShare} disabled={!shareEmail}>
                          <Mail className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="flex gap-2">
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter phone number"
                          value={sharePhone}
                          onChange={(e) => setSharePhone(e.target.value)}
                        />
                        <Button onClick={handleSMSShare} disabled={!sharePhone}>
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Meditation Info */}
      <div className="max-w-2xl mx-auto">
        <Card className="glass">
          <CardHeader>
            <CardTitle>About This Meditation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium text-muted-foreground">Goal</div>
                <div>{getGoalLabel(meditation.goal)}</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Duration</div>
                <div>{meditation.duration} minutes</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Voice</div>
                <div className="capitalize">{meditation.voice.replace('-', ' ')}</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Background</div>
                <div className="capitalize">{meditation.backgroundSound.replace('-', ' ')}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Another */}
      <div className="text-center">
        <Button
          onClick={() => navigate('/create')}
          variant="outline"
          className="bg-primary/10 hover:bg-primary/20"
        >
          Create Another Meditation
        </Button>
      </div>
    </div>
  )
}