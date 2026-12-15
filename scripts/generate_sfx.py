import json
import wave
from pathlib import Path
import numpy as np

SR = 44100
SFX_DIR = Path("audio/sfx")


def write_wav(path: Path, samples: np.ndarray):
    path.parent.mkdir(parents=True, exist_ok=True)
    clipped = np.clip(samples, -0.98, 0.98)
    pcm = (clipped * 32767.0).astype(np.int16)
    stereo = np.column_stack([pcm, pcm]).flatten()
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(stereo.tobytes())


def env_fade(n: int, attack=0.02, release=0.1) -> np.ndarray:
    e = np.ones(n, dtype=np.float64)
    a_n = max(1, int(attack * SR))
    r_n = max(1, int(release * SR))
    if a_n < n:
        e[:a_n] = np.linspace(0.0, 1.0, a_n)
    if r_n < n:
        e[-r_n:] = np.linspace(1.0, 0.0, r_n)
    return e


def make_ambient_pad(duration: float):
    t = np.linspace(0, duration, int(duration * SR), endpoint=False)
    freqs = [130.81, 196.0, 246.94, 293.66]  # Warm C-maj9 editorial drone
    sig = np.zeros_like(t)
    for idx, f in enumerate(freqs):
        lfo = 0.72 + 0.28 * np.sin(2 * np.pi * (0.06 + idx * 0.02) * t + idx)
        sig += (0.25 / (idx + 1)) * lfo * np.sin(2 * np.pi * f * t)
    sig *= env_fade(len(t), attack=1.2, release=2.0) * 0.34
    write_wav(SFX_DIR / "ambient_pad.wav", sig)


def make_whoosh(name: str, dur=0.44, f_start=210, f_end=920):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    rng = np.random.default_rng(42)
    noise = rng.normal(0, 1, len(t))
    freq = np.linspace(f_start, f_end, len(t))
    tone = np.sin(2 * np.pi * np.cumsum(freq) / SR)
    sig = (0.35 * tone + 0.25 * noise) * np.sin(np.pi * t / dur) ** 1.5
    write_wav(SFX_DIR / name, sig * 0.65)


def make_pop(name="pop_ui.wav", dur=0.16):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    freq = np.linspace(680, 1280, len(t))
    sig = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 28.0)
    write_wav(SFX_DIR / name, sig * 0.72)


def make_truck_rumble(name="truck_rumble.wav", dur=2.4):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    rng = np.random.default_rng(15)
    noise = rng.normal(0, 0.2, len(t))
    diesel = 0.45 * np.sin(2 * np.pi * 58 * t) + 0.25 * np.sin(2 * np.pi * 116 * t)
    mod = 0.8 + 0.2 * np.sin(2 * np.pi * 9.5 * t)
    sig = (diesel * mod + noise * 0.25) * env_fade(len(t), 0.25, 0.45)
    write_wav(SFX_DIR / name, sig * 0.42)


def make_glass_ping(name="glass_ping.wav", dur=0.55):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    sig = (
        0.55 * np.sin(2 * np.pi * 1567.98 * t)
        + 0.3 * np.sin(2 * np.pi * 2349.32 * t)
    ) * np.exp(-t * 8.5) * env_fade(len(t), 0.005, 0.1)
    write_wav(SFX_DIR / name, sig * 0.55)


def make_fiber_snap(name="fiber_snap.wav", dur=0.38):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    rng = np.random.default_rng(88)
    snap = np.sin(2 * np.pi * np.linspace(980, 180, len(t)) * t) * np.exp(-t * 19.0)
    crack = rng.normal(0, 0.5, len(t)) * np.exp(-t * 32.0)
    sig = (snap * 0.7 + crack * 0.4)
    write_wav(SFX_DIR / name, sig * 0.72)


def make_uv_beam(name="uv_beam.wav", dur=0.95):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    freq = np.linspace(320, 640, len(t))
    shimmer = np.sin(2 * np.pi * 987.77 * t) * 0.25
    sig = (np.sin(2 * np.pi * np.cumsum(freq) / SR) * 0.5 + shimmer) * env_fade(len(t), 0.08, 0.25)
    write_wav(SFX_DIR / name, sig * 0.48)


def make_shield_shimmer(name="shield_shimmer.wav", dur=0.9):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    sig = (
        0.45 * np.sin(2 * np.pi * 523.25 * t)
        + 0.35 * np.sin(2 * np.pi * 783.99 * t)
        + 0.25 * np.sin(2 * np.pi * 1046.50 * t)
    ) * np.exp(-t * 3.8) * env_fade(len(t), 0.02, 0.2)
    write_wav(SFX_DIR / name, sig * 0.55)


def make_calendar_tick(name="calendar_tick.wav", dur=1.1):
    t = np.linspace(0, dur, int(dur * SR), endpoint=False)
    sig = np.zeros_like(t)
    for hit in [0.05, 0.25, 0.45, 0.65, 0.85]:
        idx = int(hit * SR)
        seg_n = min(len(t) - idx, int(0.06 * SR))
        lt = np.linspace(0, seg_n / SR, seg_n, endpoint=False)
        sig[idx : idx + seg_n] += np.sin(2 * np.pi * 900 * lt) * np.exp(-lt * 45)
    write_wav(SFX_DIR / name, sig * 0.6)


def main():
    dur = 86.0
    cap = Path("captions.json")
    if cap.exists():
        data = json.loads(cap.read_text(encoding="utf-8"))
        dur = float(data.get("duration", 85.0)) + 0.5

    make_ambient_pad(dur)
    make_whoosh("whoosh_in.wav", 0.44, 210, 920)
    make_whoosh("whip_pan.wav", 0.26, 360, 1280)
    make_pop()
    make_truck_rumble()
    make_glass_ping()
    make_fiber_snap()
    make_uv_beam()
    make_shield_shimmer()
    make_calendar_tick()
    print(f"[sfx] Generated 10 procedural WAV files in {SFX_DIR}/")


if __name__ == "__main__":
    main()
