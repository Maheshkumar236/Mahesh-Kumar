export class WakeWordListener {
  private recognition: any;
  private onWake: (text: string) => void;
  private isListening: boolean = false;

  constructor(onWake: (text: string) => void) {
    this.onWake = onWake;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-IN';

      this.recognition.onresult = (event: any) => {
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            const transcript = event.results[i][0].transcript.toLowerCase();
            console.log('[WAKEWORD] Transcript:', transcript);
            
            if (transcript.includes('sunday')) {
              // Extract the command after "sunday"
              const command = transcript.split('sunday')[1]?.trim();
              this.onWake(command || 'Sunday detected');
            }
          }
        }
      };

      this.recognition.onend = () => {
        if (this.isListening) {
          this.recognition.start();
        }
      };
    }
  }

  start() {
    if (this.recognition && !this.isListening) {
      this.isListening = true;
      try {
        this.recognition.start();
        console.log('[WAKEWORD] Listener started. Waiting for "Sunday"...');
      } catch (e) {
        console.error('[WAKEWORD] Error starting recognition:', e);
      }
    }
  }

  stop() {
    this.isListening = false;
    if (this.recognition) {
      this.recognition.stop();
    }
  }
}
