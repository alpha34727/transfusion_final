/* ===== 「考前速讀」分頁資料（Quick Cram Sheet）=====
   支援語法：**粗體**、==老師強調==、[[節點id|文字]]（點擊右側滑出完整參考）、{{灰色小字}}、??遮字默背關鍵字?? */
const CRAM = {
  titleEn: "Quick Cram Sheet",
  titleZh: "考前速讀・10 分鐘快速 Pick Up",
  lead: "專為考前衝刺設計的濃縮提要。開啟上方「<b>遮字默背</b>」可把綠色底線關鍵字遮起來自我抽考；點藍色底線可立即滑出完整講義與考古題。",
  sections: [
    {
      id: "must",
      en: "Must-Know & Carried Over",
      t: "老師明說必考＆續考（5 分鐘必拿分）",
      desc: "L5 課堂明言「一定會考」與「期中方法學續考」題型。",
      kind: "cards",
      items: [
        {
          tag: "L5 p16 紅字會考｜L5 32:30 明說必考",
          title: "[[hdfn-tx-blood|新生兒換血血品選擇三步口訣]]",
          pts: [
            "**① 紅血球選誰**：選與母體抗體及新生兒相容之紅血球（常採 ??O 型 packed RBC??），且==必須缺乏母體致病抗體對應之抗原==（例 O+ 母生 O+ 嬰要想到 ??anti-c / E / K?? 陰性）。",
            "**② 交叉試驗用誰的血**：因致病抗體來自母親，大交叉優先用 ??母親的血清／血漿?? 與捐血者紅血球做 ??IAT??。",
            "**③ 重組血品之血漿**：血漿要避免攻擊嬰兒及輸入 RBC → 用與嬰兒及所選 RBC 相容之血漿（ABO-HDFN 常用 ??AB 型血漿??）；==不可將 O 型全血視為通用換血血品==；早產兒／IUT／換血須 ??輻照??。"
          ]
        },
        {
          tag: "L5 00:44–04:36 續考",
          title: "[[major-minor-xm|大小交叉]]與 [[ahg-vs-mp|AHG 法 vs Manual Polybrene（MP）]]",
          pts: [
            "**大小交叉**：packed RBC 常規做大交叉（捐者 RBC + 受者血清）；體重 ??< 10 kg?? 或新生兒須加做 ??小交叉??。",
            "**AHG 法**：室溫 → 37°C → 洗滌後加 ??AHG 試劑??（只要流程有用到 AHG 都算）。",
            "**MP 法**：Polybrene 聚集 ＋ sodium citrate 解離非特異聚集；==MP 法沒有使用 AHG==，對 ??anti-K?? 不靈敏！",
            "**白種人試管法考題**：白種人 Kell (K) 陽性及 anti-K 比例高，試管法應選用 ??AHG 法??（或 MP 加作 anti-K 之 AHG）。"
          ]
        },
        {
          tag: "L5 70:44 明說續考",
          title: "[[ab-panel-excl|抗體鑑定 11-cell Panel 排除法]]",
          pts: [
            "**Step 1**：找出與病人血清反應為 ??0（陰性）?? 的細胞列。",
            "**Step 2**：將 0 反應列中抗原呈 **+** 者畫線排除（若考慮劑量效應，須純合子才排除；教學常見單純 + 即排除）。",
            "**Step 3**：在所有 0 反應列皆呈 **0** 或 **nt** 者即為??無法排除之抗體??（別漏掉同樣 0/0 的 ??anti-K??），再回頭核對陽性列。"
          ]
        }
      ]
    },
    {
      id: "nums",
      en: "Key Numbers & Cutoffs",
      t: "關鍵數字、門檻與公式速查",
      desc: "最容易出現在選擇題、計算題與配對題的硬數字。",
      kind: "stats",
      items: [
        { k: "[[plt-ptr-cci|CCI 公式與判讀]]", v: "??< 5,000?? {{部分採 < 7,500}}", d: "[(輸後 − 輸前 PLT)(/μL) × BSA] / 輸入 PLT(10¹¹)；輸後 ??10–60 分鐘??測，連續兩次達標即無效。" },
        { k: "[[cad-cas-pch|CAD 冷凝集素力價]]", v: "4°C ??≥ 1:64??", d: "L5 p36 紅字「稀釋 64 倍還測得到」；??1:256?? 比 1:64 效價更強；thermal amplitude 亦決定致病力。" },
        { k: "[[hdfn-assess|MCA-PSV 胎兒貧血]]", v: "??> 1.5 MoM??", d: "非侵入性都卜勒超音波：貧血 → 血黏滯度 ↓、心輸出量 ↑ → 流速上升；超過 1.5 MoM 提示重度貧血風險。" },
        { k: "[[irrad-tagvhd|TA-GVHD 死亡率與病程]]", v: "??> 90%?? {{1–2 週發病}}", d: "2–30 天內快發；發燒、皮疹、腹瀉、肝炎、??pancytopenia?? 與骨髓再生不良；重在事前輻照預防。" },
        { k: "[[plt-auto-drug|HIT 血小板下降警訊]]", v: "降 ??> 50%?? {{5–10 天}}", d: "Heparin 後 5–10 天發生（再暴露更快）；anti-PF4/heparin 經 FcγRIIa 促 ??thrombin?? → 靜脈／動脈血栓。" },
        { k: "[[plt-allo|PTP 發生時間]]", v: "輸後 ??5–12 天??", d: "延遲性輸血反應（非急性）；常見 ??anti-HPA-1a??；連病人自身抗原陰性血小板也被破壞。" },
        { k: "[[hna-trali|TRALI 時間與血氧標準]]", v: "??≤ 6 小時?? {{PaO₂/FiO₂ < 300}}", d: "或室內吸氣 SpO₂ ??< 90%?? ＋雙側非心因性肺水腫＋無循環超載證據；致死性常關聯 ??anti-HNA-3a??。" },
        { k: "[[plt-fnhtr-hsct|FNHTR 發燒時間]]", v: "輸中或 ??≤ 4 小時??", d: "排除 AHTR、細菌污染與 TRALI 後才可診斷；儲存前減白可降低，輻照無法預防。" },
        { k: "[[comp-preserv|抗凝保存液 RBC／PLT 效期]]", v: "SAGM ??42 天?? / CPDA-1 ??35 天??", d: "CPD + SAGM 42 天；CPDA-1 35 天；ACD-A 分離術血小板 ??5 天??（250 mL WB + 35 mL CPDA-1 = 1 U）。" },
        { k: "[[comp-wb-rbc|RBC 製劑療效與洗滌／冷凍]]", v: "Hb ↑ ??0.5 g/dL?? {{Hct ↑ 1–2%}}", d: "1 U WB/PRBC 升幅；Washed RBC ??1–6°C 限 24 h??（去 99% 蛋白）；Frozen RBC ??40% glycerol?? -65/-150°C ??10 年??（解凍 < 24 h）。" },
        { k: "[[comp-plt|血小板保存與 APC 換算]]", v: "??20–24°C?? 震盪 ??5 天??", d: "透氣袋持續溫和震盪（不可冷藏）；1 U APC（200–300 mL）≅ ??12 U PPC??（30–40 mL/U）。" },
        { k: "[[comp-plasma|FFP vs FP 保存]]", v: "FFP ??1 年?? vs FP ??5 年??", d: "皆存於 -18°C 以下；FFP 須採血 ??8 h 內??冷凍且解凍 ??24 h?? 內用，含 F.V/VIII；FP 缺 V/VIII。" },
        { k: "[[comp-clinical|RBC 輸注時間與大量輸血]]", v: "1 U ??< 4 h?? {{前 15 min 觀察}}", d: "僅可加 ??0.9% normal saline / 5% albumin??；Massive transfusion = 24 h 輸 ??≥ 總血量 (70 mL/kg)??。" },
        { k: "[[ucb|Eurocord 臍帶血選配門檻]]", v: "惡性 ??> 3×10⁷ NC/kg??", d: "或 ??≥ 2×10⁵ CD34⁺/kg??（≤ 2 HLA 不合）；非惡性排斥高須 ??≥ 3.5×10⁷ NC/kg??；雙單位總計 ≥ 3×10⁷ NC/kg。" },
        { k: "[[tissue-bank|器官保存庫法規數字]]", v: "許可 ??3 年?? {{文件再存 10 年}}", d: "屆滿前 ??3 個月??展延；醫學與品質主管不可兼任（合資格**醫檢師可任品質主管**）；必驗 ??HIV/HBV/HCV/梅毒??。" },
        { k: "[[cell-therapy|臺灣再生醫療法施行日]]", v: "??2026 / 1 / 1??", d: "場所合規 ≠ 臨床療效核准；細胞保存 ≠ 可用於任何治療；臍帶血 ≠ 臍帶組織；外泌體屬 cell-free。" }
      ]
    },
    {
      id: "diff",
      en: "High-Yield Contrasts",
      t: "高頻易混淆「一句話秒辨」",
      desc: "把最容易在選項裡互調的兩組概念放在一起對照。",
      kind: "pairs",
      items: [
        {
          aTitle: "[[irrad-tagvhd|輻照（Irradiation）]]",
          aText: "γ/X 射線**破壞 T 細胞 DNA 使無法增殖**（不移除 WBC）；標準預防 ??TA-GVHD??；會讓 RBC ??K⁺ 外漏??；**不能防 FNHTR / CMV**。",
          bTitle: "[[comp-wb-rbc|去白血球（Leukoreduction）]]",
          bText: "濾器去除 ??99–99.99% WBC??（留 90% RBC）；降低 ??FNHTR、HLA 致敏、CMV??；仍有活性 T 細胞殘留，**無法預防 TA-GVHD**。"
        },
        {
          aTitle: "[[irrad-tagvhd|醫學遺傳學「一／二級親屬」]]",
          aText: "**同父同母兄弟姊妹＝??一級親屬??**（與父母、子女同級）；伯叔姑舅姨姪甥、半同胞＝二級親屬。",
          bTitle: "[[irrad-tagvhd|臺灣民法「親等」]]",
          bText: "同父同母兄弟姊妹為??二親等??、伯叔姑舅姨為三親等；**血庫輻照標準看醫學遺傳學分類**，不看民法親等！"
        },
        {
          aTitle: "[[hdfn-abo-vs-rh|ABO-HDFN]]",
          aText: "??高頻、不嚴重??；O 型母＋A/B 嬰、**可發生於第一胎**；胎兒 ??直鏈 i?? 單價結合親和力低；抹片見球形紅血球、DAT 可陰性。",
          bTitle: "[[hdfn-mech|Rh / anti-K HDFN]]",
          bText: "致敏後重症風險高（胎兒水腫、髓外造血）；**anti-K** 兼??抑制紅血球前驅細胞?? → 嚴重貧血但膽紅素未必高、**看 ??RET?? 偏低**。"
        },
        {
          aTitle: "[[waiha|Warm AIHA]] vs [[cad-cas-pch|CAD/CAS]]",
          aText: "Warm：**IgG** 37°C 結合 → 脾臟血管外溶血；DAT ??IgG (+)?? ± C3d；Auto control (+)；須吸附排除異體抗體。",
          bTitle: "[[cad-cas-pch|CAD/CAS]] vs [[cad-cas-pch|PCH]]",
          bText: "CAD/CAS：**IgM anti-I** 回溫脫離留 ??C3d 強陽性??（4°C ≥ 1:64）；PCH：雙相 **IgG anti-P**（C3d+）、血管內溶血、驗 ??DL test??。"
        },
        {
          aTitle: "[[pls|PLS（過客淋巴球症候群）]]",
          aText: "移植中??捐贈者 B 細胞??產抗體（常見 ??minor ABO 不相容?? O→A），1–3 週溶血；選血發 ??O 型 RBC??（不可照原本 A 型發）。",
          bTitle: "[[irrad-tagvhd|TA-GVHD]]",
          bText: "血品中??捐血者 T 細胞??細胞免疫攻擊宿主皮膚／腸／肝／骨髓（純合捐雜合）；1–2 週 ??pancytopenia??、死亡率 > 90%。"
        },
        {
          aTitle: "[[plt-auto-drug|DITP（藥物誘發血小板低下）]]",
          aText: "藥物依賴性抗體清除血小板；主要風險為??黏膜出血??；代表藥 Quinine、Vancomycin、TMP-SMX、Ceftriaxone。",
          bTitle: "[[plt-auto-drug|HIT（肝素誘發血小板低下）]]",
          bText: "IgG 抗 ??PF4/heparin?? 經 FcγRIIa 活化血小板促凝血；PLT 降 > 50% 卻併發??動靜脈血栓??；立停 heparin。"
        },
        {
          aTitle: "[[plt-allo|PTP（輸血後紫斑症）]]",
          aText: "抗體來自??受血者??回憶反應（anti-HPA-1a）；輸血後 ??5–12 天??連自身抗原陰性血小板也被破壞；首選 ??IVIG??。",
          bTitle: "[[plt-allo|被動同種免疫血小板低下]]",
          aText: "抗體來自??捐血者血品??（已存在之 anti-HPA-1a/5b），輸入後直接攻擊受血者血小板，較早出現。"
        },
        {
          aTitle: "[[hna-trali|TRALI（輸血相關急性肺損傷）]]",
          aText: "??捐血者?? anti-HNA/HLA（如 anti-HNA-3a）活化肺嗜中性球 → **非心因性肺水腫**、血壓常低／正常、6 小時內、臨床診斷。",
          bTitle: "[[comp-wb-rbc|TACO（循環超載）]]",
          bText: "輸注體積過多／過快 → **心因性肺水腫**、??血壓升高??、頸靜脈怒張、有循環超載證據（成分分離與 packed RBC 可減風險）。"
        },
        {
          aTitle: "[[comp-plasma|FFP vs FP]]",
          aText: "FFP 8 h 內冷凍存 1 年（解凍 24 h 用），**含全部凝血因子（含 V、VIII）**；FP 存 5 年，??不含因子 V 與 VIII??（用於 TTP 置換）。",
          bTitle: "[[comp-plasma|Cryoprecipitate]]",
          bText: "FFP 1–6°C 慢解凍沉澱；含 ??Fibrinogen、F.VIII、F.XIII、vWF??（**不含 ??Factor V??**）；血漿量少可不拘 ABO 血型。"
        },
        {
          aTitle: "[[ucb|BMT（骨髓移植）]]",
          aText: "搜尋 3–6 月；GVHD ??60%??；最大克服難題＝??GVHD??；取得移植物主要限制因子＝??HLA 相合度??；具免疫治療潛力。",
          bTitle: "[[ucb|UCBT（臍帶血移植）]]",
          bText: "搜尋 < 1 月；GVHD ??10%??；捐者無風險；最大克服難題＝??植活（Engraftment）??；主要限制因子＝??細胞劑量??。"
        }
      ]
    },
    {
      id: "lab",
      en: "Lab Principles & Reading",
      t: "檢驗原理與判讀口訣",
      desc: "L5–L6 最著重的實驗室檢測判讀與方法比較。",
      kind: "cards",
      items: [
        {
          tag: "L6 p27｜L6 31:54 判讀很重要｜110 簡答",
          title: "[[plt-assays|SPRCA 固相紅血球黏附試驗]]",
          pts: [
            "**流程**：U 型 96 孔盤包覆已知血小板（可用 ??chloroquine?? 去除 HLA 專測 HPA）＋ 病人血清 → 洗去 → 加 anti-IgG 標記之 **indicator RBC** → 離心。",
            "**判讀**：陽性（4+–1+）＝指示 RBC 被抓住，??均勻平鋪於孔底呈粉紅色薄膜??；陰性（0）＝無法附著，離心聚集於孔底中央呈??實心紅鈕扣（物理聚集，非凝集）??。"
          ]
        },
        {
          tag: "L6 p28, p38–42｜L6 48:55 必較",
          title: "[[hna-assays|GAT vs GIFT vs MAIGA]] 與 [[plt-assays|MAIPA]]",
          pts: [
            "**GAT（顯微鏡看聚集）**：Yes 凝集；與 GIFT 互補，對 ??anti-HNA-3?? 偵測極重要；受細胞活性影響。",
            "**GIFT（流式／螢光鏡看結合）**：No 凝集；分 Direct / Indirect；受 ??anti-HLA?? 干擾大，部分 ??anti-HNA-3?? 可弱反應或陰性。",
            "**MAIPA / MAIGA（酵素呈色看特定醣蛋白）**：人抗體＋細胞＋小鼠 mAb 形成 ??trimer?? → 溶解 → goat anti-mouse 捕捉 → anti-human Ig 呈色（無病人抗體僅 dimer 不呈色）；可減少 HLA 干擾，但傳統方法**不適合用來排除 ??anti-HNA-3??**。"
          ]
        },
        {
          tag: "L5 p33｜考古 p2 簡答 3",
          title: "[[cad-cas-pch|Donath–Landsteiner test（PCH）]]",
          pts: [
            "**試驗管**：病人血清＋P(+) RBC 先冰浴／4°C（30–60 分鐘）結合 **IgG anti-P** 並啟動補體 → 再回溫 ??37°C??（30 分鐘）完成補體溶破 → ==發生溶血==。",
            "**對照管**：全程維持 ??37°C?? → ==無溶血==，證明為雙相性冷溶血素。"
          ]
        },
        {
          tag: "L5 p34–35, p39–43｜考古 p1 Q4",
          title: "[[dat-iat-elution|吸附／沖出]]與 [[diiha|DIIHA 診斷及 NIPA]]",
          pts: [
            "**自體 vs 異體吸附**：溫型 AIHA 掩蓋異體抗體時使用；自體吸附限??近 3 個月未輸血??，否則會吸掉異體抗體改用異體吸附。",
            "**DIIHA 診斷鐵則**：必先用藥再溶血＋DAT(+)＋溶血證據（Hb↓、LDH↑、間接膽紅素↑、??Haptoglobin ↓??，血管內溶血尤低）；懷疑即??立即停藥??且打警示 flag（不重新給藥）。",
            "**NIPA 交叉試驗**：??Cephalosporins?? 致血漿蛋白非特異吸附呈 DAT(+)，血清無干擾抗體，交叉試驗直接用??病人血清??。"
          ]
        },
        {
          tag: "L6 p20–21｜L6 23:42 強調",
          title: "[[plt-fnhtr-hsct|輸血發燒排除診斷（FNHTR）]]",
          pts: [
            "發燒立即停血通報血庫，先排除三大急症：① 核對錯誤與 ??AHTR??（ABO/DAT/LDH/Bili/Hp）、② ??細菌污染／敗血症??（血品與病人培養）、③ ??TRALI??，全數排除後才可診斷 FNHTR。"
          ]
        }
      ]
    },
    {
      id: "national",
      en: "National Exam & High-Freq Lists",
      t: "國考／高頻必背清單",
      desc: "老師點名國考會考與歷屆考古重複率最高的清單項目。",
      kind: "cards",
      items: [
        {
          tag: "L6 16:58 提示國考要背",
          title: "[[plt-auto-drug|DITP 五大代表藥物]]",
          pts: [
            "**Quinine、Vancomycin、Trimethoprim–sulfamethoxazole (TMP-SMX)、Ceftriaxone、部分 GPIIb/IIIa inhibitors**。",
            "初次暴露 ??5–10 天??血小板下降、再暴露更快；抗體陰性不能排除 DITP；第一處置＝??立即停藥??（高風險給 IVIG）。"
          ]
        },
        {
          tag: "L5 62:08 提示國考會考",
          title: "[[diiha|DIIHA 四型代表藥物]]",
          pts: [
            "**藥物依賴型（吸附／半抗原型）**：??Penicillin??（可用藥物處理 RBC 測）。",
            "**藥物依賴型（免疫複合體型）**：??Ceftriaxone??（活化補體致血管內溶血，反應液須加藥）。",
            "**藥物非依賴型（自體抗體型）**：??α-Methyldopa??（不加藥即可反應，似 warm AIHA）。",
            "**NIPA（膜修飾型）**：??Cephalosporins??、β-lactamase inhibitors（DAT+ 但不一定溶血）。"
          ]
        },
        {
          tag: "L5 p18–19｜考古 6 題+",
          title: "[[irrad-tagvhd|血品輻照適應症總清單]]",
          pts: [
            "**免疫正常（3 大）**：??一／二級親屬捐血??（細胞性血品）、??HLA 選配血小板??、??顆粒球濃厚液??（注意顆粒球亦含大量 RBC 須交叉試驗）。",
            "**免疫低下（7 大）**：HSCT（自體/異體）、CAR-T、嚴重 T 細胞免疫缺陷、**Hodgkin lymphoma** 各期、**IUT 胎兒與新生兒換血**、特定藥物（fludarabine, cladribine, pentostatin, bendamustine）、再生不良性貧血用 ATG/alemtuzumab/HSCT。"
          ]
        },
        {
          tag: "L6 36:27 重要觀念",
          title: "[[hna-ag|HNA（表位）vs CD（載體蛋白）]]",
          pts: [
            "HNA-1 → ??FcγRIIIb / CD16b??（*FCGR3B*）；HNA-2 → ??CD177??；HNA-3 → ??CTL2??（*SLC44A2*，非限於嗜中性球）；HNA-4/5 → ??CD11b / CD11a??（與 CD18 組整合素）。"
          ]
        },
        {
          tag: "L7 p24, p26, p30｜考古高頻",
          title: "[[comp-plasma|Cryo 成分]]與 [[comp-clinical|大量輸血併發症]]",
          pts: [
            "**Cryo 四成分**：??Fibrinogen、Factor VIII、Factor XIII、vWF??（**不含 ??Factor V??**；可不拘 ABO 血型）。",
            "**RBC 同管相容液**：僅限 ??0.9% normal saline、5% albumin、ABO 相容血漿??（禁加乳酸林格氏液或藥物）。",
            "**大量輸血四併發症**：??高血鉀??、citrate 致??低血鈣??（補葡萄糖酸鈣）、??低體溫??、??稀釋性凝血異常??（補 FFP 與血小板濃厚液）。"
          ]
        }
      ]
    },
    {
      id: "skip",
      en: "Out of Scope / No Need to Memorize",
      t: "考前減負（不用背／老師跳過／資料限制）",
      desc: "把有限記憶留給高投資報酬率項目，避免在非重點上耗時。",
      kind: "cards",
      items: [
        {
          tag: "老師親口減負",
          title: "L5／L6 明確說不考或不用背的項目",
          pts: [
            "[[waiha|Mixed AIHA（混合型 AIHA）]]：L5 `46:29` 明說「大概不會講，太複雜」。",
            "[[waiha|複雜自體抗體吸附實作細節（L5 p37）]]：L5 `57:34`「供大家參考」，但須懂吸附目的。",
            "[[plt-ag|HPA-1～35 系統細表（L6 p3）]]：L6 `03:36`「供參考，並沒有要記憶起來」，懂 GPIIb/IIIa 等載體概念即可。",
            "[[hna-ag|HNA-1a/1b/1c 細項等位基因（L6 p31）]]：L6 `36:22`「不需要背」，重點在 HNA＝表位、CD＝載體。",
            "[[hdfn-tx-blood|各醫院新鮮全血／換血 SOP 配製比例]]：L5 `32:48` 大致看過即可，不採固定 1U RBC + 70–80 mL plasma。"
          ]
        },
        {
          tag: "資料範圍提醒",
          title: "無錄影單元與考古延伸題",
          pts: [
            "**L7 Component therapy（血液成分／保存庫／臍帶血／細胞治療）**：資料夾中**無課堂錄影與逐字稿**，係依投影片與歷屆考古題整理（保存效期、Cryo/FFP/APC、大量輸血為考古超高頻）。",
            "[[extra-paternity|親子鑑定 STR/mtDNA]] 與 [[extra-qa|血庫品保 WHO 12 QSEs]]：僅見於歷屆考卷（非本次 L5–L7 講義），需要快速對照可點連結查看摘要。"
          ]
        }
      ]
    }
  ]
};
