import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Wind, Music, Volume2, Ghost, Flame, Moon, CloudRain, DoorOpen, Play, Square, RefreshCw } from 'lucide-react';
import './SoundGenerator.css';

interface SoundEffect {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  volume: number;
  isPlaying: boolean;
  color: string;
}

const initialSounds: SoundEffect[] = [
  { id: 'wind', name: '阴风', icon: Wind, description: '呼啸的风声', volume: 50, isPlaying: false, color: '#6b7280' },
  { id: 'wooden_door', name: '木门', icon: DoorOpen, description: '老门吱呀声', volume: 50, isPlaying: false, color: '#b45309' },
  { id: 'rain', name: '夜雨', icon: CloudRain, description: '淅沥雨声', volume: 50, isPlaying: false, color: '#2563eb' },
  { id: 'whisper', name: '低语', icon: Ghost, description: '若有若无的低语', volume: 30, isPlaying: false, color: '#9333ea' },
  { id: 'heartbeat', name: '心跳', icon: Flame, description: '紧张的心跳声', volume: 40, isPlaying: false, color: '#dc2626' },
  { id: 'bell', name: '铃铛', icon: Music, description: '风铃叮当', volume: 40, isPlaying: false, color: '#0891b2' },
];

// 音频合成器 - 生成更逼真的恐怖音效
class AudioSynthesizer {
  private audioContext: AudioContext | null = null;
  private sources: Map<string, AudioBufferSourceNode | OscillatorNode> = new Map();
  private gainNodes: Map<string, GainNode> = new Map();
  private intervals: Map<string, number> = new Map();

  constructor() {
    this.initAudioContext();
  }

