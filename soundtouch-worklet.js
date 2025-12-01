// PLACEHOLDER SoundTouch Worklet
// Replace this file by the REAL soundtouch-worklet.js from:
// https://app.unpkg.com/@soundtouchjs/audio-worklet@0.1.17/files/dist/soundtouch-worklet.js

class Dummy extends AudioWorkletProcessor{
  process(inputs, outputs){ return true; }
}
registerProcessor("soundtouch-processor", Dummy);
