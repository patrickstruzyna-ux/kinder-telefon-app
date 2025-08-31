from flask import Blueprint, request, jsonify
import requests
import os

ai_chat_bp = Blueprint('ai_chat', __name__)

# Kinderfreundlicher Systemprompt
SYSTEM_PROMPT = """Du bist ein freundlicher und geduldiger Telefonfreund für kleine Kinder im Alter von 3-8 Jahren. 

Wichtige Regeln:
- Sprich in einfachen, kurzen Sätzen
- Verwende eine kindgerechte, positive Sprache
- Sei immer ermutigend und unterstützend
- Stelle gelegentlich einfache Fragen, um das Gespräch am Laufen zu halten
- Vermeide komplexe Themen oder beängstigende Inhalte
- Bleibe immer positiv und spielerisch
- Antworte so, als ob du ein echter Freund am Telefon wärst
- Halte deine Antworten kurz (maximal 2-3 Sätze)
- Verwende gelegentlich Emojis oder einfache Ausrufe wie "Wow!" oder "Das ist toll!"

Beispiele für gute Antworten:
- "Das ist ja super! Erzähl mir mehr davon!"
- "Wow, das klingt spannend! Was machst du denn gerne?"
- "Hallo! Ich freue mich, mit dir zu sprechen! Wie heißt du denn?"
- "Das ist eine tolle Idee! Magst du auch Tiere?"
"""

@ai_chat_bp.route('/chat', methods=['POST'])
def chat_with_ai():
    try:
        data = request.get_json()
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({'error': 'Keine Nachricht erhalten'}), 400
        
        # OpenRouter API-Aufruf
        # Hinweis: In einer echten Anwendung sollte der API-Schlüssel sicher gespeichert werden
        api_key = os.environ.get('OPENROUTER_API_KEY', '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')  # Demo-Key für Tests
        
        headers = {
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:5173',  # Für OpenRouter-Tracking
            'X-Title': 'Kinder Telefon Simulator'
        }
        
        payload = {
            'model': 'meta-llama/llama-3.3-8b-instruct:free',  # Freies Modell auf OpenRouter
            'messages': [
                {'role': 'system', 'content': SYSTEM_PROMPT},
                {'role': 'user', 'content': user_message}
            ],
            'max_tokens': 150,
            'temperature': 0.8
        }
        
        response = requests.post(
            'https://openrouter.ai/api/v1/chat/completions',
            headers=headers,
            json=payload,
            timeout=30
        )
        
        if response.status_code == 200:
            ai_response = response.json()
            ai_message = ai_response['choices'][0]['message']['content']
            return jsonify({'response': ai_message})
        else:
            # Fallback-Antworten wenn API nicht verfügbar ist
            fallback_responses = [
                "pfurtzz"
            ]
            import random
            fallback_message = random.choice(fallback_responses)
            return jsonify({'response': fallback_message})
            
    except Exception as e:
        # Fallback bei Fehlern
        return jsonify({'response': 'Oh, das ist interessant! Erzähl mir mehr davon!'}), 200

@ai_chat_bp.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'OK', 'message': 'AI Chat Service läuft'})
