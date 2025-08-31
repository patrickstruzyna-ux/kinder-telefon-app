import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Phone, PhoneOff, Mic, MicOff, Volume2 } from 'lucide-react'
import phoneCharacter from './assets/phone_character.png'
import './App.css'

function App() {
  const [isCallActive, setIsCallActive] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [isCharacterTalking, setIsCharacterTalking] = useState(false)
  
  const recognitionRef = useRef(null)
  const synthRef = useRef(null)

  useEffect(() => {
    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'de-DE'
      
      recognitionRef.current.onresult = (event) => {
        const speechResult = event.results[0][0].transcript
        setTranscript(speechResult)
        setIsListening(false)
        handleAIResponse(speechResult)
      }
      
      recognitionRef.current.onerror = () => {
        setIsListening(false)
      }
      
      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }

    // Initialize Speech Synthesis
    synthRef.current = window.speechSynthesis
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (synthRef.current) {
        synthRef.current.cancel()
      }
    }
  }, [])

  const startCall = () => {
    setIsCallActive(true)
    speakText("Hallo! Ich bin dein Telefon-Freund! Wie heißt du denn?")
  }

  const endCall = () => {
    setIsCallActive(false)
    setIsListening(false)
    setIsSpeaking(false)
    setTranscript('')
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    if (synthRef.current) {
      synthRef.current.cancel()
    }
  }

  const startListening = () => {
    if (recognitionRef.current && !isListening && !isSpeaking) {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const speakText = (text) => {
    if (synthRef.current) {
      synthRef.current.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'de-DE'
      utterance.rate = 0.9
      utterance.pitch = 1.1
      
      utterance.onstart = () => {
        setIsSpeaking(true)
        setIsCharacterTalking(true)
      }
      
      utterance.onend = () => {
        setIsSpeaking(false)
        setIsCharacterTalking(false)
      }
      
      synthRef.current.speak(utterance)
    }
  }

  const handleAIResponse = async (userInput) => {
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userInput }),
      })
      
      if (response.ok) {
        const data = await response.json()
        setTimeout(() => {
          speakText(data.response)
        }, 1000)
      } else {
        // Fallback wenn API nicht erreichbar ist
        const fallbackResponses = [
          "Das ist ja interessant! Erzähl mir mehr davon!",
          "Wow, das klingt toll! Was machst du denn gerne?",
          "Das ist eine super Idee! Magst du auch Spiele?",
          "Haha, das ist lustig! Hast du heute schon etwas Spannendes erlebt?",
          "Das freut mich! Was ist denn dein Lieblingsspielzeug?"
        ]
        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
        setTimeout(() => {
          speakText(randomResponse)
        }, 1000)
      }
    } catch (error) {
      console.error('Fehler beim Abrufen der AI-Antwort:', error)
      // Fallback bei Netzwerkfehlern
      setTimeout(() => {
        speakText("Das ist interessant! Erzähl mir mehr davon!")
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
        {!isCallActive ? (
          // Start Screen
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-purple-600 mb-4">
              🌟 Mein Telefon-Freund 🌟
            </h1>
            <div className="relative">
              <img 
                src={phoneCharacter} 
                alt="Telefon-Freund" 
                className="w-48 h-48 mx-auto rounded-full shadow-lg"
              />
            </div>
            <p className="text-lg text-gray-600 mb-6">
              Drücke den Button und sprich mit deinem neuen Freund!
            </p>
            <Button 
              onClick={startCall}
              className="bg-green-500 hover:bg-green-600 text-white text-xl py-6 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105"
              size="lg"
            >
              <Phone className="mr-2 h-6 w-6" />
              Anrufen
            </Button>
          </div>
        ) : (
          // Call Screen
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-purple-600">
              📞 Gespräch aktiv
            </h2>
            
            <div className="relative">
              <img 
                src={phoneCharacter} 
                alt="Telefon-Freund" 
                className={`w-48 h-48 mx-auto rounded-full shadow-lg transition-transform duration-300 ${
                  isCharacterTalking ? 'animate-pulse scale-105' : ''
                }`}
              />
              {isCharacterTalking && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm animate-bounce">
                    Ich spreche...
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {transcript && (
                <div className="bg-blue-100 p-3 rounded-lg">
                  <p className="text-sm text-blue-800">Du hast gesagt:</p>
                  <p className="font-medium text-blue-900">"{transcript}"</p>
                </div>
              )}

              <div className="flex justify-center space-x-4">
                <Button
                  onClick={startListening}
                  disabled={isListening || isSpeaking}
                  className={`${
                    isListening 
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                      : 'bg-blue-500 hover:bg-blue-600'
                  } text-white py-4 px-6 rounded-full shadow-lg`}
                >
                  {isListening ? (
                    <>
                      <Mic className="mr-2 h-5 w-5" />
                      Ich höre zu...
                    </>
                  ) : (
                    <>
                      <MicOff className="mr-2 h-5 w-5" />
                      Sprechen
                    </>
                  )}
                </Button>

                <Button
                  onClick={endCall}
                  className="bg-red-500 hover:bg-red-600 text-white py-4 px-6 rounded-full shadow-lg"
                >
                  <PhoneOff className="mr-2 h-5 w-5" />
                  Auflegen
                </Button>
              </div>

              {isSpeaking && (
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <Volume2 className="h-5 w-5 animate-pulse" />
                  <span className="text-sm font-medium">Dein Freund spricht...</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-center text-gray-500 text-sm">
        <p>🎤 Stelle sicher, dass dein Mikrofon aktiviert ist</p>
        <p>🔊 Stelle sicher, dass dein Lautsprecher aktiviert ist</p>
      </div>
    </div>
  )
}

export default App

