import React, { useState, useEffect } from 'react';
import { Home, Ghost, BookOpen, Calendar, Music, Trophy, Flame, Scroll } from 'lucide-react';
import HomePage from './pages/HomePage';
import DivinationTool from './pages/DivinationTool';
import StoryGenerator from './pages/StoryGenerator';
import CalendarTool from './pages/CalendarTool';
import SoundGenerator from './pages/SoundGenerator';
import Achievements from './pages/Achievements';
import './App.css';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface UserStats {
  divinationCount: number;
  storyGenerated: number;
  votesCast: number;
  sharesMade: number;
  achievements: Achievement[];
}

const defaultAchievements: Achievement[] = [
  { id: 'first_divination', name: '初窥天机', description: '完成第一次占卜', icon: '🔮', unlocked: false },
  { id: 'story_teller', name: '述魂者', description: '生成第一个恐怖故事', icon: '📖', unlocked: false },
  { id: 'night_wanderer', name: '夜访者', description: '使用网站超过10次', icon: '🌙', unlocked: false },
  { id: 'fear_spreader', name: '惊骇传播者', description: '分享内容3次', icon: '📢', unlocked: false },
  { id: 'master_voter', name: '审判者', description: '投票10次', icon: '⚖️', unlocked: false },
  { id: 'master_explorer', name: '阴阳通', description: '解锁所有工具', icon: '☯️', unlocked: false },
];

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [userStats, setUserStats] = useState<UserStats>({
    divinationCount: 0,
    storyGenerated: 0,
    votesCast: 0,
    sharesMade: 0,
    achievements: defaultAchievements,
  });

  // 检查成就
  useEffect(() => {
    const newAchievements = [...userStats.achievements];
    let changed = false;

    if (userStats.divinationCount >= 1 && !newAchievements[0].unlocked) {
      newAchievements[0].unlocked = true;
      newAchievements[0].unlockedAt = new Date();
      changed = true;
    }
    if (userStats.storyGenerated >= 1 && !newAchievements[1].unlocked) {
      newAchievements[1].unlocked = true;
      newAchievements[1].unlockedAt = new Date();
      changed = true;
    }
    if ((userStats.divinationCount + userStats.storyGenerated) >= 10 && !newAchievements[2].unlocked) {
      newAchievements[2].unlocked = true;
      newAchievements[2].unlockedAt = new Date();
      changed = true;
    }

    if (changed) {
      setUserStats(prev => ({ ...prev, achievements: newAchievements }));
    }
  }, [userStats.divinationCount, userStats.storyGenerated]);

  const updateStats = (key: keyof Omit<UserStats, 'achievements'>, value: number) => {
    setUserStats(prev => ({ ...prev, [key]: (prev[key] as number) + value }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onNavigate={setActiveTab} stats={userStats} />;
      case 'divination':
        return <DivinationTool onComplete={() => updateStats('divinationCount', 1)} />;
      case 'story':
        return <StoryGenerator onComplete={() => updateStats('storyGenerated', 1)} />;
      case 'calendar':
        return <CalendarTool />;
      case 'sound':
        return <SoundGenerator />;
      case 'achievements':
        return <Achievements stats={userStats} />;
      default:
        return <HomePage onNavigate={setActiveTab} stats={userStats} />;
    }
  };

  const menuItems = [
    { value: 'home', label: '首页', icon: Home },
    { value: 'divination', label: '阴阳占卜', icon: Ghost },
    { value: 'story', label: '鬼话连篇', icon: BookOpen },
    { value: 'calendar', label: '老黄历', icon: Calendar },
    { value: 'sound', label: '氛围音匣', icon: Music },
    { value: 'achievements', label: '成就', icon: Trophy },
  ];

  const unlockedCount = userStats.achievements.filter(a => a.unlocked).length;

  return (
    <div className="app-container">
      {/* 背景装饰 */}
      <div className="bg-decoration">
        <div className="glow-1" />
        <div className="glow-2" />
        <div className="glow-3" />
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo" onClick={() => setActiveTab('home')}>
            <div className="logo-icon">
              <Flame className="flame-icon" />
            </div>
            <span className="logo-text">阴阳斋</span>
          </div>
          <nav className="nav">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.value;
              return (
                <button
                  key={item.value}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.value)}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                  {item.value === 'achievements' && unlockedCount > 0 && (
                    <span className="badge">{unlockedCount}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Scroll size={20} />
            <span>阴阳斋 · 通阴阳之理</span>
          </div>
          <p className="footer-copy">© 2026 阴阳斋 | 仅供娱乐，切勿迷信</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
