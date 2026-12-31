#!/usr/bin/env python3
"""Rebuild js/ai/fast/*.bin: Spleeter's four networks (Deezer, MIT) with 8-bit weights.

They come from the ONNX conversion at huggingface.co/Best-Practice/spleeter-4stems-onnx (Apache 2.0).
Usage: build-splitter.py FOLDER, where FOLDER has vocals.onnx, drums.onnx, bass.onnx and other.onnx.
It needs numpy and onnx.

Each file holds, for one network, 12 five-by-five layers (six down, six up) and the last layer:
for each, the scale of every output channel (float32), the bias (float32), the weights (int8, in the
order TensorFlow uses) and, but for the last, the two numbers of its normalisation (float32).
"""
import pathlib
import sys

import numpy as np
import onnx
from onnx import numpy_helper

here = pathlib.Path(__file__).resolve().parent.parent / 'js/ai/fast'
here.mkdir(parents=True, exist_ok=True)
for name in ('vocals', 'drums', 'bass', 'other'):
    graph = onnx.load(str(pathlib.Path(sys.argv[1]) / f'{name}.onnx')).graph
    values = {t.name: numpy_helper.to_array(t) for t in graph.initializer}
    floats, bytes_ = [], []
    pending = None
    for node in graph.node:
        if node.op_type in ('Conv', 'ConvTranspose'):
            up = node.op_type == 'ConvTranspose'
            weight = values[node.input[1]]
            bias = values[node.input[2]]
            # Both come out as [height, width, a, b]: Conv [out, in, h, w], ConvTranspose [in, out, h, w].
            axis = 1 if up else 0
            others = tuple(i for i in range(4) if i != axis)
            scale = np.maximum(np.abs(weight).max(others), 1e-12) / 127
            shape = [1, 1, 1, 1]
            shape[axis] = -1
            small = np.round(weight / scale.reshape(shape)).astype(np.int8)
            small = small.transpose(2, 3, 1, 0)
            print(name, node.op_type, small.shape, [(a.name, list(a.ints)) for a in node.attribute if a.name in ('strides', 'dilations')])
            floats += [scale, bias]
            bytes_.append(small)
        elif node.op_type == 'BatchNormalization':
            gamma, beta, mean, var = (values[i] for i in node.input[1:5])
            eps = next((a.f for a in node.attribute if a.name == 'epsilon'), 1e-5)
            k = gamma / np.sqrt(var + eps)
            floats += [k, beta - mean * k]
    with open(here / f'{name}.bin', 'wb') as f:
        for a in floats:
            f.write(a.astype('<f4').tobytes())
        for a in bytes_:
            f.write(a.tobytes())
