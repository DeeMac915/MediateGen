import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, RotateCcw, Info } from "lucide-react"
import { useToast } from "@/hooks/useToast"
import { getBreathingPatterns, type BreathingPattern } from "@/api/breathing"

type Phase = 'inhale' | 'hold' | 'exhale' | 'holdEmpty'

export function BreathingExercises() {
  const { toast } = useToast()
  const [patterns, setPatterns] = useState<BreathingPattern[]>([])
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [currentPhase, setCurrentPhase] = useState<Phase>('inhale')
  const [currentCycle, setCurrentCycle] = useState(0)
  const [phaseProgress, setPhaseProgress] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    loadPatterns()
  }, [])

  useEffect(() => {
    if (isActive && selectedPattern) {
      startBreathingCycle()
    } else {
      stopBreathingCycle()
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isActive, selectedPattern])

  const loadPatterns = async () => {
    try {
      console.log('Loading breathing patterns...')
      const result = await getBreathingPatterns()
      setPatterns(result.patterns)
    } catch (error) {
      console.error('Error loading patterns:', error)
      toast({
        title: "Error",
        description: "Failed to load breathing patterns. Please try again.",
        variant: "destructive"
      })
    }
  }

  const startBreathingCycle = () => {
    if (!selectedPattern) return

    const phases: Phase[] = selectedPattern.holdEmpty 
      ? ['inhale', 'hold', 'exhale', 'holdEmpty']
      : ['inhale', 'hold', 'exhale']

    let phaseIndex = 0
    let progress = 0
    const currentPhaseDuration = getPhaseDuration(phases[phaseIndex])

    setCurrentPhase(phases[phaseIndex])
    setPhaseProgress(0)
    setTimeRemaining(currentPhaseDuration)

    intervalRef.current = setInterval(() => {
      progress += 0.1
      const currentPhaseDuration = getPhaseDuration(phases[phaseIndex])
      const progressPercent = (progress / currentPhaseDuration) * 100

      setPhaseProgress(progressPercent)
      setTimeRemaining(Math.ceil(currentPhaseDuration - progress))

      if (progress >= currentPhaseDuration) {
        progress = 0
        phaseIndex = (phaseIndex + 1) % phases.length

        if (phaseIndex === 0) {
          setCurrentCycle(prev => {
            const newCycle = prev + 1
            if (newCycle >= selectedPattern.cycles) {
              setIsActive(false)
              toast({
                title: "Session Complete! 🎉",
                description: `You've completed ${selectedPattern.cycles} cycles of ${selectedPattern.name}`,
              })
              return 0
            }
            return newCycle
          })
        }

        setCurrentPhase(phases[phaseIndex])
        setPhaseProgress(0)
      }
    }, 100)
  }

  const stopBreathingCycle = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const getPhaseDuration = (phase: Phase): number => {
    if (!selectedPattern) return 0
    switch (phase) {
      case 'inhale': return selectedPattern.inhale
      case 'hold': return selectedPattern.hold
      case 'exhale': return selectedPattern.exhale
      case 'holdEmpty': return selectedPattern.holdEmpty || 0
      default: return 0
    }
  }

  const handleStart = (pattern: BreathingPattern) => {
    console.log('Starting breathing exercise:', pattern.name)
    setSelectedPattern(pattern)
    setCurrentCycle(0)
    setCurrentPhase('inhale')
    setPhaseProgress(0)
    setIsActive(true)
  }

  const handlePause = () => {
    console.log('Pausing breathing exercise')
    setIsActive(false)
  }

  const handleResume = () => {
    console.log('Resuming breathing exercise')
    setIsActive(true)
  }

  const handleReset = () => {
    console.log('Resetting breathing exercise')
    setIsActive(false)
    setCurrentCycle(0)
    setCurrentPhase('inhale')
    setPhaseProgress(0)
    setTimeRemaining(0)
  }

  const getPhaseInstruction = () => {
    switch (currentPhase) {
      case 'inhale': return 'Breathe In'
      case 'hold': return 'Hold'
      case 'exhale': return 'Breathe Out'
      case 'holdEmpty': return 'Hold Empty'
      default: return 'Breathe'
    }
  }

  const getPhaseColor = () => {
    switch (currentPhase) {
      case 'inhale': return 'text-blue-600'
      case 'hold': return 'text-yellow-600'
      case 'exhale': return 'text-green-600'
      case 'holdEmpty': return 'text-purple-600'
      default: return 'text-gray-600'
    }
  }

  const getCircleScale = () => {
    if (currentPhase === 'inhale') {
      return 0.5 + (phaseProgress / 100) * 0.5
    } else if (currentPhase === 'exhale') {
      return 1 - (phaseProgress / 100) * 0.5
    }
    return currentPhase === 'hold' ? 1 : 0.5
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Breathing Exercises</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Practice guided breathing techniques to reduce stress, improve focus, and find inner calm.
        </p>
      </div>

      {!selectedPattern ? (
        /* Pattern Selection */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patterns.map((pattern) => (
            <Card key={pattern.id} className="meditation-card group">
              <CardHeader>
                <div className="text-3xl mb-2">🫁</div>
                <CardTitle className="text-xl">{pattern.name}</CardTitle>
                <CardDescription>{pattern.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="text-sm font-medium">Pattern:</div>
                  <div className="text-sm text-muted-foreground">
                    Inhale {pattern.inhale}s
                    {pattern.hold > 0 && ` → Hold ${pattern.hold}s`}
                    → Exhale {pattern.exhale}s
                    {pattern.holdEmpty && ` → Hold ${pattern.holdEmpty}s`}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Benefits:</div>
                  <div className="flex flex-wrap gap-1">
                    {pattern.benefits.map((benefit, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button
                  onClick={() => handleStart(pattern)}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Exercise
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* Active Exercise */
        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="glass">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{selectedPattern.name}</CardTitle>
              <CardDescription>
                Cycle {currentCycle + 1} of {selectedPattern.cycles}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Breathing Circle */}
              <div className="flex justify-center">
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full border-4 border-primary/20 transition-all duration-300 ease-in-out"
                    style={{
                      transform: `scale(${getCircleScale()})`,
                      borderColor: currentPhase === 'inhale' ? '#3b82f6' : 
                                  currentPhase === 'exhale' ? '#10b981' : 
                                  currentPhase === 'hold' ? '#f59e0b' : '#8b5cf6'
                    }}
                  />
                  <div className="text-center z-10">
                    <div className={`text-2xl font-bold ${getPhaseColor()}`}>
                      {getPhaseInstruction()}
                    </div>
                    <div className="text-4xl font-bold text-muted-foreground mt-2">
                      {timeRemaining}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Phase Progress</span>
                  <span>{Math.round(phaseProgress)}%</span>
                </div>
                <Progress value={phaseProgress} className="h-2" />
              </div>

              {/* Controls */}
              <div className="flex justify-center gap-4">
                {!isActive ? (
                  <Button onClick={handleResume} className="bg-primary hover:bg-primary/90">
                    <Play className="h-4 w-4 mr-2" />
                    Resume
                  </Button>
                ) : (
                  <Button onClick={handlePause} variant="outline">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                )}
                <Button onClick={handleReset} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button onClick={() => setSelectedPattern(null)} variant="outline">
                  Change Pattern
                </Button>
              </div>

              {/* Instructions */}
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-primary mt-0.5" />
                    <div className="space-y-2">
                      <div className="font-medium">Instructions:</div>
                      <div className="text-sm text-muted-foreground">
                        Follow the expanding and contracting circle. Breathe in as it grows, 
                        hold when it's steady, and breathe out as it shrinks. Focus on the 
                        rhythm and let your body relax with each breath.
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}