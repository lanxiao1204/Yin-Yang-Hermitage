import React from 'react';
import { Trophy, Medal, Star, Crown, Ghost, Flame, Moon, Sparkles, Clock, CheckCircle, BookOpen, Megaphone, Scale } from 'lucide-react';
import type { UserStats } from '../App';
import './Achievements.css';

interface AchievementsProps {
  stats: UserStats;
}

const achievementIcons: Record<string, React.ReactNode> = {
  '🔮': <Ghost size={24} />,
  '📖': <BookOpen size={24} />,
  '🌙': <Moon size={24} />,
  '📢': <Megaphone size={24} />,
  '⚖️': <Scale size={24} />,
  '☯️': <Scale size={24} />,
};

const Achievements: React.FC<AchievementsProps> = ({ stats }) => {
  const unlockedCount = stats.achievements.filter(a => a.unlocked).length;
  const totalCount = stats.achievements.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  const getLevel = () => {
    if (progressPercent >= 100) return { name: '阴阳通', color: '#d4af37', icon: Crown };
    if (progressPercent >= 80) return { name: '驭鬼者', color: '#a855f7', icon: Ghost };
    if (progressPercent >= 60) return { name: '探灵人', color: '#3b82f6', icon: Moon };
    if (progressPercent >= 40) return { name: '夜访者', color: '#22c55e', icon: Star };
    if (progressPercent >= 20) return { name: '窥秘者', color: '#f97316', icon: Medal };
    return { name: '初入阴间', color: '#6b7280', icon: Flame };
  };

  const level = getLevel();
  const LevelIcon = level.icon;

  return (
    <div className="achievements-page">
      {/* Header */}
      <div className="tool-header">
        <Trophy size={40} className="header-icon float-animation" />
        <h1 className="tool-title">成就殿堂</h1>
        <Medal size={40} className="header-icon float-animation" style={{ animationDelay: '0.3s' }} />
      </div>
      <p className="tool-subtitle">探索阴间的足迹，解锁属于你的荣耀</p>

      {/* 用户等级卡片 */}
      <div className="level-card">
        <div className="level-content">
          <div className="level-badge">
            <div className="level-icon-wrapper" style={{ borderColor: level.color }}>
              <LevelIcon size={32} color={level.color} />
            </div>
            <h2 style={{ color: level.color }}>{level.name}</h2>
            <p>当前等级</p>
          </div>

          <div className="level-stats">
            <div className="progress-section">
              <div className="progress-header">
                <span>成就进度</span>
                <span className="progress-value">{unlockedCount} / {totalCount}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-number">{stats.divinationCount}</div>
                <div className="stat-label">占卜次数</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">{stats.storyGenerated}</div>
                <div className="stat-label">故事生成</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">{stats.votesCast}</div>
                <div className="stat-label">投票次数</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">{stats.sharesMade}</div>
                <div className="stat-label">分享次数</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 成就列表 */}
      <div className="achievements-grid">
        {stats.achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`achievement-card ${achievement.unlocked ? 'unlocked' : ''}`}
          >
            <div className={`achievement-icon-wrapper ${achievement.unlocked ? '' : 'locked'}`}>
              {achievementIcons[achievement.icon] || <span style={{ fontSize: '24px' }}>{achievement.icon}</span>}
            </div>

            <div className="achievement-info">
              <div className="achievement-header">
                <h3>{achievement.name}</h3>
                {achievement.unlocked && <CheckCircle size={16} className="check-icon" />}
              </div>
              <p>{achievement.description}</p>
              
              {achievement.unlocked && achievement.unlockedAt && (
                <div className="unlock-time">
                  <Clock size={12} />
                  解锁于 {achievement.unlockedAt.toLocaleDateString('zh-CN')}
                </div>
              )}
            </div>

            <span className={`status-tag ${achievement.unlocked ? 'unlocked' : ''}`}>
              {achievement.unlocked ? '已解锁' : '未解锁'}
            </span>
          </div>
        ))}
      </div>

      {/* 提示 */}
      <div className="tips-card">
        <div className="tips-icon">
          <Sparkles size={24} />
        </div>
        <div className="tips-content">
          <h3>解锁更多成就</h3>
          <ul>
            <li>• 完成第一次占卜，解锁「初窥天机」</li>
            <li>• 生成第一个恐怖故事，解锁「述魂者」</li>
            <li>• 使用网站功能超过10次，解锁「夜访者」</li>
            <li>• 分享内容3次，解锁「惊骇传播者」</li>
            <li>• 投票10次，解锁「审判者」</li>
            <li>• 解锁所有工具，成为「阴阳通」</li>
          </ul>
        </div>
      </div>

      <p className="disclaimer">
        成就数据保存在本地浏览器中，清除缓存将重置进度<br />
        更多成就 coming soon...
      </p>
    </div>
  );
};

export default Achievements;
