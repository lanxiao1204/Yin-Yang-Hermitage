import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Sunrise, Sunset, Wind, Droplets, Flame, Leaf, Snowflake, Sun, Moon } from 'lucide-react';
import './CalendarTool.css';

const solarTerms = [
  { name: '立春', month: 2, day: 4 },
  { name: '雨水', month: 2, day: 19 },
  { name: '惊蛰', month: 3, day: 5 },
  { name: '春分', month: 3, day: 20 },
  { name: '清明', month: 4, day: 4 },
  { name: '谷雨', month: 4, day: 20 },
  { name: '立夏', month: 5, day: 5 },
  { name: '小满', month: 5, day: 21 },
  { name: '芒种', month: 6, day: 5 },
  { name: '夏至', month: 6, day: 21 },
  { name: '小暑', month: 7, day: 7 },
  { name: '大暑', month: 7, day: 22 },
  { name: '立秋', month: 8, day: 7 },
  { name: '处暑', month: 8, day: 23 },
  { name: '白露', month: 9, day: 7 },
  { name: '秋分', month: 9, day: 23 },
  { name: '寒露', month: 10, day: 8 },
  { name: '霜降', month: 10, day: 23 },
  { name: '立冬', month: 11, day: 7 },
  { name: '小雪', month: 11, day: 22 },
  { name: '大雪', month: 12, day: 7 },
  { name: '冬至', month: 12, day: 21 },
  { name: '小寒', month: 1, day: 5 },
  { name: '大寒', month: 1, day: 20 },
];

const zodiacAnimals = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

const festivals = [
  { month: 1, day: 1, name: '春节', type: 'major' },
  { month: 1, day: 15, name: '元宵节', type: 'major' },
  { month: 5, day: 5, name: '端午节', type: 'major' },
  { month: 7, day: 15, name: '中元节', type: 'major' },
  { month: 8, day: 15, name: '中秋节', type: 'major' },
  { month: 12, day: 30, name: '除夕', type: 'major' },
];

