import React, { useState } from 'react';
import { Ghost, Flame, Scroll, Sparkles, Wind, RefreshCw, Share2, ThumbsUp, HelpCircle, Clock } from 'lucide-react';
import './DivinationTool.css';

interface DivinationToolProps {
  onComplete: () => void;
}

interface DivinationResult {
  id: number;
  name: string;
  level: string;
  poem: string;
  interpretation: string;
  advice: string;
}

const divinationData: DivinationResult[] = [
  {
    id: 1,
    name: '第一签 · 天机签',
    level: '上吉',
    poem: '云开雾散见青天，守得云开见月明。\n前路虽有荆棘阻，终能踏破万重山。',
    interpretation: '此签预示时来运转，阴霾即将散去。无论前路如何坎坷，坚持本心终能成功。',
    advice: '保持耐心，好事多磨，切勿轻言放弃。'
  },
  {
    id: 2,
    name: '第二签 · 阴司签',
    level: '中吉',
    poem: '夜半钟声到客船，孤灯独影照无眠。\n莫道前路无知己，自有贵人暗中牵。',
    interpretation: '孤独时刻即将过去，会有贵人相助。虽然过程曲折，但结果向好。',
    advice: '多与人交流，保持开放心态，机遇自会来。'
  },
  {
    id: 3,
    name: '第三签 · 幽冥签',
    level: '平',
    poem: '黄泉路上无客栈，孤魂野鬼自徘徊。\n若问前程凶与吉，全凭一念转阴阳。',
    interpretation: '当前处境微妙，吉凶未定，全看个人选择。',
    advice: '三思而后行，每一个决定都可能改变结果。'
  },
  {
    id: 4,
    name: '第四签 · 鬼门签',
    level: '凶',
    poem: '鬼门关中走一走，奈何桥上望回头。\n前世今生皆有债，偿还方可得自由。',
    interpretation: '近期可能遇到阻碍，需要面对一些不愿面对的问题。',
    advice: '直面困难，勇于承担责任，才能突破困境。'
  },
  {
    id: 5,
    name: '第五签 · 轮回签',
    level: '上吉',
    poem: '六道轮回终有尽，因果循环自有期。\n善因善果终相随，福泽绵长后代继。',
    interpretation: '积德行善必有回报，当前的努力将带来长远收益。',
    advice: '继续行善积德，好运将持续降临。'
  },
  {
    id: 6,
    name: '第六签 · 阴阳签',
    level: '小吉',
    poem: '阴阳两隔一线牵，生死有命不由天。\n把握当下须尽力，莫待失去空悲叹。',
    interpretation: '提醒珍惜眼前，把握当下，不要等到失去才后悔。',
    advice: '及时行乐，珍惜身边的人和事。'
  },
  {
    id: 7,
    name: '第七签 · 魂魄签',
    level: '大凶',
    poem: '三魂七魄散如烟，孤灯夜雨照无眠。\n若问此身何处去，黄泉路上独徘徊。',
    interpretation: '警示当前处境危险，需要格外小心谨慎。',
    advice: '近期避免冒险，保守为上，静待时机。'
  },
  {
    id: 8,
    name: '第八签 · 通灵签',
    level: '中吉',
    poem: '通灵宝玉现真身，狐仙鬼怪皆退避。\n心怀正念行正道，邪祟自然不敢欺。',
    interpretation: '正气凛然，邪不压正。保持正念将逢凶化吉。',
    advice: '保持正直善良，不做亏心事，不怕鬼敲门。'
  },
];

const levelColors: Record<string, { bg: string; text: string; border: string }> = {
  '上吉': { bg: 'rgba(34, 197, 94, 0.2)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.5)' },
  '中吉': { bg: 'rgba(59, 130, 246, 0.2)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.5)' },
  '小吉': { bg: 'rgba(6, 182, 212, 0.2)', text: '#22d3ee', border: 'rgba(6, 182, 212, 0.5)' },
  '平': { bg: 'rgba(107, 114, 128, 0.2)', text: '#9ca3af', border: 'rgba(107, 114, 128, 0.5)' },
  '凶': { bg: 'rgba(249, 115, 22, 0.2)', text: '#fb923c', border: 'rgba(249, 115, 22, 0.5)' },
  '大凶': { bg: 'rgba(220, 38, 38, 0.2)', text: '#f87171', border: 'rgba(220, 38, 38, 0.5)' },
};

