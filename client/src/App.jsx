const stats = [
    { label: '文档总量', value: '2,416', note: '近 30 天新增 186 份' },
    { label: '知识专题', value: '84', note: '覆盖政工、制度、教育、会议' },
    { label: '实体节点', value: '1,962', note: '人物、机构、事件、制度要素' },
    { label: '检索命中率', value: '93%', note: '引用可回溯，支持语义检索' },
];

const collections = [
    {
        name: '政策制度库',
        count: '618 份',
        owner: '组织处',
        freshness: '今日更新',
    },
    {
        name: '会议纪要库',
        count: '352 份',
        owner: '办公室',
        freshness: '2 天前',
    },
    {
        name: '教育训练专题',
        count: '191 份',
        owner: '宣传处',
        freshness: '持续沉淀',
    },
    {
        name: '典型案例与简报',
        count: '427 份',
        owner: '研究室',
        freshness: '昨日更新',
    },
];

const recentDocs = [
    {
        title: '基层政治教育年度实施要点',
        type: 'PDF',
        source: '政策法规',
        status: '已入库',
        summary: '已提取 14 个主题词，建立 6 条制度关联。',
    },
    {
        title: '专题民主生活会纪要',
        type: 'DOCX',
        source: '会议材料',
        status: '待审核',
        summary: '系统识别 9 个行动项，建议补充责任单位标注。',
    },
    {
        title: '重点工作月报汇编',
        type: 'XLSX',
        source: '业务台账',
        status: '处理中',
        summary: '已完成表格结构解析，等待摘要与实体抽取。',
    },
];

const knowledgeMap = [
    { title: '主题脉络', value: '教育整顿', detail: '关联 46 份文档' },
    { title: '核心机构', value: '政治工作部', detail: '被引用 128 次' },
    { title: '高频事件', value: '阶段讲评会', detail: '跨 5 个专题聚类' },
    { title: '待补空白', value: '心理服务机制', detail: '推荐补充外部材料' },
];

const qaThreads = [
    {
        title: '如何快速追溯某项制度的版本演进？',
        refs: '引用 12 份制度文件',
        answer: '按发布时间、修订单位、引用链自动串联成版本时间线。',
    },
    {
        title: '近期会议中反复出现的重点问题是什么？',
        refs: '引用 8 份纪要与 3 份月报',
        answer: '聚焦干部作风、教育落地与督导反馈闭环三个方向。',
    },
];

const roadmap = [
    {
        phase: '01. 文档入库',
        time: '第 1-2 周',
        detail: '建立分类、命名、元数据规范，接入 PDF、DOCX、网页剪藏。',
    },
    {
        phase: '02. 知识沉淀',
        time: '第 3-4 周',
        detail: '生成摘要页、专题页、实体页，打通引用与来源回溯。',
    },
    {
        phase: '03. 检索问答',
        time: '第 5-6 周',
        detail: '上线关键词检索、语义检索和带引用问答。',
    },
    {
        phase: '04. 业务增强',
        time: '第 7-8 周',
        detail: '扩展整编智能体、专题研判与知识缺口发现。',
    },
];

function App() {
    return (
        <div className="knowledge-shell">
            <aside className="rail">
                <div className="brand">
                    <div className="brand-mark">KB</div>
                    <div>
                        <p>文档型知识库</p>
                        <h1>底座原型</h1>
                    </div>
                </div>
                <nav className="rail-nav" aria-label="Primary">
                    <button className="active">总览</button>
                    <button>资料入库</button>
                    <button>知识组织</button>
                    <button>检索问答</button>
                    <button>关系图谱</button>
                    <button>治理规则</button>
                </nav>
                <div className="rail-footer">
                    <p>当前场景</p>
                    <strong>政工知识信息建设</strong>
                    <span>支持文档沉淀、专题组织、知识追溯</span>
                </div>
            </aside>

            <main className="workspace">
                <section className="hero">
                    <div>
                        <p className="eyebrow">知识底座工作台</p>
                        <h2>先把资料沉淀成可查、可问、可追溯的知识网络</h2>
                        <p className="hero-copy">
                            这个原型围绕“文档入库、自动整理、检索问答、关系发现”四个核心环节展开，
                            适合作为后续智能体和业务应用的基础层。
                        </p>
                    </div>
                    <div className="hero-actions">
                        <button className="primary">新建知识项目</button>
                        <button className="secondary">导入文档批次</button>
                    </div>
                </section>

                <section className="stats-grid" aria-label="Summary metrics">
                    {stats.map((item) => (
                        <article key={item.label} className="metric">
                            <p>{item.label}</p>
                            <strong>{item.value}</strong>
                            <span>{item.note}</span>
                        </article>
                    ))}
                </section>

                <section className="content-grid">
                    <div className="main-column">
                        <section className="panel panel-tight">
                            <div className="panel-head">
                                <div>
                                    <p className="eyebrow">资料入库</p>
                                    <h3>知识集合</h3>
                                </div>
                                <button className="ghost">查看全部</button>
                            </div>
                            <div className="collection-list">
                                {collections.map((item) => (
                                    <article key={item.name} className="collection-row">
                                        <div>
                                            <h4>{item.name}</h4>
                                            <p>{item.owner}</p>
                                        </div>
                                        <div>
                                            <strong>{item.count}</strong>
                                            <span>{item.freshness}</span>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="panel">
                            <div className="panel-head">
                                <div>
                                    <p className="eyebrow">自动整理</p>
                                    <h3>最近处理文档</h3>
                                </div>
                                <div className="search-box">
                                    <input
                                        type="text"
                                        value="检索制度、会议、专题、人物..."
                                        readOnly
                                        aria-label="Knowledge search prototype"
                                    />
                                </div>
                            </div>
                            <div className="doc-list">
                                {recentDocs.map((doc) => (
                                    <article key={doc.title} className="doc-row">
                                        <div className="doc-meta">
                                            <span>{doc.type}</span>
                                            <span>{doc.source}</span>
                                        </div>
                                        <h4>{doc.title}</h4>
                                        <p>{doc.summary}</p>
                                        <strong>{doc.status}</strong>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="panel">
                            <div className="panel-head">
                                <div>
                                    <p className="eyebrow">检索问答</p>
                                    <h3>典型问答视图</h3>
                                </div>
                            </div>
                            <div className="thread-list">
                                {qaThreads.map((thread) => (
                                    <article key={thread.title} className="thread-row">
                                        <h4>{thread.title}</h4>
                                        <span>{thread.refs}</span>
                                        <p>{thread.answer}</p>
                                    </article>
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className="side-column">
                        <section className="panel">
                            <div className="panel-head">
                                <div>
                                    <p className="eyebrow">知识关系</p>
                                    <h3>图谱观察</h3>
                                </div>
                            </div>
                            <div className="map-grid">
                                {knowledgeMap.map((item) => (
                                    <article key={item.title} className="map-card">
                                        <p>{item.title}</p>
                                        <strong>{item.value}</strong>
                                        <span>{item.detail}</span>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="panel">
                            <div className="panel-head">
                                <div>
                                    <p className="eyebrow">建设计划</p>
                                    <h3>实施路线</h3>
                                </div>
                            </div>
                            <div className="roadmap">
                                {roadmap.map((item) => (
                                    <article key={item.phase} className="roadmap-row">
                                        <div className="roadmap-dot" />
                                        <div>
                                            <div className="roadmap-headline">
                                                <h4>{item.phase}</h4>
                                                <span>{item.time}</span>
                                            </div>
                                            <p>{item.detail}</p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default App;
