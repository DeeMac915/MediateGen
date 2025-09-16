import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, Play, Pause, Volume2 } from "lucide-react"
import { useToast } from "@/hooks/useToast"
import { getMeditationGoals, getVoiceOptions, getBackgroundSounds, createCustomMeditation, type MeditationGoal, type VoiceOption, type BackgroundSound, type CreateMeditationRequest } from "@/api/meditation"

type Step = 'goals' | 'duration' | 'voice' | 'background' | 'review' | 'generating'

export function CreateMeditation() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState<Step>('goals')
  const [loading, setLoading] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)

  // Form data
  const [selectedGoal, setSelectedGoal] = useState<string>('')
  const [duration, setDuration] = useState<number[]>([10])
  const [selectedVoice, setSelectedVoice] = useState<string>('')
  const [selectedTone, setSelectedTone] = useState<string>('')
  const [selectedBackground, setSelectedBackground] = useState<string>('')
  const [backgroundVolume, setBackgroundVolume] = useState<number[]>([50])

  // Data
  const [goals, setGoals] = useState<MeditationGoal[]>([])
  const [voices, setVoices] = useState<VoiceOption[]>([])
  const [backgrounds, setBackgrounds] = useState<BackgroundSound[]>([])

  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    try {
      console.log('Loading meditation creation data...')
      const [goalsRes, voicesRes, backgroundsRes] = await Promise.all([
        getMeditationGoals(),
        getVoiceOptions(),
        getBackgroundSounds()
      ])
      
      setGoals(goalsRes.goals)
      setVoices(voicesRes.voices)
      setBackgrounds(backgroundsRes.backgrounds)
    } catch (error) {
      console.error('Error loading data:', error)
      toast({
        title: "Error",
        description: "Failed to load meditation options. Please try again.",
        variant: "destructive"
      })
    }
  }

  const steps = [
    { id: 'goals', title: 'Choose Your Goal', description: 'What would you like to focus on?' },
    { id: 'duration', title: 'Select Duration', description: 'How long would you like to meditate?' },
    { id: 'voice', title: 'Pick Your Voice', description: 'Choose a voice and tone that resonates with you' },
    { id: 'background', title: 'Background Sounds', description: 'Select ambient sounds for your meditation' },
    { id: 'review', title: 'Review & Generate', description: 'Review your choices and create your meditation' }
  ]

  const currentStepIndex = steps.findIndex(step => step.id === currentStep)
  const progressPercentage = ((currentStepIndex + 1) / steps.length) * 100

  const canProceed = () => {
    switch (currentStep) {
      case 'goals': return selectedGoal !== ''
      case 'duration': return duration[0] > 0
      case 'voice': return selectedVoice !== '' && selectedTone !== ''
      case 'background': return selectedBackground !== ''
      case 'review': return true
      default: return false
    }
  }

  const handleNext = () => {
    if (!canProceed()) return

    const stepOrder: Step[] = ['goals', 'duration', 'voice', 'background', 'review']
    const currentIndex = stepOrder.indexOf(currentStep)
    
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1])
    } else if (currentStep === 'review') {
      handleGenerate()
    }
  }

  const handleBack = () => {
    const stepOrder: Step[] = ['goals', 'duration', 'voice', 'background', 'review']
    const currentIndex = stepOrder.indexOf(currentStep)
    
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1])
    } else {
      navigate('/')
    }
  }

  const handleGenerate = async () => {
    try {
      setCurrentStep('generating')
      setLoading(true)
      setGenerationProgress(0)

      const requestData: CreateMeditationRequest = {
        goal: selectedGoal,
        duration: duration[0],
        voice: selectedVoice,
        tone: selectedTone,
        backgroundSound: selectedBackground,
        backgroundVolume: backgroundVolume[0]
      }

      // Simulate progress
      const progressInterval = setInterval(() => {
        setGenerationProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return prev
          }
          return prev + Math.random() * 10
        })
      }, 500)

      const result = await createCustomMeditation(requestData)
      
      clearInterval(progressInterval)
      setGenerationProgress(100)

      setTimeout(() => {
        navigate(`/player/${result.meditation._id}`)
      }, 1000)

    } catch (error) {
      console.error('Error generating meditation:', error)
      toast({
        title: "Generation Failed",
        description: "Failed to create your meditation. Please try again.",
        variant: "destructive"
      })
      setCurrentStep('review')
    } finally {
      setLoading(false)
    }
  }

  const playPreview = (url: string) => {
    console.log('Playing preview:', url)
    // In a real app, this would play the audio preview
    toast({
      title: "Preview",
      description: "Audio preview would play here",
    })
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 'goals':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goals.map((goal) => (
              <Card
                key={goal.id}
                className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
                  selectedGoal === goal.id ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-lg'
                }`}
                onClick={() => setSelectedGoal(goal.id)}
              >
                <CardHeader className="text-center">
                  <div className="text-2xl mb-2">{goal.icon === 'heart' ? '💖' : goal.icon === 'moon' ? '🌙' : goal.icon === 'target' ? '🎯' : goal.icon === 'shield' ? '🛡️' : goal.icon === 'star' ? '⭐' : goal.icon === 'sun' ? '☀️' : goal.icon === 'sunrise' ? '🌅' : '🌇'}</div>
                  <CardTitle className="text-lg">{goal.name}</CardTitle>
                  <CardDescription className="text-sm">{goal.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        )

      case 'duration':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-4">{duration[0]}</div>
              <div className="text-xl text-muted-foreground">minutes</div>
            </div>
            <div className="max-w-md mx-auto">
              <Slider
                value={duration}
                onValueChange={setDuration}
                max={30}
                min={5}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>5 min</span>
                <span>15 min</span>
                <span>30 min</span>
              </div>
            </div>
          </div>
        )

      case 'voice':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {voices.map((voice) => (
                <Card
                  key={voice.id}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedVoice === voice.id ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-lg'
                  }`}
                  onClick={() => {
                    setSelectedVoice(voice.id)
                    setSelectedTone(voice.tone)
                  }}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{voice.name}</CardTitle>
                        <CardDescription>{voice.tone}</CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation()
                          playPreview(voice.previewUrl)
                        }}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )

      case 'background':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {backgrounds.map((bg) => (
                <Card
                  key={bg.id}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedBackground === bg.id ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedBackground(bg.id)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{bg.name}</CardTitle>
                        <CardDescription>{bg.category}</CardDescription>
                      </div>
                      {bg.previewUrl && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation()
                            playPreview(bg.previewUrl)
                          }}
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
            
            {selectedBackground && selectedBackground !== 'silence' && (
              <div className="max-w-md mx-auto space-y-4">
                <div className="flex items-center gap-4">
                  <Volume2 className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <Slider
                      value={backgroundVolume}
                      onValueChange={setBackgroundVolume}
                      max={100}
                      min={0}
                      step={10}
                      className="w-full"
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-12">{backgroundVolume[0]}%</span>
                </div>
              </div>
            )}
          </div>
        )

      case 'review':
        const selectedGoalData = goals.find(g => g.id === selectedGoal)
        const selectedVoiceData = voices.find(v => v.id === selectedVoice)
        const selectedBackgroundData = backgrounds.find(b => b.id === selectedBackground)

        return (
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Your Custom Meditation</CardTitle>
                <CardDescription>Review your selections before generating</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Goal</h4>
                    <Badge variant="secondary">{selectedGoalData?.name}</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Duration</h4>
                    <Badge variant="secondary">{duration[0]} minutes</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Voice</h4>
                    <Badge variant="secondary">{selectedVoiceData?.name} - {selectedVoiceData?.tone}</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Background</h4>
                    <Badge variant="secondary">
                      {selectedBackgroundData?.name}
                      {selectedBackground !== 'silence' && ` (${backgroundVolume[0]}%)`}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'generating':
        return (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">🧘‍♀️</div>
            <h3 className="text-2xl font-semibold">Creating Your Meditation</h3>
            <div className="max-w-md mx-auto space-y-4">
              <Progress value={generationProgress} className="w-full" />
              <div className="text-sm text-muted-foreground">
                {generationProgress < 25 && "Creating your personalized script..."}
                {generationProgress >= 25 && generationProgress < 50 && "Generating voice narration..."}
                {generationProgress >= 50 && generationProgress < 75 && "Mixing background sounds..."}
                {generationProgress >= 75 && generationProgress < 100 && "Finalizing your meditation..."}
                {generationProgress >= 100 && "Complete! Redirecting..."}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (currentStep === 'generating') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="w-full max-w-lg glass">
          <CardContent className="p-8">
            {renderStepContent()}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Create Your Meditation</h1>
        <Progress value={progressPercentage} className="max-w-md mx-auto" />
        <div className="text-sm text-muted-foreground">
          Step {currentStepIndex + 1} of {steps.length}: {steps[currentStepIndex]?.title}
        </div>
      </div>

      {/* Step Content */}
      <Card className="max-w-4xl mx-auto glass">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{steps[currentStepIndex]?.title}</CardTitle>
          <CardDescription className="text-lg">{steps[currentStepIndex]?.description}</CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between max-w-4xl mx-auto">
        <Button variant="outline" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!canProceed() || loading}
          className="bg-primary hover:bg-primary/90"
        >
          {currentStep === 'review' ? 'Generate Meditation' : 'Next'}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}