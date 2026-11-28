'use strict';

const shopAudio = (() => {
  const settingsKey = 'clementine-corner-sound-v1';
  const defaults = { ambience: 24, effects: 42, muted: false, haptics: false };
  const volume = value => Math.max(0, Math.min(100, Math.round(value)));
  const settings = { ...defaults };

  try {
    const saved = JSON.parse(localStorage.getItem(settingsKey));
    for (const channel of ['ambience', 'effects']) {
      if (Number.isFinite(saved?.[channel])) settings[channel] = volume(saved[channel]);
    }
    if (typeof saved?.muted === 'boolean') settings.muted = saved.muted;
    if (typeof saved?.haptics === 'boolean') settings.haptics = saved.haptics;
  } catch {
    // Sound controls still work when storage is unavailable.
  }

  let context;
  let master;
  let room;
  let rainLevel;
  let effects;
  let noise;
  let resumePending = false;
  let open = false;
  let weather = '';
  let daylight = 'morning';
  let lastStepAt = -1;
  let lastRustleAt = -1;

  function remember() {
    try {
      localStorage.setItem(settingsKey, JSON.stringify(settings));
    } catch {
      // Keep this session's settings in memory.
    }
  }

  function mix() {
    if (!context) return;
    const now = context.currentTime;
    master.gain.setTargetAtTime(settings.muted || document.hidden ? 0 : .8, now, .08);
    const evening = daylight === 'evening' || daylight === 'night';
    room.gain.setTargetAtTime((settings.ambience / 100) ** 2 * (open ? (evening ? .81 : 1) : .68), now, .65);
    rainLevel.gain.setTargetAtTime(weather === 'rainy' ? .55 : 0, now, .36);
    effects.gain.setTargetAtTime((settings.effects / 100) ** 2, now, .06);
  }

  function createRoom() {
    const length = Math.round(context.sampleRate * 4);
    noise = context.createBuffer(1, length, context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let index = 0; index < length; index++) samples[index] = Math.random() * 2 - 1;

    const air = context.createBufferSource();
    air.buffer = noise;
    air.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 330;
    filter.Q.value = .4;
    const airLevel = context.createGain();
    airLevel.gain.value = .42;
    air.connect(filter).connect(airLevel).connect(room);
    air.start();

    const hum = context.createOscillator();
    hum.frequency.value = 62;
    const humLevel = context.createGain();
    humLevel.gain.value = .026;
    hum.connect(humLevel).connect(room);
    hum.start();

    const rainBuffer = context.createBuffer(1, length, context.sampleRate);
    const droplets = rainBuffer.getChannelData(0);
    for (let index = 0; index < length; index++) droplets[index] = samples[index] * .16;
    const dropLength = Math.round(context.sampleRate * .028);
    for (let drop = 0; drop < 110; drop++) {
      const start = Math.floor(Math.random() * length);
      const strength = .17 + Math.random() * .25;
      for (let index = 0; index < dropLength; index++) {
        const position = (start + index) % length;
        droplets[position] += samples[position] * strength * (1 - index / dropLength) ** 3;
      }
    }
    for (let index = 0; index < length; index++) droplets[index] = Math.max(-1, Math.min(1, droplets[index]));
    const rain = context.createBufferSource();
    rain.buffer = rainBuffer;
    rain.loop = true;
    const glass = context.createBiquadFilter();
    glass.type = 'bandpass';
    glass.frequency.value = 1210;
    glass.Q.value = .55;
    rainLevel = context.createGain();
    rainLevel.gain.value = 0;
    rain.connect(glass).connect(rainLevel).connect(room);
    rain.start();
  }

  function unlock() {
    if (settings.muted || (settings.ambience === 0 && settings.effects === 0)) return;
    if (!context) {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Audio) return;
      try {
        context = new Audio();
        master = context.createGain();
        room = context.createGain();
        effects = context.createGain();
        master.gain.value = 0;
        room.gain.value = 0;
        effects.gain.value = 0;
        room.connect(master);
        effects.connect(master);
        master.connect(context.destination);
        createRoom();
        mix();
      } catch {
        void context?.close().catch(() => {});
        context = undefined;
        return;
      }
    }
    if (context.state !== 'running' && !resumePending) {
      resumePending = true;
      context.resume().then(mix).catch(() => {}).finally(() => { resumePending = false; });
    }
  }

  function envelope(start, duration, strength, attack, destination) {
    const gain = context.createGain();
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(strength, start + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    gain.connect(destination);
    return gain;
  }

  function tone(start, frequency, duration, strength, type = 'sine') {
    const source = context.createOscillator();
    source.type = type;
    source.frequency.value = frequency;
    const gain = envelope(start, duration, strength, .009, effects);
    source.connect(gain);
    source.onended = () => { source.disconnect(); gain.disconnect(); };
    source.start(start);
    source.stop(start + duration);
  }

  function puff(start, frequency, duration, strength) {
    const source = context.createBufferSource();
    source.buffer = noise;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    filter.Q.value = .7;
    const gain = envelope(start, duration, strength, .01, effects);
    source.connect(filter).connect(gain);
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
    source.start(start, Math.random() * 3);
    source.stop(start + duration);
  }

  function audible() {
    return context?.state === 'running' && !settings.muted && settings.effects > 0 && !document.hidden;
  }

  function play(event, offset = 0) {
    if (!audible()) return;
    const start = context.currentTime + offset;
    if (event === 'door') {
      tone(start, 392, .38, .31);
      tone(start + .07, 523.25, .43, .20);
      tone(start + .14, 659.25, .4, .11);
    } else if (event === 'scan') {
      tone(start, 784, .115, .19, 'triangle');
      tone(start + .034, 1046.5, .092, .055);
    } else if (event === 'bag') {
      puff(start, 1250, .105, .19);
      puff(start + .055, 680, .14, .14);
    } else if (event === 'payment') {
      tone(start, 523.25, .19, .15, 'triangle');
      tone(start + .09, 783.99, .24, .12, 'triangle');
    } else if (event === 'print') {
      puff(start + .06, 1550, .19, .12);
      puff(start + .21, 1870, .17, .10);
    } else if (event === 'cardboard' && start - lastRustleAt >= .14) {
      lastRustleAt = start;
      puff(start, 490, .18, .31);
      puff(start + .055, 1120, .23, .32);
      puff(start + .14, 760, .12, .16);
    }
  }

  function steps(duration) {
    if (!audible() || duration < 220) return;
    const now = context.currentTime;
    for (let step = 120; step < duration; step += 360) {
      const start = now + step / 1000;
      if (start - lastStepAt < .18) continue;
      lastStepAt = start;
      puff(start, step % 720 < 360 ? 218 : 254, .11, .2);
    }
  }

  document.addEventListener('visibilitychange', mix);
  const supportsHaptics = () => typeof navigator.vibrate === 'function';

  return {
    unlock,
    play,
    steps,
    setDaylight(next) {
      if (daylight === next) return;
      daylight = next;
      mix();
    },
    supportsHaptics,
    haptic(event) {
      if (settings.haptics && supportsHaptics() && !document.hidden) {
        navigator.vibrate(event === 'payment' ? [22, 28, 35] : 18);
      }
    },
    toggleHaptics() {
      if (!supportsHaptics()) return;
      settings.haptics = !settings.haptics;
      if (!settings.haptics) navigator.vibrate(0);
      remember();
    },
    settings: () => ({ ...settings }),
    setOpen(isOpen) {
      if (open === isOpen) return;
      open = isOpen;
      mix();
    },
    setWeather(current) {
      if (weather === current) return;
      weather = current;
      mix();
    },
    setVolume(channel, value) {
      if (!['ambience', 'effects'].includes(channel) || !Number.isFinite(value)) return;
      settings[channel] = volume(value);
      unlock();
      mix();
      remember();
    },
    toggleMute() {
      settings.muted = !settings.muted;
      if (!settings.muted) unlock();
      mix();
      remember();
    },
  };
})();