const DivinationTool: React.FC<DivinationToolProps> = ({ onComplete }) => {
  const [question, setQuestion] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [result, setResult] = useState<DivinationResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [stickPosition, setStickPosition] = useState(0);
  const [votes, setVotes] = useState({ up: 0, down: 0 });
  const [hasVoted, setHasVoted] = useState(false);
  const [shareCount, setShareCount] = useState(0);
  const [history, setHistory] = useState<DivinationResult[]>([]);

  const handleShake = () => {
    if (!question && !birthDate) {
      alert('请输入问题或生辰');
      return;
    }
    
    setIsShaking(true);
    setShowResult(false);
    setResult(null);
    
    let shakeCount = 0;
    const shakeInterval = setInterval(() => {
      setStickPosition(Math.random() * 20 - 10);
      shakeCount++;
      if (shakeCount > 15) {
        clearInterval(shakeInterval);
        setStickPosition(0);
        drawLot();
      }
    }, 100);
  };

  const drawLot = () => {
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * divinationData.length);
      const selected = divinationData[randomIndex];
      setResult(selected);
      setShowResult(true);
      setIsShaking(false);
      setHistory(prev => [selected, ...prev].slice(0, 5));
      onComplete();
    }, 500);
  };

  const handleShare = () => {
    setShareCount(prev => prev + 1);
    alert('分享成功');
  };

  const handleVote = () => {
    if (hasVoted) {
      alert('您已经投过票了');
      return;
    }
    setVotes(prev => ({ ...prev, up: prev.up + 1 }));
    setHasVoted(true);
    alert('投票成功');
  };

  const reset = () => {
    setQuestion('');
    setBirthDate('');
    setResult(null);
    setShowResult(false);
    setHasVoted(false);
    setVotes({ up: 0, down: 0 });
  };

  const colors = result ? levelColors[result.level] : levelColors['平'];

  return (
    <div className="divination-tool">
      {/* Header */}
      <div className="tool-header">
        <Ghost size={40} className="header-icon float-animation" />
        <h1 className="tool-title">阴阳占卜</h1>
        <Ghost size={40} className="header-icon float-animation" style={{ animationDelay: '0.5s' }} />
      </div>
      <p className="tool-subtitle">诚心问卜，天机自现</p>

      <div className="divination-layout">
        {/* 签筒区域 */}
        <div className="lot-container">
          <div className="smoke-effect">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="smoke-particle" style={{ animationDelay: `${i * 2}s` }} />
            ))}
          </div>

          <div className="lot-cylinder-container">
            <div className={`lot-cylinder ${isShaking ? 'shaking' : ''}`} style={{ transform: `rotate(${stickPosition}deg)` }}>
              <div className="cylinder-body">
                <div className="cylinder-text">求签问卜</div>
              </div>
              {isShaking && (
                <div className="lot-stick">
                  <div className="stick-label">签</div>
                </div>
              )}
            </div>
          </div>

          <button className="shake-btn" onClick={handleShake} disabled={isShaking}>
            <Flame size={20} />
            {isShaking ? '求签中...' : '诚心摇签'}
          </button>
        </div>

        {/* 输入区域 */}
        <div className="input-section">
          <div className="input-card">
            <h3 className="input-title">问卜信息</h3>
            <div className="input-group">
              <label>所问之事</label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="请输入你想问的问题（如：事业、感情、健康...）"
                className="yin-input"
              />
            </div>
            <div className="input-group">
              <label>生辰八字（可选）</label>
              <input
                type="text"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                placeholder="例如：1990年正月初一"
                className="yin-input"
              />
            </div>
            
            <div className="input-hints">
              <p><HelpCircle size={16} /> 心诚则灵，请诚心默念所问之事</p>
              <p><Clock size={16} /> 每日可多次求签，但同一问题不宜重复</p>
            </div>
          </div>

          {history.length > 0 && (
            <div className="history-card">
              <h3 className="input-title">最近求签</h3>
              {history.map((item, index) => (
                <div key={index} className="history-item">
                  <span>{item.name}</span>
                  <span className="level-tag" style={{ color: levelColors[item.level].text }}>
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 签文结果 */}
      {showResult && result && (
        <div className="result-container">
          <div className="result-paper">
            <div className="paper-decoration top-right">{result.level === '上吉' || result.level === '中吉' ? '吉' : result.level === '平' ? '平' : '凶'}</div>
            
            <div className="result-header">
              <h2>{result.name}</h2>
              <span className="level-badge" style={{ 
                background: colors.bg, 
                color: colors.text, 
                border: `1px solid ${colors.border}` 
              }}>
                {result.level}
              </span>
            </div>

            <div className="poem-section">
              <pre>{result.poem}</pre>
            </div>

            <div className="interpretation-section">
              <h4><Scroll size={18} /> 解签</h4>
              <p>{result.interpretation}</p>
            </div>
            <div className="interpretation-section">
              <h4><Sparkles size={18} /> 建议</h4>
              <p>{result.advice}</p>
            </div>

            <div className="result-actions">
              <div className="action-group">
                <button className="action-btn" onClick={handleVote} disabled={hasVoted}>
                  <ThumbsUp size={16} /> 灵验 ({votes.up})
                </button>
                <button className="action-btn" onClick={handleShare}>
                  <Share2 size={16} /> 分享 ({shareCount})
                </button>
              </div>
              <button className="action-btn primary" onClick={reset}>
                <RefreshCw size={16} /> 再求一签
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="disclaimer">
        此占卜仅供娱乐，结果由随机算法生成，请勿过度迷信<br />
        命运掌握在自己手中，积极向上才是最好的选择
      </p>
    </div>
  );
};

export default DivinationTool;
