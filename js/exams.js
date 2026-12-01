/* 考古題（110）— 由 tools/build-exams.js 產生，請勿手動修改；
   來源：exams\exams.json；對應表：tools/exam-map.js */
const EXAMS = [
 {
  "n": 1,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "anti-HLA / anti-HPA 相關疾病",
  "stem": "【多選題】下列何者為血小板輸用誘發 anti-HPA 或 anti-HLA 產生之相關疾病？（掃描試卷 p1 Q1）",
  "options": {
   "A": "Platelet refractoriness",
   "B": "Posttransfusion purpura",
   "C": "Neonatal alloimmune thrombocytopenia",
   "D": "Chronic myeloid leukemia"
  },
  "ans": "ABC",
  "ansText": "ABC",
  "why": "依第 6 講 p2、p7–8、p11–12，血小板相關之 anti-HLA 與 anti-HPA 抗體可引起免疫性血小板輸注無效（platelet refractoriness）、輸血後紫斑症（PTP）及胎兒與新生兒同種免疫性血小板低下症（FNAIT）。CML 屬骨髓增生性腫瘤，與輸注誘發抗體無關。答案：ABC。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-ag",
    "marks": [
     "FNAIT"
    ]
   },
   {
    "id": "plt-ptr-cci",
    "marks": [
     "血小板輸注無效"
    ]
   },
   {
    "id": "plt-allo",
    "marks": [
     "輸血後紫斑症"
    ]
   }
  ]
 },
 {
  "n": 2,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "嗜中性球抗原與輸血安全",
  "sub": "anti-HNA 臨床疾病",
  "stem": "嗜中性球抗體可能引起下列疾病，何者為非？（掃描試卷 p1 Q2）",
  "options": {
   "A": "Storage disorders",
   "B": "Neonatal alloimmune neutropenia",
   "C": "Febrile transfusion reactions",
   "D": "Transfusion related acute lung injury"
  },
  "ans": "A",
  "ansText": "Storage disorders",
  "why": "依第 6 講 p32–36，HNA 抗體可引起新生兒同種免疫性嗜中性球低下症（NAIN）、TRALI（特別是 anti-HNA-3a）及發熱性非溶血性輸血反應（FNHTR）等。Storage disorders 並非嗜中性球抗體引起。答案：A。",
  "flags": [],
  "nodes": [
   {
    "id": "hna-neutropenia",
    "marks": [
     "NAIN"
    ]
   },
   {
    "id": "hna-trali",
    "marks": [
     "TRALI"
    ]
   },
   {
    "id": "plt-fnhtr-hsct",
    "marks": [
     "FNHTR"
    ]
   }
  ]
 },
 {
  "n": 3,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "免疫性血小板輸注無效",
  "stem": "下列敘述何者錯誤？（掃描試卷 p1 Q3）",
  "options": {
   "A": "血小板輸用效果不彰，主要是 anti-HLA 造成",
   "B": "血小板輸用效果不彰，主要是 anti-HPA 造成",
   "C": "可輸用 ABO 不合之血小板血品",
   "D": "HPA 亦表現於非血小板細胞表面"
  },
  "ans": "B",
  "ansText": "血小板輸用效果不彰，主要是 anti-HPA 造成",
  "why": "依第 6 講 p2、p5、p8，免疫性血小板輸注無效最常見原因為 anti-HLA (class I) 抗體（HLA-A、HLA-B），anti-HPA 相對較少見；另 ABO 不相容血小板仍可輸用（僅可能降低增量）。部分 HPA 載體蛋白亦表現於非血小板細胞（如內皮細胞整合素等，講義未列細節）。答案：B。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-ag",
    "marks": [
     "Anti-HLA",
     "ABO 不相容血小板仍可輸注"
    ]
   },
   {
    "id": "plt-ptr-cci",
    "marks": [
     "anti-HLA (class I) 最常見"
    ]
   }
  ]
 },
 {
  "n": 4,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "藥物誘發免疫溶血性貧血",
  "sub": "NIPA / DIIHA 交叉試驗",
  "stem": "病人由於 Cephalosporin 治療而呈現 DAT 陽性。現病人需要輸血，血庫應使用下列何者進行交叉試驗？（掃描試卷 p1 Q4）",
  "options": {
   "A": "病人紅血球的沖出液",
   "B": "病人的血清",
   "C": "經病人紅血球吸附過的病人血清",
   "D": "病人的血清，但血袋的紅血球必須以 Cephalosporin 處理"
  },
  "ans": "B",
  "ansText": "病人的血清",
  "why": "依第 5 講 p41–43，Cephalosporins 常引起非免疫性蛋白吸附（NIPA，膜修飾型）或藥物依賴型反應，使血漿蛋白非特異性吸附導致 DAT 陽性，但未處理紅血球之血清抗體篩檢／交叉試驗並無自體抗體干擾，故可直接使用病人的血清進行交叉試驗（若懷疑藥物依賴型抗體，常規交叉試驗亦以病人血清進行，不需要把血袋紅血球以藥物處理來做備血交叉）。註：掃描試卷手寫標記「C（自體吸附）」，但無自體抗體干擾時不須自體吸附，故標準答案應為 B。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "diiha",
    "marks": [
     "非免疫性蛋白吸附（NIPA",
     "DAT 陽性"
    ]
   }
  ]
 },
 {
  "n": 5,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "大量輸血",
  "stem": "若大量輸血，醫師應為病人補充下列何成份？（掃描試卷 p1 Q5）",
  "options": {
   "A": "冷凍沉澱品",
   "B": "血清",
   "C": "血小板濃厚液",
   "D": "血管擴張劑"
  },
  "ans": "C",
  "ansText": "血小板濃厚液",
  "why": "依第 7 講 p30，大量輸血（massive transfusion）易造成稀釋性凝血異常與稀釋性血小板低下（dilutional coagulopathy），講義明確標註需額外補充 FFP 與 platelet concentrate（血小板濃厚液）。答案：C。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-clinical",
    "marks": [
     "大量輸血",
     "稀釋性凝血異常"
    ]
   }
  ]
 },
 {
  "n": 6,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "血小板輸注原則與 CCI",
  "stem": "下列有關血小板輸注之敘述，何者錯誤？（掃描試卷 p1 Q6）",
  "options": {
   "A": "輸血小板必須考慮 ABO 血型相符",
   "B": "大量輸紅血球後，可能會使血小板數目相對下降，引起出血",
   "C": "單一捐贈者血小板 (single donor platelets) 比血小板濃厚液 (platelet concentration) 不易引起抗血小板抗體之發生",
   "D": "輸完 12 單位的血小板濃厚液後，一小時的校正血小板增加指數 (corrected count increment) 未達 5000/μL 表示效果不好"
  },
  "ans": "A",
  "ansText": "輸血小板必須考慮 ABO 血型相符",
  "why": "依第 6 講 p5、p8–9 及第 7 講 p16–18，ABO 不相容血小板仍可輸注（僅增量效果可能較差），並非「必須」ABO 血型相符；單一捐贈者分離術血小板可減少捐血者暴露、降低 anti-HPA／HLA 致敏風險（第 7 講 p18）；早期 CCI 常用判準為 <5,000（部分定義採 <7,500，掃描卷手寫註記 7500）。答案：A。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-ag",
    "marks": [
     "ABO 不相容血小板仍可輸注"
    ]
   },
   {
    "id": "plt-ptr-cci",
    "marks": [
     "< 5,000"
    ]
   },
   {
    "id": "comp-plt",
    "marks": [
     "分離術血小板"
    ]
   }
  ]
 },
 {
  "n": 7,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "冷凍沉澱品成分",
  "stem": "冷凍沉澱品 (cryoprecipitate) 中不含有下列何種成分？（掃描試卷 p1 Q7）",
  "options": {
   "A": "von Willebrand factor",
   "B": "fibrinogen",
   "C": "Factor V",
   "D": "Factor VIII"
  },
  "ans": "C",
  "ansText": "Factor V",
  "why": "依第 7 講 p24，Cryoprecipitate 含 Fibrinogen (125 mg)、Factor VIII (90%; 45 IU)、Factor XIII (20–30%) 及 vWF (40–70%)，不含 Factor V（Factor V 存在於 FFP）。答案：C。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-plasma",
    "marks": [
     "Cryoprecipitate",
     "von Willebrand factor"
    ]
   }
  ]
 },
 {
  "n": 8,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血相關移植物抗宿主病",
  "sub": "TA-GVHD HLA 機轉",
  "stem": "25 歲女性病患，因開刀輸注 2 單位紅血球，術後復原良好，10 天後出院，但在術後第 15 天開始發燒，皮膚出現紅疹，就醫後血液檢查出現全血球減少症 (pancytopenia)、肝功能異常等情形，雖經治療但病情持續惡化，最後仍不幸死於敗血症。醫師懷疑病患出現輸血相關移植物抗宿主反應 (TA-GVHD)，病人 HLA 分型結果為 A1A1 B8B8 DR3DR15；而四名捐血者 HLA 分型如下，則引起 TA-GVHD 之血袋最可能來自那位捐血者？（掃描試卷 p1 Q8）",
  "options": {
   "A": "A1A1 B49B51 DR3DR15",
   "B": "A1A1 B8B8 DR3DR3",
   "C": "A11A11 B35B35 DR4DR4",
   "D": "A23A32 B7B27 DR1DR4"
  },
  "ans": "B",
  "ansText": "A1A1 B8B8 DR3DR3",
  "why": "依第 5 講 p21 與 p23，TA-GVHD 發生於免疫正常者之典型機轉為「捐血者 HLA 單倍型呈純合子（homozygous），且與受血者共有該單倍型」：受血者 (A1/B8/DR3 + A1/B8/DR15) 將捐血者 (A1/B8/DR3 純合子) 視為自體而不排斥，使捐血者 T 細胞存活並攻擊受血者的非共有抗原 (DR15)，於輸血後約 1–2 週出現發燒、皮疹、肝功能異常及 pancytopenia。答案：B。",
  "flags": [],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "TA-GVHD",
     "純合子",
     "pancytopenia"
    ]
   }
  ]
 },
 {
  "n": 9,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血相關移植物抗宿主病",
  "sub": "可能引發 TA-GVHD 之血品",
  "stem": "【多選題】承上，下列何種血品易引發 TA-GVHD？（掃描試卷 p1 Q9）",
  "options": {
   "A": "全血",
   "B": "紅血球濃厚液",
   "C": "血小板濃厚液",
   "D": "血漿"
  },
  "ans": "ABC",
  "ansText": "ABC",
  "why": "依第 5 講 p21，可能引發 TA-GVHD 的血品為「具有免疫反應之 T 細胞」的細胞性血品，包含全血、紅血球濃厚液、血小板濃厚液、白血球／顆粒球濃厚液。冷凍血漿（FFP／FP）及冷凍沉澱品不含具功能 T 細胞，不須輻照（見本考古 p5 Q6）。註：掃描考卷手寫圈選 ABCD 並註「有 WBC 都會」，此處依講義與血庫規範應為 ABC。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "全血、PRBC、血小板、顆粒球"
    ]
   }
  ]
 },
 {
  "n": 10,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輻照血品適應症",
  "sub": "輻照預防 TA-GVHD",
  "stem": "【多選題】下列何者所用血品需經放射線照射以避免 TA-GVHD？（掃描試卷 p1 Q10）",
  "options": {
   "A": "先天性細胞免疫不全患者",
   "B": "胎兒",
   "C": "新生兒",
   "D": "接受近親捐血患者"
  },
  "ans": "ABD",
  "ansText": "ABD",
  "why": "依第 5 講 p18–19，嚴重 T 細胞免疫缺陷患者（A）、胎兒宮內輸血 IUT（B）及接受一級／二級親屬捐贈細胞性血品者（D）皆為輻照血品明確適應症。至於新生兒（C），第 5 講 p18 特別註明「非所有新生兒或早產兒的每次輸血都需要」，僅換血或曾受 IUT 者需輻照。註：掃描卷上方手寫 ABCD、下方寫 ABD。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "嚴重 T 細胞免疫缺陷",
     "一級或二級親屬",
     "非所有新生兒或早產兒"
    ]
   }
  ]
 },
 {
  "n": 11,
  "years": [
   110
  ],
  "type": "short",
  "topic": "血液成分療法",
  "sub": "血品保存溫度與效期",
  "stem": "【配對題】請依血品選擇正確的保存溫度（A欄）與效期（B欄）：(1) Washed RBC in open system；(2) Stored whole blood in SAGM；(3) Platelet。（掃描試卷 p2 頂部表格，部分欄位被遮擋）",
  "options": null,
  "ans": null,
  "ansText": "(1) 1–6°C、24 hours；(2) 1–6°C、42 days；(3) 22°C (20–24°C)、5 days",
  "why": "依掃描試卷 p2 可見表格及第 7 講 p4、p13、p19：Washed RBC（開放系統製備）於 1–6°C 保存 24 小時；含 SAGM 之 RBC／該題設定之 Stored whole blood in SAGM 配對 1–6°C、42 天（註：講義 p4 列 CPD+SAGM 紅血球血品效期為 42 天、CPDA-1 為 35 天）；Platelet 於 20–24°C（22°C）震盪保存 5 天。本頁表格上方標題與部分列被便條紙遮蓋。",
  "flags": [
   "incomplete_source"
  ],
  "nodes": [
   {
    "id": "comp-wb-rbc",
    "marks": [
     "Washed RBC",
     "1–6°C 限 24 小時"
    ]
   },
   {
    "id": "comp-preserv",
    "marks": [
     "42 天"
    ]
   },
   {
    "id": "comp-plt",
    "marks": [
     "20–24°C",
     "5 天"
    ]
   }
  ]
 },
 {
  "n": 12,
  "years": [
   110
  ],
  "type": "short",
  "topic": "新生兒溶血性疾病 (HDFN)",
  "sub": "非 ABO／非 RhD HDFN 與換血血品選擇",
  "stem": "【簡答題 11%】一女嬰血型為 type O, Rh(+) 出生體重 2.8 公斤，未進行任何藥物治療，出生後第二天血中 total bilirubin 濃度 13.6 mg/dL，第三天升到 20.1 mg/dL，其 Hb 13.6 g/dL，需立即做全身換血。母親亦為 O 型 Rh 陽性。(a) 請問該嬰兒嚴重溶血的原因可能為何？(2%) (b) 若溶血的原因為來自母親的抗體，要進行哪些實驗確認？(5%) (c) 請問該用哪種血型的血品進行交叉試驗？（請分別就紅血球濃厚液和血漿回答）(2%) (d) 請問進行交叉試驗時，應用誰的？以及何種檢體與血品進行反應？(2%)（掃描試卷 p2 簡答 1）",
  "options": null,
  "ans": null,
  "ansText": "(a) 母親體內針對非 ABO、非 RhD 紅血球抗原之 IgG 同種抗體（如 anti-c、anti-E、anti-K 等）經胎盤進入胎兒攻擊嬰兒紅血球；(b) 嬰兒紅血球做 DAT 及沖出試驗（Elution），母親血清做抗體篩檢與抗體鑑定（IAT），並檢測父母／嬰兒相關抗原分型；(c) 紅血球濃厚液：O 型（且缺乏母親致病抗體對應之抗原）；血漿：與嬰兒及所選紅血球相容之血漿（此例皆為 O 型，可用 AB 型或 O/A/B 相容血漿，講義列 AB 型為常用選項）；(d) 紅血球主交叉試驗優先使用「母親的血清／血漿」與捐血者紅血球做 IAT 反應（重組血品之血漿亦須確保與嬰兒及輸入紅血球相容）。",
  "why": "參考答案（依講義整理，非官方解答）：第 5 講 p2、p7、p15–16（老師於 p16 標註「會考」並於 32:30 明言期末考必考此題型）。母嬰皆為 O 型 Rh(+) 故排除 ABO 不合與 anti-D，應懷疑其他可通過胎盤之 IgG 異體抗體（如 anti-c、anti-E、anti-K）。換血選擇須從「紅血球避免被母體抗體攻擊」與「血漿避免攻擊嬰兒及所輸紅血球」兩角度思考，且因抗體來自母親，優先以母親血清／血漿進行大交叉試驗（p15–16），早產兒或換血血品亦須考慮輻照（p15、p18）。",
  "flags": [],
  "nodes": [
   {
    "id": "hdfn-mech",
    "marks": [
     "IgG",
     "anti-c"
    ]
   },
   {
    "id": "hdfn-tx-blood",
    "marks": [
     "O 型 packed RBC",
     "母親的血漿／血清",
     "重組血品之血漿選擇"
    ]
   }
  ]
 },
 {
  "n": 13,
  "years": [
   110
  ],
  "type": "short",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "CCI 定義與判讀",
  "stem": "【簡答題 3%】請定義 platelet corrected count increment (CCI) 並簡述其在判斷血小板輸注的重要性。（掃描試卷 p2 簡答 2）",
  "options": null,
  "ans": null,
  "ansText": "CCI = [(輸注後 PLT count − 輸注前 PLT count) (/μL) × 體表面積 (m²)] / 輸入的血小板數 (以 10¹¹ 為單位)。重要性：校正病人體型（體表面積）與實際輸入血小板劑量後，客觀評估輸血後 10–60 分鐘（早期）血小板增量是否足夠；若連續兩次早期 CCI < 5,000（部分定義 < 7,500）則判定為血小板輸注無效，需進一步區分非免疫因素或免疫因素（如 anti-HLA、anti-HPA）並調整血品選配。",
  "why": "參考答案（依講義整理，非官方解答）：見第 6 講 p8–10 及第 7 講 p17（老師於 L6 09:13 要求同學務必了解 CCI 計算與判讀）。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-ptr-cci",
    "marks": [
     "CCI（Corrected count increment）",
     "10–60 分鐘"
    ]
   }
  ]
 },
 {
  "n": 14,
  "years": [
   110
  ],
  "type": "short",
  "topic": "自體免疫溶血性貧血 (AIHA)",
  "sub": "PCH 與 Donath-Landsteiner test",
  "stem": "【簡答題 4%】請簡述 Donath-Landsteiner test。此實驗為檢測何種病症？（掃描試卷 p2 簡答 3）",
  "options": null,
  "ans": null,
  "ansText": "檢測病症：陣發性冷血色素尿症（Paroxysmal cold hemoglobinuria, PCH，致病抗體通常為雙相性 IgG anti-P）。實驗原理與方法：將含病人血清（與補體）及 P(+) 紅血球分為兩組，試驗組先於低溫（4°C／冰浴約 30–60 分鐘）使抗體結合紅血球並啟動補體，再回溫至 37°C（約 30 分鐘）使補體級聯完成造成血管內溶血；對照組全程維持 37°C 不會出現溶血，藉此證實雙相溶血素（biphasic hemolysin）存在。",
  "why": "參考答案（依講義整理，非官方解答）：見第 5 講 p29、p33 及課堂講解 L5 50:12（「PCH 就是 anti-P，做 DL test，兩管血一個全程 37 度、一個先冷再回溫 37 度就溶血」）。",
  "flags": [],
  "nodes": [
   {
    "id": "cad-cas-pch",
    "marks": [
     "Donath–Landsteiner test",
     "IgG anti-P"
    ]
   }
  ]
 },
 {
  "n": 15,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "親子鑑定系統基本原則",
  "stem": "關於親子鑑定系統，下列何者正確？（掃描試卷 p2 劉學致 Q1；另見 110 p9 Q1）",
  "options": {
   "A": "遺傳模式需符合孟德爾遺傳定律，基因型頻率需符合哈溫平衡",
   "B": "親子鑑定系統之鑑定能力可由總排除能力 (Cumulative Power of Exclusion, CPE) 來評估",
   "C": "鑑定系統使用的遺傳標記理論上數目越多則鑑定能力越高",
   "D": "親子鑑定檢驗系統之總排除能力 (CPE) 必須大於 99.99%",
   "E": "以上皆是"
  },
  "ans": "E",
  "ansText": "以上皆是",
  "why": "親子鑑定 STR 系統須符合孟德爾遺傳與哈溫平衡，以 CPE 評估且一般規範 CPE > 99.99%，標記數越多鑑定力越高。（註：本題出自早期親子鑑定單元，非本次 L5–L7 講義範圍，屬考古延伸題。）答案：E。",
  "flags": [],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "親子鑑定 STR 系統",
     "CPE > 99.99%"
    ]
   }
  ]
 },
 {
  "n": 16,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "STR 特點",
  "stem": "下列何者不是 STR (short tandem repeat) 的特點？（掃描試卷 p2–3 劉學致 Q2；110 p9 Q2）",
  "options": {
   "A": "具高度多型性，適合個人識別與醫學診斷",
   "B": "平均長度 100~500 bp，分析上較不受 DNA 裂解影響",
   "C": "突變是以單一鹼基之插入 (insertion) 或缺失 (deletion) 為主，突變率約為千分之一",
   "D": "廣泛存在人類 23 對染色體上，多位於非轉譯區 (non-coding region)",
   "E": "可利用 multiplex PCR 複製放大及配合自動化儀器分析"
  },
  "ans": "C",
  "ansText": "突變是以單一鹼基之插入 (insertion) 或缺失 (deletion) 為主，突變率約為千分之一",
  "why": "STR 的突變主要為重複序列單位（repeat unit）的增一 (+1) 或減一 (−1)（one-step mutation / slipped-strand mispairing），而非單一鹼基之插入或缺失（該描述屬 SNP/indel 混淆）。另 110 p9 考題版本之錯誤選項為「分布侷限於染色體尾端 (chromosomal termini)」（實則廣泛分布於非轉譯區）。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：C。",
  "flags": [],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "重複單位 +1/−1",
     "非轉譯區"
    ]
   }
  ]
 },
 {
  "n": 17,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "STR 位點命名規則",
  "stem": "檢體之 STR 基因型鑑定結果中，D21S11 位點之基因型為 (28, 30.3)。下列關於此位點與分型之敘述何者錯誤？（掃描試卷 p3 劉學致 Q3）",
  "options": {
   "A": "\"28\" 與 \"30.3\" 代表 D21S11 位點重複單位的重複次數",
   "B": "30.3 其中 \".3\" 代表不完整核心序列的鹼基數",
   "C": "此 STR 位點位於第 11 號體染色體上",
   "D": "屬於異合子 (heterozygote) 基因型"
  },
  "ans": "C",
  "ansText": "此 STR 位點位於第 11 號體染色體上",
  "why": "D21S11 命名中「21」代表位於第 21 號染色體上，而非第 11 號染色體（110 p9 Q3 考類似觀念：TH01 之「01」誤稱位於第 1 號染色體，實為位於第 11 號染色體 tyrosine hydroxylase 基因第 1 intron）。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：C。",
  "flags": [],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "D21S11",
     "TH01"
    ]
   }
  ]
 },
 {
  "n": 18,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "骨髓移植後鑑定檢體與判讀標準",
  "stem": "下列敘述何者為真？（掃描試卷 p3 劉學致 Q4；參照 110 p9 Q5）",
  "options": {
   "A": "X 染色體 STR 分析只可應用於母系血緣鑑定",
   "B": "親子鑑定之判讀標準是以似然比 (Likelihood Ratio, LR) 值 > 10000 做為標準，鑑定結果小於 10000 時即可直接排除其親子關係",
   "C": "對於親子鑑定結果，只要不符合親子遺傳關係之 STR 位點 ≥ 2 時即可做排除之判定",
   "D": "異體骨髓移植成功之病人進行 DNA 親緣鑑定時，適用之檢體為頭髮髮根之毛囊細胞"
  },
  "ans": "D",
  "ansText": "異體骨髓移植成功之病人進行 DNA 親緣鑑定時，適用之檢體為頭髮髮根之毛囊細胞",
  "why": "異體骨髓移植後病人血液（甚至部分口腔黏膜拭子中的白血球）會帶有捐贈者 DNA，應改採毛囊細胞等非造血來源檢體（D 正確）。A 錯（父母親緣皆可輔助，尤常輔助同父姊妹）；B 錯（LR < 10000 應加驗其他標記，不可直接排除）；C 錯（通常須 ≥ 3 個體染色體位點不符才排除）。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "異體骨髓移植成功者應採毛囊細胞",
     "≥ 3 個體染色體位點不符"
    ]
   }
  ]
 },
 {
  "n": 19,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "粒線體 DNA",
  "stem": "關於粒線體 DNA 之描述何者正確？（掃描試卷 p3 劉學致 Q5；另見 110 p9 Q6）",
  "options": {
   "A": "其 D-loop 序列的分析可應用於父系親緣的鑑定",
   "B": "其突變率為細胞核內 DNA 突變率之 1%~10%",
   "C": "其構造屬於線狀 DNA",
   "D": "通常一個粒線體具有數套 (copy number) 粒線體 DNA"
  },
  "ans": "D",
  "ansText": "通常一個粒線體具有數套 (copy number) 粒線體 DNA",
  "why": "粒線體 DNA 為環狀 DNA、母系遺傳（D-loop HVI/HVII 用於母系親緣鑑定）、突變率為核 DNA 的 10–100 倍，且每個粒線體含多套（multiple copy numbers）mtDNA（一個體含超過一種 mtDNA 序列稱為 heteroplasmy，見 110 p9 Q6）。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "粒線體 DNA",
     "10–100 倍",
     "heteroplasmy"
    ]
   }
  ]
 },
 {
  "n": 20,
  "years": [
   110
  ],
  "type": "short",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "STR 親子關係判讀是非題",
  "stem": "【是非題】汪大明（假想父親）與汪小明（小孩）DNA STR 分型：D16S539 兩人為 (11,11) vs (12,12)，該位點 LR=0.0011；總親子關係指數 CLR/CPI = 241.4502。請判斷：(1) CPI 值 < 10000，可直接排除親子關係；(2) 可加驗 Y 染色體 STR 單倍型以確認父系遺傳關係及計算 LR 值；(3) 可加驗母親 STR 分型以確認來自父親之分型；(4) 兩人在 D16S539 位點之不符合可能由突變造成，其 PI 值等於其位點之突變率。（掃描試卷 p3–4 是非題 1–4）",
  "options": null,
  "ans": null,
  "ansText": "(1) ✗ (False)；(2) ○ (True)；(3) ○ (True)；(4) 爭議／常視為 ✗ (False)",
  "why": "參考答案（依分子鑑定通則整理，非官方解答）：(1) ✗，僅 1 個位點不符且 CPI < 10000 不得直接排除，須加驗其他標記且通常 ≥ 3 個位點不符才排除；(2) ○，男童與父親可加驗 Y-STR；(3) ○，加驗母親分型可釐清必有父源等位基因（obligate paternal allele）；(4) 原卷手寫對此題標記「？」及「未知 0.003」：單一位點突變時，PI（Paternity Index）並非直接「等於」突變率，而是須依突變率結合等位基因頻率／stepwise mutation 計算（X/未知），故此敘述通常不嚴謹。（非本次 L5–L7 講義範圍，屬考古延伸題。）",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "LR / CPI ≥ 10,000",
     "≥ 3 個體染色體位點不符"
    ]
   }
  ]
 },
 {
  "n": 21,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血小板成分與輸注",
  "sub": "血小板輸注適應症",
  "stem": "有關血小板輸注適應症的敘述，下列何者不正確？（掃描試卷 p4 邱宗傑 Q1）",
  "options": {
   "A": "可防止血小板數量或功能不足病人的出血",
   "B": "所有血小板數量不足病人皆要輸注血小板",
   "C": "血小板數量不足病人評估前，血小板輸注前應先尋找病因",
   "D": "輸血小板前應評估病人輸血的利害得失",
   "E": "血小板可以被儲存在適切的環境中"
  },
  "ans": "B",
  "ansText": "所有血小板數量不足病人皆要輸注血小板",
  "why": "並非所有血小板低下病人都適合或必須輸血小板（例如 ITP、TTP、HIT、PTP 等免疫破壞或血栓高風險疾病，盲目輸注不僅無效甚至可能加重血栓或破壞，應先釐清病因並權衡利弊，見第 6 講 p11–18）。答案：B。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-plt",
    "marks": [
     "適應症：出血傾向"
    ]
   },
   {
    "id": "plt-auto-drug",
    "marks": [
     "ITP"
    ]
   }
  ]
 },
 {
  "n": 22,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "單一捐贈者分離術血小板 (APC)",
  "stem": "有關輸注單袋血小板分離液 (APC) 的好處，下列何者不正確？（掃描試卷 p4 邱宗傑 Q2）",
  "options": {
   "A": "APC can markedly reduce donor exposure of recipients",
   "B": "Easier logistics when attempting a complete supply with ABO-identical and Rh-compatible platelet concentrates.",
   "C": "Major and minor ABO-incompatible platelet transfusions are probably associated with significantly increased morbidity and mortality.",
   "D": "1 APC involves only 1 venipuncture, but at least 6 venipunctures to get 1 PPC from whole blood units in Taiwan",
   "E": "APC carry the greater risk of transmitting bacterial infections to recipients"
  },
  "ans": "E",
  "ansText": "APC carry the greater risk of transmitting bacterial infections to recipients",
  "why": "依第 7 講 p18，單一捐贈者分離術血小板（apheresis platelets, APC）只來自 1 位捐血者（僅 1 次靜脈穿刺，約等於 12 袋全血製備之血小板濃厚液 PPC），可大幅減少捐血者暴露與抗體／感染傳播風險，不會有更高的細菌感染傳播風險（反之多袋混合 PPC 暴露多位捐血者）。答案：E。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-plt",
    "marks": [
     "來自單一捐血者",
     "12 單位血小板濃厚液"
    ]
   }
  ]
 },
 {
  "n": 23,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "APC 與 PPC 比較",
  "stem": "關於 APC 和 PPC 的敘述，下列何者最正確？（掃描試卷 p4–5 邱宗傑 Q3）",
  "options": {
   "A": "Donor exposure for APC is sufficient to increase blood product safety gained through the introduction of nucleic acid amplification testing for HIV and HCV.",
   "B": "APC can reduce donor exposure by more than 60-fold.",
   "C": "Plateletpheresis donors are allowed to donate more frequently than whole blood donors and therefore if infectious donor might donate more times during the window period for the infectious agent, transmitting the agent to several recipients",
   "D": "About 100 ml of red cells are wasted per 4 units of whole blood in the course of manufacturing PPC, adding up to 80,000 red cell concentrates per year.",
   "E": "All of above"
  },
  "ans": "E",
  "ansText": "All of above",
  "why": "掃描考卷中選項 (B) 以螢光筆標註且左側同時有手寫「E」與打勾。第 7 講 p18 記載 1 袋 APC 約相當於 12 袋全血分離血小板濃厚液（可大幅減少捐血者暴露；若依英國／國外文獻原題出處討論單採與混合池之優缺點，原題庫常選 E 或 B，但 B 所述 60-fold 與第 7 講台灣規格 ≅12 platelet concentrate 不盡一致）。本題依原卷資訊不完整／文獻出處差異標記為爭議題。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "comp-plt",
    "marks": [
     "減少 HLA/HPA 同種免疫暴露"
    ]
   }
  ]
 },
 {
  "n": 24,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "顆粒球輸注原則",
  "stem": "有關顆粒球輸注的原則，下列何者不正確？（掃描試卷 p5 邱宗傑 Q4）",
  "options": {
   "A": "Granulocytes are a blood component that includes various types of white blood cells in addition to neutrophils.",
   "B": "Cross matching of the product is not required given the significant amount of red cell contamination in the product.",
   "C": "If a CMV positive donor is all that is available for a CMV seronegative recipient, the treating consultant must be informed and confirm collection prior to the donor stimulation procedure.",
   "D": "Granulocyte products must be irradiated prior to transfusion to reduce the risk of transfusion-associated graft versus host disease (TA-GVHD), which is almost always fatal.",
   "E": "Daily transfusion until patient's infection resolves or neutrophil count exceeds 0.5 x 10^9/L"
  },
  "ans": "B",
  "ansText": "Cross matching of the product is not required given the significant amount of red cell contamination in the product.",
  "why": "依第 5 講 p19、p21 及掃描考卷紅字批註「也含有 RBC 在內」，顆粒球分離製劑含有顯著數量的紅血球（約 20–50 mL），因此必須進行紅血球交叉試驗（且須 ABO 相容）與輸注前輻照（預防幾乎必致死的 TA-GVHD）。B 稱「不需要交叉試驗」顯然錯誤。答案：B。",
  "flags": [],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "顆粒球濃厚液"
    ]
   }
  ]
 },
 {
  "n": 25,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "各成分血型配合原則",
  "stem": "有關成份輸血與血型配合的考慮，何者最正確？（掃描試卷 p5 邱宗傑 Q5）",
  "options": {
   "A": "紅血球濃厚液 (Whole blood) 須與病人之血型相同",
   "B": "全血須與病人之血漿相合",
   "C": "新鮮冷凍血漿 (Fresh frozen plasma, FFP) 可不拘血型但以同血型，或與病人紅血球相合的血型較佳",
   "D": "血小板濃厚液 (Platelets concentrate) 須與病人之紅血球相合",
   "E": "冷凍沉澱品 (Cryoprecipitate, CRYO) 可不拘血型"
  },
  "ans": "E",
  "ansText": "冷凍沉澱品 (Cryoprecipitate, CRYO) 可不拘血型",
  "why": "依第 7 講及輸血原則：Cryoprecipitate 血漿體積小、凝集素含量極微，臨床常可不拘 ABO 血型（E 最正確）。A 選項中英文誤把紅血球濃厚液寫成 Whole blood 且緊急可給 O 型（與病人血清相容即可，不必完全相同）；B 全血須與病人紅血球及血漿皆相容；C FFP 不可隨意「不拘血型」，須與病人紅血球 ABO 相容（含 anti-A/B）；D 血小板可輸注 ABO 不相容血品。答案：E。",
  "flags": [
   "stem_or_option_typo"
  ],
  "nodes": [
   {
    "id": "comp-plasma",
    "marks": [
     "Cryoprecipitate"
    ]
   }
  ]
 },
 {
  "n": 26,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輻照血品適應症",
  "sub": "照光血品範圍與時機",
  "stem": "有關血品照光的敘述，下列何者為非？（掃描試卷 p5 邱宗傑 Q6）",
  "options": {
   "A": "輸注含具有功能之 T 淋巴球的血品須使用血品照光",
   "B": "全血、紅血球濃厚液、顆粒球與血小板皆含具有功能之 T 淋巴球",
   "C": "輸新鮮冷凍血漿、冷凍沉澱品不必使用血品照光",
   "D": "在收集自體週邊血液幹細胞前及收集期間病人所輸之血品均須照光",
   "E": "接受異體骨髓或週邊血液幹細胞移植者，所輸之血品須照光直到停用免疫抑制藥物，且免疫功能恢復為止"
  },
  "ans": "B",
  "ansText": "全血、紅血球濃厚液、顆粒球與血小板皆含具有功能之 T 淋巴球",
  "why": "掃描考卷原卷學生標記「B」且於 A/C/D/E 旁打勾；依第 5 講 p18–21：其實全血、紅血球濃厚液、顆粒球與血小板確實均含有具免疫活性之 T 細胞（p21），而 A 選項若解讀為「只要是含 T 細胞的血品，一律都須照光」反而與 p18「並非所有受血者都需照光，僅限特定免疫缺陷、HSCT、CAR-T、IUT/換血、親屬捐血、HLA 選配血小板與顆粒球」不符。若原卷標準答案設為 B（可能預設保存多日或減白血品等語境），實務與講義均提醒注意兩說差異，故標記爭議。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "一級或二級親屬",
     "全血、PRBC、血小板、顆粒球"
    ]
   }
  ]
 },
 {
  "n": 27,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "急性出血輸血與輸液原則",
  "stem": "有關輸血的敘述，下列何者不正確？（掃描試卷 p5 邱宗傑 Q7）",
  "options": {
   "A": "凡出血大於 40% 的血量時，須迅速補充溶液及紅血球輸入",
   "B": "若出血量為 30-40% 的血量，需以 Crystalloids 或合成 colloids 補充和可能的紅血球輸入",
   "C": "15-30% 血量流失，需以 Crystalloids 或合成 colloids 補充和紅血球輸入",
   "D": "<15% 血量流失，不須 Crystalloids 或合成 colloids 的補充和紅血球輸入，除非病人先前已有貧血或心肺功能不全等問題",
   "E": "紅血球血色素 >10g/dl，不必輸入紅血球"
  },
  "ans": "B",
  "ansText": "若出血量為 30-40% 的血量，需以 Crystalloids 或合成 colloids 補充和可能的紅血球輸入",
  "why": "掃描考卷將 B 畫黃底並手寫標為 B；然依標準 ATLS 急性失血分級（講義未列完整分級表）：Class II（15–30% 失血）以晶體液／膠體液補充為主、僅少數「可能」需紅血球；Class III（30–40% 失血）通常「必須」補充晶體液與紅血球（因此選項 B 寫「可能的紅血球」而 C 寫「需紅血球輸入」兩者之間與標準 ATLS 相反，原卷選 B 疑將 B/C 顛倒或原題印刷誤差）。標記為爭議題。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "comp-clinical",
    "marks": [
     "失血性休克",
     "大量輸血"
    ]
   }
  ]
 },
 {
  "n": 28,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "顆粒球輸注適應症",
  "stem": "有關顆粒球輸注的適應症，下列何者不正確？（掃描試卷 p5–6 邱宗傑 Q8）",
  "options": {
   "A": "顆粒球 < 500/cumm",
   "B": "併有嚴重細菌或黴菌感染",
   "C": "使用適當的抗生素 48 小時的治療後感染仍無法控制",
   "D": "預期顆粒球不足時間會持續延長",
   "E": "可不管病人疾病狀態和預後"
  },
  "ans": "E",
  "ansText": "可不管病人疾病狀態和預後",
  "why": "依第 7 講 p20 及臨床原則，顆粒球輸注限用於特定病人：嚴重嗜中性球低下（<500/mm³）、併發嚴重細菌或黴菌感染且適當抗生素治療無效、且預期骨髓功能有恢復潛力者；「可不管病人疾病狀態和預後」為錯。答案：E。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-plt",
    "marks": [
     "出血傾向"
    ]
   }
  ]
 },
 {
  "n": 29,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血反應",
  "sub": "急性與延遲性輸血反應",
  "stem": "下列何者不屬於急性（即發型）輸血反應？（掃描試卷 p6 林炯熙 Q1）",
  "options": {
   "A": "輸血後紫斑症 (post-transfusion purpura)",
   "B": "低血壓輸血反應 (hypotensive transfusion reaction)",
   "C": "輸血相關的循環超載 (transfusion-associated circulatory overload)",
   "D": "發燒非溶血性輸血反應 (febrile nonhemolytic transfusion reaction)"
  },
  "ans": "A",
  "ansText": "輸血後紫斑症 (post-transfusion purpura)",
  "why": "依第 6 講 p11，輸血後紫斑症（PTP）為延遲性輸血反應，典型於輸血後約 5–12 天出現嚴重血小板低下與出血。其餘 B、C、D 皆屬急性輸血反應（FNHTR 常於輸血中或輸血後 4 小時內發生）。答案：A。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-allo",
    "marks": [
     "延遲性輸血反應",
     "5–12 天"
    ]
   }
  ]
 },
 {
  "n": 30,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血反應",
  "sub": "溶血性輸血反應",
  "stem": "下列有關「溶血性輸血反應」之敘述，何者不正確？（掃描試卷 p6 林炯熙 Q2）",
  "options": {
   "A": "溶血性輸血反應可能為免疫介導 (immune-mediated) 或非免疫介導 (nonimmune-mediated)",
   "B": "溶血性輸血反應可依發生的時間分為急性和遲發性",
   "C": "血紅素尿 (hemoglobinuria) 常見於急性溶血性輸血反應",
   "D": "急性溶血性輸血反應都是 ABO 血型不合所引起"
  },
  "ans": "D",
  "ansText": "急性溶血性輸血反應都是 ABO 血型不合所引起",
  "why": "急性溶血性輸血反應雖最常見由 ABO 不相容引起，但其他能活化補體的紅血球抗體（如 anti-Kidd、anti-Vel 等，或非免疫性溶血）亦可能引發急性溶血反應，並非「都是」ABO 不合所致。答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-fnhtr-hsct",
    "marks": [
     "急性溶血性輸血反應"
    ]
   },
   {
    "id": "dat-iat-elution",
    "marks": [
     "DAT"
    ]
   }
  ]
 },
 {
  "n": 31,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "嗜中性球抗原與輸血安全",
  "sub": "TRALI 機轉與原因",
  "stem": "下列有關「輸血相關之急性肺損傷 (TRALI)」之敘述，何者不正確？（掃描試卷 p6 林炯熙 Q3）",
  "options": {
   "A": "症狀有發紺、呼吸困難、心跳快、兩側肺水腫",
   "B": "依致病的機轉可分為免疫型及非免疫型",
   "C": "造成的原因大多因是因病人有白血球抗體引起",
   "D": "鑑別診斷：要排除其他原因造成之肺水腫、心肌梗塞、循環超載、細菌感染、過敏休克反應等"
  },
  "ans": "C",
  "ansText": "造成的原因大多因是因病人有白血球抗體引起",
  "why": "依第 6 講 p32、p36–37，抗體介導型 TRALI 的抗體主要來自「捐血者（血品中）」的 anti-HNA（如 anti-HNA-3a）或 anti-HLA，而非「病人（受血者）」的抗體。答案：C。",
  "flags": [],
  "nodes": [
   {
    "id": "hna-trali",
    "marks": [
     "捐血者血品中的 anti-HNA 或 anti-HLA"
    ]
   }
  ]
 },
 {
  "n": 32,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血反應",
  "sub": "遲發性溶血性輸血反應",
  "stem": "下列有關「遲發性溶血性輸血反應」之敘述，何者不正確？（掃描試卷 p6 林炯熙 Q4）",
  "options": {
   "A": "此反應發生於曾因輸血或懷孕產生紅血球抗體者",
   "B": "輸血數天後溶血、發燒、血紅素下降、bilirubin 上升，直接抗球蛋白試驗變成陽性反應",
   "C": "若仍需輸血，要選擇沒有該抗體所對應抗原之紅血球輸血",
   "D": "遲發性溶血性輸血反應多呈血管內溶血"
  },
  "ans": "D",
  "ansText": "遲發性溶血性輸血反應多呈血管內溶血",
  "why": "遲發性溶血性輸血反應多由 IgG 免疫回憶反應抗體（如 Rh、Kidd、Duffy 等）引起，以脾臟／巨噬細胞吞噬清除之「血管外溶血」為主，而非血管內溶血。答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "dat-iat-elution",
    "marks": [
     "IAT",
     "DAT"
    ]
   }
  ]
 },
 {
  "n": 33,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輻照血品適應症",
  "sub": "輻照預防目的",
  "stem": "血品照放射線 (gamma-irradiation) 是為了預防：（掃描試卷 p6 林炯熙 Q5）",
  "options": {
   "A": "輸血相關的移植物抗宿主疾病 (transfusion-associated graft-versus-host disease)",
   "B": "發燒非溶血性輸血反應",
   "C": "輸血感染病毒性肝炎",
   "D": "鐵質沉著症"
  },
  "ans": "A",
  "ansText": "輸血相關的移植物抗宿主疾病 (transfusion-associated graft-versus-host disease)",
  "why": "依第 5 講 p22，γ 射線或 X 射線輻照血品損傷捐血者 T 細胞 DNA 以阻斷其增殖，標準目的即為預防 TA-GVHD（不能預防 FNHTR 或 CMV 等病毒感染）。答案：A。",
  "flags": [],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "預防 TA-GVHD"
    ]
   }
  ]
 },
 {
  "n": 34,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "FNHTR 預防與機轉",
  "stem": "下列有關「發燒非溶血性輸血反應的預防」之敘述，何者不正確？（掃描試卷 p6 林炯熙 Q6）",
  "options": {
   "A": "白血球過濾器 (leukocyte-reduction filter) 有助於預防紅血球輸血引起的發燒非溶血性輸血反應",
   "B": "若將血品照放射線有助於預防發燒非溶血性輸血反應",
   "C": "血小板血品儲存期間累積的生物反應修飾物 (biologic response modifier) 與發燒非溶血性輸血反應有關",
   "D": "輸血前給抗組織胺不能預防發燒反應"
  },
  "ans": "B",
  "ansText": "若將血品照放射線有助於預防發燒非溶血性輸血反應",
  "why": "依第 5 講 p22 與第 6 講 p20，輻照不是預防 FNHTR 的方法（無法移除白血球與細胞激素）；儲存前減除白血球過濾器才有助降低 FNHTR 風險（但無法完全清除血小板儲存期間累積之細胞激素等生物反應修飾物）。答案：B。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-fnhtr-hsct",
    "marks": [
     "儲存前減除白血球血品",
     "輻照無法預防 FNHTR"
    ]
   },
   {
    "id": "irrad-tagvhd",
    "marks": [
     "不能預防 FNHTR"
    ]
   }
  ]
 },
 {
  "n": 35,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血反應",
  "sub": "TACO 臨床表現",
  "stem": "下列有關「輸血相關的循環超載 (Transfusion-Associated Circulatory Overload, TACO)」之敘述，何者不正確？（掃描試卷 p6–7 林炯熙 Q7）",
  "options": {
   "A": "低血氧",
   "B": "血壓降低",
   "C": "心因性肺水腫 (cardiogenic pulmonary edema)",
   "D": "頸靜脈擴張 (distended neck veins)"
  },
  "ans": "B",
  "ansText": "血壓降低",
  "why": "TACO 為輸液／血量負荷過重引起之心因性肺水腫（第 7 講 p2 提及成分療法可降低 TACO 風險），臨床常表現血壓「升高」、頸靜脈怒張、呼吸困難與低血氧，而非血壓降低（講義未列 TACO 詳細徵象表，僅對比非心因性肺水腫之 TRALI）。答案：B。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-wb-rbc",
    "marks": [
     "預防 TACO"
    ]
   }
  ]
 },
 {
  "n": 36,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "IgA 缺乏與過敏休克",
  "stem": "IgA 缺乏且產生 anti-IgA 的病人輸血，容易發生：（掃描試卷 p7 林炯熙 Q8）",
  "options": {
   "A": "急性溶血性輸血反應",
   "B": "過敏休克反應 (anaphylactic shock)",
   "C": "輸血小板無療效",
   "D": "細菌感染"
  },
  "ans": "B",
  "ansText": "過敏休克反應 (anaphylactic shock)",
  "why": "先天性 IgA 缺乏且帶有 anti-IgA 的病人輸入含血漿蛋白（IgA）之血品時，易引發嚴重過敏休克反應（anaphylactic shock），預防上可使用洗滌紅血球（第 7 講 p13 提及可減少對血漿蛋白之過敏反應；IgA 缺乏為經典適應症，講義未明寫該病名）。答案：B。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-wb-rbc",
    "marks": [
     "預防對血漿蛋白之過敏反應",
     "IgA 缺乏"
    ]
   }
  ]
 },
 {
  "n": 37,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "減除白血球血品適應症",
  "stem": "下列何者為我國減除白血球血品的適應症？（掃描試卷 p7 林炯熙 Q9）",
  "options": {
   "A": "需長期輸血的病人，為避免或延遲 HLA 抗體之產生",
   "B": "對於器官移植或骨髓移植之受血者，新生兒及免疫不全的受血者，避免因輸血引起 CMV 感染",
   "C": "因白血球引起發燒發冷反應兩次以上之病患",
   "D": "以上皆是"
  },
  "ans": "D",
  "ansText": "以上皆是",
  "why": "依第 7 講 p11–12 及第 5 講 p22，減除白血球紅血球濃厚液可降低 FNHTR、減低 HLA 同種免疫及降低輸血傳播 CMV 等細胞相關病原風險，A、B、C 皆為正確適應症。答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-wb-rbc",
    "marks": [
     "去白血球過濾器",
     "CMV"
    ]
   }
  ]
 },
 {
  "n": 38,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "血小板輸注無效原因",
  "stem": "「輸血小板無療效」(platelet transfusion refractoriness) 的原因有：（掃描試卷 p7 林炯熙 Q10）",
  "options": {
   "A": "異體免疫因素：受血者產生 HLA class I 抗原的抗體，或人類血小板抗原 (human platelet-specific antigens) 的抗體",
   "B": "ABO 血型不合，例如：A 型血小板輸給 O 型的病人",
   "C": "病人因素（如：感染、急性出血、脾腫大、瀰漫性血管內凝固）",
   "D": "以上皆是"
  },
  "ans": "D",
  "ansText": "以上皆是",
  "why": "依第 6 講 p5、p8–9，血小板輸注無效可源自免疫因素（anti-HLA class I 最常見、anti-HPA 較少見）、ABO 不相容及非免疫因素（感染、發燒、DIC、出血、脾臟滯留）。答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-ptr-cci",
    "marks": [
     "非免疫因素較常見",
     "anti-HLA (class I) 最常見",
     "ABO 不相容"
    ]
   }
  ]
 },
 {
  "n": 39,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "血小板抗體檢測方法",
  "stem": "對於輸血小板無療效者應檢測：（掃描試卷 p7 林炯熙 Q11）",
  "options": {
   "A": "Solid phase (Plt Ab)：篩檢 HLA class I 抗原及人類血小板特異性抗原 (human platelet-specific antigens) 的抗體",
   "B": "Direct antiglobulin test",
   "C": "VDRL",
   "D": "Red cell antibody screening"
  },
  "ans": "A",
  "ansText": "Solid phase (Plt Ab)：篩檢 HLA class I 抗原及人類血小板特異性抗原 (human platelet-specific antigens) 的抗體",
  "why": "依第 6 講 p23、p26–27，血小板輸注無效需進行血小板抗體篩檢／交叉試驗（如固相紅血球黏附試驗 SPRCA 等固相試驗或流式細胞分析），確認抗 HLA class I 或抗 HPA 抗體；DAT 與紅血球抗體篩檢為紅血球試驗，VDRL 為梅毒篩檢。答案：A。",
  "flags": [],
  "nodes": [
   {
    "id": "plt-assays",
    "marks": [
     "SPRCA"
    ]
   }
  ]
 },
 {
  "n": 40,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "嗜中性球抗原與輸血安全",
  "sub": "TRALI 診斷標準",
  "stem": "下列何者不是輸血相關的急性肺損傷的診斷標準 (criteria)？（掃描試卷 p7 林炯熙 Q12）",
  "options": {
   "A": "病人有白血球抗體",
   "B": "胸部放射線檢查顯示兩側肺浸潤",
   "C": "無循環超載之證據",
   "D": "低血氧：PaO2/FiO2 < 300 mmHg，室內吸氣 (room air) 時 O2 saturation < 90%，或其他低血氧臨床症狀"
  },
  "ans": "A",
  "ansText": "病人有白血球抗體",
  "why": "依第 6 講 p36（及 L6 41:10 老師口頭強調），TRALI 為「臨床診斷」，不以檢出抗體為必要條件；且抗體介導型主要來自捐血者而非病人。B、C、D 均為標準臨床診斷準則（可對照 p11 劉峻宇 Q7）。答案：A。",
  "flags": [],
  "nodes": [
   {
    "id": "hna-trali",
    "marks": [
     "TRALI 是臨床診斷，不以檢出抗體為必要條件",
     "PaO₂/FiO₂ < 300 mmHg"
    ]
   }
  ]
 },
 {
  "n": 41,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血反應",
  "sub": "非免疫介導溶血",
  "stem": "下列何者不會引起非免疫介導的溶血 (nonimmune-mediated hemolysis)？（掃描試卷 p7 林炯熙 Q13）",
  "options": {
   "A": "Using a needle with an inappropriately small bore size or employing a rapid pressure infuser.",
   "B": "Improper use of hot water baths.",
   "C": "Hypotonic solution",
   "D": "Normal saline"
  },
  "ans": "D",
  "ansText": "Normal saline",
  "why": "依第 7 講 p26，Normal saline (0.9% NaCl) 為等張生理食鹽水，可用於稀釋／輸注紅血球，不會造成非免疫性溶血；針頭過細高壓、加溫不當過熱、低張溶液皆會引起物理或滲透壓性溶血。答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "comp-clinical",
    "marks": [
     "Normal saline (0.9% NaCl)",
     "不可加入其他溶液"
    ]
   }
  ]
 },
 {
  "n": 42,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血庫品質管理（考古延伸）",
  "sub": "Quality Unit 品保人員職責",
  "stem": "下列何者並非 Quality Unit 品保人員的職責？（掃描試卷 p8 陳瀅如 Q1；另見 110 p9）",
  "options": {
   "A": "執行每日上機前品管檢體分析",
   "B": "準備實驗室認證的書面資料",
   "C": "直接向管理階層報告品質指標監測結果",
   "D": "審核標準作業程序 SOP"
  },
  "ans": "A",
  "ansText": "執行每日上機前品管檢體分析",
  "why": "掃描試卷手寫黃底標記 (4) 審核 SOP，然依一般實驗室品保 (QA) 與品管 (QC) 分工：QA 負責制度、SOP 文件審核與認證文件準備、向管理階層報告品質指標；「每日上機前品管檢體分析」通常屬檢驗操作人員之日常 QC 職責而非 QA 品保人員本身。因原卷手寫標記為 D (4) 且非 L5–L7 講義範圍，列為爭議考古延伸題。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "extra-qa",
    "marks": [
     "Quality Unit（品保人員"
    ]
   }
  ]
 },
 {
  "n": 43,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血庫品質管理（考古延伸）",
  "sub": "抗血清品管測試與陽性對照",
  "stem": "血庫今日新進一瓶 anti-Jkᵃ 抗血清，檢視批號與上個月進貨的相同，請問是否應做品管測試？如果要求要做，應選擇何支抗體篩檢細胞組（SI: Jkᵃ+/Jkᵇ+; SII: Jkᵃ0/Jkᵇ+; SIII: Jkᵃ0/Jkᵇ0）作為陽性對照 (Positive Control)？（掃描試卷 p8 陳瀅如 Q2；110 p9 註「Anti-Jka血清跟細胞的對應」）",
  "options": {
   "A": "可不須作；陽性對照應選擇 SI",
   "B": "可不須作；陽性對照可選擇 SI 或 SIII",
   "C": "須作測試；陽性對照應選擇 SI",
   "D": "須作測試；陽性對照可選擇 SI 或 SIII"
  },
  "ans": "C",
  "ansText": "須作測試；陽性對照應選擇 SI",
  "why": "血庫新開瓶或新進試劑即使同批號，每日／使用前仍須進行品質管制測試以確認運輸與保存未使效價受損；且表格中僅 SI 表現 Jkᵃ (+)，故陽性對照只能選 SI（且雜合 Jkᵃ+Jkᵇ+ 正適合測單劑量敏感度）。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：C。",
  "flags": [],
  "nodes": [
   {
    "id": "extra-qa",
    "marks": [
     "anti-Jkᵃ 選 Jkᵃ+Jkᵇ+"
    ]
   }
  ]
 },
 {
  "n": 44,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血庫品質管理（考古延伸）",
  "sub": "儀器設備維護與品管規範",
  "stem": "下列關於血庫儀器設備維護品管作業何者為非？（掃描試卷 p8 陳瀅如 Q3）",
  "options": {
   "A": "實驗室主管至少每月審核品管結果一次",
   "B": "存放 RBC 血品的儲血冰箱，高低溫警報系統建議設於 1.5°C 與 5.5°C",
   "C": "血庫專用離心機品管須包含轉速測試、計時器測試與功能測試",
   "D": "實驗室可自訂維護品管頻次，較原廠建議次數低也可接受"
  },
  "ans": "D",
  "ansText": "實驗室可自訂維護品管頻次，較原廠建議次數低也可接受",
  "why": "實驗室自訂維護與品管頻次不得低於原廠建議或法規認證規範。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：D。",
  "flags": [],
  "nodes": [
   {
    "id": "extra-qa",
    "marks": [
     "1.5°C 與 5.5°C",
     "不得低於原廠建議次數"
    ]
   }
  ]
 },
 {
  "n": 45,
  "years": [
   110
  ],
  "type": "short",
  "topic": "血庫品質管理（考古延伸）",
  "sub": "WHO 12 項品質系統要素 (QSEs)",
  "stem": "【填充題】請寫出 WHO 訂定之 12 項品質系統要素 (Quality System Essentials, QSEs) 之其中六項（中英文皆可）。（掃描試卷 p8 陳瀅如填充題；110 p9 Q5）",
  "options": null,
  "ans": null,
  "ansText": "12 項 QSEs（任選六項）：1. Organization（組織）2. Customer Focus（顧客服務）3. Facilities and Safety（場所與安全）4. Personnel（人員）5. Purchasing and Inventory（採購與庫存）6. Equipment（設備）7. Process Management（流程控制）8. Documents & Records（文件紀錄）9. Information Management（資訊管理）10. Nonconformance / Event Management（異常事件管理）11. Assessment（評估稽核）12. Continual Improvement（持續改善）。",
  "why": "參考答案（依試卷手寫整理，非本次 L5–L7 講義範圍）：p8 與 p9 均完整手寫列出 12 項 QSEs。（屬考古延伸題。）",
  "flags": [],
  "nodes": [
   {
    "id": "extra-qa",
    "marks": [
     "WHO 12 項品質系統要素"
    ]
   }
  ]
 },
 {
  "n": 46,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "FBI CODIS 核心 STR 基因位數目",
  "stem": "【110 筆記整理】關於親子鑑定系統，下列何者錯誤？（110 期末 p9 劉學致 Q1）",
  "options": {
   "A": "遺傳模式須符合孟德爾遺傳定律，基因型頻率須符合哈溫平衡",
   "B": "親子鑑定系統之鑑定能力可由總排除能力 (CPE) 來評估",
   "C": "現今親子鑑定以美國 FBI 所建立的嫌犯 DNA 資料庫 CODIS 為基本鑑定系統，包含 10 個 STR 基因位",
   "D": "目前親子鑑定技術主要是利用毛細管電泳並偵測螢光訊號，以進行 STR 型別鑑定"
  },
  "ans": "C",
  "ansText": "現今親子鑑定以美國 FBI 所建立的嫌犯 DNA 資料庫 CODIS 為基本鑑定系統，包含 10 個 STR 基因位",
  "why": "美國 FBI CODIS 傳統基本核心 STR 基因座為 13 個（而非 10 個；註：2017 年後已擴增至 20 個）。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：C。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "CODIS",
     "13 個"
    ]
   }
  ]
 },
 {
  "n": 47,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "親子鑑定與分子血庫（考古延伸）",
  "sub": "三核苷酸重複序列疾病",
  "stem": "【110 筆記整理】下列何者不是三核酸重複序列疾病？（110 期末 p9–10 劉學致 Q7）",
  "options": {
   "A": "亨丁頓舞蹈症 (Huntington disease)",
   "B": "脊髓延髓性肌肉萎縮症 (Kennedy's disease)",
   "C": "X 染色體脆折症 (fragile X syndrome)",
   "D": "苯酮尿症 (PKU)"
  },
  "ans": "D",
  "ansText": "苯酮尿症 (PKU)",
  "why": "Huntington's disease (CAG)、Kennedy's disease / SBMA (CAG) 與 Fragile X syndrome (CGG) 皆為三核苷酸重複擴增疾病；苯酮尿症（PKU）為常染色體隱性苯丙胺酸羥化酶（PAH）基因點突變／缺失所致之代謝異常。（非本次 L5–L7 講義範圍，屬考古延伸題。）答案：D。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "extra-paternity",
    "marks": [
     "三核苷酸重複疾病"
    ]
   }
  ]
 },
 {
  "n": 48,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "血漿與輻照適應症",
  "stem": "【110 筆記整理】下列關於輸血的適應症，何者為是？（110 期末 p10 劉峻宇 Q1）",
  "options": {
   "A": "Cryoprecipitate：纖維蛋白原濃度高於 100 mg/dL 或纖維蛋白原濃度高於 150 mg/dL 合併出血",
   "B": "Fresh frozen plasma 可用於白蛋白過低、體液不足時",
   "C": "Frozen plasma 用於 factor VII deficiency",
   "D": "使用血品照光 (irradiation) 目的是要殺除捐血者血品內的淋巴球，可以減少 TA-GVHD 風險",
   "E": "以上皆是"
  },
  "ans": "D",
  "ansText": "使用血品照光 (irradiation) 目的是要殺除捐血者血品內的淋巴球，可以減少 TA-GVHD 風險",
  "why": "依第 5 講 p22 與第 7 講 p22–24：照光可使捐血者 T 淋巴球失去增殖能力並預防 TA-GVHD（D 正確，註：精確機轉為破壞 DNA 阻斷增殖而非直接殺死）。Cryoprecipitate 係用於纖維蛋白原「低於」80–100 mg/dL（非高於）；FFP 不應用於補充白蛋白或單純擴容；FP 缺乏不穩定因子 V 與 VIII（臨床罕見單獨用於 FVII 缺乏）。答案：D。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "阻斷其增殖"
    ]
   },
   {
    "id": "comp-plasma",
    "marks": [
     "Cryoprecipitate",
     "FFP"
    ]
   }
  ]
 },
 {
  "n": 49,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輻照血品適應症",
  "sub": "HLA 選配血小板照光原則",
  "stem": "【110 筆記整理】下列關於輸血醫學常識，何者為非？（110 期末 p10 劉峻宇 Q2）",
  "options": {
   "A": "萬用的紅血球是 O 型，萬用的血漿是 AB 型",
   "B": "不鼓勵近親輸血的原因是擔心輸血相關的 GVHD",
   "C": "正常經捐血過程製備的紅血球或血小板製品裡面仍然會有白血球",
   "D": "顆粒球(白血球)製品輸注需掌握製備後盡快輸注(不宜保存過久)、不可過濾、必須照光等原則",
   "E": "使用 HLA-matching platelet transfusion 輸注時，應避免使用血品放射線照射，造成血小板破壞以致影響血小板輸注成效"
  },
  "ans": "E",
  "ansText": "使用 HLA-matching platelet transfusion 輸注時，應避免使用血品放射線照射，造成血小板破壞以致影響血小板輸注成效",
  "why": "依第 5 講 p19，HLA 選配血小板雖提高血小板相容性，但仍殘存捐血者 T 細胞，即使受血者免疫正常，「HLA 選配血小板仍須輻照」以防 TA-GVHD；E 稱「應避免照光」為錯。答案：E。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "HLA 選配血小板（HLA-matched platelets）"
    ]
   }
  ]
 },
 {
  "n": 50,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輻照血品適應症",
  "sub": "需照光血品之臨床情境",
  "stem": "【110 筆記整理】下列何種情形下使用含有具功能之 T 淋巴球的血品 (WB、PRBC、顆粒球濃厚液、新鮮血漿、血小板)，需申請血品照放射線？（110 期末 p10 劉峻宇 Q3）",
  "options": {
   "A": "接受自體或異體骨髓移植或周邊血液幹細胞移植者",
   "B": "顆粒球輸血",
   "C": "接受近親輸血",
   "D": "正在服用免疫抑制劑者",
   "E": "以上皆是"
  },
  "ans": "E",
  "ansText": "以上皆是",
  "why": "依第 5 講 p18–19，HSCT（自體與異體）、顆粒球輸血、一二級親屬捐血及特定免疫抑制劑治療皆為輻照血品適應症。（註：第 5 講 p18 提醒「特定免疫抑制藥物如 purine analogues / alemtuzumab」而非所有化療免疫抑制劑，但在此多選綜合題中 E 為正解。）答案：E。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "irrad-tagvhd",
    "marks": [
     "HSCT",
     "顆粒球濃厚液"
    ]
   }
  ]
 },
 {
  "n": 51,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "各血品解凍與保存效期",
  "stem": "【110 筆記整理】關於血品保存與使用，下列何者為非？（註：該選項結尾為「以上皆正確」，實為反向問法或筆記整理誤植）（110 期末 p10 劉峻宇 Q4）",
  "options": {
   "A": "FFP 解凍後，應於 2 小時內輸畢",
   "B": "Cryoprecipitate 發血後，須於 6 小時內輸畢，若未輸注，可於 1~6 度存放 24 小時，不可回凍",
   "C": "血小板常處於室溫儲存，效期約 5 天",
   "D": "洗滌紅血球應在血品製成後於 24 小時內輸用",
   "E": "以上皆正確"
  },
  "ans": "E",
  "ansText": "以上皆正確",
  "why": "原 110 筆記將 E「以上皆正確」標為該題答案（疑似題幹原為「何者正確」或筆記誤記「何者為非」）。另請注意第 7 講 p22 明確記載「Use thawed FFP in 24 h」（1–6°C 保存 24 小時內使用，僅臨床建議解凍後儘早或於數小時內輸注以保不穩定凝血因子活性）；Cryo 解凍後於室溫／發血後常規 4–6 小時內輸畢；血小板於 20–24°C 保存 5 天（p19）；開放系統洗滌 RBC 24 小時內輸用。標記為學生回憶筆記爭議題。",
  "flags": [
   "recalled_by_student",
   "disputed"
  ],
  "nodes": [
   {
    "id": "comp-plasma",
    "marks": [
     "解凍後應於 24 小時內使用"
    ]
   },
   {
    "id": "comp-plt",
    "marks": [
     "5 天"
    ]
   },
   {
    "id": "comp-wb-rbc",
    "marks": [
     "1–6°C 限 24 小時"
    ]
   }
  ]
 },
 {
  "n": 52,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "血液成分療法",
  "sub": "Apheresis platelet 特性",
  "stem": "【110 筆記整理】關於血品使用適應症敘述，下列何者正確？（110 期末 p10 劉峻宇 Q5）",
  "options": {
   "A": "Platelet apheresis 的來源來自同一捐贈者，可進行組織抗原相容性配對 (HLA-matching) 的血小板輸注",
   "B": "一單位 (1U) 的 PA 對於血小板數目提升相當於 20U 的 pooled platelet concentration",
   "C": "輸血只能用相容血型的血小板，否則會造成嚴重的臨床輸血反應",
   "D": "使用血品照放射線的目的是減少異體抗體 (allogenic Ab)、減少人類巨細胞病毒 (cytomegalovirus)"
  },
  "ans": "A",
  "ansText": "Platelet apheresis 的來源來自同一捐贈者，可進行組織抗原相容性配對 (HLA-matching) 的血小板輸注",
  "why": "依第 7 講 p18 與第 5 講 p22：1 袋分離術血小板 (apheresis platelets) 來自單一捐血者，約等於 12 袋（非 20U）血小板濃厚液，可用於 HLA 選配輸注（A 正確）；ABO 不相容血小板雖增量可能較低但可輸用；照光是為預防 TA-GVHD（降低 CMV 與 HLA 異體免疫靠「減除白血球」，非照光）。答案：A。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "comp-plt",
    "marks": [
     "來自單一捐血者",
     "HLA 選配"
    ]
   }
  ]
 },
 {
  "n": 53,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "輸血反應",
  "sub": "輸血併發症與鐵質沉積",
  "stem": "【110 筆記整理】下列關於輸血醫學，何者為非？（110 期末 p10 劉峻宇 Q6）",
  "options": {
   "A": "Meta-analysis 顯示嚴格 (限制性) 的輸血策略跟寬鬆的輸血條件對於重症病患沒有顯著的死亡率差異",
   "B": "TACO 及 TRALI 都是 two-hit hypothesis",
   "C": "Transfusion complication 不包括 iron overload",
   "D": "一般 guidelines 建議輸血閾值約為 7~8 g/dL",
   "E": "不規則抗體篩檢有助於減少輸血不良反應"
  },
  "ans": "C",
  "ansText": "Transfusion complication 不包括 iron overload",
  "why": "長期反覆輸血（尤其慢性貧血如地中海貧血）會造成續發性鐵質沉著症（iron overload），屬於重要輸血併發症，故 C 稱「不包括 iron overload」為非。答案：C。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "comp-wb-rbc",
    "marks": [
     "紅血球濃厚液"
    ]
   }
  ]
 },
 {
  "n": 54,
  "years": [
   110
  ],
  "type": "mcq",
  "topic": "嗜中性球抗原與輸血安全",
  "sub": "TRALI 臨床表現與診斷",
  "stem": "【110 筆記整理】關於 TRALI 敘述何者錯誤？（110 期末 p10–11 劉峻宇 Q7）",
  "options": {
   "A": "Clinical presentation includes cardiogenic lung edema, dyspnea, hypotension, fever.",
   "B": "Diagnosis criteria includes acute lung injury (ALI) occurring during a transfusion or within 6 hours of completing a transfusion.",
   "C": "Lab data will show hypoxemia: PaO2/FiO2 < 300 mmHg, SpO2 < 90% on room air.",
   "D": "X ray or chest imaging shows bilateral pulmonary infiltrate.",
   "E": "No evidence of circulatory overload."
  },
  "ans": "A",
  "ansText": "Clinical presentation includes cardiogenic lung edema, dyspnea, hypotension, fever.",
  "why": "依第 6 講 p36–37，TRALI 為「非心因性肺水腫 (non-cardiogenic lung edema)」，並非心因性肺水腫（TACO 才是心因性／循環超載）。其餘 B、C、D、E 均為 TRALI 診斷條件。答案：A。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "hna-trali",
    "marks": [
     "非心因性肺水腫",
     "輸血後 6 小時內"
    ]
   }
  ]
 },
 {
  "n": 55,
  "years": [
   110
  ],
  "type": "short",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "SPRCA 方法原理與判讀",
  "stem": "【110 塗玉青老師簡答 1】請簡述 SPRCA (Solid-phase red cell adherence assay) 方法。（110 期末 p11–12）",
  "options": null,
  "ans": null,
  "ansText": "原理與步驟：(1) 於 U 型 96 孔微盤孔底包覆已知抗原表現型之血小板（或以 anti-GPIIb/IIIa 捕捉血小板，可用 chloroquine 去除 HLA class I 抗原以專測 HPA）；(2) 加入病人血清／血漿培養反應，若有對應血小板抗體則結合於固相血小板上，清洗去除未結合抗體；(3) 加入包覆有 anti-IgG 的指示紅血球 (indicator RBCs) 並離心；(4) 判讀：陽性（4+–1+）時指示紅血球被抓附而均勻平鋪呈粉紅色薄膜；陰性（0）時指示紅血球無法附著而離心聚集於孔底中央呈鈕扣狀（button）。",
  "why": "參考答案（依講義第 6 講 p26–27 與 110 p12 手寫解答整理）：老師於 L6 31:54 特別強調 SPRCA 的判讀（平鋪＝陽性、鈕扣＝陰性）非常重要，注意陰性鈕扣為物理聚集（button），不是凝集。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "plt-assays",
    "marks": [
     "SPRCA（Solid-phase red cell adherence assay",
     "均勻平鋪於整個孔底呈粉紅色薄膜"
    ]
   }
  ]
 },
 {
  "n": 56,
  "years": [
   110
  ],
  "type": "short",
  "topic": "血小板抗原與免疫性疾病",
  "sub": "CCI 公式與判定標準",
  "stem": "【110 塗玉青老師簡答 2】請寫出 CCI 公式及血小板輸注判定標準。（110 期末 p11–12）",
  "options": null,
  "ans": null,
  "ansText": "公式：CCI = [(輸注後 PLT 計數 − 輸注前 PLT 計數) (/μL) × 體表面積 BSA (m²)] / 輸入血小板總數 (以 10¹¹ 為單位)。判定標準（依第 6 講 p9–10）：連續兩次輸注後 10–60 分鐘早期 CCI < 5,000（或部分定義採 < 7,500）判定為血小板輸注無效；110 手寫筆記另載 12 小時 > 6,000、18–24 小時 > 4,500（此長期時間點數值講義未列）。",
  "why": "參考答案（依第 6 講 p9–10 與 110 p12 手寫解答整理）：第 6 講 p9 列「常用判準：連續兩次早期 CCI <5,000；部分定義採 <7,500」。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "plt-ptr-cci",
    "marks": [
     "CCI 公式",
     "< 5,000"
    ]
   }
  ]
 },
 {
  "n": 57,
  "years": [
   110
  ],
  "type": "short",
  "topic": "血液成分療法",
  "sub": "大量輸血定義與補充液體",
  "stem": "【110 塗玉青老師簡答 3】何為 massive transfusion？若輸入的非全血而是紅血球濃縮液，那應該補充何種液體？（110 期末 p11–12）",
  "options": null,
  "ans": null,
  "ansText": "Massive transfusion 定義：24 小時內輸入大於等於病人自身總血量（約 70 mL/kg，如 70 kg 約 4900 mL）以上的血液。若輸入為紅血球濃厚液 (packed RBC)：依第 7 講 p26 與 p30，與紅血球同管／搭配輸注之生理相容液體為 Normal saline (0.9% NaCl) 或 5% albumin（不可加含鈣溶液如乳酸林格氏液）；並須視大量輸血稀釋性凝血／血小板低下額外補充 FFP 與血小板濃厚液，若出現檸檬酸鹽中毒致低血鈣時靜脈補充葡萄糖酸鈣 (calcium gluconate)（110 手寫補充）。",
  "why": "參考答案（依第 7 講 p26、p30 與 110 p11–12 手寫解答整理）：請同時區分「輸血稀釋用等張液體（Normal saline／5% albumin）」與「大量輸血凝血與代謝補充（FFP、PLT、Ca²⁺）」。",
  "flags": [
   "recalled_by_student"
  ],
  "nodes": [
   {
    "id": "comp-clinical",
    "marks": [
     "24 小時內輸入大於等於病人自身總血量之血液",
     "低血鈣"
    ]
   }
  ]
 },
 {
  "n": 58,
  "years": [
   110
  ],
  "type": "short",
  "topic": "抗體鑑定與方法學（續考）",
  "sub": "Panel 排除法與白種人 AHG 試劑選擇",
  "stem": "【簡答題 9%】病患 B 的 11 格抗體鑑定 panel 結果：Row 1 (R1wR1, D+C+E0c0e+Cw+ K0k+Kpa0Kpb+Jsa/b nt Fya+Fyb+ Jka0Jkb+ Lea0Leb+ P1+ M+N0S0s+ Lua0Lub+ Xga0) 反應 0；Row 2 (R1R1, D+C+E0c0e+Cw0 K0k+Kpa0Kpb+Jsa/b nt Fya+Fyb0 Jka+Jkb0 Lea0Leb+ P10 M0N+S0s+ Lua0Lub+ Xga+) 反應 0；其餘 Row 3–11 (皆含 c+ 與/或 E+ 等) 呈 1+ 至 3+ 反應。(a) 若利用排除法，病人可能有哪些抗體無法排除？(6%) (b) 若該病患為白種人，醫檢師需用試管法進行上表的實驗，應選用何種方法／試劑進行？(3%)（掃描試卷 p13 Q2）",
  "options": null,
  "ans": null,
  "ansText": "(a) 於反應為 0 的 Row 1 與 Row 2 中皆為陰性（或未測 nt）而無法排除之抗體：anti-E、anti-c、anti-K、anti-Kpᵃ、anti-Jsᵃ、anti-Jsᵇ、anti-Leᵃ、anti-S、anti-Luᵃ（註：原卷手寫紅字列 anti-E, anti-c, anti-Kpᵃ, anti-Leᵃ, anti-S, anti-Luᵃ，藍字另有 anti-Jsᵃ, anti-Jsᵇ，兩者皆遺漏同樣在 Row 1–2 均為 0 的 anti-K；若採嚴格純合子排除規則，僅在單劑量細胞出現的 Fyb、Jka、Jkb、N、M 等亦需注意劑量效應）。(b) 因白種人 Kell (K) 等具臨床意義之溫型 IgG 抗體比例較高且 Manual Polybrene (MP) 法易漏檢 anti-K，故試管法必須選用 AHG 法（如傳統三階段／LISS-AHG／PEG-AHG），或 MP 法額外加作 anti-K 之 AHG 試驗。",
  "why": "參考答案（依盤面判讀與第 5 講 L5 01:40–03:10、70:44 老師提醒整理，非官方解答）：老師於第 5 講開場及結尾 (70:44) 特別叮嚀「MP 法沒有用到 AHG」「抗體鑑定排除法期末考還是會考這種題型」。註：原卷手寫排除清單與 panel 欄位存在遺漏 K 與 nt 欄位是否計入之差異，標記為爭議。",
  "flags": [
   "disputed"
  ],
  "nodes": [
   {
    "id": "ab-panel-excl",
    "marks": [
     "無法排除的抗體"
    ]
   },
   {
    "id": "ahg-vs-mp",
    "marks": [
     "白種人",
     "AHG 法"
    ]
   }
  ]
 },
 {
  "n": 59,
  "years": [
   110
  ],
  "type": "short",
  "topic": "分子血庫與吸附沖出（續考）",
  "sub": "吸附沖出試驗、PCR-RFLP 與基因頻率",
  "stem": "【簡答題 17%】X7 為國人常見 X 血型系統之隱性亞型（體染色體單一點突變），目前血清學須利用吸附沖出試驗 (absorption and elution test) 鑑別。(a) 請簡介吸附沖出試驗：檢體、抗體、細胞試劑、作用溫度及結果判讀 (7%)；(b) 設計僅用傳統 PCR 與電泳（如 PCR-RFLP）鑑別 X7 血型：檢體製備、primer 設計、試劑、結果判讀 (8%)；(c) 分析 100 位健康台灣人 X7 基因，1 位為 X7 型、7 位為 heterozygous，請問 X7 基因的頻率？(2%)（掃描試卷 p13 Q3）",
  "options": null,
  "ans": null,
  "ansText": "(a) 吸附沖出：取待測紅血球（檢體）加入已知專一性抗 X 抗體於適當溫度（如 4°C 或 37°C）反應吸附，以大量生理食鹽水洗去未結合抗體後，再用加熱（如 56°C 10 分鐘）或酸／有機溶劑沖出結合之抗體，取沖出液與已知表現 X 抗原之紅血球試劑（加 AHG 等）反應；若能沖出抗 X 凝集反應，證實待測紅血球確實帶微量 X（如 X7 亞型）抗原。(b) PCR-RFLP：自白血球萃取基因體 DNA（檢體製備）→ 針對含該單點突變位點設計專一性 forward/reverse primers → 以傳統 PCR 擴增含突變點之片段 → 選用能辨識野生型或突變型切位之限制酶（restriction enzyme）酶切 → 洋菜膠電泳依切割後條帶大小（band pattern）判讀純合子或雜合子。(c) X7 隱性等位基因頻率 = (1 × 2 + 7) / (100 × 2) = 9 / 200 = 4.5% (0.045)。",
  "why": "參考答案（依第 5 講 p7/p34–35 及期中方法學／遺傳計算整理，非官方解答）：(c) 100 人共 200 條染色體等位基因，1 位 X7 隱性表現者帶 2 個 X7 等位基因、7 位雜合子各帶 1 個，總計 9/200 = 4.5%。",
  "flags": [],
  "nodes": [
   {
    "id": "dat-iat-elution",
    "marks": [
     "吸附與沖出"
    ]
   },
   {
    "id": "extra-paternity",
    "marks": [
     "PCR-RFLP",
     "4.5%"
    ]
   }
  ]
 }
];
