/* 321聖經講義 · 記在心裡（mem321.js，以西結書）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["以西結看見耶和華榮耀的形像後，怎樣做？",28,28], cloze: ["榮耀的形像","俯伏在地"],
       keys: [["河","迦巴魯河邊被擄的人中，天開了，得見神的異象","1:1–3"],["輪","四活物與輪子，靈往哪裡去就往哪裡去","1:4–21"],["座","穹蒼之上有寶座，其上彷彿有人的形狀","1:22–28"]],
       pic: "一條河邊，天空裂開；雲中有火，四個活物與滿了眼睛的輪子；最高處是一張藍寶石的寶座，四周有彩虹的光輝，河邊的人伏在地上。" },
  2: { ask: ["神對以西結說話時，要他怎樣？",1,1], cloze: ["人子","站起來"],
       keys: [["站","神叫人子站起來，靈進入他裡面","2:1–2"],["差","被差往悖逆的以色列人那裡，不怕他們","2:3–7"],["卷","開口吃神所賜的書卷，內外都寫著字","2:8–10"]],
       pic: "一個人跪在地上，一隻手從天上伸來，捧著展開的書卷，內外都是字；他的腳下是荊棘，他卻慢慢站起身。" },
  3: { ask: ["神立以西結作以色列家的甚麼人？",17,17], cloze: ["守望的人","警戒"],
       keys: [["蜜","吃下書卷，口中其甜如蜜","3:1–11"],["守","神立他作以色列家守望的人，替神警戒他們","3:16–21"],["啞","舌頭貼住上膛，等神再使他開口","3:22–27"]],
       pic: "一個人在城牆上站崗，手裡拿著書卷；他的口中有蜜一樣的光，腳下的路通向平原，那裡有榮耀的光停著。" },
  4: { ask: ["以西結說他從未吃過不潔淨的肉後，神對他說了甚麼？",15,15], cloze: ["牛糞","人糞"],
       keys: [["磚","把耶路撒冷畫在磚上，作被圍困的預兆","4:1–3"],["臥","向左右側臥，擔當以色列家與猶大家的罪孽","4:4–8"],["餅","按分量吃餅喝水，預表城中缺糧缺水","4:9–17"]],
       pic: "一個人面向一塊磚，磚上畫著小小的城，四周有土壘和撞錘；他側身躺著，旁邊有一個小爐，爐上烤著一塊餅。" },
  5: { ask: ["神說耶路撒冷被安置在哪裡？",5,5], cloze: ["列邦之中","四圍"],
       keys: [["刀","用快刀剃去鬚髮，作為審判的預兆","5:1"],["三","三分之一火燒、三分之一刀砍、三分之一風吹散","5:2,12"],["衣","取幾根包在衣襟裡，再取些扔在火中","5:3–4"]],
       pic: "一把快刀，一座天平；平分成三堆的頭髮，一堆在火中，一堆在刀下，一堆在風裡飛；有幾根被小心包在衣襟裡。" },
  6: { ask: ["脫離刀劍的人，在所擄到的各國中會怎樣？",9,9], cloze: ["脫離刀劍","記念我"],
       keys: [["山","面向以色列的眾山說預言","6:1–3"],["偶","偶像被打碎，祭壇荒廢","6:4–7"],["餘","必有脫離刀劍的人，在各國中記念神","6:8–10"]],
       pic: "一座座山上立著倒下的偶像；山谷裡有幾個人從煙塵中走出，抬頭望向天空，眼裡有淚，也有光。" },
  7: { ask: ["在耶和華發怒的日子，他們的金銀能救他們嗎？",19,19], cloze: ["金子看如污穢之物","不能救他們"],
       keys: [["終","結局到了，神要按他們的行為審判","7:1–9"],["杖","強暴興起，成了罰惡的杖","7:10–15"],["銀","銀子拋在街上，金銀不能救人","7:16–27"]],
       pic: "一條街上，銀子和金子散落一地，沒有人去撿；遠處有刀劍的影子，近處一群人雙手發軟，抬頭望天。" },
  8: { ask: ["在耶路撒冷的內院門口，以西結看見甚麼？",4,4], cloze: ["以色列神的榮耀","平原"],
       keys: [["牆","挖牆見有一門，裡面畫著各樣偶像","8:7–10"],["暗","長老在暗中說耶和華看不見","8:11–13"],["日","有人背向殿，面向東方拜日頭","8:14–18"]],
       pic: "一面牆上有個窟窿，穿過去是一間暗室，牆上畫滿各樣的形像；七十個人手拿香爐；暗室外面，天上有一隻眼睛，靜靜看著。" },
  9: { ask: ["哪些人要被畫記號在額上？",4,4], cloze: ["歎息哀哭","記號"],
       keys: [["麻","身穿細麻衣、腰間帶墨盒子的人","9:1–3"],["記","為可憎之事歎息哀哭的人，額上有記號","9:4–7"],["伏","以西結俯伏代求，神說罪孽極其重大","9:8–11"]],
       pic: "一座城中，一位穿白麻衣的人在一個一個額上畫記號；身後有六位拿兵器的人；遠處，一位先知俯伏在地。" },
  10: { ask: ["耶和華的榮耀從殿的門檻出去後，停在哪裡？",18,18], cloze: ["門檻","基路伯"],
       keys: [["炭","從基路伯中間取火炭，撒在城上","10:1–8"],["輪","四輪套輪，滿了眼睛，與基路伯同行","10:9–17"],["離","榮耀從門檻出去，停在東門口","10:18–22"]],
       pic: "一個人手捧發紅的火炭；旁邊有輪中套輪，滿了眼睛；殿的門檻上，一團榮耀的光慢慢升起，朝東面離去。" },
  11: { ask: ["神要從他們肉體中除掉甚麼，賜給他們甚麼？",19,19], cloze: ["新靈","石心","肉心"],
       keys: [["鍋","城中有人說這城是鍋，我們是肉","11:1–13"],["新","賜他們合一的心與新靈，除掉石心","11:14–21"],["離","榮耀從城中上升，停在城東的山上","11:22–25"]],
       pic: "一個破裂的鍋；一隻手從一個人的胸口取出一塊石頭，換上一顆溫暖跳動的心；遠處，榮耀的光落在東邊的山上。" },
  12: { ask: ["神說他所說的話會怎樣？",25,25], cloze: ["必定成就","不再耽延"],
       keys: [["行","白日帶出行裝，晚上挖牆出去，像被擄的人","12:1–7"],["蒙","君王蒙臉被擄，百姓吃飯喝水憂慮","12:8–20"],["應","神說話必不再耽延，異象必應驗","12:21–28"]],
       pic: "白日，一個人背著包袱站在門口；晚上，他挖通了牆，蒙著臉走出去；遠處，有一隻手在牆上寫著：不再耽延。" },
  13: { ask: ["神責備他們，用謊話使誰傷心？",22,22], cloze: ["義人","謊話","惡人的手"],
       keys: [["虛","先知隨從己心，所見的是虛假","13:1–9"],["灰","用未泡透的灰抹牆，一遇風雨就倒塌","13:10–16"],["枕","女子縫靠枕、做頭巾，獵取人的性命","13:17–23"]],
       pic: "一面牆被人用白灰抹得很漂亮，風一吹、雨一淋，灰就掉了，露出破洞；牆下，一個人手拿著真話的書卷，站在破口上。" },
  14: { ask: ["神對以色列家說，要離開甚麼？",6,6], cloze: ["回頭","偶像"],
       keys: [["心","長老把假神接到心裡，神必按他們的假神回答","14:1–5"],["回","神呼召：回頭吧，離開偶像","14:6–11"],["義","挪亞、但以理、約伯只能因義救自己","14:12–23"]],
       pic: "一個人心裡放著一個小偶像，面前坐著先知；神的手指向他，說「回頭」；他身後，三個人各自站在自己的路上。" },
  15: { ask: ["神說他怎樣使葡萄樹在火中當柴，也必照樣待誰？",6,6], cloze: ["葡萄樹","強處"],
       keys: [["藤","葡萄樹的木料不能做甚麼工用","15:1–3"],["火","被火燒了兩頭，中間也被燒，還能用嗎","15:4–5"],["荒","神向居民變臉，地土荒涼","15:6–8"]],
       pic: "一根彎曲的葡萄藤枝，沒有果子，被人拿在手中；它兩頭已被火燒黑，旁邊是一座空曠的荒地。" },
  16: { ask: ["神從她旁邊經過，見她滾在血中，說了甚麼？",6,6], cloze: ["滾在血中","仍可存活"],
       keys: [["救","被棄的嬰孩，神說：你雖在血中，仍可存活","16:1–14"],["離","她仗著美貌，行邪淫，離棄神","16:15–58"],["約","神仍要追念舊約，與她立定永約","16:59–63"]],
       pic: "一個被丟在田野的嬰孩，一隻手把衣襟披在她身上；多年後，她穿著華服卻背向那隻手；最後，兩隻手再次握在一起，立下永約。" },
  17: { ask: ["神使高樹怎樣、矮樹怎樣？",24,24], cloze: ["高樹矮小","枯樹發旺"],
       keys: [["鷹","兩隻大鷹與葡萄樹的謎語","17:1–10"],["約","巴比倫王立約，王卻背約投靠埃及","17:11–21"],["枝","神親手栽上嫩枝，成為佳美的香柏樹","17:22–24"]],
       pic: "兩隻大鷹，一隻叼走香柏樹的嫩枝；一棵葡萄樹轉向另一隻鷹；最後，神的手親自栽下一根嫩枝，在高山上長成大樹，飛鳥宿在蔭下。" },
  18: { ask: ["神不喜悅甚麼？所以吩咐你們當怎樣？",32,32], cloze: ["不喜悅","回頭"],
       keys: [["酸","父親吃了酸葡萄，兒子的牙酸倒了","18:1–4"],["義","公義的、犯罪的，各人擔當自己的","18:5–20"],["回","神不喜悅人死亡，喜悅人回頭而存活","18:21–32"]],
       pic: "一串酸葡萄，一個孩子把它推開說：這是我自己的選擇；遠處，一位父親張開雙手，說：回頭吧，你就存活。" },
  19: { ask: ["神吩咐以西結為以色列的王作起甚麼？",1,1], cloze: ["哀歌","用以作哀歌"],
       keys: [["歌","為以色列的王作起哀歌","19:1"],["獅","母獅養大的少壯獅子，先後被捉到埃及與巴比倫","19:2–9"],["藤","母親如葡萄樹，因忿怒被拔出，栽在曠野","19:10–14"]],
       pic: "一隻母獅看著小獅子被鉤子拉走，鐵籠關上；另一邊，一棵曾經茂盛的葡萄樹被火燒過，孤零零地立在乾旱的曠野。" },
  20: { ask: ["神為了甚麼緣故，不照他們的惡行待他們？",44,44], cloze: ["我名的緣故","惡行"],
       keys: [["問","長老來求問，神說：我必不被你們求問","20:1–3"],["名","神一再為自己的名，沒有滅絕他們","20:4–32"],["領","神要用大能的手，把他們從萬民中領出來","20:33–44"]],
       pic: "一群長老坐在地上，神的手舉起說「不」；背後，一幅長長的畫卷：出埃及、曠野、迦南地，每一幅都有同一個金色的名字在照著。" },
  21: { ask: ["神說這國要傾覆，直等到誰來到，他就賜給他？",27,27], cloze: ["傾覆","應得的人"],
       keys: [["鞘","刀已出鞘，必不再入鞘","21:1–17"],["路","兩條路，巴比倫王站在岔路口占卜","21:18–23"],["覆","這國傾覆，直等到那應得的人來到","21:24–32"]],
       pic: "一把磨亮的刀，離開了鞘，在光中閃爍；岔路口一個王拿著籤在占卜；一頂王冠放在地上，遠處有一個模糊的人影正在走來。" },
  22: { ask: ["神在他們中間尋找怎樣的一個人？",30,30], cloze: ["重修牆垣","破口"],
       keys: [["血","這城流人的血，欺壓寄居的、孤兒、寡婦","22:1–16"],["渣","以色列家在神看如爐中的渣滓，必被鎔化","22:17–22"],["破","神尋找一人站在破口，卻找不著","22:23–31"]],
       pic: "一堵牆有一個大缺口，外面有風暴；缺口前有一個空位，神的眼睛在上面尋找，等待有人走過去站在那裡。" },
  23: { ask: ["阿荷利巴走了姊姊所走的路，神必將甚麼交在她手中？",31,31], cloze: ["姊姊所走的路","杯"],
       keys: [["姊","阿荷拉就是撒馬利亞，貪戀亞述人","23:1–10"],["妹","阿荷利巴就是耶路撒冷，比姊姊更壞","23:11–30"],["杯","她必喝姊姊所喝的杯","23:31–49"]],
       pic: "兩個女子，一個在前，一個在後，走同一條路；後面的人手中被遞上一個又深又廣的杯；遠處，一個被丟在背後的殿，燈還亮著。" },
  24: { ask: ["神說以西結向逃脫的人開口，不再怎樣？",27,27], cloze: ["逃脫的人","不再啞口"],
       keys: [["鍋","鍋放在火上，這是流人血的城","24:1–14"],["妻","眼目所喜愛的忽然取去，不可悲哀哭泣","24:15–24"],["開","逃脫的人來，口不再啞","24:25–27"]],
       pic: "一個鍋在火上燒得通紅，鍋壁生滿銹；旁邊一個人安靜地坐著，眼睛濕了，嘴唇卻緊閉；窗外，天快亮了。" },
  25: { ask: ["神對亞捫人說，先要他們聽甚麼？",3,3], cloze: ["當聽","主耶和華的話"],
       keys: [["亞","亞捫人在猶大被擄時說：阿哈","25:1–7"],["摩","摩押和西珥說猶大家與列國無異","25:8–11"],["仇","以東與非利士人報仇雪恨，永懷仇恨","25:12–17"]],
       pic: "四面的鄰國站在牆外，有人拍手，有人冷笑，有人握著拳頭；牆內，一座城在流淚；天上，有一隻手按在四國之上，說：我是耶和華。" },
  26: { ask: ["神說我也要在哪裡顯榮耀？",20,20], cloze: ["活人之地","顯榮耀"],
       keys: [["笑","泰爾看見耶路撒冷破壞，說我必豐盛","26:1–6"],["兵","巴比倫王率領軍隊從北方來攻擊泰爾","26:7–14"],["榮","泰爾下入陰府，神仍要在活人之地顯榮耀","26:15–21"]],
       pic: "一座海邊的商城，有人在城牆上拍手；遠處一支大軍沿著海岸而來；城破之後，只剩一塊光禿的磐石，上面晾著漁網。" },
  27: { ask: ["泰爾的境界在哪裡？造她的使她怎樣？",4,4], cloze: ["境界在海中","全然美麗"],
       keys: [["船","用各樣上好的材料造成華美的大船","27:1–11"],["商","各國的客商，帶著各樣貨物來交易","27:12–25"],["沉","東風把船打破，一切沉入海中","27:26–36"]],
       pic: "一艘用香柏木做桅杆的大船，載滿各國的貨物；東風捲起大浪，船被打破；岸上，水手把塵土撒在頭上，放聲痛哭。" },
  28: { ask: ["泰爾君王說「我是神」，但神說他其實是甚麼？",2,2], cloze: ["自比神","不過是人"],
       keys: [["驕","心裡高傲，說我是神","28:1–10"],["美","因美麗心中高傲，榮光敗壞智慧","28:11–19"],["安","神要招聚以色列家，安然居住","28:20–26"]],
       pic: "一位君王坐在高高的寶座上，戴著滿是寶石的冠冕；寶座下，一個小小的影子說：你不過是人；遠處一片葡萄園，有人安然居住。" },
  29: { ask: ["埃及對以色列家來說，成了甚麼？",6,6], cloze: ["蘆葦的杖","知道我是耶和華"],
       keys: [["魚","臥在河中的大魚說：這河是我的","29:1–5"],["杖","埃及成了蘆葦的杖，傷了倚靠它的人","29:6–16"],["酬","神把埃及賜給巴比倫王，作攻打泰爾的酬勞","29:17–21"]],
       pic: "一條大河，一條巨大的魚浮在水面上驕傲地說「這河是我的」；岸邊，一個人倚著一根蘆葦，蘆葦折斷，刺傷了他的手。" },
  30: { ask: ["神說他必扶持哪一位的膀臂，哪一位的膀臂卻要下垂？",25,25], cloze: ["巴比倫王的膀臂","下垂"],
       keys: [["日","耶和華的日子臨近，是密雲之日","30:1–5"],["助","扶助埃及的，也必傾倒","30:6–19"],["臂","神打折法老的膀臂，使巴比倫王的膀臂有力","30:20–26"]],
       pic: "天空密雲壓城；一條折斷的手臂垂在身旁，沒有人給他敷藥；另一隻有力的手臂舉著刀，站在旁邊的城門前。" },
  31: { ask: ["神使這棵大樹敗落，是要使水旁的諸樹不怎樣？",14,14], cloze: ["高大而自尊","樹尖插入雲中"],
       keys: [["柏","亞述王如黎巴嫩的香柏樹，極其高大","31:1–9"],["驕","因樹尖插入雲中，心驕氣傲","31:10–13"],["戒","神使它敗落，使水旁的諸樹不再自高","31:14–18"]],
       pic: "一棵極高大的香柏樹，樹尖穿過雲層，鳥在枝上搭窩；斧頭砍倒了它，旁邊的小樹靜靜看著，低下頭。" },
  32: { ask: ["神吩咐以西結為誰作哀歌？",2,2], cloze: ["埃及王法老","哀歌"],
       keys: [["獅","從前如少壯獅子，現在像海中的大魚","32:1–2"],["網","神用網把他拉上來，天都昏暗","32:3–16"],["墓","下到陰府，與列國的勇士同躺臥","32:17–32"]],
       pic: "一頭獅子變成了河裡的大魚，一張大網從天而降；天空星月無光；遠處一排排無名的墳墓，向下延伸到很深的地方。" },
  33: { ask: ["神說他斷不喜悅甚麼，惟喜悅甚麼？",11,11], cloze: ["不喜悅惡人死亡","轉離所行的道"],
       keys: [["角","守望的人見刀劍臨到，就吹角警戒眾民","33:1–9"],["轉","神不喜悅惡人死亡，喜悅惡人轉離而活","33:10–20"],["行","城已攻破，百姓聽了先知的話卻不去行","33:21–33"]],
       pic: "一個人站在城牆的高處，吹響號角；城下的人有的抬頭，有的掩耳；遠處，一個人轉身，向神走回來。" },
  34: { ask: ["神說他必親自作甚麼，使羊得以怎樣？",15,15], cloze: ["親自","躺臥"],
       keys: [["牧","以色列的牧人只知牧養自己，不養羊","34:1–10"],["尋","神親自尋找失喪的羊，纏裹受傷的","34:11–22"],["約","神立一牧人，與他們立平安的約","34:23–31"]],
       pic: "一位牧人彎腰，抱起一隻受傷的羊，用布纏好；背後，一群羊安靜躺臥在草場；遠處，那些只顧自己的牧人，低頭走開。" },
  35: { ask: ["西珥山說這二國二邦必歸於它，經文括號裡接著說甚麼？",10,10], cloze: ["其實","仍在那裡"],
       keys: [["仇","西珥山永懷仇恨，在以色列遭災時交與刀劍","35:1–9"],["在","其實耶和華仍在那裡","35:10–13"],["報","你怎樣喜樂，我必照樣待你","35:14–15"]],
       pic: "一座山，山頂的人伸手向遠方的山谷說：這都是我的；山谷中，有一道安靜的光，輕輕說：其實我仍在這裡。" },
  36: { ask: ["神要賜給他們甚麼，又除掉甚麼？",26,26], cloze: ["新心","新靈","石心"],
       keys: [["山","對以色列山發預言：必發枝條，結果子","36:1–15"],["名","神為自己的聖名，行這事，不是為他們","36:16–23"],["新","清水潔淨，賜新心新靈，放入神的靈","36:24–38"]],
       pic: "一座荒山，緩緩長出綠枝；一隻手用清水澆在人身上；另一隻手把一塊石頭換成一顆溫暖的心，旁邊有一道光流進去。" },
  37: { ask: ["神說要將甚麼放在他們裡面，他們就要怎樣？",14,14], cloze: ["我的靈","要活了"],
       keys: [["骨","平原遍滿骸骨，向骸骨發預言，骨與骨聯絡","37:1–10"],["靈","神說：我必將我的靈放在你們裡面，你們就要活了","37:11–14"],["杖","兩根木杖接連為一，不再分為二國","37:15–28"]],
       pic: "一片遍滿枯骨的平原，風從四方吹來；骨與骨聯絡，長出筋、肉、皮；一支大軍站起來。旁邊，兩根木杖握在一隻手中。" },
  38: { ask: ["神說他要在多國人眼前顯為甚麼？",23,23], cloze: ["顯為大","顯為聖"],
       keys: [["敵","神與歌革為敵，鉤住他帶出來，帶領許多國的民","38:1–9"],["謀","歌革圖謀惡計，要攻擊安然居住的民","38:10–16"],["顯","神在多國人眼前顯為大、顯為聖","38:17–23"]],
       pic: "北方升起一片密雲，無數軍隊從雲中走出來；南方有一片沒有城牆的村莊，燈光溫暖；天上有一隻手，輕輕按在雲上。" },
  39: { ask: ["神說，因為已經把甚麼澆灌以色列家，就不再掩面不顧他們？",29,29], cloze: ["掩面不顧","靈澆灌"],
       keys: [["敗","歌革的弓箭被打落，倒在以色列的山上","39:1–10"],["潔","埋葬歌革的群眾七個月，潔淨全地","39:11–24"],["靈","神使被擄的人歸回，將靈澆灌以色列家","39:25–29"]],
       pic: "一堆折斷的弓箭被收攏成柴，燒了很久；山谷裡有人安靜地一個一個埋葬；最後，從天上降下一股清水，澆在安然居住的人身上。" },
  40: { ask: ["那人要以西結對所指示的事，怎樣領受？",4,4], cloze: ["用眼看","用耳聽","放在心上"],
       keys: [["山","被帶到以色列地至高的山上，見有彷彿一座城","40:1–2"],["竿","手拿麻繩和量度的竿，量牆量門","40:3–47"],["心","凡指示的，要用眼看，用耳聽，放在心上","40:4"]],
       pic: "一座高山上，有一個彷彿城的建築；一個人手拿著竿，旁邊的人拿著筆記，眼睛專注，手放在心口。" },
  41: { ask: ["量過的內殿長寬各二十肘，那人說這是甚麼？",4,4], cloze: ["二十肘","至聖所"],
       keys: [["殿","量牆柱、量殿，長四十肘，寬二十肘","41:1–2"],["聖","量內殿，長寬各二十肘，這是至聖所","41:3–4"],["飾","旁屋三層，牆上雕刻基路伯和棕樹，有木桌","41:5–26"]],
       pic: "一座殿的內部：最裡面有一個四方的房間，門是關上的；牆上雕著基路伯與棕樹，一張木桌靜靜地放在耶和華面前。" },
  42: { ask: ["那人量四面的牆，為要分別甚麼？",20,20], cloze: ["五百肘","聖地與俗地"],
       keys: [["屋","聖屋有三層，一排順著空地","42:1–12"],["衣","祭司在聖屋吃至聖的物，放下聖衣才到外院","42:13–14"],["牆","量四面各五百肘，為要分別聖地與俗地","42:15–20"]],
       pic: "一排聖屋，一位祭司在屋裡把聖衣掛好，換上平常的衣服，走向外院；殿的四周，一圈方正的牆，劃出聖與俗的分界。" },
  43: { ask: ["神說這是甚麼地方？他要在這裡住多久？",7,7], cloze: ["寶座之地","直到永遠"],
       keys: [["東","神的榮光從東邊而來，如同多水的聲音","43:1–4"],["滿","耶和華的榮光充滿了殿","43:5–6"],["住","這是我寶座之地，我要在這裡住直到永遠","43:7–12"]],
       pic: "東門打開，光如多水的聲音湧進來；殿被榮光充滿，人子俯伏在地；遠處，一個寶座放在以色列人中間，永遠不再搬走。" },
  44: { ask: ["神說祭司的產業是甚麼？",28,28], cloze: ["我是他們的產業","我是他們的基業"],
       keys: [["門","朝東的外門必須關閉，因為耶和華已由其中進入","44:1–3"],["祭","殿的典章：看守聖所、穿細麻衣、分別聖俗","44:4–27"],["業","祭司不分基業，耶和華是他們的產業","44:28–31"]],
       pic: "一扇關閉的東門，上面有光；門外，一位祭司穿著細麻衣，站在殿前，雙手空空，抬頭望向神。" },
  45: { ask: ["神對以色列的王說，要除掉甚麼，施行甚麼？",9,9], cloze: ["知足","公平和公義"],
       keys: [["聖","先獻一分聖供地給耶和華，歸祭司和利未人","45:1–8"],["公","王要知足，用公道的天平，不再勒索神的民","45:9–17"],["節","潔淨聖所、守逾越節與七月的節","45:18–25"]],
       pic: "一座天平，兩邊的盤子一樣高；旁邊，一位王把手放下，不再抓緊；遠處，人們聚集守節，桌上擺著無酵餅。" },
  46: { ask: ["神吩咐王不可奪取甚麼？",18,18], cloze: ["不可奪取民的產業","免得我的民分散"],
       keys: [["門","東門只在安息日與月朔敞開，王與民一同敬拜","46:1–12"],["晨","每早晨預備一歲羊羔為燔祭，是永遠的定例","46:13–15"],["業","王不可奪取民的產業","46:16–18"]],
       pic: "太陽剛升起，東門慢慢打開；一位王與百姓一起走進去，手中捧著一隻羊羔；路邊，一塊田地的界石安穩地立著。" },
  47: { ask: ["這河水所到之處，怎樣？",9,9], cloze: ["河水所到之處","百物都必生活"],
       keys: [["檻","殿的門檻下有水往東流出","47:1–2"],["深","水由踝子骨、到膝、到腰，最後成為河","47:3–6"],["活","河水所到之處，百物都生活，樹葉治病","47:7–12"]],
       pic: "殿的門檻下，一道細細的水流出來往東走，越走越寬、越走越深；兩岸長滿大樹，有人站在水邊撒網，水裡滿是魚。" },
  48: { ask: ["從此以後，這城的名字必稱為甚麼？",35,35], cloze: ["這城的名字","耶和華的所在"],
       keys: [["分","各支派按名字分地，聖供地在當中","48:1–29"],["門","城四面各有三門，按以色列十二支派的名字","48:30–34"],["在","這城的名字必稱為耶和華的所在","48:35"]],
       pic: "一座四面各有三座門的城，每座門上寫著一個支派的名字；城中間的光，不是太陽，是神自己；城門上的匾額寫著：耶和華的所在。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^以西結書/, '以西結書 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '以西結書 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【以西結書 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321以西結書講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
