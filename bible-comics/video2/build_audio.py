"""Build narration (Korean TTS), music and sound effects; write timeline.json and audio.wav.
Usage: python3 build_audio.py <tts_model_dir> <out_dir>"""
import sys, os, json, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__))
from script import S
import sherpa_onnx

MD, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT + '/lines', exist_ok=True)
SR = 44100
cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(
    model=MD + '/ko_KO-kss_low.onnx', tokens=MD + '/tokens.txt', data_dir=MD + '/espeak-ng-data'), num_threads=4))
tts = sherpa_onnx.OfflineTts(cfg)

# pitch factor, speed, extra ffmpeg filter
VOICE = {'narr': (1.0, .92, ''), 'moses': (.8, .88, ''), 'spy': (.88, 1.0, ''), 'caleb': (.84, .95, ''),
         'joshua': (.88, .95, ''), 'crowd': (.88, 1.0, ',aecho=0.9:0.6:25:0.25'),
         'god': (.84, .85, ',aecho=0.9:0.7:90:0.18'), 'oldcaleb': (.82, .88, ''),
         'minjun': (.86, .95, ''), 'cowork1': (.88, 1.0, ''), 'cowork2': (1.05, 1.0, ''), 'sua': (1.04, .95, '')}

def voice(text, v, path):
    p, sp, fx = VOICE[v]
    a = tts.generate(text, sid=0, speed=sp)
    raw = path + '.raw.wav'
    sf.write(raw, np.array(a.samples, dtype=np.float32), a.sample_rate, subtype='PCM_16')
    r = a.sample_rate
    f = f'aresample={SR},rubberband=pitch={p}:formant=preserved:pitchq=quality' if p != 1 else f'aresample={SR}'
    f += fx + ',loudnorm=I=-18:TP=-2:LRA=7'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f, '-ar', str(SR), '-ac', '1', path], check=True)
    os.remove(raw)
    d, _ = sf.read(path, dtype='float32')
    return d

LEAD, GAP, TAIL = .7, .4, .9
timeline, voice_track, t = [], [], 0.0
for si, s in enumerate(S):
    lines, cur = [], t + LEAD
    for li, (who, v, text, sub, style) in enumerate(s['lines']):
        d = voice(text, v, f'{OUT}/lines/{si:02d}_{li}.wav')
        lines.append(dict(who=who, v=v, sub=sub, style=style, t0=round(cur - t, 3), t1=round(cur - t + len(d) / SR, 3)))
        voice_track.append((cur, d))
        cur += len(d) / SR + GAP
    dur = max(s['min'], (cur - GAP + TAIL - t) if lines else s['min'])
    timeline.append(dict(id=s['id'], name=s['name'], cap=s['cap'], t0=round(t, 3), d=round(dur, 3), lines=lines))
    t += dur
TOTAL = t
N = int(TOTAL * SR) + SR
print('total', round(TOTAL, 2))

# ---------- music ----------
rng = np.random.default_rng(7)
def note(n): return 440 * 2 ** ((n - 69) / 12)
CH = {'I': [50, 57, 62, 66], 'V': [45, 57, 61, 64], 'vi': [47, 54, 59, 62], 'IV': [43, 55, 59, 62],
      'i': [50, 57, 62, 65], 'iv': [43, 55, 58, 62], 'bVI': [46, 53, 58, 62], 'v': [45, 57, 60, 64],
      'Isus': [50, 57, 62, 67]}
MOOD = {'open': ('I IV vi V', 1, .9), 'title': ('I Isus', 1, 1), 'camp': ('I V vi IV', 1, .9), 'moses': ('I IV I V', .6, .8),
        'journey': ('I V IV I', 1.2, 1), 'grapes': ('IV I V I', 1.2, 1), 'report': ('i bVI iv v', 0, .8),
        'giant': ('i i bVI v', 0, 1), 'caleb': ('I V vi IV', 1, 1), 'night': ('i iv i v', 0, .7),
        'two': ('i bVI IV V', .6, .9), 'forty': ('Isus I', 0, 1), 'old': ('I IV V I', 1.2, 1),
        'today': ('vi IV', 0, .6), 'monday': ('vi IV I V', 0, .7), 'office': ('i bVI', 0, .7),
        'cafe': ('IV I V vi', .8, .9), 'door': ('IV V I Isus', 1.2, 1), 'end': ('I IV I Isus', .8, 1)}
