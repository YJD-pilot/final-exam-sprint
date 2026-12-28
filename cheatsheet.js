window.CHEATSHEETS = {
  ct: [
    {
      title: '🔢 进制转换 & 2的幂次速查',
      html: `
        <table>
          <tr><th>2ⁿ</th><th>值</th><th>十六进制↔二进制</th><th>八进制↔二进制</th></tr>
          <tr><td>2⁴ / 2⁵</td><td>16 / 32</td><td>A=10=1010, B=11=1011</td><td>3位一组 (421)</td></tr>
          <tr><td>2⁶ / 2⁷</td><td>64 / 128</td><td>C=12=1100, D=13=1101</td><td>4位一组转16进制</td></tr>
          <tr><td>2⁸ / 2¹⁰</td><td>256 / 1024</td><td>E=14=1110, F=15=1111</td><td>(8421)</td></tr>
        </table>
        <ul style="margin-top:8px">
          <li><strong>8位无符号数范围</strong>：<span class="cheat-code">0 ~ 255</span>（2⁸-1）；10位最大 <span class="cheat-code">1023 = 1777₈</span></li>
          <li><strong>小数转二进制</strong>：乘 2 取整法（<strong>并非所有小数都能精确转换</strong>，如 0.1 是无限循环小数！但任意进制整数都可精确互转）</li>
          <li><strong>位数规律</strong>：同一整数，基数越小位数越多：<span class="cheat-code">B位数 ≥ D位数 ≥ H位数</span></li>
        </ul>
      `
    },
    {
      title: '➕ 原码 / 反码 / 补码口诀（必考！）',
      html: `
        <ul>
          <li><strong>正数</strong>：原码 = 反码 = 补码（符号位为 <span class="cheat-code">0</span>）</li>
          <li><strong>负数原码</strong>：符号位 <span class="cheat-code">1</span> + 绝对值二进制</li>
          <li><strong>负数反码</strong>：符号位不变，数值位<strong>按位取反</strong></li>
          <li><strong>负数补码</strong>：反码 <strong>+ 1</strong>（或：原码最右边的 1 及右边不变，左边数值位取反）</li>
          <li><strong>补码求原码 / 变号操作</strong>：<strong>连同符号位全部取反 + 1</strong>（求变号）；求原码则是符号位不变，数值位取反 + 1</li>
          <li><strong>两大特例</strong>：补码中 <span class="cheat-code">0</span> 只有唯一表示 <span class="cheat-code">00000000</span>；8位补码 <span class="cheat-code">10000000</span> 规定表示 <strong>-128</strong>（没有原码/反码）</li>
          <li><strong>核心优点</strong>：符号位可参与运算，<strong>减法化为加法</strong></li>
        </ul>
      `
    },
    {
      title: '🔤 ASCII 码 & 汉字编码（高频送分）',
      html: `
        <table>
          <tr><th>字符</th><th>十进制</th><th>十六进制</th><th>排序口诀</th></tr>
          <tr><td>空格</td><td>32</td><td>20H</td><td rowspan="4"><strong>空格 &lt; 数字 &lt; 大写 &lt; 小写</strong><br/>小写 - 大写 = <strong>32</strong></td></tr>
          <tr><td>'0' ~ '9'</td><td>48 ~ 57</td><td>30H ~ 39H</td></tr>
          <tr><td>'A' ~ 'Z'</td><td>65 ~ 90</td><td>41H ~ 5AH</td></tr>
          <tr><td>'a' ~ 'z'</td><td>97 ~ 122</td><td>61H ~ 7AH</td></tr>
        </table>
        <ul style="margin-top:8px">
          <li><strong>标准 ASCII</strong>：<strong>7 位</strong>二进制，共 <strong>128</strong> 个字符；存 1 字节时最高位补 <strong>0</strong></li>
          <li><strong>汉字机内码</strong>：<strong>2 字节 (16 bit)</strong>，<strong>两字节最高位均为 1</strong>（≥ 80H），用于机内存储/处理</li>
          <li><strong>国标码 vs 区位码</strong>：区号/位号均在 <span class="cheat-code">01~94</span>；国标码 = 区位码(16进制) + 2020H；机内码 = 国标码 + 8080H</li>
          <li><strong>点阵字形码字节数</strong>：<span class="cheat-code">N × N ÷ 8</span>（如 24×24 = 72B，48×48 = 288B）</li>
          <li><strong>字形码/点阵码</strong>用于显示打印，<strong>不是</strong>输入码（外码）；台湾繁体用 <strong>BIG5</strong></li>
        </ul>
      `
    },
    {
      title: '⚡ 逻辑运算 & 门电路符号',
      html: `
        <ul>
          <li><strong>与 (AND / &amp;)</strong>：有 0 为 0，全 1 为 1（逻辑乘）</li>
          <li><strong>或 (OR / ≥1)</strong>：有 1 为 1，全 0 为 0（逻辑加）</li>
          <li><strong>非 (NOT / 1○)</strong>：取反</li>
          <li><strong>异或 (XOR / =1)</strong>：<strong>相同为 0，不同为 1</strong>（高频干扰项常写反！）</li>
          <li><strong>全加器公式</strong>：<span class="cheat-code">Si = (Ai XOR Bi) XOR Ci</span>；<span class="cheat-code">Ci+1 = (Ai AND Bi) OR ((Ai XOR Bi) AND Ci)</span></li>
        </ul>
      `
    },
    {
      title: '💻 硬件、存储、软件 & 网络高频避坑',
      html: `
        <ul>
          <li><strong>ENIAC (1946)</strong>：第一台电子管计算机，<strong>没有</strong>采用存储程序（首次采用的是 EDVAC）</li>
          <li><strong>冯·诺依曼五大部件</strong>：运算器、控制器、存储器、输入设备、输出设备（核心：二进制 + 存储程序控制）</li>
          <li><strong>CPU = 运算器 + 控制器</strong>；不能直接读写硬盘（外存），必须先调入内存；硬盘与主存可通过 <strong>DMA</strong> 传数据，不必经 CPU</li>
          <li><strong>Cache</strong> 用 <strong>SRAM</strong>（快、集成度低）；主存用 <strong>DRAM</strong>（断电全丢）；U 盘用 <strong>Flash ROM</strong>；开机驱动在 <strong>BIOS ROM</strong></li>
          <li><strong>完整软件 = 程序 + 数据 + 文档</strong>（使用手册/设计报告都属于软件！）；<strong>操作系统</strong>是核心<strong>系统软件</strong>，编译/DBMS (Oracle) 也是系统软件；WPS/Office/AutoCAD/PS 是应用软件</li>
          <li><strong>网络核心</strong>：广域网互联用<strong>路由器</strong>；Internet 核心协议 <strong>TCP/IP</strong>；传输最快是<strong>光缆</strong>；广域网用<strong>分组交换</strong>（存储转发）；MAC 地址 6 字节 (48位)；局域网内帧传送靠 MAC，不一定需 IP</li>
          <li><strong>病毒 & 防火墙</strong>：病毒是人为编制的程序，破坏程序和数据（不直接毁坏硬件、无免疫性、有潜伏性、只读光盘 CD-ROM 不会感染）；防火墙<strong>不能保证绝对安全</strong>；<strong>身份认证</strong>是<strong>访问控制</strong>的基础</li>
        </ul>
      `
    },
    {
      title: '🤖 AI、知识图谱、语音与视觉必背',
      html: `
        <ul>
          <li><strong>AI 三大流派</strong>：符号主义、连接主义、行为主义（不含“进化主义”）；三阶段：逻辑推理 → 专家系统 → 机器学习；评估智能用<strong>图灵测试</strong>（不是测算力）</li>
          <li><strong>知识图谱</strong>：2012 年 Google 提出得名；核心是<strong>三元组</strong>（&lt;实体,关系,实体&gt; / &lt;实体,属性,属性值&gt;）；主流图数据库 <strong>Neo4j</strong>，查询语言 <strong>Cypher</strong>（圆括号 <span class="cheat-code">()</span> 表示节点，方括号 <span class="cheat-code">[]</span> 关系，箭头 <span class="cheat-code">--&gt;</span> 方向，花括号 <span class="cheat-code">{}</span> 属性）</li>
          <li><strong>声音参数</strong>：人耳可听 <strong>20Hz ~ 20kHz</strong>（音乐采样率需 ≥ <strong>40kHz</strong>）；语音信号 <strong>300 ~ 3400Hz</strong>；声音三要素：<strong>音调、音色、音强</strong>（不含“音频”）；视觉占信息 80%，听觉占 ~10%</li>
          <li><strong>图像与视觉</strong>：三基色 <strong>红绿蓝 (RGB)</strong>；图像增强（改善主观质量，不需退化模型）≠ 图像复原（需退化先验知识）；语义分割属视觉任务，不是 NLP</li>
          <li><strong>数据库 & 大数据</strong>：E.F.Codd 提出关系模型；SQL 授权 <strong>GRANT</strong>、收回 <strong>REVOKE</strong>；大数据强调<strong>相关性优于因果性</strong>、全体数据</li>
        </ul>
      `
    }
  ],
  hist: [
    {
      title: '📜 近代不平等条约速查对比（必考！）',
      html: `
        <table>
          <tr><th>年份</th><th>条约</th><th>核心考点</th></tr>
          <tr><td>1842</td><td>《南京条约》</td><td>第一个不平等条约；割<strong>香港岛</strong>；赔2100万银元；开<strong>广厦福宁上</strong>五口；破坏关税自主权</td></tr>
          <tr><td>1843</td><td>《五口通商章程》</td><td>开始享有<strong>领事裁判权</strong>；中英协定关税</td></tr>
          <tr><td>1844</td><td>《望厦》《黄埔》</td><td>美《望厦条约》、法《黄埔条约》</td></tr>
          <tr><td>1858</td><td>《天津条约》</td><td>允许外国<strong>公使常驻北京</strong>；2.5%<strong>子口税</strong>；增开十口</td></tr>
          <tr><td>1860</td><td>《北京条约》</td><td>割<strong>九龙半岛南端</strong>；增开天津（英法火烧圆明园）</td></tr>
          <tr><td>1858-81</td><td>俄国割地4约</td><td>《瑷珲》《北京》《勘分西北界约记》《改订伊犁条约》割 150 万+ km²</td></tr>
          <tr><td>1895</td><td>《马关条约》</td><td>割<strong>台湾</strong>、澎湖列岛；赔<strong>2.3亿两</strong>；允许通商口岸<strong>设厂</strong>（标志转向<strong>资本输出</strong>为主）；掀瓜分狂潮</td></tr>
          <tr><td>1901</td><td>《辛丑条约》</td><td>赔款最多（4.5亿两）；外国获<strong>驻兵特权</strong>；清政府彻底成“洋人的朝廷”</td></tr>
        </table>
      `
    },
    {
      title: '🧭 1840—1949 近代史核心时间轴',
      html: `
        <ul>
          <li><strong>1840</strong> 鸦片战争：中国近代史起点，开始沦为半殖民地半封建社会</li>
          <li><strong>1851-1864</strong> 太平天国：金田起义→1853定都天京→《天朝田亩制度》→1856天京事变（转折）→1859《资政新篇》（第一个资本主义方案）</li>
          <li><strong>19世纪60-90年代</strong> 洋务运动：“中体西用”“自强求富”，甲午北洋水师覆灭标志失败</li>
          <li><strong>1898</strong> 戊戌维新：资产阶级改良运动，百日维新103天，留<strong>京师大学堂</strong>，突出功绩在<strong>思想启蒙</strong></li>
          <li><strong>1905 / 1911 / 1912</strong> 同盟会（东京，《民报》，三民主义）→ 武昌起义 → 中华民国成立 + 《临时约法》（第一部资产阶级共和国宪法）</li>
          <li><strong>1915 / 1919 / 1921</strong> 新文化运动（民主科学）→ <strong>五四运动</strong>（新民主主义革命开端）→ <strong>中共一大</strong>（上海→嘉兴南湖红船）</li>
          <li><strong>1924-1927</strong> 国民党一大（第一次国共合作）→ 北伐战争 → 四一二/七一五政变大革命失败</li>
          <li><strong>1927-1936</strong> 南昌起义（第一枪）→ 八七会议（枪杆子出政权）→ 井冈山（农村包围城市）→ 古田会议（思想建党）→ 1934.10长征 → <strong>1935.1遵义会议</strong>（生死攸关转折点）→ 1936.10三大主力会师</li>
          <li><strong>1931-1945</strong> 九一八（局部抗战）→ 1935瓦窑堡（统一战线）→ 1936西安事变（扭转时局枢纽）→ 1937七七事变（全民族抗战）→ 平型关大捷/台儿庄/百团大战 → 1945七大（毛泽东思想写入党章）→ 10.25台湾光复</li>
          <li><strong>1945-1949</strong> 重庆谈判（双十协定）→ 1946全面内战（进攻中原解放区）→ 1947刘邓挺进大别山（战略反攻）→ 辽沈/淮海/平津三大战役 → 1949.3七届二中全会（两个务必）→ 4.23占领南京 → 10.1开国大典</li>
        </ul>
      `
    },
    {
      title: '🏛️ 中共历次关键会议速记表',
      html: `
        <table>
          <tr><th>会议</th><th>时间</th><th>核心必背关键词</th></tr>
          <tr><td>中共一大</td><td>1921.7</td><td>宣告党成立；确立党的名称和纲领</td></tr>
          <tr><td>中共二大</td><td>1922.7</td><td>首次提出<strong>反帝反封建</strong>民主革命纲领（最高/最低纲领）</td></tr>
          <tr><td>八七会议</td><td>1927.8</td><td>清算陈独秀右倾；土地革命 + 武装反抗总方针；<strong>枪杆子出政权</strong></td></tr>
          <tr><td>古田会议</td><td>1929.12</td><td>确立<strong>思想建党、政治建军</strong>原则</td></tr>
          <tr><td>遵义会议</td><td>1935.1</td><td>集中解决<strong>军事与组织问题</strong>；确立毛泽东正确领导；生死攸关转折点（<em>未彻底清算王明政治/思想路线</em>）</td></tr>
          <tr><td>瓦窑堡会议</td><td>1935.12</td><td>确定<strong>抗日民族统一战线</strong>新政策</td></tr>
          <tr><td>洛川会议</td><td>1937.8</td><td>制定<strong>抗日救国十大纲领</strong>、全面抗战路线</td></tr>
          <tr><td>中共七大</td><td>1945.4</td><td>将<strong>毛泽东思想</strong>确立为党的指导思想</td></tr>
          <tr><td>七届二中</td><td>1949.3</td><td>工作重心由乡村转向城市；提出<strong>“两个务必”</strong></td></tr>
          <tr><td>中共八大</td><td>1956.9</td><td>《论十大关系》为指导；陈云“三个主体三个补充”；综合平衡中稳步前进</td></tr>
          <tr><td>十一届三中</td><td>1978.12</td><td>改革开放历史新时期标志；重新确立马克思主义思想/政治/组织路线</td></tr>
          <tr><td>十一届六中</td><td>1981.6</td><td>通过《历史决议》，标志指导思想<strong>拨乱反正胜利完成</strong></td></tr>
          <tr><td>中共十三大</td><td>1987</td><td>社会主义初级阶段理论、“一个中心两个基本点”、“三步走”</td></tr>
          <tr><td>中共十八大~二十大</td><td>2012-2022</td><td>十八大进新时代/五位一体；十九大主要矛盾转化/习思想；十九届六中《百年决议》；二十大中国式现代化/两个结合</td></tr>
        </table>
      `
    },
    {
      title: '⚠️ 高频易混“第一 / 根本 / 标志”避坑榜',
      html: `
        <ul>
          <li><strong>睁眼看世界第一人</strong>：<strong>林则徐</strong>（《四洲志》）；提出“师夷长技以制夷”：<strong>魏源</strong>（《海国图志》）；喊出“振兴中华”：<strong>孙中山</strong>；高举马克思主义旗帜第一人：<strong>李大钊</strong>（《我的马克思主义观》）</li>
          <li><strong>近代中国两大主要矛盾</strong>：<strong>帝国主义和中华民族</strong>（最主要）+ <strong>封建主义和人民大众</strong></li>
          <li><strong>两大历史任务</strong>：争取<strong>民族独立、人民解放</strong>（前提条件）+ 实现<strong>国家富强、人民富裕</strong></li>
          <li><strong>反侵略失败根本原因</strong>：<strong>社会制度腐败</strong>（重要原因：经济技术落后）</li>
          <li><strong>列强不能瓜分中国根本原因</strong>：<strong>中华民族不屈不挠的反侵略斗争</strong>（重要原因：列强间矛盾制约）</li>
          <li><strong>资产阶级变法/革命失败根本原因</strong>：<strong>民族资产阶级自身的软弱性和妥协性</strong>（共同原因：不能依靠和发动人民群众）</li>
          <li><strong>工人阶级产生时间</strong>：<strong>早于</strong>中国资产阶级（19世纪40-50年代外企中诞生）；民主革命主力军是<strong>农民阶级</strong>，最革命阶级是<strong>工人阶级</strong></li>
          <li><strong>社会主义过渡</strong>：1953过渡时期总路线“一化三改”（主体=工业化，两翼=三大改造）；1954第一部宪法确立<strong>人民代表大会制度</strong>；<strong>1956年底</strong>三大改造完成标志进入社会主义社会</li>
          <li><strong>统一战线三三制</strong>：共产党员、非党左派进步分子、中间派各占 1/3；同顽固派斗争原则：<strong>有理、有利、有节</strong>（自卫/胜利/休战）</li>
          <li><strong>党的三大法宝</strong>：<strong>统一战线、武装斗争、党的建设</strong></li>
        </ul>
      `
    }
  ]
};
