#!/usr/bin/env python3
"""Rebuild js/ai/fast/beats.bin: the small "Beat This!" network (JKU Linz, MIT) with 8-bit weights.

It comes from huggingface.co/jenila-ai/beat-this-small0-onnx (MIT). Usage: build-beats.py beat_this_small0.onnx
It needs numpy and onnx. The file is the length of a JSON list (uint32), the list of
[name, shape, whether it is 8-bit], then each array: for 8-bit ones a scale per output, then the numbers.
"""
import json
import pathlib
import sys

import numpy as np
import onnx
from onnx import numpy_helper

graph = onnx.load(sys.argv[1]).graph
values = {t.name: numpy_helper.to_array(t) for t in graph.initializer}
nodes = [n for n in graph.node if n.op_type in ('Conv', 'MatMul', 'BatchNormalization')]
convs = [n for n in nodes if n.op_type == 'Conv']
products = [n for n in nodes if n.op_type == 'MatMul' and n.input[1] in values]
arrays = []


def add(name, a, small=False):
    arrays.append((name, np.asarray(a, np.float32), small))


prefix = 'model.frontend.stem.bn1d.'
k = values[prefix + 'weight'] / np.sqrt(values[prefix + 'running_var'] + 1e-5)
add('in.times', k)
add('in.plus', values[prefix + 'bias'] - values[prefix + 'running_mean'] * k)
for i, n in enumerate(convs):
    add(f'conv{i}', values[n.input[1]].transpose(2, 3, 1, 0), True)
    add(f'conv{i}.bias', values[n.input[2]])
blocks = [(f'part{b}{d}', f'model.frontend.blocks.{b}.partial.attn{d}.', f'model.frontend.blocks.{b}.partial.ff{d}.net.') for b in range(3) for d in 'FT']
blocks += [(f'layer{i}', f'model.transformer_blocks.layers.{i}.0.', f'model.transformer_blocks.layers.{i}.1.net.') for i in range(6)]
weights = iter(values[n.input[1]] for n in products)
for i, (name, attention, forward) in enumerate(blocks):
    if i == 6:
        add('join', next(weights), True)
        add('join.bias', values['model.frontend.linear.bias'])
    dim = values[attention + 'norm.gamma'].size
    qkv = next(weights)
    assert qkv.shape == (dim, dim * 3), qkv.shape
    # The turning of queries and keys pairs up neighbours. Put the first of every pair before the second.
    order = np.arange(dim * 3).reshape(3, dim // 32, 32)
    order[:2] = np.concatenate([order[:2, :, 0::2], order[:2, :, 1::2]], 2)
    add(name + '.norm', values[attention + 'norm.gamma'])
    add(name + '.qkv', qkv[:, order.reshape(-1)], True)
    add(name + '.gates', next(weights), True)
    add(name + '.gates.bias', values[attention + 'to_gates.bias'])
    add(name + '.out', next(weights), True)
    add(name + '.norm2', values[forward + '0.gamma'])
    add(name + '.up', next(weights), True)
    add(name + '.up.bias', values[forward + '1.bias'])
    add(name + '.down', next(weights), True)
    add(name + '.down.bias', values[forward + '4.bias'])
add('norm', values['model.transformer_blocks.norm.gamma'])
add('head', next(weights), True)
add('head.bias', values['model.task_heads.beat_downbeat_lin.bias'])
assert next(weights, None) is None

listing = json.dumps([[n, list(a.shape), int(s)] for n, a, s in arrays]).encode()
listing += b' ' * (-len(listing) % 4)
with open(pathlib.Path(__file__).resolve().parent.parent / 'js/ai/fast/beats.bin', 'wb') as f:
    f.write(len(listing).to_bytes(4, 'little') + listing)
    for _, a, small in arrays:
        if small:
            scale = np.maximum(np.abs(a).max(tuple(range(a.ndim - 1))), 1e-12) / 127
            data = scale.astype('<f4').tobytes() + np.round(a / scale).astype(np.int8).tobytes()
            data += b'\0' * (-len(data) % 4)
        else:
            data = a.astype('<f4').tobytes()
        f.write(data)
