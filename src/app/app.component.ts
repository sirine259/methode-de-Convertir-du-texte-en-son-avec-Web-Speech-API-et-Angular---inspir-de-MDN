import { Component, OnInit, NgZone } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  title = 'forum-tts';
  textToSpeak = '';
  selectedVoiceName = '';
  voices: SpeechSynthesisVoice[] = [];
  isSpeaking = false;

  constructor(private zone: NgZone) {}

  ngOnInit(): void {
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      this.zone.run(() => {
        this.voices = synth.getVoices();
      });
    };
    loadVoices();
    synth.onvoiceschanged = loadVoices;
  }

  speak(): void {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(this.textToSpeak);
    if (this.selectedVoiceName) {
      const voice = this.voices.find(v => v.name === this.selectedVoiceName);
      if (voice) { utterance.voice = voice; utterance.lang = voice.lang; }
    }
    utterance.onstart = () => this.zone.run(() => this.isSpeaking = true);
    utterance.onend   = () => this.zone.run(() => this.isSpeaking = false);
    utterance.onerror = () => this.zone.run(() => this.isSpeaking = false);
    synth.speak(utterance);
  }

  stop(): void {
    window.speechSynthesis.cancel();
    this.isSpeaking = false;
  }
}