class Speech {
  #utteranceObj;

  constructor(text, lang, voice, speed) {
    this.#utteranceObj = new SpeechSynthesisUtterance(text);
    this.#utteranceObj.lang = lang;
    this.#utteranceObj.voice = voice;
    this.#utteranceObj.rate = speed;
  }

  speak() {
    speechSynthesis.speak(this.#utteranceObj);
  }
}

const voicesEle = document.querySelector(".voices");
const languageEle = document.querySelector(".language");
const formEle = document.querySelector("form");

class App {
  #voices = [];
  #currentVoice;

  constructor() {
    speechSynthesis.addEventListener(
      "voiceschanged",
      this.#voicesLoaded.bind(this)
    );

    voicesEle.addEventListener("change", this.#voiceChange.bind(this));

    formEle.addEventListener("submit", this.#newSpeech.bind(this));
  }

  #newSpeech(e) {
    e.preventDefault();

    const text = document.querySelector(".input-text").value;
    const lang = this.#currentVoice.lang;
    const voice = this.#currentVoice;
    const speed = document.querySelector("input[name='speed']:checked").value;

    const speech = new Speech(text, lang, voice, speed);
    speech.speak();
  }

  #voiceChange(e) {
    const currentVoice = this.#voices.find(
      (voice) => voice.name === e.target.value
    );

    this.#setCurrentVoice(currentVoice);
    this.#loadVoiceLanguage();
  }

  #voicesLoaded() {
    this.#voices = speechSynthesis.getVoices();
    this.#loadVoices();
  }

  #setCurrentVoice(currentVoice) {
    this.#currentVoice = currentVoice;
  }

  #loadVoices() {
    if (this.#voices.length === 0) return;

    for (const voice of this.#voices) {
      this.#createVoiceElement(voice);
    }

    this.#setCurrentVoice(this.#voices[0]);
    this.#loadVoiceLanguage();
  }

  #createVoiceElement(voice) {
    voicesEle.insertAdjacentHTML("beforeend", `<option>${voice.name}</option>`);
  }

  #loadVoiceLanguage() {
    languageEle.textContent = this.#currentVoice.lang;
  }
}

const app = new App();
