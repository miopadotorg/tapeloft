// Forwards microphone samples, stamped with the context frame they were captured at.
class Capture extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0];
    if (input.length) this.port.postMessage({ frame: currentFrame, channels: input.map((c) => c.slice()) });
    return true;
  }
}
registerProcessor('capture', Capture);