  private initAudioContext() {
    if (typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
      }
    }
  }

  // 必须用户交互后调用
  ensureContext() {
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  // 创建白噪声
  private createWhiteNoise(): AudioBuffer {
    const bufferSize = this.audioContext!.sampleRate * 2;
    const buffer = this.audioContext!.createBuffer(1, bufferSize, this.audioContext!.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // 风声 - 白噪声 + 低频振荡
  private playWind(volume: number) {
    if (!this.audioContext) return;
    
    // 白噪声源
    const noiseBuffer = this.createWhiteNoise();
    const noise = this.audioContext.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    // 滤波器 - 让风声更逼真
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 400;
    filter.Q.value = 1;

    // 增益节点
    const gainNode = this.audioContext.createGain();
    gainNode.gain.value = volume * 0.3;

    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    noise.start();

    this.sources.set('wind', noise);
    this.gainNodes.set('wind', gainNode);

    // 添加风声起伏效果
    const interval = window.setInterval(() => {
      if (this.audioContext && gainNode) {
        const now = this.audioContext.currentTime;
        gainNode.gain.setTargetAtTime(volume * 0.3 * (0.5 + Math.random() * 0.5), now, 0.5);
      }
    }, 1000);
    this.intervals.set('wind', interval);
  }

  // 木门声 - 低频振荡 + 吱呀声
  private playWoodenDoor(volume: number) {
    if (!this.audioContext) return;

    // 创建间歇性的门声
    const playCreak = () => {
      if (!this.audioContext) return;

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(80, this.audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(40, this.audioContext.currentTime + 0.3);

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.5, this.audioContext.currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + 0.6);

      // 随机间隔播放
      const nextDelay = 3000 + Math.random() * 5000;
      const timeout = window.setTimeout(playCreak, nextDelay);
      this.intervals.set('wooden_door_timeout', timeout);
    };

    playCreak();

    // 保存一个虚拟的停止函数
    this.sources.set('wooden_door', {
      stop: () => {
        clearTimeout(this.intervals.get('wooden_door_timeout'));
      }
    } as AudioBufferSourceNode);
  }

  // 雨声 - 白噪声
  private playRain(volume: number) {
    if (!this.audioContext) return;

    const noiseBuffer = this.createWhiteNoise();
    const noise = this.audioContext.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;

    const gainNode = this.audioContext.createGain();
    gainNode.gain.value = volume * 0.2;

    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    noise.start();

    this.sources.set('rain', noise);
    this.gainNodes.set('rain', gainNode);
  }

  // 低语 - 颤音效果
  private playWhisper(volume: number) {
    if (!this.audioContext) return;

    const playWhisperSound = () => {
      if (!this.audioContext) return;

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const lfo = this.audioContext.createOscillator();
      const lfoGain = this.audioContext.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
      
      // 颤音效果
      lfo.frequency.value = 4;
      lfoGain.gain.value = 20;
      lfo.connect(lfoGain);
      lfoGain.connect(oscillator.frequency);
      lfo.start();

      // 音量包络
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.15, this.audioContext.currentTime + 0.5);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 3);

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + 3);

      // 随机间隔
      const nextDelay = 2000 + Math.random() * 6000;
      const timeout = window.setTimeout(playWhisperSound, nextDelay);
      this.intervals.set('whisper_timeout', timeout);
    };

    playWhisperSound();
    this.sources.set('whisper', { stop: () => {} } as AudioBufferSourceNode);
  }

  // 心跳 - 低频脉冲
  private playHeartbeat(volume: number) {
    if (!this.audioContext) return;

    const playBeat = () => {
      if (!this.audioContext) return;

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(40, this.audioContext.currentTime);

      // 心跳节奏：咚-咚--
      const now = this.audioContext.currentTime;
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(volume * 0.6, now + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

      setTimeout(() => {
        if (this.audioContext && gainNode) {
          gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
          gainNode.gain.linearRampToValueAtTime(volume * 0.5, this.audioContext.currentTime + 0.05);
          gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
        }
      }, 250);

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      oscillator.start();
      oscillator.stop(now + 0.5);

      // 心跳间隔
      const timeout = window.setTimeout(playBeat, 800);
      this.intervals.set('heartbeat_timeout', timeout);
    };

    playBeat();
    this.sources.set('heartbeat', { stop: () => {} } as AudioBufferSourceNode);
  }

  // 铃铛 - 高频衰减
  private playBell(volume: number) {
    if (!this.audioContext) return;

    const playBellSound = () => {
      if (!this.audioContext) return;

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(1200, this.audioContext.currentTime);

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.4, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 2);

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + 2);

      // 随机间隔
      const nextDelay = 4000 + Math.random() * 8000;
      const timeout = window.setTimeout(playBellSound, nextDelay);
      this.intervals.set('bell_timeout', timeout);
    };

    playBellSound();
    this.sources.set('bell', { stop: () => {} } as AudioBufferSourceNode);
  }

  play(soundId: string, volume: number) {
    this.ensureContext();
    this.stop(soundId);

    const normalizedVolume = volume / 100;

    switch (soundId) {
      case 'wind':
        this.playWind(normalizedVolume);
        break;
      case 'wooden_door':
        this.playWoodenDoor(normalizedVolume);
        break;
      case 'rain':
        this.playRain(normalizedVolume);
        break;
      case 'whisper':
        this.playWhisper(normalizedVolume);
        break;
      case 'heartbeat':
        this.playHeartbeat(normalizedVolume);
        break;
      case 'bell':
        this.playBell(normalizedVolume);
        break;
    }
  }

  stop(soundId: string) {
    const source = this.sources.get(soundId);
    if (source) {
      try {
        source.stop();
        source.disconnect();
      } catch (e) {}
      this.sources.delete(soundId);
    }

    const gainNode = this.gainNodes.get(soundId);
    if (gainNode) {
      try {
        gainNode.disconnect();
      } catch (e) {}
      this.gainNodes.delete(soundId);
    }

    // 清理 interval
    const interval = this.intervals.get(soundId);
    if (interval) {
      clearInterval(interval);
      this.intervals.delete(soundId);
    }
    const timeout = this.intervals.get(soundId + '_timeout');
    if (timeout) {
      clearTimeout(timeout);
      this.intervals.delete(soundId + '_timeout');
    }
  }

  setVolume(soundId: string, volume: number) {
    const gainNode = this.gainNodes.get(soundId);
    if (gainNode && this.audioContext) {
      gainNode.gain.setTargetAtTime(volume / 100 * 0.3, this.audioContext.currentTime, 0.1);
    }
  }

  stopAll() {
    this.sources.forEach((_, id) => this.stop(id));
  }
}

