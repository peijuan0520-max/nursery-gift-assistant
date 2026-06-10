import {
  Baby,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Gift,
  Heart,
  Home,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  WandSparkles
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

type Route = "finder" | "recommendations" | "detail" | "dashboard";

const navItems: Array<{ route: Route; label: string }> = [
  { route: "finder", label: "礼品查找器" },
  { route: "recommendations", label: "智能推荐" },
  { route: "detail", label: "礼品解析" },
  { route: "dashboard", label: "家长助手" }
];

const products = [
  {
    title: "云朵感官积木套装",
    age: "6-18个月",
    price: "¥189",
    match: "98%",
    tone: "blue",
    tags: ["精细动作", "安全材质", "早教"],
    summary: "柔软圆角与不同纹理帮助宝宝练习抓握、堆叠和触觉探索。"
  },
  {
    title: "森林音乐启蒙盒",
    age: "1-3岁",
    price: "¥269",
    match: "94%",
    tone: "mint",
    tags: ["节奏感", "亲子互动", "耐用"],
    summary: "低分贝木质乐器组合，适合睡前或周末的轻松音乐游戏。"
  },
  {
    title: "小小园艺观察站",
    age: "3-5岁",
    price: "¥229",
    match: "91%",
    tone: "peach",
    tags: ["自然认知", "责任感", "创造力"],
    summary: "用透明观察盒和成长卡片记录种子发芽，让礼物延续数周惊喜。"
  }
];

const featureCards: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  { title: "安全优先", text: "过滤尖锐边缘、小零件风险和过高音量。", Icon: ShieldCheck },
  { title: "按阶段匹配", text: "结合月龄发展任务，避免买得太早或太晚。", Icon: Baby },
  { title: "少一点负担", text: "减少信息噪声，把选择压缩成可行动清单。", Icon: Heart }
];

const milestones = [
  "开始主动模仿大人动作",
  "喜欢重复搭建和推倒",
  "对声音、颜色和触感更敏感",
  "适合加入简单规则和轮流游戏"
];

function App() {
  const readRoute = () =>
    ((new URLSearchParams(window.location.search).get("page") as Route) || "finder");
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute());
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  const navigate = (next: Route) => {
    const url = new URL(window.location.href);
    url.searchParams.set("page", next);
    window.history.pushState({}, "", url);
    setRoute(next);
  };

  return (
    <div className="app-shell">
      <TopNav route={route} navigate={navigate} />
      {route === "finder" && <FinderPage navigate={navigate} />}
      {route === "recommendations" && <RecommendationsPage navigate={navigate} />}
      {route === "detail" && <DetailPage navigate={navigate} />}
      {route === "dashboard" && <DashboardPage navigate={navigate} />}
    </div>
  );
}

