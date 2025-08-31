import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import * as MediaLibrary from 'expo-media-library';
import { MaterialIcons } from '@expo/vector-icons';

export default function App() {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isCharacterTalking, setIsCharacterTalking] = useState(false);
  
  const recognitionRef = useRef(null);
  const soundRef = useRef(null);

  useEffect(() => {
    // Request permissions when component mounts
    (async () => {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Audio recording permission not granted');
      }
    })();

    return () => {
      if (soundRef.current) {
        soundRef.current.stopAsync();
      }
      Speech.stop();
    };
  }, []);

  const startCall = () => {
    setIsCallActive(true);
    speakText("Hallo! Ich bin dein Telefon-Freund! Wie heißt du denn?");
  };

  const endCall = () => {
    setIsCallActive(false);
    setIsListening(false);
    setIsSpeaking(false);
    setTranscript('');
    Speech.stop();
  };

  const startListening = async () => {
    if (!isListening && !isSpeaking) {
      setIsListening(true);
      try {
        const { status } = await Audio.requestPermissionsAsync();
        if (status !== 'granted') return;

        const recording = new Audio.Recording();
        await recording.prepareToRecordAsync(Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY);
        await recording.startAsync();
        recognitionRef.current = recording;
        
        // Simulate speech recognition (would need actual implementation)
        setTimeout(() => {
          setIsListening(false);
          const mockTranscript = "Hallo, ich bin ein Kind";
          setTranscript(mockTranscript);
          handleAIResponse(mockTranscript);
        }, 2000);
      } catch (error) {
        console.error('Failed to start recording', error);
        setIsListening(false);
      }
    }
  };

  const speakText = (text) => {
    setIsSpeaking(true);
    setIsCharacterTalking(true);
    Speech.speak(text, {
      language: 'de-DE',
      rate: 0.9,
      pitch: 1.1,
      onDone: () => {
        setIsSpeaking(false);
        setIsCharacterTalking(false);
      },
      onStopped: () => {
        setIsSpeaking(false);
        setIsCharacterTalking(false);
      }
    });
  };

  const handleAIResponse = async (userInput) => {
    try {
      // Updated API endpoint
      const response = await fetch('http://178.27.190.168:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userInput }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setTimeout(() => {
          speakText(data.response);
        }, 1000);
      } else {
        // Fallback responses
        const fallbackResponses = [
          "Das ist ja interessant! Erzähl mir mehr davon!",
          "Wow, das klingt toll! Was machst du denn gerne?",
          "Das ist eine super Idee! Magst du auch Spiele?",
          "Haha, das ist lustig! Hast du heute schon etwas Spannendes erlebt?",
          "Das freut mich! Was ist denn dein Lieblingsspielzeug?"
        ];
        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        setTimeout(() => {
          speakText(randomResponse);
        }, 1000);
      }
    } catch (error) {
      console.error('Fehler beim Abrufen der AI-Antwort:', error);
      setTimeout(() => {
        speakText("Das ist interessant! Erzähl mir mehr davon!");
      }, 1000);
    }
  };

  return (
    <View style={styles.container}>
      {!isCallActive ? (
        // Start Screen
        <View style={styles.startContainer}>
          <Text style={styles.title}>🌟 Mein Telefon-Freund 🌟</Text>
          <Image 
            source={require('./assets/phone_character.png')} 
            style={styles.characterImage}
          />
          <Text style={styles.instruction}>
            Drücke den Button und sprich mit deinem neuen Freund!
          </Text>
          <TouchableOpacity 
            onPress={startCall}
            style={[styles.button, styles.callButton]}
          >
            <MaterialIcons name="call" size={24} color="white" />
            <Text style={styles.buttonText}>Anrufen</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // Call Screen
        <View style={styles.callContainer}>
          <Text style={styles.callTitle}>📞 Gespräch aktiv</Text>
          
          <View style={styles.characterContainer}>
            <Image 
              source={require('./assets/phone_character.png')} 
              style={[
                styles.characterImage,
                isCharacterTalking && styles.talkingCharacter
              ]}
            />
            {isCharacterTalking && (
              <View style={styles.talkingIndicator}>
                <Text style={styles.talkingText}>Ich spreche...</Text>
              </View>
            )}
          </View>

          <View style={styles.interactionContainer}>
            {transcript && (
              <View style={styles.transcriptContainer}>
                <Text style={styles.transcriptLabel}>Du hast gesagt:</Text>
                <Text style={styles.transcriptText}>"{transcript}"</Text>
              </View>
            )}

            <View style={styles.buttonRow}>
              <TouchableOpacity
                onPress={startListening}
                disabled={isListening || isSpeaking}
                style={[
                  styles.button,
                  styles.micButton,
                  isListening && styles.listeningButton
                ]}
              >
                {isListening ? (
                  <>
                    <MaterialIcons name="mic" size={20} color="white" />
                    <Text style={styles.buttonText}>Ich höre zu...</Text>
                  </>
                ) : (
                  <>
                    <MaterialIcons name="mic-off" size={20} color="white" />
                    <Text style={styles.buttonText}>Sprechen</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={endCall}
                style={[styles.button, styles.endCallButton]}
              >
                <MaterialIcons name="call-end" size={20} color="white" />
                <Text style={styles.buttonText}>Auflegen</Text>
              </TouchableOpacity>
            </View>

            {isSpeaking && (
              <View style={styles.speakingIndicator}>
                <MaterialIcons name="volume-up" size={20} color="green" />
                <Text style={styles.speakingText}>Dein Freund spricht...</Text>
              </View>
            )}
          </View>
        </View>
      )}
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>🎤 Stelle sicher, dass dein Mikrofon aktiviert ist</Text>
        <Text style={styles.footerText}>🔊 Stelle sicher, dass dein Lautsprecher aktiviert ist</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  startContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 20,
    textAlign: 'center',
  },
  characterImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginVertical: 20,
  },
  talkingCharacter: {
    transform: [{ scale: 1.05 }],
  },
  instruction: {
    fontSize: 18,
    color: '#4b5563',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  callButton: {
    backgroundColor: '#10b981',
  },
  micButton: {
    backgroundColor: '#3b82f6',
  },
  endCallButton: {
    backgroundColor: '#ef4444',
  },
  listeningButton: {
    backgroundColor: '#ef4444',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    marginLeft: 10,
  },
  callContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  callTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 10,
  },
  characterContainer: {
    position: 'relative',
    marginVertical: 20,
  },
  talkingIndicator: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  talkingText: {
    color: 'white',
    fontSize: 12,
  },
  interactionContainer: {
    width: '100%',
  },
  transcriptContainer: {
    backgroundColor: '#dbeafe',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  transcriptLabel: {
    fontSize: 14,
    color: '#1e40af',
  },
  transcriptText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e3a8a',
    marginTop: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 20,
  },
  speakingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  speakingText: {
    color: '#15803d',
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    marginTop: 30,
    alignItems: 'center',
  },
  footerText: {
    color: '#6b7280',
    fontSize: 12,
    marginBottom: 5,
  },
});