const SoundGeneratorPage: React.FC = () => {
  const [sounds, setSounds] = useState<SoundEffect[]>(initialSounds);
  const [masterVolume, setMasterVolume] = useState(70);
  const [isMasterPlaying, setIsMasterPlaying] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const synthesizerRef = useRef<AudioSynthesizer | null>(null);

  useEffect(() => {
    synthesizerRef.current = new AudioSynthesizer();
    return () => {
      synthesizerRef.current?.stopAll();
    };
  }, []);

  const enableAudio = () => {
    synthesizerRef.current?.ensureContext();
    setIsAudioEnabled(true);
  };

  const toggleSound = (soundId: string) => {
    if (!isAudioEnabled) {
      enableAudio();
    }

    setSounds(prev => prev.map(sound => {
      if (sound.id === soundId) {
        const newIsPlaying = !sound.isPlaying;
        if (newIsPlaying) {
          synthesizerRef.current?.play(soundId, sound.volume * masterVolume / 100);
        } else {
          synthesizerRef.current?.stop(soundId);
        }
        return { ...sound, isPlaying: newIsPlaying };
      }
      return sound;
    }));
  };

  const updateVolume = (soundId: string, volume: number) => {
    setSounds(prev => prev.map(sound => {
      if (sound.id === soundId) {
        if (sound.isPlaying) {
          synthesizerRef.current?.setVolume(soundId, volume * masterVolume / 100);
        }
        return { ...sound, volume };
      }
      return sound;
    }));
  };

  const toggleMaster = () => {
    if (!isAudioEnabled) {
      enableAudio();
    }

    if (isMasterPlaying) {
      sounds.forEach(sound => {
        if (sound.isPlaying) {
          synthesizerRef.current?.stop(sound.id);
        }
      });
      setSounds(prev => prev.map(s => ({ ...s, isPlaying: false })));
      setIsMasterPlaying(false);
    } else {
      setIsMasterPlaying(true);
      sounds.forEach(sound => {
        if (sound.volume > 0) {
          synthesizerRef.current?.play(sound.id, sound.volume * masterVolume / 100);
        }
      });
      setSounds(prev => prev.map(s => ({ ...s, isPlaying: s.volume > 0 })));
    }
  };

  const resetAll = () => {
    synthesizerRef.current?.stopAll();
    setSounds(initialSounds);
    setIsMasterPlaying(false);
  };

  const activeSounds = sounds.filter(s => s.isPlaying).length;

  const presets = [
    { name: '古宅夜行', sounds: ['wind', 'wooden_door', 'rain'] },
    { name: '荒村雨夜', sounds: ['rain', 'wind', 'whisper'] },
    { name: '密室恐惧', sounds: ['heartbeat', 'whisper'] },
    { name: '阴司之路', sounds: ['wind', 'bell', 'whisper'] },
  ];

  const applyPreset = (presetSounds: string[]) => {
    if (!isAudioEnabled) {
      enableAudio();
    }
    resetAll();
    setSounds(prev => prev.map(sound => {
      if (presetSounds.includes(sound.id)) {
        synthesizerRef.current?.play(sound.id, sound.volume * masterVolume / 100);
        return { ...sound, isPlaying: true };
      }
      return sound;
    }));
    setIsMasterPlaying(true);
  };

  return (
    <div className="sound-generator">
      {/* Header */}
      <div className="tool-header">
        <Music size={40} className="header-icon float-animation" />
        <h1 className="tool-title">氛围音匣</h1>
        <Volume2 size={40} className="header-icon float-animation" style={{ animationDelay: '0.3s' }} />
      </div>
      <p className="tool-subtitle">组合音效，创造独特的恐怖氛围</p>

      {/* 音频启用提示 */}
      {!isAudioEnabled && (
        <div className="audio-notice" onClick={enableAudio}>
          <div className="notice-content">
            <Play size={20} />
            <span>点击任意位置启用音频（浏览器要求）</span>
          </div>
        </div>
      )}

      {/* 主控制台 */}
      <div className="control-panel">
        <div className="control-header">
          <div className="control-brand">
            <div className="brand-icon">
              <Moon size={24} />
            </div>
            <div>
              <h2>法器控制台</h2>
              <p>{activeSounds > 0 ? `${activeSounds} 个音效正在运行` : '暂无音效'}</p>
            </div>
          </div>
          <div className="control-actions">
            <button className={`master-btn ${isMasterPlaying ? 'stop' : 'play'}`} onClick={toggleMaster}>
              {isMasterPlaying ? <><Square size={16} /> 停止</> : <><Play size={16} /> 播放全部</>}
            </button>
            <button className="reset-btn" onClick={resetAll}>
              <RefreshCw size={16} /> 重置
            </button>
          </div>
        </div>

        <div className="master-volume">
          <span>主音量</span>
          <input
            type="range"
            min="0"
            max="100"
            value={masterVolume}
            onChange={(e) => setMasterVolume(Number(e.target.value))}
            className="volume-slider"
          />
          <span className="volume-value">{masterVolume}%</span>
        </div>
      </div>

      {/* 音效网格 */}
      <div className="sounds-grid">
        {sounds.map((sound) => {
          const Icon = sound.icon;
          return (
            <div key={sound.id} className={`sound-card ${sound.isPlaying ? 'playing' : ''}`}>
              <div className="sound-header">
                <div className="sound-info">
                  <div className="sound-icon" style={{ background: `linear-gradient(135deg, ${sound.color}30, ${sound.color}10)` }}>
                    <Icon size={24} color={sound.color} />
                  </div>
                  <div>
                    <h3>{sound.name}</h3>
                    <p>{sound.description}</p>
                  </div>
                </div>
                <button
                  className={`play-btn ${sound.isPlaying ? 'stop' : ''}`}
                  onClick={() => toggleSound(sound.id)}
                >
                  {sound.isPlaying ? <Square size={16} /> : <Play size={16} />}
                </button>
              </div>

              <div className="volume-control">
                <Volume2 size={16} className="volume-icon" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sound.volume}
                  onChange={(e) => updateVolume(sound.id, Number(e.target.value))}
                  className="volume-slider"
                />
                <span className="volume-value">{sound.volume}%</span>
              </div>

              <div className="sound-status">
                <span className={`status-badge ${sound.isPlaying ? 'active' : ''}`}>
                  {sound.isPlaying ? '运行中' : '已停止'}
                </span>
                {sound.isPlaying && (
                  <div className="visualizer">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bar" style={{ animationDelay: `${i * 0.2}s` }} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 预设组合 */}
      <div className="presets-panel">
        <h3>氛围预设</h3>
        <div className="presets-grid">
          {presets.map((preset) => (
            <button key={preset.name} className="preset-btn" onClick={() => applyPreset(preset.sounds)}>
              <div className="preset-icon">
                {preset.name === '古宅夜行' && '🏚️'}
                {preset.name === '荒村雨夜' && '🌧️'}
                {preset.name === '密室恐惧' && '💀'}
                {preset.name === '阴司之路' && '👻'}
              </div>
              <span>{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="disclaimer">
        音效由 Web Audio API 实时合成生成，无需下载文件<br />
        建议佩戴耳机以获得最佳体验<br />
        <span className="warning">⚠️ 部分音效可能引起不适，请谨慎使用</span>
      </p>
    </div>
  );
};

export default SoundGeneratorPage;
