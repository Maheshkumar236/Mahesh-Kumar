export const speak = (text: string) => {
  if (!window.speechSynthesis) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Try to find an Indian English or Hindi voice
  const voices = window.speechSynthesis.getVoices();
  const indianVoice = voices.find(v => v.lang.includes('IN') || v.lang.includes('hi'));
  
  if (indianVoice) {
    utterance.voice = indianVoice;
  }

  utterance.pitch = 1;
  utterance.rate = 1.1; // Slightly faster for "hyper-speed" feel
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
};

// Initialize voices (some browsers need this)
if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
}