function TopNav({ route, navigate }: { route: Route; navigate: (route: Route) => void }) {
  return (
    <header className="top-nav">
      <button className="brand" onClick={() => navigate("finder")} aria-label="返回首页">
        <span className="brand-mark">
          <Gift size={22} />
        </span>
        <span>
          <strong>Nursery Guide</strong>
          <small>幼儿成长选礼指南</small>
        </span>
      </button>

      <nav className="desktop-nav" aria-label="主导航">
        {navItems.map((item) => (
          <button
            key={item.route}
            className={item.route === route ? "active" : ""}
            onClick={() => navigate(item.route)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button className="menu-button" aria-label="打开菜单">
        <Menu size={22} />
      </button>
    </header>
  );
}

function FinderPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <main>
      <section className="hero finder-hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={16} /> Calm co-pilot for gifting</span>
          <h1>给每个成长阶段，找到刚刚好的礼物。</h1>
          <p>
            通过年龄、兴趣、发展目标和预算，快速筛出安全、有意义、不会制造噪音压力的幼儿礼物。
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate("recommendations")}>
              开始智能匹配 <ChevronRight size={18} />
            </button>
            <button className="secondary-button">查看成长指南</button>
          </div>
        </div>

        <div className="finder-card" aria-label="礼品查找表单">
          <div className="form-header">
            <WandSparkles size={24} />
            <div>
              <h2>礼品查找器</h2>
              <p>3 步生成温柔、实用的推荐清单</p>
            </div>
          </div>
          <label>
            宝宝年龄
            <select defaultValue="1-3">
              <option value="0-1">0-12个月</option>
              <option value="1-3">1-3岁</option>
              <option value="3-5">3-5岁</option>
            </select>
          </label>
          <label>
            礼物目标
            <div className="chip-grid">
              <span>精细动作</span>
              <span>语言启蒙</span>
              <span>创造力</span>
              <span>亲子互动</span>
            </div>
          </label>
          <label>
            预算
            <div className="range-row">
              <span>¥100</span>
              <input type="range" min="100" max="800" defaultValue="300" />
              <span>¥800</span>
            </div>
          </label>
          <button className="primary-button full" onClick={() => navigate("recommendations")}>
            生成推荐
          </button>
        </div>
      </section>

      <section className="section-grid">
        {featureCards.map(({ title, text, Icon }) => (
          <article className="soft-card" key={title}>
            <span className="icon-bubble"><Icon size={22} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

function RecommendationsPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <main className="page-grid">
      <aside className="filter-panel">
        <span className="eyebrow"><Search size={16} /> 筛选条件</span>
        <h1>为 1-3 岁宝宝找到 12 个高匹配礼物</h1>
        <div className="filter-stack">
          <button className="filter-chip active">全部</button>
          <button className="filter-chip">早教</button>
          <button className="filter-chip">安抚</button>
          <button className="filter-chip">户外</button>
        </div>
        <div className="assistant-note">
          <Sparkles size={20} />
          <p>优先推荐可长期使用、可亲子共玩、收纳压力低的礼物。</p>
        </div>
      </aside>

      <section className="product-list">
        {products.map((product) => (
          <article className={`product-card ${product.tone}`} key={product.title}>
            <button className="heart-button" aria-label="收藏">
              <Heart size={20} />
            </button>
            <div className="product-visual">
              <Gift size={54} />
            </div>
            <div className="product-body">
              <div className="product-meta">
                <span>{product.age}</span>
                <strong>{product.match} 匹配</strong>
              </div>
              <h2>{product.title}</h2>
              <p>{product.summary}</p>
              <div className="tag-row">
                {product.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="product-footer">
                <strong>{product.price}</strong>
                <button className="secondary-button small" onClick={() => navigate("detail")}>
                  查看解析
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function DetailPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <main>
      <section className="detail-hero">
        <div className="detail-visual">
          <Gift size={92} />
          <span className="floating-badge"><Star size={16} /> 98% 匹配</span>
        </div>
        <div className="detail-copy">
          <span className="eyebrow"><BookOpen size={16} /> 深入解析</span>
          <h1>云朵感官积木套装</h1>
          <p>
            适合 6-18 个月宝宝探索触觉和抓握动作。圆润大颗粒、可水洗材质和轻柔颜色，
            让它成为安全且不打扰家庭节奏的礼物。
          </p>
          <div className="score-grid">
            <Score label="安全性" value="A+" />
            <Score label="耐玩度" value="4.8" />
            <Score label="收纳压力" value="低" />
          </div>
          <button className="primary-button" onClick={() => navigate("dashboard")}>
            加入成长计划
          </button>
        </div>
      </section>

      <section className="analysis-grid">
        <article className="soft-card wide">
          <h2>为什么适合现在</h2>
          <ul className="check-list">
            {milestones.map((item) => (
              <li key={item}><Check size={18} /> {item}</li>
            ))}
          </ul>
        </article>
        <article className="soft-card">
          <h2>送礼提示</h2>
          <p>搭配一张“本周一起玩的 5 分钟小游戏”卡片，会比单独送玩具更容易被家庭持续使用。</p>
        </article>
      </section>
    </main>
  );
}

function DashboardPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <main className="dashboard">
      <section className="dashboard-header">
        <div>
          <span className="eyebrow"><Home size={16} /> 家长仪表板</span>
          <h1>你的育儿礼物助手</h1>
          <p>追踪成长阶段、收藏礼物、安排重要日期，让每次选择都更从容。</p>
        </div>
        <button className="primary-button" onClick={() => navigate("finder")}>新增礼物任务</button>
      </section>

      <section className="dashboard-grid">
        <article className="assistant-card">
          <MessageCircle size={28} />
          <h2>今天可以问我</h2>
          <p>“2 岁宝宝生日，预算 300 元，不想买太吵的玩具，有什么推荐？”</p>
          <button className="secondary-button small">打开助手</button>
        </article>
        <article className="timeline-card">
          <h2>近期提醒</h2>
          {["周五：外甥女 2 岁生日", "下周：儿童节礼物确认", "本月：整理收藏清单"].map((item) => (
            <div className="timeline-item" key={item}>
              <CalendarDays size={18} />
              <span>{item}</span>
            </div>
          ))}
        </article>
        <article className="timeline-card">
          <h2>成长洞察</h2>
          <div className="progress-row">
            <span>精细动作</span>
            <strong>72%</strong>
          </div>
          <div className="progress-bar"><span style={{ width: "72%" }} /></div>
          <div className="progress-row">
            <span>语言互动</span>
            <strong>58%</strong>
          </div>
          <div className="progress-bar"><span style={{ width: "58%" }} /></div>
        </article>
        <article className="assistant-card mint">
          <Bell size={28} />
          <h2>收藏清单</h2>
          <p>已收藏 8 个礼物，其中 3 个适合 1-3 岁当前阶段。</p>
          <button className="secondary-button small" onClick={() => navigate("recommendations")}>查看推荐</button>
        </article>
      </section>
    </main>
  );
}

function Score({ label, value }: { label: string; value: string }) {
  return (
    <div className="score-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default App;