mus = np.zeros(N, np.float32)
for sc in timeline:
    prog, arp, vol = MOOD[sc['id']]
    chords = prog.split()
    a, b = int(sc['t0'] * SR), int((sc['t0'] + sc['d']) * SR)
    seg = b - a; cl = 3.0
    tt = np.arange(seg + SR) / SR
    pad = np.zeros(seg + SR, np.float32)
    k = 0
    while k * cl < sc['d'] + .5:
        ch = CH[chords[k % len(chords)]]
        s0 = int(k * cl * SR); s1 = min(len(pad), int((k + 1) * cl * SR + .8 * SR))
        x = tt[s0:s1] - k * cl
        env = np.minimum(1, x / .8) * np.minimum(1, np.maximum(0, (cl + .8 - x) / .8))
        for n in ch:
            f = note(n)
            pad[s0:s1] += env * (np.sin(2 * np.pi * f * x) + .5 * np.sin(2 * np.pi * f * 1.003 * x) + .2 * np.sin(4 * np.pi * f * x)) * .045
        if arp:
            step = .25 / arp
            for j in range(int(cl / step)):
                n = ch[1:][j % 3] + 12
                s2 = s0 + int(j * step * SR); L = int(.6 * SR)
                if s2 + L > len(pad): break
                y = np.arange(L) / SR
                pad[s2:s2 + L] += np.sin(2 * np.pi * note(n) * y) * np.exp(-y * 6) * .05
        k += 1
    fade = np.ones(seg + SR, np.float32)
    fl = int(.9 * SR); fade[:fl] = np.linspace(0, 1, fl); fade[-fl:] = np.linspace(1, 0, fl)
    end = min(N, a + seg + SR)
    mus[a:end] += (pad * fade * vol)[:end - a]

# ---------- sfx ----------
def lp(x, a):  # one-pole lowpass
    y = np.zeros_like(x); acc = 0.0
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x).astype(np.float32)
sfx = np.zeros(N, np.float32)
def span(sid, s0=0, s1=None):
    sc = next(x for x in timeline if x['id'] == sid)
    return sc['t0'] + s0, sc['t0'] + (s1 if s1 is not None else sc['d'])
def add(x, t0):
    a = int(t0 * SR); b = min(N, a + len(x)); sfx[a:b] += x[:b - a]
def wind(t0, t1, v=.06):
    L = int((t1 - t0) * SR); n = rng.standard_normal(L).astype(np.float32)
    w = lp(n, .995) * 8; m = .6 + .4 * np.sin(np.arange(L) / SR * 2 * np.pi * .13)
    e = np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / SR / 1.0)
    add(w * m * e * v, t0)
def steps(t0, t1, rate=2.2, v=.12):
    t = t0
    while t < t1:
        L = int(.09 * SR); y = np.arange(L) / SR
        click = lp(rng.standard_normal(L).astype(np.float32), .9) * np.exp(-y * 40) * v * (1 + .3 * rng.standard_normal())
        add(click, t); t += 1 / rate * (1 + .08 * rng.standard_normal())
def crowd(t0, t1, v=.05):
    L = int((t1 - t0) * SR); n = rng.standard_normal(L).astype(np.float32)
    b = lp(n, .97) - lp(n, .995)
    m = 1 + .5 * np.sin(np.arange(L) / SR * 2 * np.pi * 3.1) * np.sin(np.arange(L) / SR * 2 * np.pi * .7)
    e = np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / SR / .8)
    add(b * m * e * v * 6, t0)
for sid in ['camp', 'moses', 'journey', 'grapes', 'report', 'giant', 'caleb', 'two', 'old']: wind(*span(sid), v=.05)
wind(*span('night'), v=.07)
steps(*span('camp', 0, 4)); steps(*span('journey')); steps(*span('grapes'), rate=1.8); steps(*span('door', 0, 5), rate=1.8, v=.1)
for sid in ['report', 'night', 'two']: crowd(*span(sid), v=.05)
crowd(*span('caleb'), v=.03)

# ---------- mix with ducking ----------
vo = np.zeros(N, np.float32)
for t0, d in voice_track:
    a = int(t0 * SR); vo[a:a + len(d)] += d
env = np.abs(vo)
from scipy.signal import lfilter
env = lfilter([.0005], [1, -.9995], env).astype(np.float32)
duck = 1 - np.clip(env * 25, 0, .55)
mix = vo * 1.0 + (mus * .9 + sfx) * duck
mix = mix[:int(TOTAL * SR)]
mix /= max(1e-6, np.abs(mix).max() / .95)
sf.write(OUT + '/audio.wav', mix, SR, subtype='PCM_16')
json.dump(dict(total=round(TOTAL, 3), scenes=timeline), open(OUT + '/timeline.json', 'w'), ensure_ascii=False, indent=1)
print('ok')
