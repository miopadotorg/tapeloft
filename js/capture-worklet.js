// Forwards microphone samples, stamped with the context frame they were captured at.
// Firefox hands over nothing at all while the microphone is silent; that counts as silence.
class Capture extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0];
    this.port.postMessage({ frame: currentFrame, channels: input.length ? input.map((c) => c.slice()) : [new Float32Array(128)] });
    return true;
  }
}
registerProcessor('capture', Capture);
