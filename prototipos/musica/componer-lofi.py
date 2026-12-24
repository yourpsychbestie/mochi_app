"""Compone la muestra de lofi de Mochi. Todo es síntesis propia: sin samples ni grabaciones.
Uso: python3 componer-lofi.py salida.wav"""
import sys, wave
import numpy as np

SR = 44100
BPM = 70
BEAT = 60 / BPM
BARS = 16
N = int(round(BARS * 4 * BEAT * SR))
rng = np.random.default_rng(14)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def put(bus, sig, beat, gain=1.0):
    # Lo que se pasa del final vuelve al inicio: así el loop no se corta.
    i = int(round(beat * BEAT * SR))
    np.add.at(bus, (i + np.arange(len(sig))) % N, sig * gain)

def filt(x, lo=None, hi=None, order=2):
    f = np.fft.rfftfreq(len(x), 1 / SR)
    g = np.ones_like(f)
    if hi: g /= np.sqrt(1 + (f / hi) ** (2 * order))
    if lo: g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-6)) ** (2 * order))
    return np.fft.irfft(np.fft.rfft(x) * g, len(x))

def env(n, attack, decay, release=0.08):
    t = np.arange(n) / SR
    e = np.minimum(t / attack, 1) * np.exp(-t / decay)
    r = int(release * SR)
    e[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)) ** 2
    return e

def rhodes(m, beats):
    n = int(beats * BEAT * SR); t = np.arange(n) / SR; f = hz(m)
    mod = 0.9 * np.exp(-t / 0.5) * np.sin(2 * np.pi * f * t)
    bell = 0.05 * np.exp(-t / 0.15) * np.sin(2 * np.pi * f * 4 * t)
    return (np.sin(2 * np.pi * f * t + mod) + bell) * env(n, 0.012, 2.2, 0.25)

def kalimba(m):
    n = int(2.2 * SR); t = np.arange(n) / SR; f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.12 * np.exp(-t / 0.08) * np.sin(2 * np.pi * f * 3 * t)
    return s * env(n, 0.006, 0.55, 0.3)

def bass(m, beats):
    n = int(beats * BEAT * SR); t = np.arange(n) / SR; f = hz(m)
    return (np.sin(2 * np.pi * f * t) + 0.18 * np.sin(4 * np.pi * f * t)) * env(n, 0.02, 1.4, 0.1)

def kick():
    n = int(0.32 * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * (48 * t + 45 * 0.035 * (1 - np.exp(-t / 0.035)))
    return np.sin(ph) * env(n, 0.004, 0.11)

def snare():
    n = int(0.25 * SR); t = np.arange(n) / SR
    return (0.6 * filt(rng.normal(size=n), 700, 3200) + 0.3 * np.sin(2 * np.pi * 185 * t)) * env(n, 0.003, 0.065)

def hat():
    n = int(0.09 * SR)
    return filt(rng.normal(size=n), 5000, 9000) * env(n, 0.002, 0.022, 0.02)

# (bajo, acorde): Fmaj9 Em7 Dm9 Cmaj9 / Fmaj9 Em7 Am9 G6sus
A = [(41, [57, 60, 64, 67]), (40, [55, 59, 62, 67]), (38, [57, 60, 64, 65]), (36, [55, 59, 62, 64])]
B = [(41, [57, 60, 64, 67]), (40, [55, 59, 62, 67]), (45, [55, 59, 60, 64]), (43, [57, 60, 62, 64])]
prog = (A + B) * 2

keys, low, drums, mel = (np.zeros(N) for _ in range(4))
for b, (root, ch) in enumerate(prog):
    s = b * 4
    for k, m in enumerate(ch):                         # acorde rasgueado, con toque humano
        put(keys, rhodes(m, 2.9), s + 0.03 * k + rng.uniform(0, .015), rng.uniform(.8, 1))
        put(keys, rhodes(m, 1.4), s + 2.62 + 0.02 * k, rng.uniform(.42, .55))
    put(low, bass(root, 2.2), s); put(low, bass(root, 1.1), s + 2.62, .7)
    put(drums, kick(), s, .9); put(drums, kick(), s + 2.62, .65)
    for q in (1, 3): put(drums, snare(), s + q + .02, .62)
    for q in range(4):                                 # platillo con swing
        put(drums, hat(), s + q, rng.uniform(.32, .44))
        put(drums, hat(), s + q + .62, rng.uniform(.16, .26))

M = [(0.62, 76), (2, 79), (5, 74), (6.62, 71), (9, 72), (10, 76), (10.62, 74), (13, 67),
     (16.62, 72), (18, 76), (21, 79), (22.62, 74), (25, 76), (26, 72), (29, 74), (30.62, 69)]
for r in (0, 32):
    for i, (t, m) in enumerate(M):
        if r and i % 4 == 3: continue                  # la segunda vuelta respira más
        put(mel, kalimba(m), r + t + rng.uniform(0, .02), rng.uniform(.75, 1))

tt = np.arange(N) / N
trem = lambda p: 1 + .13 * np.sin(2 * np.pi * 96 * tt + p)   # ciclos enteros por loop
keys = filt(keys, 130, 3200); mel = filt(mel, 250, 3600)
low = filt(low, 32, 500); drums = filt(drums, 40, 8000)

def verb(x, seed):                                     # convolución circular: también da la vuelta
    r = np.random.default_rng(seed); n = int(2.4 * SR); ir = np.zeros(N)
    ir[:n] = r.normal(size=n) * np.exp(-np.arange(n) / SR / .55)
    ir = filt(ir, 250, 2600); ir /= np.sqrt((ir ** 2).sum())
    return np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(ir), N)

send = .5 * keys * .16 + mel * .17 + drums * .08
crackle = np.zeros(N)
pos = rng.integers(0, N, 330); crackle[pos] = rng.normal(size=330) * rng.uniform(.2, 1, 330)
crackle = filt(crackle, 900, 5000) * .26
hiss = filt(rng.normal(size=N), 300, 4000) * .004

def channel(side):
    x = keys * .19 * trem(side * np.pi / 2) + low * .15 + drums * .34
    x += mel * .17 * (1 + .18 * side) + .38 * verb(send, 5 + side)
    d = 26 * np.sin(2 * np.pi * 27 * tt) + 5 * np.sin(2 * np.pi * 210 * tt)   # vaivén de cinta
    x = np.interp(np.arange(N) + d, np.arange(N), x, period=N)
    return x + crackle + hiss
mix = np.stack([channel(-1), channel(1)], 1)
mix = np.tanh(mix / np.abs(mix).max() * 1.25)
mix *= .6 / np.abs(mix).max()

with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).round().astype('<i2').tobytes())
