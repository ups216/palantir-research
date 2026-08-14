const express = require('express');
const app = express();
const PORT = 6045;

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// 静态资源
app.use(express.static(__dirname + '/public'));

// 关闭模板缓存，保证"更新后刷新即生效"
app.disable('view cache');

// 导航结构（桌面下拉 / 移动端汉堡菜单共用）
const nav = [
  { label: '首页', url: '/' },
  {
    label: 'Palantir 产品', children: [
      { label: 'Foundry', url: '/products/foundry', desc: '本体驱动的运营平台' },
      { label: 'Gotham', url: '/products/gotham', desc: '国防与情报分析' },
      { label: 'Apollo', url: '/products/apollo', desc: '持续交付与 SaaS 运营' },
      { label: 'AIP', url: '/products/aip', desc: '人工智能平台' },
      { label: 'Warp Speed', url: '/products/warp-speed', desc: '工业制造加速' },
      { label: 'Federal', url: '/products/federal', desc: '国民级政府平台' },
    ]
  },
  {
    label: '专题研究', children: [
      { label: 'Microsoft Fabric', url: '/microsoft-fabric', desc: '微软统一数据平台专题' },
      { label: 'Warp Speed：非侵入式现代化', url: '/topics/warp-speed', desc: '扩展解读' },
      { label: '知识图谱 vs 本体', url: '/topics/ontology-vs-knowledge-graph', desc: '云厂商与 Palantir 差异' },
      { label: '替代方案', url: '/topics/alternatives', desc: 'Palantir 竞品全景' },
    ]
  },
  {
    label: '案例', children: [
      { label: '案例索引', url: '/cases', desc: '全部客户案例' },
      { label: '空客 Airbus', url: '/cases/airbus', desc: '航空制造数字化转型' },
      { label: 'NHS 英国国家医疗服务', url: '/cases/nhs', desc: '国家级医疗数据平台' },
      { label: '摩根士丹利', url: '/cases/morgan-stanley', desc: '财富管理与合规' },
    ]
  },
];

// 注入全局变量
app.use((req, res, next) => {
  res.locals.nav = nav;
  res.locals.currentPath = req.path;
  next();
});

// --- 路由 ---
app.get('/', (req, res) => res.render('pages/index', { title: 'Palantir 调研专题', description: 'Palantir 公司、产品、案例与相关技术的系统性调研' }));

// Palantir 产品
app.get('/products/foundry', (req, res) => res.render('pages/products/foundry', { title: 'Foundry', description: 'Palantir Foundry：本体驱动的数据与运营平台' }));
app.get('/products/gotham', (req, res) => res.render('pages/products/gotham', { title: 'Gotham', description: 'Palantir Gotham：国防与情报分析平台' }));
app.get('/products/apollo', (req, res) => res.render('pages/products/apollo', { title: 'Apollo', description: 'Palantir Apollo：持续交付与 SaaS 运营' }));
app.get('/products/aip', (req, res) => res.render('pages/products/aip', { title: 'AIP', description: 'Palantir AIP：人工智能平台' }));
app.get('/products/warp-speed', (req, res) => res.render('pages/products/warp-speed', { title: 'Warp Speed', description: 'Palantir Warp Speed：工业制造加速' }));
app.get('/products/federal', (req, res) => res.render('pages/products/federal', { title: 'Federal', description: 'Palantir Federal：国民级政府平台' }));

// 专题研究
app.get('/microsoft-fabric', (req, res) => res.render('pages/microsoft-fabric', { title: 'Microsoft Fabric 专题', description: '微软统一数据平台深度研究' }));
app.get('/topics/warp-speed', (req, res) => res.render('pages/topics/warp-speed', { title: 'Warp Speed：非侵入式现代化', description: '保留遗留系统、叠加语义运营层' }));
app.get('/topics/ontology-vs-knowledge-graph', (req, res) => res.render('pages/topics/ontology-vs-knowledge-graph', { title: '知识图谱 vs 本体', description: 'AWS/Azure/GCP 与 Palantir 的差异' }));
app.get('/topics/alternatives', (req, res) => res.render('pages/topics/alternatives', { title: 'Palantir 替代方案', description: '竞品全景与选型对比' }));

// 案例
app.get('/cases', (req, res) => res.render('pages/cases/index', { title: '客户案例索引', description: 'Palantir 客户案例汇总' }));
app.get('/cases/airbus', (req, res) => res.render('pages/cases/airbus', { title: '案例：空客 Airbus', description: 'Palantir 在空客的部署与成效' }));
app.get('/cases/nhs', (req, res) => res.render('pages/cases/nhs', { title: '案例：NHS 英国国家医疗服务', description: '英国国家医疗服务数据平台' }));
app.get('/cases/morgan-stanley', (req, res) => res.render('pages/cases/morgan-stanley', { title: '案例：摩根士丹利', description: '财富管理与合规反欺诈' }));

// 404
app.use((req, res) => res.status(404).render('pages/404', { title: '页面不存在', description: '' }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  Palantir 调研站点已启动:  http://localhost:${PORT}\n`);
});
