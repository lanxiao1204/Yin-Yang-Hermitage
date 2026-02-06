import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, Ghost, Moon, Wind, Flame, Skull, RefreshCw, Share2, ThumbsUp, Download } from 'lucide-react';
import './StoryGenerator.css';

interface StoryGeneratorProps {
  onComplete: () => void;
}

const scenes = [
  { value: 'ancient_mansion', label: '古宅深院' },
  { value: 'cemetery', label: '荒坟野冢' },
  { value: 'temple', label: '破庙古寺' },
  { value: 'village', label: '荒村孤寨' },
  { value: 'hospital', label: '废弃医院' },
  { value: 'school', label: '午夜学堂' },
];

const characters = [
  { value: 'ghost_bride', label: '红衣新娘' },
  { value: 'old_woman', label: '白发老妪' },
  { value: 'child', label: '无面孩童' },
  { value: 'scholar', label: '落魄书生' },
  { value: 'monk', label: '游方道士' },
  { value: 'unknown', label: '无名存在' },
];

const events = [
  { value: 'revenge', label: '冤魂索命' },
  { value: 'curse', label: '诅咒传承' },
  { value: 'betrayal', label: '背叛之怨' },
  { value: 'ritual', label: '禁忌仪式' },
  { value: 'possession', label: '附身夺舍' },
  { value: 'mystery', label: '未解之谜' },
];

const twists = [
  { value: 'identity', label: '身份反转' },
  { value: 'time', label: '时空错位' },
  { value: 'dream', label: '黄粱一梦' },
  { value: 'cycle', label: '轮回宿命' },
  { value: 'truth', label: '真相大白' },
  { value: 'open', label: '开放式结局' },
];

const storyTemplates: Record<string, Record<string, string[]>> = {
  ancient_mansion: {
    ghost_bride: [
      '清冷的月光透过斑驳的窗棂，照在那件鲜红的嫁衣上。百年来，每个月圆之夜，她都会在宅子里游荡，寻找着她那从未见过面的新郎...',
      '传说这座宅子的主人曾强娶了一位民女，婚礼当晚，新娘子穿着红衣吊死在了新房。从那以后，每个穿红衣的女子都会莫名失踪...',
    ],
    old_woman: [
      '守了这座宅子六十年的婆婆，从不让外人进入东厢房。直到那个雨夜，好奇的年轻人推开了那扇门，看到了满墙的遗照...',
    ],
    child: [
      '老宅的阁楼里时常传来孩童的笑声，但这座宅子已经荒废了三代。据说，那个孩子一直在等一个人陪他玩捉迷藏...',
    ],
  },
  cemetery: {
    ghost_bride: [
      '乱葬岗上新添了一座无名坟，坟前却摆着全套的嫁衣首饰。守墓人说，这墓里葬的是一个穿红嫁衣被活埋的女子...',
    ],
    scholar: [
      '落魄书生在乱葬岗避雨，借宿荒坟之间。夜半，有身着古装的文人与他吟诗作对，天明才发现，那些都是无字碑...',
    ],
    monk: [
      '游方道士路过乱葬岗，察觉此处阴气冲天。他设坛作法，却发现自己镇压的是百年前被冤枉致死的自己...',
    ],
  },
  temple: {
    monk: [
      '破败的古庙里住着一个疯癫的老道，他说庙里镇压着一个千年邪祟。直到有人发现，那邪祟就是他自己...',
    ],
    child: [
      '古庙的供桌下常传来孩童的哭声，但庙里早已没有香客。有人说，那是百年前被当作祭品的孩子，还在等待救赎...',
    ],
    old_woman: [
      '古庙的偏殿里住着一个白发苍苍的老婆婆，她说在等儿子归来。可寺里的僧人都说，那偏殿已经锁了三百年...',
    ],
  },
  village: {
    child: [
      '村子里流传着这样一个规矩：天黑后不许出门。因为一旦出门，就会遇到那个在找玩伴的孩子，而玩过的人都没有回来...',
    ],
    unknown: [
      '荒村里不时传来唢呐声，却看不到送亲的队伍。老人们说，那是阴间的迎亲队伍，一旦被缠上，就会变成其中一员...',
    ],
    old_woman: [
      '村子里的狗在夜里总是对着空无一人的巷子狂吠。村民们知道，那是"它们"又来了，而这一次，不知谁家要倒霉...',
    ],
  },
  hospital: {
    ghost_bride: [
      '废弃医院的三楼手术室，时常传出女人的哭声。值夜班的保安说，那是十年前死在手术台上的新娘，还在找她的新郎...',
    ],
    child: [
      '废弃的儿科病房里，时常传来孩子的笑声。探险者进去后才发现，所有的玩具都会自己动，而那些"孩子"都在等着新玩伴...',
    ],
    scholar: [
      '废弃医院的精神科还留着一位"病人"，他说自己是大夫。后来的人才发现，他确实是这里的主治医师，只是已经死了二十年...',
    ],
  },
  school: {
    child: [
      '午夜时分，空无一人的教室里总会传出读书声。保安去查看时，发现黑板上写满了同一个名字，而那正是他的名字...',
    ],
    ghost_bride: [
      '学校的老礼堂在月夜里会变成红色，有学生看到穿着红嫁衣的女子在台上跳舞。据说，那是多年前在这里自杀的女教师...',
    ],
    unknown: [
      '学校的钟楼每到午夜就会敲响十三下，而在那第十三下响起时，所有的镜子都会映出不该存在的东西...',
    ],
  },
};

