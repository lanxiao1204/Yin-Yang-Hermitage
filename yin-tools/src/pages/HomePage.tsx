import React from 'react';
import { Ghost, BookOpen, Calendar, Music, Flame, Sparkles, Scroll, Moon, Wind, ArrowRight, ThumbsUp } from 'lucide-react';
import type { UserStats } from '../App';
import './HomePage.css';

interface HomePageProps {
  onNavigate: (tab: string) => void;
  stats: UserStats;
}

const tools = [
  {
    id: 'divination',
    name: '阴阳占卜',
    description: '输入生辰或问题，抽取阴阳签文，窥探天机',
    icon: Ghost,
    color: '#dc2626',
    gradient: 'linear-gradient(135deg, rgba(139,0,0,0.3), rgba(220,38,38,0.1))',
    tag: '热门',
  },
  {
    id: 'story',
    name: '鬼话连篇',
    description: '选择关键词，生成短篇恐怖故事',
    icon: BookOpen,
    color: '#a855f7',
    gradient: 'linear-gradient(135deg, rgba(88,28,135,0.3), rgba(168,85,247,0.1))',
    tag: '推荐',
  },
  {
    id: 'calendar',
    name: '老黄历',
    description: '查看农历、节气、今日宜忌',
    icon: Calendar,
    color: '#d4af37',
    gradient: 'linear-gradient(135deg, rgba(180,83,9,0.3), rgba(212,175,55,0.1))',
    tag: '实用',
  },
  {
    id: 'sound',
    name: '氛围音匣',
    description: '组合恐怖音效，创建独特氛围',
    icon: Music,
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, rgba(30,58,138,0.3), rgba(59,130,246,0.1))',
    tag: '沉浸',
  },
];

const HomePage: React.FC<HomePageProps> = ({ onNavigate, stats }) => {
  const unlockedAchievements = stats.achievements.filter(a => a.unlocked);

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-decoration">
          <div className="hero-ring-1" />
          <div className="hero-ring-2" />
        </div>
        
        <div className="hero-content">
          <div className="hero-icon">
            <Moon size={48} className="float-animation" />
          </div>
          <h1 className="hero-title">探索阴阳边界</h1>
          <p className="hero-subtitle">
            通阴阳之理，晓吉凶之道。在此窥探未知的神秘领域
            <br />
            <span className="hero-note">仅供娱乐，切勿迷信</span>
          </p>
          
          {/* 用户统计 */}
          <div className="stats-bar">
            <div className="stat-item">
              <div className="stat-value">{stats.divinationCount}</div>
              <div className="stat-label">占卜次数</div>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <div className="stat-value">{stats.storyGenerated}</div>
              <div className="stat-label">故事生成</div>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <div className="stat-value">{unlockedAchievements.length}</div>
              <div className="stat-label">成就解锁</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="tools-section">
        <div className="section-header">
          <div className="section-title">
            <Flame size={24} className="title-icon" />
            <h2>核心工具</h2>
          </div>
          <span className="section-hint">选择工具开始探索</span>
        </div>

        <div className="tools-grid">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                className="tool-card"
                onClick={() => onNavigate(tool.id)}
                style={{ background: tool.gradient }}
              >
                <div className="tool-card-header" style={{ background: `linear-gradient(135deg, ${tool.color}20, ${tool.color}10)` }}>
                  <Icon size={32} color={tool.color} className="tool-icon" />
                  <span className="tool-tag" style={{ background: `${tool.color}30`, color: tool.color }}>
                    {tool.tag}
                  </span>
                </div>
                <div className="tool-card-body">
                  <h3 className="tool-name">{tool.name}</h3>
                  <p className="tool-description">{tool.description}</p>
                  <div className="tool-action">
                    <span>立即使用</span>
                    <ArrowRight size={16} className="arrow-icon" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="features-card">
          <div className="feature-item">
            <Sparkles size={24} className="feature-icon" />
            <h3>轻互动体验</h3>
            <p>投票评价、成就系统、社交分享，让探索充满乐趣</p>
          </div>
          <div className="feature-item">
            <Wind size={24} className="feature-icon" />
            <h3>沉浸式氛围</h3>
            <p>精心设计的视觉效果与音效，体验中式恐怖美学</p>
          </div>
          <div className="feature-item">
            <Scroll size={24} className="feature-icon" />
            <h3>文化传承</h3>
            <p>融合传统占卜、农历节气等元素，娱乐中了解东方神秘学</p>
          </div>
        </div>
      </section>

      {/* Recent Achievements */}
      {unlockedAchievements.length > 0 && (
        <section className="achievements-section">
          <div className="section-header">
            <ThumbsUp size={20} className="title-icon gold" />
            <h2>最近解锁</h2>
          </div>
          <div className="achievements-list">
            {unlockedAchievements.slice(-3).map(achievement => (
              <div key={achievement.id} className="achievement-badge">
                <span className="achievement-icon">{achievement.icon}</span>
                <div className="achievement-info">
                  <div className="achievement-name">{achievement.name}</div>
                  <div className="achievement-desc">{achievement.description}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