const CalendarTool: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [lunarInfo, setLunarInfo] = useState<any>(null);
  const [solarTerm, setSolarTerm] = useState<any>(null);

  useEffect(() => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth() + 1;
    const day = selectedDate.getDate();
    
    const zodiacIndex = (year - 4) % 12;
    const stemIndex = (year - 4) % 10;
    const branchIndex = (year - 4) % 12;
    
    const lunarMonths = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'];
    const lunarDays = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
      '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
      '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];
    
    const lunarMonthIndex = (month + 9) % 12;
    const lunarDayIndex = (day + 14) % 30;
    
    const festival = festivals.find(f => f.month === lunarMonthIndex + 1 && f.day === lunarDayIndex + 1);
    const term = solarTerms.find(t => t.month === month && Math.abs(t.day - day) <= 1);
    
    setLunarInfo({
      year: `${year}`,
      month: lunarMonths[lunarMonthIndex],
      day: lunarDays[lunarDayIndex],
      zodiac: zodiacAnimals[zodiacIndex],
      ganZhi: `${heavenlyStems[stemIndex]}${earthlyBranches[branchIndex]}`,
      festival: festival?.name
    });
    
    setSolarTerm(term);
  }, [selectedDate]);

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
  };

  const yi = ['祭祀', '祈福', '求嗣', '开光', '解除'];
  const ji = ['嫁娶', '安葬', '破土', '开市'];

  return (
    <div className="calendar-tool">
      {/* Header */}
      <div className="tool-header">
        <CalendarIcon size={40} className="header-icon" />
        <h1 className="tool-title">老黄历</h1>
        <Sunrise size={40} className="header-icon" />
      </div>
      <p className="tool-subtitle">择日吉凶，趋吉避凶</p>

      <div className="calendar-layout">
        {/* 左侧选择 */}
        <div className="calendar-sidebar">
          <div className="date-card">
            <label className="date-label">选择日期</label>
            <input
              type="date"
              value={selectedDate.toISOString().split('T')[0]}
              onChange={(e) => setSelectedDate(new Date(e.target.value))}
              className="date-input"
            />
            <button className="today-btn" onClick={handleToday}>
              <CalendarIcon size={16} /> 返回今日
            </button>
          </div>

          <div className="terms-card">
            <h3 className="card-title">二十四节气</h3>
            <div className="terms-grid">
              {solarTerms.map((term) => {
                const isCurrent = solarTerm?.name === term.name;
                return (
                  <div key={term.name} className={`term-item ${isCurrent ? 'active' : ''}`}>
                    {term.name}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 右侧信息 */}
        <div className="calendar-main">
          {lunarInfo && (
            <div className="lunar-card">
              <div className="paper-texture" />
              
              <div className="lunar-header">
                <div>
                  <div className="solar-date">{formatDate(selectedDate)}</div>
                  <div className="lunar-date">
                    {lunarInfo.month}月{lunarInfo.day}
                    {lunarInfo.festival && <span className="festival-tag">{lunarInfo.festival}</span>}
                  </div>
                </div>
                <div className="lunar-year">
                  <div className="ganzhi">{lunarInfo.ganZhi}年</div>
                  <div className="zodiac">{lunarInfo.zodiac}年</div>
                </div>
              </div>

              {solarTerm && (
                <div className="term-banner">
                  <Sun size={20} />
                  <div>
                    <div className="term-name">今日{solarTerm.name}</div>
                    <div className="term-desc">
                      {solarTerm.name === '清明' && '清明时节雨纷纷，路上行人欲断魂'}
                      {solarTerm.name === '冬至' && '冬至一阳生，阴阳转换时'}
                      {solarTerm.name === '立春' && '春回大地，万物复苏'}
                      {!['清明', '冬至', '立春'].includes(solarTerm.name) && '时气转换，注意调养'}
                    </div>
                  </div>
                </div>
              )}

              <div className="yiji-section">
                <div className="yi-box">
                  <div className="yi-header">
                    <div className="yi-badge">宜</div>
                    <span>今日宜</span>
                  </div>
                  <div className="yi-tags">
                    {yi.map((item, i) => (
                      <span key={i} className="yi-tag">{item}</span>
                    ))}
                  </div>
                </div>
                <div className="ji-box">
                  <div className="ji-header">
                    <div className="ji-badge">忌</div>
                    <span>今日忌</span>
                  </div>
                  <div className="ji-tags">
                    {ji.map((item, i) => (
                      <span key={i} className="ji-tag">{item}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="hours-section">
                <h4>今日时辰</h4>
                <div className="hours-grid">
                  {earthlyBranches.map((branch, index) => {
                    const isCurrent = new Date().getHours() >= ((index * 2 + 23) % 24);
                    return (
                      <div key={branch} className={`hour-item ${isCurrent ? 'current' : ''}`}>
                        <div className="hour-name">{branch}时</div>
                        <div className="hour-time">{(index * 2 + 23) % 24}:00-{(index * 2 + 1) % 24}:00</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="fortune-card">
            <Moon size={24} className="fortune-icon" />
            <div>
              <h3>今日运势</h3>
              <p>
                值此{lunarInfo?.zodiac}年{lunarInfo?.month}月{lunarInfo?.day}，
                {solarTerm ? `正值${solarTerm.name}，` : ''}
                阴阳交替之际，宜顺应天时，趋吉避凶。
                {lunarInfo?.ganZhi?.includes('甲') && '甲木参天，今日宜开拓创新。'}
                {lunarInfo?.ganZhi?.includes('乙') && '乙木柔韧，今日宜以柔克刚。'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="disclaimer">
        农历信息基于简化算法，仅供参考<br />
        传统历法博大精深，如有重要事宜请咨询专业人士
      </p>
    </div>
  );
};

export default CalendarTool;
