/* ===== 血庫學期末考・完整參考樹狀資料（L5–L7＋續考方法學＋考古延伸）=====
   d 欄位對應 site.js sections：
   sum 核心定義與概要｜cause 機轉／抗原抗體｜sx 臨床表現與風險｜dx 血庫檢驗與判讀｜tx 血品選擇與處置｜px 規格、保存與比較｜tip 老師考點與口頭提醒
   所有補充（非 L5–L7 講義原載）均明確標註「（講義未列）」。 */
const TREE = [
  {
    id: "methods",
    name: "Carried-over Lab Methods",
    alt: "續考方法學（期中重申考點）",
    color: "--c-1",
    d: {
      sum: ["老師於第 5 講開場（00:35–04:36）及結尾（70:20–70:54）明確指出：**期中考前的血清學方法學（大小交叉、AHG vs Manual Polybrene、DAT/IAT、抗體鑑定排除法）在期末考依然會考進來**。"],
      tip: ["【明說續考 L5 04:26】「如果前面的方法學大家不會的話，期末考也會相對辛苦，因為那些都還會考進來。」"],
      src: "L5 錄影 00:35–04:36、70:20–70:54"
    },
    children: [
      {
        id: "major-minor-xm",
        name: "Major vs Minor Crossmatch",
        alt: "大交叉與小交叉試驗",
        d: {
          sum: ["**大交叉試驗（Major crossmatch）**：檢驗受血者血清／血漿中的抗體是否會攻擊捐血者紅血球。", "**小交叉試驗（Minor crossmatch）**：檢驗捐血者血漿中的抗體是否會攻擊受血者紅血球。"],
          dx: [
            "成人一般輸注 packed RBC 時主要進行**大交叉試驗**（捐血者 RBC + 受血者血清／血漿）。",
            "病人體重 **< 10 公斤**、**新生兒**或幼兒輸血時，須**加做小交叉試驗**（或重組血品須確認血漿相容性）。"
          ],
          tx: ["新生兒換血時因致病抗體來自母親，大交叉試驗優先使用**母親的血清／血漿**與捐血者紅血球反應；若使用重組血品，血漿須與新生兒及所輸入紅血球相容。"],
          tip: ["【期中檢討 L5 00:44–01:35】老師指出許多人非選擇題不會寫大小交叉如何操作，期末考換血選血題會直接結合此概念。"],
          src: "L5 錄影 00:44–01:35；L5 講義 p15–16"
        }
      },
      {
        id: "ahg-vs-mp",
        name: "AHG Method vs Manual Polybrene",
        alt: "抗人類球蛋白法 vs 手動聚凝胺法",
        d: {
          sum: ["**AHG 法（Antihuman Globulin）**：只要實驗流程有用到 AHG 試劑即屬之，例如傳統三階段試管法（室溫離心觀察 → 37°C 反應離心觀察 → 洗滌後加 AHG 離心觀察）。", "**Manual Polybrene（MP）法**：利用 Polybrene 使紅血球產生強力非特異性聚集，再加入 sodium citrate 使非特異性聚集消散，僅留下特異性凝集；**MP 法沒有使用 AHG**。"],
          dx: [
            "MP 法敏感度高且快速，但對 **anti-K（Kell 系統）**敏感度不足（易漏檢）。",
            "遇到**白種人**病患（K 抗原陽性與 anti-K 較常見）或題目明確要求「以 AHG 法操作」時，試管法應選用 **AHG 法**（或 MP 法額外加作 anti-K 之 AHG 試驗）。"
          ],
          tip: ["【L5 01:40–03:13】「只要有用到 AHG 就叫 AHG 的方法；MP 法是沒有用 AHG 的！」", "【考古必看】見 p13 Q2(b) 白種人抗體鑑定試管法選擇。"],
          src: "L5 錄影 01:40–03:13；期末考古 p13"
        }
      },
      {
        id: "dat-iat-elution",
        name: "DAT, IAT, Elution & Adsorption",
        alt: "直接／間接抗球蛋白、沖出與吸附試驗",
        d: {
          sum: [
            "**DAT（Direct antiglobulin test）**：回答「病人紅血球表面在體內（in vivo）是否已結合抗體（IgG）及／或補體（C3d）？」",
            "**IAT（Indirect antiglobulin test）**：檢測血清／血漿中游離的紅血球抗體，用於抗體篩檢、鑑定及交叉試驗。",
            "**Elution（沖出試驗）**：回答「結合在紅血球表面的抗體是什麼特異性？」將紅血球洗淨後以加熱（如 56°C 10 分鐘）或酸／有機溶劑把抗體沖離並檢測。",
            "**Adsorption（吸附試驗）**：利用已知表現型紅血球移除血漿中的干擾抗體（如溫型自體抗體），分為自體吸附與異體吸附。"
          ],
          dx: [
            "DAT 流程通常先用 **polyspecific**（anti-IgG + anti-C3d），陽性後再以 **monospecific**（anti-IgG、anti-C3d）區分型態。",
            "吸附與沖出亦用於鑑別弱表現紅血球亞型（如以已知抗體吸附後洗淨再沖出確認抗原存在）。"
          ],
          tip: ["【L5 15:02–17:58】「DAT 陽性是一個很重要的 index，表示有抗體或補體在上面；沖出實驗就是要區分到底是哪一種抗體。」"],
          src: "L5 講義 p7, p34–35；L5 錄影 15:02–18:01、51:28–54:35"
        }
      },
      {
        id: "ab-panel-excl",
        name: "Antibody ID Panel & Exclusion Rule",
        alt: "抗體鑑定盤面排除法",
        d: {
          sum: ["利用 11 格（或多格）已知抗原表現型之試劑紅血球（panel cells）與病人血清反應，找出反應為 **0（陰性）** 的細胞列，將該細胞上表現為 **+** 的對應抗原抗體**排除**，剩餘未被排除者即為可能存在之抗體。"],
          dx: [
            "步驟：(1) 先圈選反應結果為 **0** 的列；(2) 將該列呈 **+** 的抗原畫線排除（若考慮劑量效應 dosage，如 Rh c/E、Duffy、Kidd、MNS，嚴謹規則需該抗原為純合子表現才排除，一般教學題常見在 0 反應細胞有 + 即排除）；(3) 列出所有在 0 反應列中皆為 0 或未測（nt）而無法排除的抗體；(4) 核對無法排除的抗體是否能解釋所有陽性列反應。",
            "白種人病患須特別注意確認是否排除 **anti-K** 等須 AHG 法才能穩定偵測之抗體。"
          ],
          tip: ["【明說續考 L5 70:44–70:59】「上一次考試的排除法大家會嗎？我們還是會有這樣的題型，因為這邊還是會抗體鑑定！」"],
          src: "L5 錄影 70:44–70:59；期末考古 p13 Q2"
        }
      }
    ]
  },
  {
    id: "hdfn",
    name: "HDFN & Irradiation / TA-GVHD",
    alt: "新生兒溶血症・輻照血品與 TA-GVHD",
    color: "--c-2",
    d: {
      sum: ["第 5 講前半核心：母胎血型不合引起之胎兒與新生兒溶血性疾病（HDFN）、產前與出生後評估、換血血品選擇，以及預防輸血相關移植物抗宿主病（TA-GVHD）之輻照適應症。"],
      src: "L5 講義 p1–26"
    },
    children: [
      {
        id: "hdfn-mech",
        name: "HDFN Pathogenesis & Key Antibodies",
        alt: "HDFN 發生條件、致病機轉與關鍵抗體",
        d: {
          sum: ["**HDFN（Hemolytic disease of the fetus and newborn）**發生四大關鍵條件：(1) 母體具有針對胎兒紅血球抗原的 **IgG** 抗體；(2) IgG 經胎盤進入胎兒循環；(3) 胎兒表現相對應抗原；(4) 抗體造成紅血球破壞，**或抑制紅血球生成**。"],
          cause: [
            "母體抗體來源：(1) 先前妊娠致敏；(2) 先前輸血致敏；(3) 原已存在之 IgG anti-A／anti-B（故 ABO-HDFN 可發生於第一胎）。",
            "嚴重臨床意義抗體：**anti-D**、**anti-c**（台灣較常見）、**anti-K**（白種人較重要）。",
            "影響嚴重度因素：胎母出血（FMH）、母體免疫反應、抗體特異性、濃度／力價（其中 **anti-K 可在較低力價下造成嚴重疾病**）、胎兒抗原表現、IgG 胎盤運輸（隨孕期增加）。"
          ],
          sx: [
            "**貧血與胎兒水腫（hydrops fetalis）**：母體 IgG 結合胎兒紅血球 → 單核吞噬細胞系統（RE system）清除 → 貧血 → 代償性造血增加、**髓外造血**（肝脾腫大、門脈高血壓、肝細胞受損、肝功能下降）→ 循環負荷增加、心功能失代償與水腫。",
            "**出生後高膽紅素血症**：紅血球分解產生未結合型膽紅素（胎兒期由母體胎盤清除，出生後因新生兒肝臟結合能力未成熟而累積，嚴重可致膽紅素神經毒性／核黃疸）。",
            "**anti-K 特殊機轉**：除破壞成熟紅血球外，還會**抑制紅血球前驅細胞（erythroid precursors）造血**，故可見嚴重貧血但膽紅素上升相對不顯著，且網狀紅血球（reticulocyte）會偏低（老師於 p2 紅字標「看 RET」）。"
          ],
          dx: ["以活體染色檢測 **reticulocyte（網狀紅血球）**作為造血指標，確認是否有紅血球生成受抑制（L5 07:42）。"],
          tip: ["【講義紅字】L5 p2 在「抑制紅血球生成」旁紅筆寫「**看 RET**」；p3 紅字標「anti-K 可在較低力價下造成嚴重疾病」。", "【L5 05:37, 10:26】「抗體一定要是 IgG 才會進到胎盤，所以 IgG 是很重要的。」"],
          src: "L5 講義 p2–3, p9；L5 錄影 05:10–10:40、18:57–20:45"
        }
      },
      {
        id: "hdfn-abo-vs-rh",
        name: "ABO-HDFN vs Non-ABO / Rh-HDFN",
        alt: "ABO 與 Rh／其他抗體 HDFN 比較",
        d: {
          sum: ["**ABO-HDFN**：發生率高（「高頻、不嚴重」），常見 O 型母親懷 A 或 B 型胎兒，**可發生於第一胎**（不須先前致敏）。", "**Rh／非 ABO HDFN（如 anti-D、anti-c、anti-K）**：多與先前妊娠或輸血致敏有關，可造成嚴重胎兒貧血、肝脾腫大與胎兒水腫。"],
          cause: [
            "**為什麼 ABO-HDFN 較輕微？**胎兒紅血球表面的 **i 醣鏈為直鏈結構**（出生後約 18 個月才逐漸分支為成人的支鏈 I 結構），導致 A/B 抗原表現較少且空間距離較大，母體 IgG anti-A/B 僅能以 **mono-valency（單價結合）**結合，親和力比成人紅血球上可形成 bi-/multi-valency（monogamous bivalency）弱 **10³–10⁴ 倍**。"
          ],
          dx: [
            "疑似 ABO-HDFN 實驗室評估：(a) 母體與新生兒 ABO 血型、新生兒 Hb 與 bilirubin；(b) 新生兒紅血球 **DAT**（ABO-HDFN 可陽性、弱陽性或陰性，陰性不能完全排除；Rh-HDFN 通常 DAT 強陽性但強度不直接等於嚴重度）；(c) 必要時行紅血球 **Elution** 確認是否為 anti-A/B。",
            "周邊血液抹片：ABO-HDFN 較常見**球形紅血球（spherocytes）**；Rh-HDFN 常見網狀紅血球與有核紅血球增加。"
          ],
          tip: ["【講義紅字】L5 p4 紅筆寫「**高頻、不嚴重**」；p6 表格將「IgG anti-A/anti-B」、「發生於第一胎」、「黃疸為主多數較輕」、「anti-K 可抑制紅血球生成」標重點。", "【L5 12:00】O 型母親不會懷 AB 型小孩。"],
          src: "L5 講義 p4–7, p24–26；L5 錄影 10:40–18:01、43:22–44:10"
        }
      },
      {
        id: "hdfn-assess",
        name: "Antenatal & Postnatal Assessment",
        alt: "產前篩檢、Liley Chart 與 MCA-PSV",
        d: {
          sum: ["產前流程：孕婦初次產檢 → ABO、RhD 血型＋紅血球抗體篩檢 → 若陽性則抗體鑑定 → 評估 HDFN 風險（結合既往妊娠史、力價、**確認生父／胎兒抗原狀態**，若生父亦為 Rh 陰性則無 anti-D 風險）→ 必要時胎兒貧血監測。"],
          dx: [
            "**Liley chart（侵入性）**：抽取羊水測 **ΔOD450（bilirubin 變化）**隨孕週評估溶血嚴重度，分 **Zone 1**（輕微／未受影響，曲線隨週數下降）、**Zone 2**（中度溶血，需密切監測）、**Zone 3**（重度溶血，須醫療介入）。",
            "**MCA-PSV（非侵入性，目前重要監測）**：以都卜勒超音波測量胎兒**中大腦動脈收縮期尖峰流速**。原理：胎兒貧血 → 血液黏滯度降低、心輸出量增加 → MCA-PSV 上升。**MCA-PSV > 1.5 MoM**（測得值／同孕齡中位數）或出現胎兒水腫提示嚴重貧血風險，須評估胎兒採血、子宮內輸血或分娩時機。"
          ],
          tip: ["【L5 21:17–24:25】了解 Liley chart Zone 1–3 意義與 MCA-PSV 為何貧血時血流速度會上升（黏滯度降、輸出量增）。"],
          src: "L5 講義 p8, p10–12；L5 錄影 20:45–24:25"
        }
      },
      {
        id: "hdfn-tx-blood",
        name: "HDFN Treatment & Exchange Blood Selection",
        alt: "產前／新生兒治療與換血血品選擇",
        d: {
          sum: ["**產前治療**：(1) **子宮內胎兒輸血（IUT）**：血管內輸血（經臍靜脈）與腹腔內輸血（自行吸收）；(2) 依孕週評估提早分娩；(3) 特殊高風險個案可採母體 **IVIG** 或**治療性血漿置換**（暫時移除抗體，並非常規）。", "**新生兒治療**：(1) **光照治療（phototherapy）**降未結合膽紅素；(2) **紅血球輸血**；(3) **換血治療（exchange transfusion）**：移除部分母體抗體及已致敏紅血球，用於達換血門檻之嚴重高膽紅素血症、急性膽紅素腦病變徵象、新生兒菌血症等。"],
          tx: [
            "**【必考核心】新生兒換血血品選擇原則（從兩個角度思考）**：\n1) **紅血球選擇**：避免被母體抗體攻擊 → 選**與母體抗體及新生兒相容之紅血球**（常採 **O 型 packed RBC**），且**必須缺乏母體致病抗體所對應之抗原**（抗原陰性）。\n2) **交叉試驗**：因致病抗體來自母親，優先使用**母親的血漿／血清**進行 IAT 大交叉試驗（無法取得母體檢體時才依規範用新生兒檢體）。\n3) **重組血品之血漿選擇**：避免攻擊新生兒及所輸入的紅血球 → 使用與新生兒及所選紅血球相容之血漿；**ABO-HDFN（O 母 A/B 嬰）常用 O 型 RBC + AB 型血漿**（或與嬰兒紅血球相容之血漿）；**血型待釐清時可選 O 型 RBC + AB 型血漿**（不可將 O 型全血視為通用換血血品）。",
            "**血品規格與安全**：早產兒、胎兒 IUT 與新生兒換血須安排**輻照（irradiation）**以防 TA-GVHD；不採固定「1 unit RBC + 70–80 mL plasma」配製，依院內 SOP 體重與目標 Hct 配製；IVIG 非例行治療，僅於加強光照仍持續上升時考慮。"
          ],
          tip: ["【明說必考 L5 32:30–32:47】「這是一個很重要的重點，**就是我考試一定會考你們的，期末考我一定會考這種題目**，問你們這個寶寶發生這種狀況，然後你要怎麼選擇！」", "【講義紅字】L5 p16 右上角親筆寫紅字「**會考**」，螢光筆標示「重組血品的 ABO 選擇」與表格！p15 紅圈「O型紅血球濃厚液＋母親血清做大交叉」。", "【考古已考】見 p2 簡答 1（O+ 母、O+ 嬰兒嚴重黃疸換血）。"],
          src: "L5 講義 p13–17；L5 錄影 24:26–33:49；期末考古 p2 簡答 1"
        }
      },
      {
        id: "irrad-tagvhd",
        name: "Irradiation & TA-GVHD",
        alt: "輻照血品適應症、親屬分類與 TA-GVHD",
        d: {
          sum: ["**TA-GVHD（Transfusion-associated GVHD）**：輸入含具免疫活性捐血者 **T 細胞**之細胞性血品（全血、PRBC、血小板、顆粒球），捐血者 T 細胞在受血者體內增殖並攻擊宿主組織，極罕見但報告死亡率 **> 90%**，缺乏可靠治療，**以血品輻照預防為主**。"],
          cause: [
            "**免疫功能正常者為何仍發生 TA-GVHD？**當捐血者為某 HLA 單倍型的**純合子**（如 A1/B8/DR3 + A1/B8/DR3），而受血者為帶有該相同單倍型的**雜合子**（如 A1/B8/DR3 + A2/B44 或 DR15），受血者免疫系統把捐血者細胞視為「自己人」而不排除，但捐血者 T 細胞辨識受血者另一半單倍型為外來抗原而展開攻擊（常見於**一、二級親屬捐血**）。"
          ],
          sx: [
            "發病時間：**輸血後約 1–2 週**（約 2–30 天內），比 HSCT 相關急性 GVHD（通常 100 天內）更快。",
            "臨床表現：發燒、皮疹、腹痛腹瀉、肝炎／肝功能異常，且有**全血球減少症（pancytopenia）**與**骨髓再生不良**（HSCT-GVHD 較不典型），快速惡化致敗血症與多器官衰竭。"
          ],
          tx: [
            "**需輻照血品之免疫低下適應症**：(1) **HSCT**（異體及自體移植期間）；(2) **CAR-T** 治療前後；(3) **嚴重 T 細胞免疫缺陷**（非所有免疫球蛋白低下皆須照）；(4) **胎兒 IUT、新生兒換血**及曾受 IUT 後續規定期間（非所有新生兒或早產兒每次輸血皆須照）；(5) **Hodgkin lymphoma** 各期；(6) 特定免疫抑制藥物（**fludarabine, cladribine, pentostatin, bendamustine**；部分 alemtuzumab，非所有化療藥）；(7) **再生不良性貧血**接受 ATG、alemtuzumab 或 HSCT 者。",
            "**需輻照血品之免疫正常者適應症（L5 p19）**：(A) **一級或二級親屬捐贈的細胞性血品**；(B) **HLA 選配血小板（HLA-matched platelets）**；(C) **顆粒球濃厚液（granulocyte concentrate）**。",
            "**醫學／遺傳學一、二級親屬 vs 臺灣民法親等（L5 p20）**：父母／子女＝一級（一親等）；**同父同母兄弟姊妹＝一級親屬（民法二親等）**；祖父母／孫子女、伯叔姑舅姨姪甥、同父異母或同母異父兄弟姊妹＝二級親屬（民法二或三親等）。"
          ],
          px: [
            "**輻照（γ 或 X 射線）vs 去白血球（Leukoreduction filter）**：\n• **輻照**：**不會移除白血球**，而是**損傷捐血者 T 細胞 DNA 阻斷其增殖**；是預防 TA-GVHD 的標準方法；副作用是增加 RBC 儲存期間 K⁺ 外漏；**不能預防 FNHTR 或 CMV**。\n• **去白血球**：用濾器減少白血球數量，可降低 FNHTR、HLA 同種免疫及 CMV 風險，但仍可能有活性 T 細胞殘留，**無法可靠預防 TA-GVHD**。兩者可合併使用且互不取代。"
          ],
          tip: ["【L5 43:09】「HSCT、免疫缺陷、特定免疫治療、親屬關係，都會選擇放射線照射，這個請大家要記得！」", "【L5 35:35–36:45】釐清遺傳學一二級親屬與民法親等不同；輻照「不會殺死 T 細胞，而是破壞 DNA 使無法複製」。", "【考古高頻】已考過 6 題以上（p1 Q8–10, p5 Q6, p6 Q5–6, p10 Q1–3）。"],
          src: "L5 講義 p18–23；L5 錄影 33:50–43:21"
        }
      }
    ]
  },
  {
    id: "aiha",
    name: "AIHA, DIIHA & Post-Transplant Hemolysis",
    alt: "自體免疫、藥物誘發與移植後溶血",
    color: "--c-3",
    d: {
      sum: ["第 5 講後半核心：溫型與冷型 AIHA（CAD/CAS/PCH）、吸附試驗原理、藥物誘發免疫溶血性貧血（DIIHA）之四種模型與診斷，以及移植後過客淋巴球症候群（PLS）。"],
      src: "L5 講義 p27–47"
    },
    children: [
      {
        id: "waiha",
        name: "Warm AIHA & Adsorption",
        alt: "溫型 AIHA 與自體／異體吸附",
        d: {
          sum: ["**Warm AIHA（溫型自體免疫溶血性貧血）**：最常見的 AIHA，由 **IgG** 自體抗體在接近 **37°C** 與紅血球結合，主要造成**脾臟巨噬細胞經 Fcγ receptor 吞噬之血管外溶血**（部分移除紅血球膜形成球形紅血球）。"],
          cause: ["可分為**原發性**（無明顯誘因）與**次發性**（自體免疫疾病、淋巴增生性疾病／lymphoma、感染等）。"],
          dx: [
            "溶血診斷整合：貧血（Hb ↓）+ 溶血證據（LDH ↑、unconjugated bilirubin ↑、haptoglobin ↓、reticulocyte 通常 ↑）+ DAT 結果 + 臨床病史。",
            "**DAT 型態**：**IgG 陽性**，C3d 可陽性或陰性；血漿與沖出液常呈**廣泛反應（panreactive）**；**自體對照（auto control）常呈陽性**（L5 51:03）。",
            "**自體抗體干擾下的選血與吸附試驗（p35, p37）**：溫型自體抗體會掩蓋具臨床意義的異體抗體，不能只選凝集最弱的血袋，須以**吸附試驗**移除血漿中的自體抗體後再做異體抗體篩檢／鑑定：\n• **自體吸附**：用病人自身紅血球（必要時先去除結合抗體）；條件是**有足夠自身紅血球且近 3 個月未輸血**（否則近期輸入之異體紅血球會吸走異體抗體造成誤判）。\n• **異體吸附**：用已知抗原表現型的捐血者紅血球；適用於**近期輸血或自身紅血球不足**者。"
          ],
          tip: ["【L5 46:15】老師明確表示「**混合型 AIHA（mixed AIHA）大概不會講**」；重點在溫型、冷凝集素與 PCH 比較，以及吸附試驗的目的。", "【L5 57:34–58:00】複雜的自體抗體實作細節供參考，但觀念要知道「移除自體抗體以找出被掩蓋的異體抗體」。"],
          src: "L5 講義 p28–31, p34–35, p37；L5 錄影 44:26–48:45、50:45–54:35、57:15–58:03"
        }
      },
      {
        id: "cad-cas-pch",
        name: "CAD / CAS & PCH",
        alt: "冷凝集素疾病／症候群與 PCH",
        d: {
          sum: ["**CAD vs CAS（p30）**：均為冷型抗體（通常 **IgM**，常見特異性 **anti-I**）。**CAD（Cold agglutinin disease）**＝與骨髓內**克隆性 B 細胞**疾病相關之原發性疾病；**CAS（Cold agglutinin syndrome）**＝繼發於特定感染、明顯淋巴瘤等之次發性症候群。", "**PCH（Paroxysmal cold hemoglobinuria）**：由雙相性溶血素 **IgG anti-P**（Donath–Landsteiner antibody）引起，造成急性血管內溶血。"],
          cause: [
            "**CAD/CAS 機轉（p32）**：周邊循環溫度降低 → IgM 與紅血球結合並活化補體 → 回到較溫暖的中央循環後 **IgM 脫離**，但**補體（C3d）仍留在紅血球表面** → 以補體介導的肝臟清除（血管外溶血）為主，嚴重時可發生血管內溶血。致病性不只取決於力價，**熱反應幅度（thermal amplitude，抗體可反應的最高溫度）尤為重要**。",
            "**PCH 機轉（p33）**：低溫階段（冰水／4°C）IgG anti-P 結合紅血球並啟動補體 → 回溫至 **37°C** 時補體反應完成造成**血管內溶血**。"
          ],
          dx: [
            "**CAD/CAS 檢驗（p36）**：確認有臨床溶血現象 → **DAT：C3d 強陽性，IgG 通常陰性或弱陽性** → **4°C 冷凝集素力價 ≥ 1:64**（講義紅字標記：稀釋 64 倍還測得到；力價越高如 1:256 代表抗體效價越強）→ 必要時測 thermal amplitude；採檢後須注意保溫與分離條件，預溫法可減少冷型抗體干擾但可能降低部分異體抗體敏感度。",
            "**PCH 關鍵檢驗**：**Donath–Landsteiner test（DL test）**，DAT 通常呈 C3d 陽性、IgG 陰性。"
          ],
          tip: ["【L5 49:39, 55:10–56:55】老師強調要知道 IgM 會脫掉、補體留在上面；並詳細考問「1:64 還是 1:256 較強？」（1:256 稀釋更多倍仍凝集，故較強）及 CAD 須 ≥ 1:64。", "【講義紅字】L5 p36 紅字寫「確認有臨床溶血現象」「4°C 力價 ≥ 1:64（稀釋 64 倍還測得到）」。", "【考古已考】見 p2 簡答 3（簡述 Donath-Landsteiner test 及檢測病症 PCH）。"],
          src: "L5 講義 p29–30, p32–33, p36；L5 錄影 48:46–50:44、54:42–57:10；期末考古 p2 簡答 3"
        }
      },
      {
        id: "diiha",
        name: "DIIHA & Haptoglobin",
        alt: "藥物誘發免疫溶血性貧血與結合珠蛋白",
        d: {
          sum: ["**DIIHA（Drug-induced immune hemolytic anemia）**：藥物相關抗體或藥物誘發自體抗體造成紅血球破壞與溶血性貧血，可能出現急性嚴重血管內溶血。"],
          cause: [
            "**四種反應模型（p41–42，現代分類 vs 傳統名稱）**：\n• **A. 藥物依賴型（傳統：藥物吸附／半抗原型，代表藥 Penicillin）**：藥物結合紅血球膜 → 抗體辨識藥物相關結構 → 紅血球被清除；可用藥物處理紅血球檢測。\n• **B. 藥物依賴型（傳統：免疫複合體型，代表藥 Ceftriaxone）**：抗體在可溶性藥物存在時與紅血球反應 → 可活化補體 → 嚴重血管內溶血；檢測須在反應系統加入藥物。\n• **C. 藥物非依賴型（傳統：自體抗體形成型，代表藥 α-Methyldopa）**：藥物誘發紅血球自體抗體 → **不需加入藥物即可與未處理紅血球反應**，血清學表現類似 warm AIHA。\n• **D. 非免疫性蛋白吸附（NIPA，傳統：膜修飾型，代表藥 Cephalosporins、β-lactamase inhibitors）**：藥物影響紅血球膜使血漿蛋白非特異性吸附 → **DAT 陽性，可能有或沒有溶血**。"
          ],
          dx: [
            "**診斷四大整合條件（p39，L5 59:26–60:09 強調順序必正確）**：(1) **用藥與溶血的時間關係**（一定先用藥才溶血）；(2) 溶血證據：Hb ↓、LDH ↑、未結合型膽紅素 ↑、**Haptoglobin ↓**；(3) DAT 陽性；(4) 排除其他原因及觀察停藥後改善。（注意：**DAT 陽性不等於 DIIHA**；抗體篩檢陰性亦不能排除 DIIHA，因藥物依賴型在未加藥時測不出。）",
            "**Haptoglobin（Hp, p40）**：肝臟合成，結合游離 Hb 成 Hp–Hb 複合體由巨噬細胞清除，減少氧化傷害與腎損傷。**血管內溶血時 Hp 明顯降低甚至測不到**（血管外溶血亦可降低但幅度較小／輕度可正常）。判讀注意：肝功能差或先天缺乏者數值亦低；發炎／感染時 Hp 為急性期反應蛋白可能上升而掩蓋溶血下降。"
          ],
          tx: ["**處理原則（p44）**：**立即通知臨床停用／換掉疑似藥物（不等特殊檢驗結果）**；監測溶血指標與腎功能；記錄致病藥物並標註警示（flag），**不可重新給藥確認診斷**。"],
          tip: ["【暗示／國考會考 L5 62:08】老師談 p41 DIIHA 分類時說：「這張 slide 我教很多年都很困擾……**但是不教的話國考又都會考**，所以定位整理成藥物依賴／非依賴／NIPA。」", "【L5 59:26–60:17】強調「一定先用藥才有溶血，順序一定要正確」「停藥換藥非常重要」。", "【考古已考】見 p1 Q4（Cephalosporin 致 DAT 陽性之交叉試驗檢體）。"],
          src: "L5 講義 p38–44；L5 錄影 58:10–68:15；期末考古 p1 Q4"
        }
      },
      {
        id: "pls",
        name: "Post-Transplant Hemolysis & PLS",
        alt: "移植後溶血與過客淋巴球症候群",
        d: {
          sum: ["**PLS（Passenger lymphocyte syndrome）**：移植物內殘存的**捐贈者 B 淋巴球**，產生針對受者紅血球抗原的抗體，引發免疫性溶血；最常見於**次要 ABO 不相容（minor ABO incompatibility，如 O 型供者 → A 型受者）**的器官或造血幹細胞移植。"],
          sx: ["通常於移植後 **1–3 週**出現溶血，DAT 常陽性，多為暫時性，但少數可引起嚴重溶血與腎損傷。"],
          tx: [
            "**PLS 輸血選血原則（p45, p47）**：不能只照受者原本的 ABO 血型（如 A 型）發 A 型血！須確認供受者血型與新產生之抗體特異性，選擇不帶該抗體抗原的紅血球（如 O 型供者給 A 型受者產生 anti-A 時，**選擇 O 型紅血球**並交叉試驗相容）。"
          ],
          px: ["**PLS vs TA-GVHD（p47）**：PLS 致病細胞＝**捐贈者 B 細胞**（產生抗體攻擊受者紅血球 → 免疫性溶血）；TA-GVHD 致病細胞＝**捐血者 T 細胞**（細胞免疫攻擊宿主皮膚、腸道、肝臟與骨髓）。", "**移植 ABO 不相容分類（p46）**：Major（受者抗體攻擊供者抗原，如 A→O）；Minor（供者抗體攻擊受者抗原，如 O→A，易發生 PLS）；Bidirectional（雙方皆攻擊對方，如 A→B）。"],
          tip: ["【L5 68:55–70:10】釐清 minor ABO 不相容易導致受者紅血球被攻擊，選血不能只照受者原本血型；對比 PLS（B 細胞）vs TA-GVHD（T 細胞）。"],
          src: "L5 講義 p45–47；L5 錄影 68:18–70:15"
        }
      }
    ]
  },
  {
    id: "plt",
    name: "Platelet Antigens & Immune Disorders",
    alt: "血小板抗原、免疫疾病、FNHTR 與檢測",
    color: "--c-4",
    d: {
      sum: ["第 6 講前半核心：血小板表面抗原（ABH、HLA class I、HPA）、輸注無效與 CCI 計算、同種免疫／自體／藥物性血小板低下（PTP、FNAIT、ITP、DITP、HIT）、FNHTR 排除診斷，以及 PIFT、SPRCA、MAIPA 檢測。"],
      src: "L6 講義 p1–28"
    },
    children: [
      {
        id: "plt-ag",
        name: "Platelet Antigens (ABH, HLA, HPA)",
        alt: "血小板表面抗原與臨床意義",
        d: {
          sum: ["血小板輸血須同時考量三件事：血小板表面抗原、製劑血漿中的抗體（anti-A/B），以及殘餘紅血球。"],
          cause: [
            "**1. Glycan antigens (ABH)**：血小板表面可表現 ABH 醣抗原，表現量因人而異。**ABO 不相容血小板仍可輸注**，但可能使輸注後增量較差；另須注意血漿中 anti-A/B 力價的影響。",
            "**2. HLA class I**：血小板表面表現 **HLA class I**（臨床上以 **HLA-A、HLA-B** 最重要）。**Anti-HLA (class I) 抗體是「免疫性血小板輸注無效」最常見的原因**（L6 01:59）。",
            "**3. HPA（Human platelet antigens）**：位於血小板膜醣蛋白（如 **GPIIb/IIIa [CD41/CD61]**、GPIb/IX、CD109）上，具基因多型性（例：**HPA-1** 位於 GPIIIa 第 33 胺基酸，Leu=1a, Pro=1b）。Anti-HPA 可引起 FNAIT、PTP 及部分免疫性輸注無效。",
            "**4. RhD**：**血小板本身不表現 RhD 抗原**（不需要配對血小板本身的 RhD），但製劑內「殘餘紅血球」仍可能造成 RhD 致敏。"
          ],
          tip: ["【不用背 L6 03:36】「p3 這個很大的 HPA system 表格供大家參考，**並沒有要把它記憶起來的**。」（但要知道 HPA 位於 GPIIb/IIIa 等穿膜蛋白上、L33P 造成 HPA-1a/1b 多型性。）", "【L6 04:46】「RhD 血小板是不會表現的，所以這是不需要去考慮的（指血小板本身）。」"],
          src: "L6 講義 p2–5；L6 錄影 01:14–05:29"
        }
      },
      {
        id: "plt-ptr-cci",
        name: "Platelet Refractoriness & CCI",
        alt: "免疫性血小板輸注無效與 CCI 計算",
        d: {
          sum: ["**血小板輸注無效（Platelet transfusion refractoriness）**：反覆輸注血小板後，血小板計數增量低於預期。整體輸注無效以**非免疫因素較常見**（感染、發燒、DIC、出血、脾臟滯留）；若屬**免疫因素**，以 **anti-HLA (class I) 最常見**，anti-HPA 較少見，ABO 不相容亦會降低增量。"],
          dx: [
            "**評估時機**：連續兩次測量輸注前及輸注後 **10–60 分鐘**之血小板數，計算 **CCI（Corrected count increment）**。",
            "**CCI 公式**：**CCI = [(輸注後 PLT count − 輸注前 PLT count) (/μL) × Body surface area (m²)] / Number of platelets transfused (in units of 10¹¹)**。",
            "**判讀標準**：連續兩次早期 CCI **< 5,000**（部分定義採 **< 7,500**）即判讀為輸注無效。",
            "**計算範例（p10）**：BSA = 1.7 m²，輸入 1 單位分離術血小板含 4.0 × 10¹¹，輸注前 10,000/μL → 輸注後 30,000/μL → CCI = (30,000 − 10,000) × 1.7 / 4.0 = 34,000 / 4.0 = **8,500**（> 7,500，表示輸注有效）。"
          ],
          tx: ["確認免疫性輸注無效後，選用**交叉試驗相容、HLA 相合／相容**或相應 **HPA 抗原陰性**的血小板（並留意 HLA 選配血小板仍須輻照）。"],
          tip: ["【老師要求必會 L6 09:13】「所以這樣的一個（CCI）計算，請各位同學要能夠了解。」", "【考古高頻】已考過多次（p1 Q1/Q3/Q6, p2 簡答 2, p7 Q10–11, p11 簡答 2）。"],
          src: "L6 講義 p7–10；L6 錄影 06:10–09:19；期末考古 p1, p2, p7, p11–12"
        }
      },
      {
        id: "plt-allo",
        name: "PTP, FNAIT & Passive Alloimmune",
        alt: "輸血後紫斑症、FNAIT 與被動同種免疫血小板低下",
        d: {
          sum: [
            "**1. 輸血後紫斑症（Post-transfusion purpura, PTP）**：少見但嚴重的**延遲性輸血反應**，典型於輸血後 **5–12 天**出現嚴重血小板低下與出血。常見代表性抗體為 **anti-HPA-1a**。核心特徵：**除了輸入的血小板外，病人自身不帶相對應抗原的血小板也會被破壞**。",
            "**2. 胎兒與新生兒同種免疫性血小板低下症（FNAIT）**：胎兒帶來自父親、母親缺乏的血小板抗原（如 HPA），母體產生 IgG 同種抗體經胎盤攻擊胎兒血小板；**可發生於第一胎**。",
            "**3. 被動同種免疫性血小板低下症（Passive alloimmune thrombocytopenia）**：極少見，**血品中已存在捐血者抗體**（以 anti-HPA-1a 為主，亦有 anti-HPA-5b），輸入後直接結合受血者血小板抗原導致下降。"
          ],
          sx: ["FNAIT 臨床可見胎兒／新生兒血小板低下、瘀點、紫斑及出血，最嚴重為**顱內出血（ICH）**。"],
          dx: [
            "PTP：病人血小板抗體鑑定＋病人 HPA 分型（抗體來源＝**受血者**回憶反應）。",
            "FNAIT：母體抗體篩檢與鑑定＋母／父／新生兒 HPA genotyping 確認母胎不相容。",
            "Passive alloimmune：追查相關血品／捐血者抗體（抗體來源＝**捐血者**）與受血者抗原對應關係。"
          ],
          tx: ["**治療共同重點（L6 18:10–18:36）**：PTP 與 FNAIT 通常先考慮**高劑量 IVIG**（因體內有抗體，直接輸血小板仍可能被破壞）；FNAIT 出生後嚴重低下或出血時及時輸注 **HPA 相容血小板 + IVIG**；產前高風險妊娠可評估母體 IVIG。"],
          tip: ["【L6 13:20–13:50】注意比較「**PTP（受血者抗體、5–12 天）vs 被動同種免疫血小板低下（捐血者抗體、較早出現）**」。", "【考古已考】見 p1 Q1, p6 Q1（PTP 屬延遲性而非急性輸血反應）。"],
          src: "L6 講義 p7, p11–13；L6 錄影 09:20–14:04"
        }
      },
      {
        id: "plt-auto-drug",
        name: "ITP, DITP & HIT",
        alt: "免疫性、藥物誘發與肝素誘發血小板低下",
        d: {
          sum: [
            "**ITP（Immune thrombocytopenia）**：後天自體免疫疾病，自體抗體清除血小板＋細胞免疫＋巨核細胞生成受影響；診斷為**排除其他原因**（須先做 CBC 與血抹片排除血小板凝集造成之假性血小板低下）。",
            "**DITP（Drug-induced immune thrombocytopenia）**：常由藥物依賴性抗體在藥物存在時結合血小板膜醣蛋白造成快速清除；**初次暴露約 5–10 天**下降，**再次暴露更快**，伴黏膜出血。",
            "**HIT（Heparin-induced thrombocytopenia）**：Heparin 與 **platelet factor 4（PF4）**形成複合體 → 產生具血小板活化能力的 IgG 抗體 → 經 **FcγRIIa** 活化血小板並促進 **thrombin generation** → **血小板下降卻伴隨靜脈或動脈血栓風險大增**！"
          ],
          cause: [
            "**DITP 代表藥物（L6 p16）**：**Quinine、Vancomycin、Trimethoprim–sulfamethoxazole、Ceftriaxone、部分 GPIIb/IIIa inhibitors**。",
            "**HIT 典型警訊（L6 p17）**：(1) 血小板較基準值下降 **> 50%**；(2) 常於開始 heparin 後第 **5–10 天**發生（近期暴露者更快）；(3) 可合併新生靜脈或動脈血栓。"
          ],
          dx: ["DITP：詳查用藥時序＋停藥後是否恢復＋測 drug-dependent platelet antibodies（注意陰性不能完全排除 DITP）。"],
          tx: [
            "ITP：依出血風險觀察、短療程 corticosteroids；需快速提升可用 IVIG；危及生命出血才輸血小板。",
            "DITP：**立即停用可疑藥物**；高風險出血考慮 IVIG；必要時給血小板（但藥物仍在時可能被破壞）。",
            "HIT：中／高度疑似時**立即停用 heparin**，並評估改用非 heparin 抗凝治療。"
          ],
          px: ["**鑑別重點（p18）**：ITP 與 DITP 主要風險為**出血**，而 HIT 主要臨床風險為**血栓**。"],
          tip: ["【國考會考／要背 L6 16:58–17:06】老師指著 p16 DITP 代表藥物說：「**這個藥要不要背？在國考的時候有時候真的還會考出來，所以大家可能還是需要記憶的！**」", "【L6 20:10–20:23】不管紅血球還是血小板，只要懷疑藥物引起，第一件事就是停藥。"],
          src: "L6 講義 p14–18；L6 錄影 14:05–20:57"
        }
      },
      {
        id: "plt-fnhtr-hsct",
        name: "FNHTR & Post-HSCT Thrombocytopenia",
        alt: "發熱性非溶血性輸血反應與移植後血小板低下",
        d: {
          sum: [
            "**FNHTR（Febrile nonhemolytic transfusion reaction）**：通常於輸血中或輸血後 **4 小時內**出現發燒（可伴畏寒、寒顫），屬於**排除診斷**（沒有直接確診試驗）。",
            "**造血幹細胞移植後免疫性血小板低下症**：HSCT 後血小板低下可來自免疫性（免疫重建調控異常）或非免疫性（生成不足、移植物功能不良、感染／病毒再活化、藥物毒性、TMA、復發），不能僅憑檢出 HLA/HPA 抗體即確診。"
          ],
          cause: [
            "**FNHTR 機轉**：(1) 血品儲存期間累積的**細胞激素（cytokines / biologic response modifiers）**引起發燒；(2) 受血者抗白血球抗體（如 anti-HLA、anti-HNA）與血品白血球抗原反應。"
          ],
          dx: [
            "**輸血發燒排除流程（p20–21）**：立即停止輸血並通報血庫 → 核對病人／檢體／血品（排除輸錯）→ 重驗 ABO、抗體篩檢與 DAT＋LDH/bilirubin/haptoglobin（**排除急性溶血性輸血反應 AHTR**）→ 培養病人血液與血品（**排除細菌污染／敗血症**）→ 排除 **TRALI**（注意呼吸循環異常）→ 排除後才診斷 FNHTR。"
          ],
          tx: ["確認為 FNHTR 後給予症狀治療。**儲存前減除白血球血品（pre-storage leukoreduction）可降低風險，但無法完全清除已累積或殘餘細胞激素而完全避免**；**輻照無法預防 FNHTR**。"],
          tip: ["【老師再三強調 L6 23:42】「再來這個疾病（FNHTR）**再次強調它是排除性的**，沒有辦法直接檢測什麼就確認！」", "【考古已考】見 p6 Q1, p6 Q6（輻照不能預防 FNHTR）, p7 Q9。"],
          src: "L6 講義 p19–22；L6 錄影 21:00–26:26；期末考古 p6 Q1, Q6"
        }
      },
      {
        id: "plt-assays",
        name: "Platelet Assays (PIFT, SPRCA, MAIPA)",
        alt: "血小板抗原分型與抗體檢測（PIFT / SPRCA / MAIPA）",
        d: {
          sum: [
            "檢測定位（p23）：**抗原／基因分型**（HPA genotyping）；**抗體篩檢**（PIFT／流式細胞、固相試驗）；**抗體鑑定**（MAIPA、醣蛋白特異性固相試驗、微珠式分析）；**血小板交叉試驗**（SPRCA、流式細胞）。"
          ],
          dx: [
            "**HPA 基因分型（p24）**：PCR 或定序，「**Genotyping predicts antigen type; it does not detect antibodies.**」（L6 27:09 提醒此限制）。",
            "**PIFT（Platelet immunofluorescence test, p25）**：已知血小板 + 病人血清 → 洗去未結合抗體 → 加螢光標記 anti-human IgG → 流式細胞儀或螢光顯微鏡判讀。分 **Direct test**（測病人血小板已結合 Ig）與 **Indirect test**（測血清游離抗體）。限制：陽性可能來自 anti-HLA class I 或 anti-HPA，須設 panel 與陰陽性對照。",
            "**SPRCA（Solid-phase red cell adherence assay, p26–27）**：\n• 原理：U 型 96 孔微盤包覆已知抗原血小板（或 anti-GPIIb/IIIa 捕捉，可用 chloroquine 去除 HLA 抗原以專測 HPA）→ 加病人血清／血漿培養後洗去未結合抗體 → 加包覆 **anti-IgG 的 indicator RBCs** → 離心判讀。\n• **判讀重點（p27, L6 31:54）**：**陽性（4+–1+）**＝指示紅血球被吸附結合，**均勻平鋪於整個孔底呈粉紅色薄膜**；**陰性（0）**＝未結合而離心沉聚於孔底中央形成**紅色小鈕扣（button，是物理聚集不是凝集）**。",
            "**MAIPA（Monoclonal antibody-specific immobilization of platelet antigens, p28）**：待測血清 (human Ab) + 已知血小板 + 小鼠單株抗體 (mouse mAb，辨識同醣蛋白 GPIIb/IIIa 不同 epitope) → 形成 **trimer 複合體** → 加 detergent 溶解細胞並離心取上清 → 加入包覆 **goat anti-mouse IgG** 之微盤抓下複合體 → 加呈色用 **anti-human IgG-HRP** 偵測；有形成 trimer 才呈色（若無病人抗體僅形成 dimer 則不呈色），可專一性區分醣蛋白特異性 anti-HPA（減少 HLA 干擾）。"
          ],
          tip: ["【判讀很重要 L6 31:54】老師講到 SPRCA p27 時特別強調：「所以這個叫做陰性（鈕扣），這個叫做陽性（平鋪），**這個判讀很重要喔！**」（註：強調的是物理聚集 button vs 平鋪 monolayer。）", "【考古已考】見 p7 Q11（Solid phase Plt Ab）與 110 p11–12 涂玉青簡答 1（請簡述 SPRCA 方法）。"],
          src: "L6 講義 p23–28；L6 錄影 26:27–35:25；期末考古 p7 Q11, p11–12"
        }
      }
    ]
  },
  {
    id: "hna",
    name: "Neutrophil Antigens & TRALI",
    alt: "嗜中性球抗原、NAIN/AIN、TRALI 與檢驗",
    color: "--c-5",
    d: {
      sum: ["第 6 講後半核心：顆粒球／嗜中性球表面抗原（HLA class I、HNA-1～5）、NAIN 與嬰幼兒 AIN 比較、TRALI 機轉與 anti-HNA-3a，以及 GAT、GIFT、MAIGA 三大檢驗比較。"],
      src: "L6 講義 p29–42"
    },
    children: [
      {
        id: "hna-ag",
        name: "HNA Systems (Epitope vs CD Marker)",
        alt: "人類嗜中性球抗原系統（HNA-1 至 HNA-5）",
        d: {
          sum: ["嗜中性球表面表現 **HLA class I**（會干擾抗體檢測）以及 **HNA-1 至 HNA-5** 系統。"],
          cause: [
            "**核心觀念（L6 p31, 36:27）**：**HNA 是抗原（epitope）名稱，CD 是蛋白名稱**；基因分型、抗原陽性率與細胞內陽性比例是不同概念。\n• **HNA-1**（1a/1b/1c/1d, null）：載體 **FcγRIIIb / CD16b**（基因 *FCGR3B*）。\n• **HNA-2**：載體 **CD177**（細胞群呈異質性表現，另有陰性表現型）。\n• **HNA-3**（3a/3b）：載體 **CTL2**（基因 *SLC44A2*，載體不只表現在嗜中性球）。\n• **HNA-4**（4a/4b）：Integrin αM / **CD11b**（*ITGAM*，與 CD18 組 αMβ2）。\n• **HNA-5**（5a/5b）：Integrin αL / **CD11a**（*ITGAL*，與 CD18 組 αLβ2）。"
          ],
          tip: ["【不用背 vs 重要觀念 L6 36:22–37:15】「HNA-1a、1b、1c 等等**這些都是不需要去背的**；但是有一個**很重要的概念**：HNA 是抗原名稱，它的 epitope 在 CD marker 蛋白上面（例 FcγRIIIb / CD16b，基因 *FCGR3B*）。」"],
          src: "L6 講義 p30–31；L6 錄影 35:26–37:15"
        }
      },
      {
        id: "hna-neutropenia",
        name: "NAIN & Primary AIN of Infancy",
        alt: "新生兒同種免疫與嬰幼兒自體免疫嗜中性球低下",
        d: {
          sum: [
            "**NAIN（Neonatal alloimmune neutropenia）**：胎兒來自父親而母親缺乏的嗜中性球抗原（最常見 **HNA-1、HNA-2**），母體產生 IgG 抗體經胎盤攻擊胎兒嗜中性球，**可發生於第一胎**；隨母體抗體消退呈暫時性（可持續數週至數月）。CD16b 缺失母親也可能產生針對整個 FcγRIIIb 的抗體。",
            "**嬰幼兒原發性 AIN（Primary autoimmune neutropenia of infancy/childhood）**：病人**自身**產生自體抗體（常涉及 **FcγRIIIb / HNA-1**）辨識自身嗜中性球抗原，臨床感染通常較輕、常有自發改善傾向。"
          ],
          dx: [
            "NAIN 檢驗：CBC/DC 及 ANC 追蹤＋**母體血清**抗嗜中性球抗體篩檢與鑑定＋母／父／新生兒 HNA 分型確認不相容關係。",
            "AIN 檢驗：**病人血清**＋臨床鑑別；抗體陽性支持診斷，陰性不能排除；即使 ANC 很低也不能單憑數值推論感染風險，多數採臨床追蹤，嚴重或反覆感染才評估 **G-CSF**。"
          ],
          tip: ["【L6 40:16–40:55】「Autoimmune 就一定是自己的；新生兒同種免疫（不論紅血球、血小板、白血球）概念都相同，都是寶寶有來自爸爸、媽媽沒有的抗原，媽媽產生 IgG 抗體攻擊寶寶。」", "【考古已考】見 p1 Q2（嗜中性球抗體引起 NAIN、FNHTR、TRALI，不含 Storage disorders）。"],
          src: "L6 講義 p32–35；L6 錄影 37:16–40:55；期末考古 p1 Q2"
        }
      },
      {
        id: "hna-trali",
        name: "TRALI & Anti-HNA-3a",
        alt: "輸血相關急性肺損傷與機轉",
        d: {
          sum: ["**TRALI（Transfusion-related acute lung injury）**：輸血中或**輸血後 6 小時內**發生**急性低血氧**（PaO₂/FiO₂ < 300 mmHg 或室內吸氣 SpO₂ < 90%）及**雙側肺水腫（非心因性肺水腫，無循環超載證據）**。"],
          cause: [
            "**TRALI 是臨床診斷，不以檢出抗體為必要條件（L6 p36, 41:10）**。",
            "抗體介導型主要源自**捐血者血品中的 anti-HNA 或 anti-HLA**（少數非抗體機轉亦可參與）。輸入後辨識受血者 HNA → 嗜中性球在肺部活化、黏附與聚集 → 釋放 **ROS、蛋白酶及 NETs** → 肺微血管內皮屏障受損、通透性增加 → 富含蛋白液體滲入肺間質與肺泡 → 急性非心因性肺水腫。",
            "**關鍵抗體**：**Anti-HNA-3a 與嚴重、包括致死性 TRALI 有重要關聯（L6 p36, 42:24）**。"
          ],
          tip: ["【老師強調 L6 41:10, 42:24】「TRALI 是臨床診斷的 syndrome，不一定把抗體測出來才確認」；「**anti-HNA-3a 是很嚴重的，跟致死性 TRALI 有重要關聯性！**」", "【考古高頻】已考過 4 題（p1 Q2, p6 Q3, p7 Q12, p10–11 Q7），考點：捐血者抗體（非病人）、非心因性肺水腫、6 小時內、臨床診斷標準。"],
          src: "L6 講義 p36–37；L6 錄影 40:56–43:04；期末考古 p1 Q2, p6 Q3, p7 Q12, p10–11 Q7"
        }
      },
      {
        id: "hna-assays",
        name: "GAT vs GIFT vs MAIGA",
        alt: "顆粒球／HNA 抗體檢測比較",
        d: {
          sum: ["顆粒球與血小板無顏色可肉眼判讀，須藉顯微鏡觀察細胞主動聚集（GAT）、螢光標記（GIFT）或單株抗體捕捉酵素呈色（MAIGA）。"],
          dx: [
            "**1. GAT（Granulocyte agglutination test）**：待測血清 + 具活性的已知型別顆粒球 → 抗體促進細胞活動、黏附與聚集 → **顯微鏡觀察細胞聚集（Yes 凝集）**。優點：**與 GIFT 互補，對 anti-HNA-3 偵測尤其重要**；限制：受細胞活性影響。",
            "**2. GIFT（Granulocyte immunofluorescence test）**：分 Direct（測病人白血球上體內已結合之自體抗體）與 Indirect（已知型別顆粒球 + 病人血清 + 螢光標記 anti-human Ig）→ **流式細胞儀或螢光顯微鏡**判讀（No 凝集）。優點：不必凝集即可測得結合；重要干擾：**anti-HLA 抗體為重要干擾來源**，且部分 **anti-HNA-3** 可能弱反應或陰性。",
            "**3. MAIGA（Monoclonal antibody immobilization of granulocyte antigens）**：概念同血小板 MAIPA（待測血清 + 細胞 + 目標醣蛋白特異性小鼠單株抗體形成 trimer → 溶解 → goat anti-mouse 盤捕捉 → 酵素呈色 anti-human Ig 偵測；No 凝集）。優點：**可區分特定醣蛋白標的並減少 HLA 干擾**；限制：費時、技術要求高、**傳統方法不適合用來排除 anti-HNA-3**。"
          ],
          tip: ["【課堂結尾重點 L6 48:55–49:46】「這所有的方法概念相同，**大家一定要能夠了解**；最後 p42 這個表格**請大家稍微能夠比較一下彼此的目的（GAT 看聚集、GIFT 看結合顆粒球、MAIGA 看是否 bind 特定醣蛋白）與方法學是什麼**！」"],
          src: "L6 講義 p38–42；L6 錄影 43:05–50:02"
        }
      }
    ]
  },
  {
    id: "comp",
    name: "Blood Component Therapy",
    alt: "血液成分療法（抗凝保存、血品與臨床輸血）",
    color: "--c-6",
    d: {
      sum: ["第 7 講前半（p1–30）：「一袋全血救三命（RBC、血小板、血漿）」與降低 TACO 風險。本單元資料夾僅有講義 PDF（無課堂錄影與逐字稿），同時已對照考古題高頻考點整理。"],
      src: "L7 講義 p1–30（無課堂錄影）"
    },
    children: [
      {
        id: "comp-preserv",
        name: "Anticoagulant-Preservative & Additive Solutions",
        alt: "抗凝保存液成分與血品效期",
        d: {
          sum: ["各成分功能（p3）：**Citrate** 螯合 Ca²⁺ 抗凝；**Phosphate** 緩衝與代謝支持；**Dextrose/glucose** 能量受質；**Adenine** 支持 ATP 合成；**SAGM** 中 NaCl 提供滲透壓介質、**Mannitol** 減少儲存溶血。"],
          px: [
            "**講義表列效期（p4）**：\n• **CPD + SAGM**：RBC 血品 **42 天**。\n• **CPDA-1（Formula 1 或 2）**：RBC 血品 **35 天**。\n• **ACD-A**：Apheresis platelets（分離術血小板）**5 天**。"
          ],
          tip: ["【考古已考】見 p2 配對題（SAGM 儲存紅血球／全血配對 1–6°C、42 天；Platelet 22°C、5 天）。"],
          src: "L7 講義 p3–4"
        }
      },
      {
        id: "comp-lesion",
        name: "RBC Storage Lesions & 2,3-DPG",
        alt: "紅血球儲存病變與 2,3-DPG 氧合曲線",
        d: {
          sum: ["隨紅血球儲存時間增加之代謝與結構變化（p5）：**lactate ↑、上清液 K⁺ ↑（K⁺ 外漏、Na⁺ 進入）、pH ↓、ATP ↓、紅血球變形能力（deformability）↓**。"],
          cause: [
            "形態變化：雙凹圓盤（biconcave discs）→ **棘狀紅血球（echinocytes）→ 球形紅血球（spherocytes）**，變形性下降。",
            "細胞膜：脂質與蛋白受損，產生微囊泡（microvesicles）並喪失膜表面積 → 膜穩定性降、清除率與溶血增加。",
            "**2,3-DPG 變化（p6）**：2,3-DPG 調節 Hb 對氧親和力；儲存約 **2–3 週**降至極低 → **Hb 氧親和力上升** → **氧解離曲線向左移（shifts to the left）** → **釋放給組織的氧氣減少**。輸血後數小時開始再生，約 **1–3 天**逐漸恢復正常。"
          ],
          tip: ["記憶口訣：儲存越久「**酸（pH↓、lactate↑）、鉀高（K⁺↑）、缺能量（ATP↓、2,3-DPG↓）曲線左移**」，大量快速輸注陳舊血需留意高血鉀與組織釋氧暫時下降。"],
          src: "L7 講義 p5–6"
        }
      },
      {
        id: "comp-wb-rbc",
        name: "Whole Blood & Modified RBC Products",
        alt: "成分分離、全血與紅血球相關製劑",
        d: {
          sum: ["臺灣全血捐血量為 250 mL 或 500 mL；CPDA-1 血袋 250 mL WB + 35 mL CPDA-1 = 1 unit（p7）。**PRP 分離法**：全血先經 **soft spin**（輕離心）得底層紅血球濃厚液與上層 PRP，PRP 再經 **hard spin**（重離心）得血小板沉澱與上層血漿。WBC concentrate 則於採血 **6 小時內**離心收集 buffy coat。"],
          px: [
            "**1. Whole Blood（全血，p8）**：Fresh WB（**< 7 天**）含功能性 WBC/PLT 及 Factor V、VIII；Stored WB 之 WBC/PLT 無功能且缺 Factor V、VIII。適應症：急性大出血、大量輸血、新生兒換血。成人輸注 1 unit WB 或 packed RBC 約升 **Hb 0.5 g/dL、Hct 1–2%**。",
            "**2. Packed RBC（紅血球濃厚液，p9–10）**：去除大部分血漿；用於慢性貧血，可增加 RBC mass 並**預防 TACO**。",
            "**3. Leukocyte-poor / Leukocyte-reduced RBC（減除白血球 RBC，p11–12）**：白血球會介導發熱輸血反應、刺激 HLA 同種免疫及傳播 **CMV** 等細胞相關病原。使用專用**去白血球過濾器（leukocyte removal filter）可去除 99–99.99% WBC、保留 90% RBC**（普通微聚物濾器／洗滌／去白膜約減 70–90%）；可在捐血中心（**儲存前減白**最佳，減少 WBC 裂解產物）、血庫或床邊過濾。",
            "**4. Washed RBC（洗滌紅血球，p13）**：以 **0.9% normal saline** 反覆洗滌，自動洗滌機可**去除 99% 血漿蛋白**；開放系統製成後 **1–6°C 限 24 小時內使用**。適應症：慢性貧血、**預防對血漿蛋白之過敏反應**（含 IgA 缺乏產生 anti-IgA）、**PNH（陣發性夜間血紅素尿症，去除補體）**。",
            "**5. Frozen RBC（冷凍紅血球，p14）**：以 **40% (w/v) glycerol** 為冷凍保護劑，於 **-65°C 或 -150°C 可保存長達 10 年**；解凍後須以 0.9% saline 洗去甘油，**解凍後保存 < 24 小時**。適應症：**稀有血型**、自體輸血；優點為長期保存且保留**高 2,3-DPG**、減少過敏。"
          ],
          tip: ["【考古高頻】減白適應症（p7 Q9）、洗滌紅血球於 IgA 缺乏／PNH 與 24 小時效期（p2, p7 Q8, p10 Q4）。"],
          src: "L7 講義 p7–14；期末考古 p2, p7 Q8–9, p10 Q4"
        }
      },
      {
        id: "comp-plt",
        name: "Platelet Components & Storage",
        alt: "血小板濃厚液、分離術血小板與保存",
        d: {
          sum: [
            "**Platelet concentrate（血小板濃厚液，p16）**：每單位約 **30–40 mL**，含 **2.5–3 × 10¹⁰** platelets/unit，成人常規用量 6–12 units。",
            "**Apheresis（Pheresis）platelets（分離術血小板，p18）**：來自單一捐血者，約 **200–300 mL**，**≅ 12 單位血小板濃厚液**；可減少 HLA/HPA 同種免疫暴露並供 HLA 選配。"
          ],
          sx: ["適應症：出血傾向（白血病、大量輸血稀釋性血小板低下、先天功能缺陷、化療後、DIC）。副作用：發冷、發熱、過敏反應；**不可使用含阿斯匹靈（aspirin）退燒劑治療**（會抑制血小板功能）。"],
          tx: ["預防輸注無效（p18）：移除白血球（WBC 表現 MHC I & II）、UV 照射、限制捐血者（單一捐贈者 APC）與過濾去白血球。"],
          px: [
            "**保存條件（p19）**：**20–24°C（22°C）持續溫和震盪（gently agitated）**、透氣血袋，效期最長 **5 天**（不可冷藏）。",
            "**Frozen platelet**：冷凍保護劑為 **DMSO**，解凍後存活率僅約 50%，**目前未供臨床常規使用**。"
          ],
          tip: ["【考古高頻】見 p4–5 Q2–3（APC 優點）、p10 Q4–5（5 天室溫保存、1U APC ≈ 12U PPC、HLA 配對）、p2 配對題。"],
          src: "L7 講義 p15–19；期末考古 p2, p4–5 Q2–3, p10 Q4–5"
        }
      },
      {
        id: "comp-plasma",
        name: "Plasma Components & Domestic Products",
        alt: "FFP、FP、Cryoprecipitate 與國血製劑益康",
        d: {
          sum: [
            "**1. Fresh Frozen Plasma（FFP，新鮮冷凍血漿，p22）**：自全血分離後於採血 **8 小時內冷凍**，**-18°C 以下可保存 1 年**，**含全部凝血因子（含不穩定因子 V 與 VIII）**；**解凍後應於 24 小時內使用**。適應症：多種凝血因子障礙出血、DIC、TTP、大量出血稀釋、輕微先天／後天凝血因子缺乏；講義註「不可用於單純 factor V、factor VIII 補充（有更純化製劑或 Cryo）」。",
            "**2. Frozen Plasma（FP，冷凍血漿，p23）**：**-18°C 以下可保存長達 5 年**，**不含不穩定因子 V 及 VIII**，含較穩定因子 **II、VII、X、XI**。講義主要適應症：**用於 TTP 病患血漿置換**。",
            "**3. Cryoprecipitate（Cryo，冷凍沉澱品，p24）**：將 FFP 於 **1–6°C 緩慢解凍**後離心收集低溫不溶沉澱再冷凍而成。成分：**Fibrinogen（125 mg）、Factor VIII（90%; 45 IU）、Factor XIII（20–30%）、von Willebrand factor（vWF, 40–70%）**（**不含 Factor V！**）。適應症：**A 型血友病、von Willebrand 症、第 XIII 因子及纖維蛋白原缺乏症**。",
            "**4. 國血製劑益康品項（p25）**：第二代 IVIG 10%（Privigen TW, 5 g/50 mL, 2024/2/1 納入健保）、第二代白蛋白 20%（AlbuRx 20 TW, 2024/2/1 納入健保）、FVIII/VWF（每瓶 FVIII 250 IU／VWF 500 IU 凍晶乾燥製劑）。"
          ],
          tip: ["【考古必背】Cryo 成分口訣「**8、13、vWF、Fibrinogen**」（**不含 Factor V**，見 p1 Q7）；FFP vs FP 差在 **8 小時冷凍、1 年 vs 5 年、有無 Factor V/VIII**。"],
          src: "L7 講義 p20–25；期末考古 p1 Q7, p5 Q5, p10 Q1, Q4"
        }
      },
      {
        id: "comp-clinical",
        name: "Administration, Autologous, Emergency & Massive",
        alt: "輸血操作、自體輸血、緊急輸血與大量輸血",
        d: {
          sum: [
            "**RBC 輸注規範（p26）**：核對確認、使用含濾網輸血管路、**前 15 分鐘密切觀察**、**1 單位須於 4 小時內輸畢**。可加入／同管沖洗者僅限 **Normal saline (0.9% NaCl)、5% albumin 或 ABO 相容血漿**；**不可加入其他溶液（如含鈣之乳酸林格氏液、低張溶液）或任何藥物**。",
            "**自體輸血（Autologous transfusion, p27–28）**：優勢為輸血安全、稀有血型、多重異體抗體。三種方式：(A) **術前自體儲血（PAD）**：無年齡限制、體重 > 45 kg 較佳、孕婦須 > 13 週、**Hct > 33% 或 Hb > 11 g/dL**、無感染與惡性疾病；(B) **急性等容血液稀釋法（ANH）**：術前立即抽 500–1500 mL 並以晶體／膠體液補充，室溫 < 8 h 或 1–6°C < 24 h 輸回，提供功能性血小板與凝血因子；(C) **術中血液回收（Intraoperative salvage）**：室溫 < 8 h／1–6°C < 24 h，禁用於感染或惡性疾病。",
            "**緊急未交叉試驗輸血（p29）**：失血性休克須立即輸血時不可因等待血庫檢驗而延誤，可使用 **Group O 未交叉配血紅血球**（風險遠低於延遲輸血致死風險）。合成血管擴張劑／輸液：Normal saline、Ringer's lactate（含 K⁺、Ca²⁺、lactate，不可直接混入含 citrate 血袋）、Dextran、HES。",
            "**大量輸血（Massive transfusion, p30）**：定義為 **24 小時內輸入大於等於病人自身總血量之血液**（約 70 mL/kg，70 kg 成人約 4,900 mL）。若輸 packed RBC（例每 8 U packed RBC 配 fresh WB 或 FFP + platelet concentrate），須嚴防四大代謝與凝血併發症：**高血鉀（K⁺ ↑）**、**低血鈣（citrate ↑ 螯合鈣，肝衰竭時尤甚）**、**低體溫（hypothermia）**、**稀釋性凝血異常（dilutional coagulopathy，須補 FFP 與血小板）**。"
          ],
          tip: ["【考古高頻】見 p1 Q5（大量輸血補血小板濃厚液）、p7 Q13（Normal saline 不會引起非免疫溶血）、110 p11–12 塗玉青簡答 3（Massive transfusion 定義、補 FFP 及 normal saline/albumin、補葡萄糖酸鈣防低血鈣）。"],
          src: "L7 講義 p26–30；期末考古 p1 Q5, p7 Q13, p11–12 簡答 3"
        }
      }
    ]
  },
  {
    id: "tissue",
    name: "Tissue Banking, UCB & Cell Therapy",
    alt: "人體器官保存庫法規、臍帶血移植與細胞治療",
    color: "--c-7",
    d: {
      sum: ["第 7 講後半（p31–50）：組織移植與保存庫法規、幹細胞冷凍保存、臍帶血（UCB）採集處理與 BMT vs UCBT 比較、細胞治療分類與《再生醫療法》角色分工。"],
      src: "L7 講義 p31–50（無課堂錄影）"
    },
    children: [
      {
        id: "tissue-bank",
        name: "Tissue Banking & Taiwan Regulations",
        alt: "組織移植、保存庫法規與冷凍保存原則",
        d: {
          sum: ["器官移植多屬挽救生命（捐贈者限院內特定腦死／心跳停止），組織移植（1905 年 Zirm 首例成功人類角膜移植；包含骨骼、角膜、心瓣膜、肌腱、皮膚、硬腦膜、聽小骨、軟骨及造血組織）多為改善功能，捐贈者可院內或院外死亡，但均可能傳播感染性與非感染性疾病（惡性腫瘤、自體免疫等）。"],
          px: [
            "**臺灣法規關鍵區分（p34–36）**：**移植用「人體器官保存庫」≠ 研究用「人體生物資料庫」**！\n• **移植用保存庫**依《人體器官移植條例》第 14 條與《人體器官保存庫管理辦法》（含組織與細胞），管理核心為捐贈者合適性、品質安全、放行與追蹤。\n• **人員配置（第 3–5 條）**：設醫學主管與品質主管，**品質主管不得由醫學主管兼任**；符合條件之**醫事檢驗師可擔任品質主管**。\n• **保存前病原檢驗（第 7 條）**：**HIV、HBV、HCV 及梅毒螺旋菌（syphilis）**。\n• **文件保存（第 8 條）**：銷燬或使用後已無餘留物者，文件**至少再保存 10 年**。\n• **許可效期（第 9–11 條）**：書面審查 → 設置試運轉 → 實地履勘 → 許可；效期 **3 年**，屆滿前 **3 個月**申請展延。",
            "**HSC 冷凍保存原則（p37–38）**：選用 CPA（Glycerol 毒性較低；**DMSO 滲透快速，常用 10% v/v**）→ 控制加入與移除步驟防滲透／化學毒性 → 程式降溫（controlled cooling）→ 儲存於 **≤ −80°C** → 解凍移除 CPA 並做功能回復評估（viability、in vitro expansion、**CFU assay**）。"
          ],
          tip: ["注意法規考點：**品質主管不得由醫學主管兼任、醫檢師可任品質主管**；病原必驗 HIV/HBV/HCV/梅毒；文件再保存 10 年；許可 3 年、屆滿前 3 個月展延。"],
          src: "L7 講義 p31–38"
        }
      },
      {
        id: "ucb",
        name: "Umbilical Cord Blood & BMT vs UCBT",
        alt: "臍帶血移植、採集處理與選配門檻",
        d: {
          sum: ["**臍帶血（UCB）**為分娩後留存於胎盤與臍帶內的血液，富含造血幹細胞（胎盤含量可達臍帶血的 10 倍），可用於治療逾 75 種血液、遺傳、免疫缺陷與代謝疾病。歷史里程碑：**1989 年**首例同胞 HLA 相合臍帶血移植（治療 **Fanconi's anemia**）；1991 年首例非親屬 UCBT；1993 年首座臍帶血庫。"],
          dx: [
            "**採集與處理（p43–45）**：產房內（分娩中）採集細胞量較高；分娩後採集較容易但細胞數較少、細菌污染與凝血風險增；目標採集約 **85 c.c.**。處理：**減容（Volume reduction）→ 加 DMSO 與 Hydroxyethyl starch（HES）冷凍保存**（約 70 mL 成品＋2 管 ≥100 μL 參考檢體於 **≤ −150°C**；母親參考血漿／血清 2 管 ≥1.8 mL 於 **≤ −70°C**，採檢為分娩前後 7 天）。",
            "**檢驗項目（p45）**：UCB 測流式細胞存活率（viability）、ABO/Rh 與 HLA 分型、有核細胞數（NC）、**CD34⁺ 計數**、CFU assay、細菌黴菌培養及 HIV/HBV（HBsAg, anti-HBc）/HCV/CMV；母親測 anti-HIV、anti-HBc、anti-HCV、CMV。",
            "**選配門檻（Eurocord 指引，p47）**：\n• 惡性疾病：**≤ 2 個 HLA 不相容位點**，且細胞劑量 **> 3 × 10⁷ NC/kg 或 ≥ 2 × 10⁵ CD34⁺/kg**。\n• 非惡性疾病（排斥風險較高）：**≥ 3.5 × 10⁷ NC/kg 且 ≤ 2 HLA 不相容**。\n• 無單一足夠單位時：可採**雙單位（two units）**合併總劑量 **≥ 3 × 10⁷ NC/kg**（盡可能與病人 **≤ 1 HLA 不相容**）。",
            "**捐贈者篩選（p48）**：母親微生物篩檢（HIV, HBV, HCV）、遺傳疾病史（如 **sickle cell trait** 可能經 UCBT 傳播）、旅遊史。"
          ],
          px: [
            "**BMT vs UCBT 核心比較（p42）**：\n• 搜尋時間中位數：BMT **3–6 個月** vs UCBT **< 1 個月**。\n• 病毒傳播（CMV, EBV）：BMT 較高 vs UCBT 較低。\n• 捐贈者風險：BMT 低風險 vs UCBT **無風險**。\n• **GVHD 發生率**：BMT **60%** vs UCBT **10%**。\n• **最大克服難題**：BMT＝**GVHD** vs UCBT＝**植活（Engraftment）**。\n• **取得移植物主要限制因子**：BMT＝**HLA 相合度（HLA identity）** vs UCBT＝**細胞劑量（Cell dose）**。\n• 免疫治療潛力（如 DLI）：BMT 有 vs UCBT 無。"
          ],
          tip: ["必看表格：p42 **BMT vs UCBT**（GVHD 60% vs 10%、難題 GVHD vs Engraftment、限制因子 HLA vs Cell dose）與 p47 **細胞劑量門檻（>3×10⁷ NC/kg、≥2×10⁵ CD34⁺/kg、非惡性 ≥3.5×10⁷ NC/kg）**。"],
          src: "L7 講義 p39–48"
        }
      },
      {
        id: "cell-therapy",
        name: "Cell Therapy & Taiwan 2026 Act",
        alt: "細胞治療分類與《再生醫療法》角色分工",
        d: {
          sum: ["**細胞治療三大類（p49）**：(A) **HSPCs**（骨髓、動員周邊血、臍帶血 → 造血與免疫重建）；(B) **MSCs（間質基質／幹細胞）**（骨髓、臍帶組織如 **Wharton's jelly**、脂肪組織、牙髓 → 須指明組織來源與特定適應症證據）；(C) **免疫細胞治療**（CAR-T、TCR-T、TILs、NK／CAR-NK）。**關鍵區分：臍帶血（cord blood）≠ 臍帶組織（cord tissue）；外泌體（exosomes/EVs）屬無細胞製品（cell-free products）。**"],
          px: [
            "**臺灣細胞治療角色分工與核准層級（p50）**：不是「公司合法」就能執行所有治療，須逐項確認機構、場所、技術／產品與適應症：\n• 醫療機構：評估、治療執行、追蹤通報，須申請核准。\n• 細胞操作／製備場所及受託製造業者：場所合規不等於臨床療效核准。\n• 細胞保存服務：保存服務不等於材料可用於任何治療。\n• 產品開發與臨床試驗：臨床試驗核准不等於上市許可。\n• 法規更新：**《再生醫療法》自 2026 年 1 月 1 日施行**。"
          ],
          tip: ["注意新法規頁（p50）：《再生醫療法》2026/1/1 施行、保存服務不等於療效核准、臍帶血 ≠ 臍帶組織、外泌體屬 cell-free。"],
          src: "L7 講義 p49–50"
        }
      }
    ]
  },
  {
    id: "extra",
    name: "Past Exam Extra Topics",
    alt: "考古延伸題（非 L5–L7 講義範圍）",
    color: "--c-8",
    d: {
      sum: ["以下條目整理自《血庫 期末考古.pdf》中**未收錄於本次 L5–L7 投影片**的歷屆考題範圍（劉學致老師親子鑑定／分子血庫單元、陳瀅如老師血庫品保／品管單元），僅供對照考古題使用。"],
      src: "僅見於期末考古題 p2–4, p8–9, p13 Q3（本次 L5–L7 講義未收錄）"
    },
    children: [
      {
        id: "extra-paternity",
        name: "Forensic STR, mtDNA & Molecular Genetics",
        alt: "親子鑑定 STR、粒線體 DNA 與 PCR-RFLP",
        d: {
          sum: [
            "**親子鑑定 STR 系統（講義未列）**：符合孟德爾遺傳與哈溫平衡，以**總排除能力（CPE > 99.99%）**評估；美國 FBI **CODIS** 基本核心為 **13 個** STR 基因座（題目曾出「10 個」為錯）；以毛細管電泳偵測螢光分型。",
            "**STR 特性與命名（講義未列）**：長度約 100–500 bp、較不受 DNA 裂解影響、多位於非轉譯區（non-coding region）廣泛分布於 23 對染色體（非侷限於染色體尾端），突變主要為重複單位 +1/−1（單步突變，非單鹼基 indel）。**D21S11 (28, 30.3)** 位於第 **21** 號染色體（\".3\" 表不完整核心序列鹼基數）；**TH01** 位於第 **11** 號染色體第 1 intron。",
            "**判讀與檢體（講義未列）**：LR / CPI ≥ 10,000 為常見肯定標準，小於 10,000 不得直接排除須加驗（如 Y-STR、X-STR、母親分型）；一般須 **≥ 3 個體染色體位點不符**才做排除判定。**異體骨髓移植成功者應採毛囊細胞**（而非血液或口腔拭子白血球）。",
            "**粒線體 DNA（mtDNA，講義未列）**：**環狀 DNA**、**母系遺傳**（D-loop HVI/HVII 用於母系親緣）、突變率為核 DNA **10–100 倍**、單一粒線體含多套（copy number）mtDNA；一個體同時存在超過一種 mtDNA 序列稱為 **heteroplasmy**（非 heterozygote）。",
            "**三核苷酸重複疾病與分子分型（講義未列）**：Huntington's、Kennedy's (SBMA)、Fragile X 屬三核苷酸重複擴增（PKU 否）；單點突變隱性血型可用 **PCR-RFLP**（萃取 WBC DNA → PCR 擴增 → 限制酶切割 → 電泳條帶判讀）及哈溫族群等位基因頻率計算（如 1 純合隱性 + 7 雜合子／100 人 = (2+7)/200 = **4.5%**）。"
          ],
          tip: ["（講義未列）見考古題 p2–4、p9–10 劉學致部分及 p13 Q3。"],
          src: "僅見於期末考古題 p2–4, p9–10, p13 Q3"
        }
      },
      {
        id: "extra-qa",
        name: "Blood Bank QA, Equipment QC & WHO 12 QSEs",
        alt: "血庫品保職責、試劑設備品管與 WHO 12 項品質系統要素",
        d: {
          sum: [
            "**Quality Unit（品保人員，講義未列）**：負責準備實驗室認證書面資料、向管理階層報告品質指標監測結果、管理制度與文件稽核（每日上機前品管檢體分析屬操作端 QC，試卷手寫標註曾有爭議）。",
            "**試劑與設備品管（講義未列）**：新進試劑即使與上月同批號，**仍須作開瓶／當日品管測試**，且陽性對照須選帶有目標抗原（如 anti-Jkᵃ 選 Jkᵃ+Jkᵇ+ 之細胞）；實驗室主管至少每月審核品管結果一次；**RBC 儲血冰箱高低溫警報設於 1.5°C 與 5.5°C**；離心機品管含轉速、計時器與功能測試；維護品管頻次**不得低於原廠建議次數**。",
            "**WHO 12 項品質系統要素（Quality System Essentials, QSEs，講義未列）**：1. Organization 組織、2. Customer Focus 顧客服務、3. Facilities and Safety 場所與安全、4. Personnel 人員、5. Purchasing and Inventory 採購與庫存、6. Equipment 設備、7. Process Management 流程控制、8. Documents & Records 文件紀錄、9. Information Management 資訊管理、10. Nonconformance / Event Management 異常事件管理、11. Assessment 評估、12. Continual Improvement 持續改善。"
          ],
          tip: ["（講義未列）見考古題 p8–9 陳瀅如部分。"],
          src: "僅見於期末考古題 p8–9"
        }
      }
    ]
  }
];