const twistTemplates: Record<string, string> = {
  identity: '然而，真相远比想象中可怕——那追寻的厉鬼，正是自己死后的模样；那受害者，竟是前世的自己。',
  time: '当一切结束时，他才发现这不过是一场梦。但枕边那枚来自古代的铜钱，却证明了一切都曾真实发生。',
  dream: '醒来时，阳光正好。但那隐隐作痛的后背，让他想起了梦中被附身的感觉。镜子里的自己，似乎也在对他笑...',
  cycle: '故事结束了，但传说还在继续。下一个听到这个故事的人，也许就会成为故事中的主角，永远轮回...',
  truth: '原来，这一切都是一个局。那个厉鬼要的不是复仇，而是让真相大白——凶手，一直都在围观的人群中。',
  open: '门开了，又关上。没有人知道里面究竟发生了什么，只留下一串湿漉漉的脚印，延伸向未知的黑暗...',
};

const StoryGenerator: React.FC<StoryGeneratorProps> = ({ onComplete }) => {
  const [selectedScene, setSelectedScene] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('');
  const [selectedTwist, setSelectedTwist] = useState('');
  const [generatedStory, setGeneratedStory] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [votes, setVotes] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);
  const [savedStories, setSavedStories] = useState<string[]>([]);
  
  const textIndex = useRef(0);

  const generateStory = () => {
    if (!selectedScene || !selectedCharacter) {
      alert('请至少选择场景和角色');
      return;
    }

    setIsGenerating(true);
    setDisplayedText('');
    textIndex.current = 0;

    const sceneStories = storyTemplates[selectedScene]?.[selectedCharacter] || storyTemplates.ancient_mansion.ghost_bride;
    const mainStory = sceneStories[Math.floor(Math.random() * sceneStories.length)];
    const twist = selectedTwist ? twistTemplates[selectedTwist] : '';
    
    const eventContext = selectedEvent ? `这一切都与那${events.find(e => e.value === selectedEvent)?.label}有关。` : '';
    
    const fullStory = `${mainStory}${eventContext}${twist ? '\n\n' + twist : ''}`;
    setGeneratedStory(fullStory);

    setTimeout(() => {
      setIsGenerating(false);
      typeWriter(fullStory);
      onComplete();
    }, 1500);
  };

  const typeWriter = (text: string) => {
    const timer = setInterval(() => {
      if (textIndex.current < text.length) {
        setDisplayedText(text.slice(0, textIndex.current + 1));
        textIndex.current++;
      } else {
        clearInterval(timer);
      }
    }, 30);
  };

  const handleVote = () => {
    if (hasVoted) {
      alert('您已经投过票了');
      return;
    }
    setVotes(prev => prev + 1);
    setHasVoted(true);
    alert('感谢您的评价');
  };

  const handleSave = () => {
    if (generatedStory) {
      setSavedStories(prev => [generatedStory, ...prev].slice(0, 5));
      alert('故事已保存');
    }
  };

  const reset = () => {
    setSelectedScene('');
    setSelectedCharacter('');
    setSelectedEvent('');
    setSelectedTwist('');
    setGeneratedStory('');
    setDisplayedText('');
    setHasVoted(false);
  };

  return (
    <div className="story-generator">
      {/* Header */}
      <div className="tool-header">
        <BookOpen size={40} className="header-icon float-animation" />
        <h1 className="tool-title">鬼话连篇</h1>
        <Ghost size={40} className="header-icon float-animation" style={{ animationDelay: '0.3s' }} />
      </div>
      <p className="tool-subtitle">选择元素，生成属于你的恐怖故事</p>

      <div className="generator-layout">
        {/* 选择区域 */}
        <div className="selection-panel">
          <div className="input-card">
            <h3 className="input-title">故事元素</h3>
            
            <div className="input-group">
              <label>🏚️ 场景</label>
              <select
                value={selectedScene}
                onChange={(e) => setSelectedScene(e.target.value)}
                className="yin-select"
              >
                <option value="">选择故事场景</option>
                {scenes.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label>👤 角色</label>
              <select
                value={selectedCharacter}
                onChange={(e) => setSelectedCharacter(e.target.value)}
                className="yin-select"
              >
                <option value="">选择主要角色</option>
                {characters.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label>⚔️ 事件 <span className="optional">可选</span></label>
              <select
                value={selectedEvent}
                onChange={(e) => setSelectedEvent(e.target.value)}
                className="yin-select"
              >
                <option value="">选择核心事件</option>
                {events.map(e => (
                  <option key={e.value} value={e.value}>{e.label}</option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label>🎭 反转 <span className="optional">可选</span></label>
              <select
                value={selectedTwist}
                onChange={(e) => setSelectedTwist(e.target.value)}
                className="yin-select"
              >
                <option value="">选择结局反转</option>
                {twists.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <button className="generate-btn" onClick={generateStory} disabled={isGenerating}>
              <Flame size={20} />
              {isGenerating ? '构思中...' : '生成故事'}
            </button>

            {generatedStory && (
              <button className="reset-btn" onClick={reset}>
                <RefreshCw size={16} /> 重新选择
              </button>
            )}
          </div>

          {savedStories.length > 0 && (
            <div className="saved-card">
              <h3 className="input-title">已保存</h3>
              {savedStories.map((story, index) => (
                <div key={index} className="saved-item">
                  {story.slice(0, 30)}...
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 故事展示区域 */}
        <div className="story-display">
          <div className="story-card">
            {isGenerating ? (
              <div className="generating-state">
                <div className="loading-spinner" />
                <div className="loading-text">
                  <Wind size={16} className="pulse" />
                  <span>正在编织恐怖故事...</span>
                </div>
              </div>
            ) : displayedText ? (
              <div className="story-content">
                <div className="story-header">
                  <div className="story-meta">
                    <Moon size={20} className="meta-icon" />
                    <span>
                      {scenes.find(s => s.value === selectedScene)?.label} · 
                      {characters.find(c => c.value === selectedCharacter)?.label}
                    </span>
                  </div>
                  <div className="story-tags">
                    {selectedEvent && (
                      <span className="tag">{events.find(e => e.value === selectedEvent)?.label}</span>
                    )}
                    {selectedTwist && (
                      <span className="tag primary">{twists.find(t => t.value === selectedTwist)?.label}</span>
                    )}
                  </div>
                </div>

                <div className="story-text">
                  <pre>{displayedText}<span className="cursor">|</span></pre>
                </div>

                <div className="story-actions">
                  <div className="action-group">
                    <button className="action-btn" onClick={handleVote} disabled={hasVoted}>
                      <ThumbsUp size={16} /> 精彩 ({votes})
                    </button>
                    <button className="action-btn" onClick={handleSave}>
                      <Download size={16} /> 保存
                    </button>
                  </div>
                  <button className="action-btn share" onClick={() => alert('分享成功')}>
                    <Share2 size={16} /> 分享故事
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <Skull size={64} />
                <p>选择元素，点击生成按钮</p>
                <p className="hint">让恐怖的故事在此浮现...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="disclaimer">
        生成的故事由预置模板组合而成，仅供娱乐<br />
        如有雷同，纯属巧合 · 睡前慎读
      </p>
    </div>
  );
};

export default StoryGenerator;
