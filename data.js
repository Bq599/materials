// Material data. Values marked std:true are standard values, not from the mill certificate.
window.SHOPS = {
 attiyah:{en:"Attiyah Stores Co. for Trading and Industry, Jeddah",ar:"شركة محلات عطية للتجارة والصناعة، جدة",url:"https://maps.app.goo.gl/kLZu8FuoGPnPgxz59"},
 nafie:{en:"Al-Nafie Steel Co., Al-Khumrah, Jeddah",ar:"شركة النافع للحديد، الخمرة، جدة",url:"https://www.google.com/maps/search/?api=1&query=Al-Nafie+Steel+Al-Khumrah+Jeddah"}
};
window.TEAM = {supervisor:"Prof. Nidal H. Abu-Hamdeh", leader:"Baraa Mahrouqi",
 ids:["2243587","2235628","2236549","2238674","2237159","2338484","2237049","2139139"],
 members:["Baraa Mahrouqi","Muhammad Al-Subaie","Abdulmajeed Al-Zahrani","Muhammad Atef","Bader Al-Harbi","Yazeed Babgi","Amjad Hawsawi","Saleh Alasal"]};
window.MATS = [
 { id:"c45e", apps:{en:["Shafts and axles","Gears and pinions","Spindles","Bolts and studs","Crankshafts"],ar:["أعمدة ومحاور","تروس","عواميد دوران","مسامير وبراغي","أعمدة مرفقية"]}, choose:{en:"You need a strong, cheap steel for shafts and gears that can be hardened.",ar:"تحتاج صلب قوي ورخيص للأعمدة والتروس ويقبل التقسية."}, avoid:{en:"The part must resist rust or must be welded a lot.",ar:"القطعة لازم تقاوم الصدأ أو فيها لحام كثير."}, cond:{en:"Delivered hot rolled; quenched and tempered before machining.",ar:"يُورَّد مدرفلا على الساخن، ويُقسّى ويُراجَع قبل التشغيل."}, no:1, name:"C45E (Ck45)", fam:{en:"Carbon steel",ar:"صلب كربوني"}, color:"#5B7FA6",
   std:"DIN EN 10083, 1.1191 (SAE 1045)", sample:{d:115,l:30}, rho:7.85, kg:2.45,
   uts:{v:630,txt:"630 to 780 MPa (+QT, 40 to 100 mm)"}, ys:{v:370,txt:"min 370 MPa"}, el:{v:17,txt:"min 17%"}, hard:"max 207 HB (+A)",
   chem:[["C",0.45],["Si",0.25],["Mn",0.65],["S",0.03]],
   heat:[["forge",1100,850],["norm",840,880],["anneal",680,710],["harden",820,860],["temper",550,660]],
   use:{part:["shafts","gears"], en:"All shafts and gears of our Project 2 gearbox, and the shafts and gears of our Project 3 pebble machine. Our design value is 640 MPa, inside the +QT range, so the bar is quenched and tempered before machining.", ar:"كل أعمدة وتروس صندوق التروس في المشروع الثاني، وأعمدة وتروس آلة الحصى في المشروع الثالث. قيمة التصميم 640 ميجاباسكال داخل مدى +QT، لذلك يُقسّى العمود ويُراجَع قبل التشغيل."},
   fact:{en:"A medium carbon steel (0.45% C) that reaches 630 to 780 MPa after quenching and tempering. It is one of the most common steels for shafts and gears.", ar:"صلب متوسط الكربون (0.45% كربون) يوصل لـ 630 إلى 780 ميجاباسكال بعد التقسية والمراجعة. من أشهر أنواع الصلب للأعمدة والتروس."},
   cert:"Saarstahl AG, Material Specification Sheet C45E (Ck45), C45R (Cm45)",
   buy:{en:"Our sample: Al-Nafie Steel Co., Jeddah. Invoice JEDCash-109136, 18 Oct 2026, 11.30 SAR + VAT (4.62 SAR/kg).", ar:"عينتنا: شركة النافع للحديد، جدة. فاتورة JEDCash-109136، 18 أكتوبر 2026، 11.30 ريال + الضريبة (4.62 ريال/كجم)."}, shops:["nafie","attiyah"], pdf:"pdf/1_C45E.pdf" },
 { id:"cast-iron", apps:{en:["Machine bases and beds","Gearbox and pump housings","Engine blocks","Brake discs","Pipe fittings"],ar:["قواعد الآلات","أغطية صناديق التروس والمضخات","كتل المحركات","أقراص الفرامل","وصلات المواسير"]}, choose:{en:"The shape is complex, the part is heavy and fixed, and vibration must be damped.",ar:"الشكل معقد، والقطعة ثقيلة وثابتة، ولازم تمتص الاهتزاز."}, avoid:{en:"The part carries tension, shock or bending (it is brittle).",ar:"القطعة عليها شد أو صدمات أو انحناء (لأنه هش)."}, cond:{en:"Cast round bar.",ar:"قضيب دائري مصبوب."}, no:2, name:"Gray Cast Iron", fam:{en:"Cast iron",ar:"حديد زهر"}, color:"#6E6A64",
   std:"ASTM A48 (DIN 1691)", sample:{d:70,l:25}, rho:7.3, kg:0.70,
   uts:{v:180,txt:"180 to 220 MPa"}, ys:{v:null,txt:"No yield point (brittle)"}, el:{v:null,txt:"About 0% (brittle)"}, hard:"180 to 220 HB",
   chem:[["C",2.6],["Si",2.5],["Mn",0.4],["P",0.2],["S",0.15]],
   heat:[["temperOil",850,900]],
   use:{part:["housing"], en:"The lower and upper housing of our Project 2 gearbox (ASTM A48 Class 30). It is easy to cast and it damps vibration.", ar:"الغطاء العلوي والسفلي لصندوق التروس في المشروع الثاني (ASTM A48 Class 30). سهل الصب ويمتص الاهتزاز."},
   fact:{en:"Flake graphite in a pearlitic matrix gives very good damping and machinability.", ar:"الجرافيت القشري داخل البيرلايت يعطي امتصاصا ممتازا للاهتزاز وسهولة في التشغيل."},
   cert:"Quality Certificate, Bronzes S.P.R.L., Brussels", buy:null, shops:["attiyah"], pdf:"pdf/2_Cast_Iron_A48.pdf" },
 { id:"ss304", apps:{en:["Food and kitchen equipment","Tanks and pipes","Medical and lab tools","Architectural trim","Screens and perforated sheets"],ar:["معدات الأكل والمطابخ","الخزانات والمواسير","أدوات طبية ومختبرات","تشطيبات معمارية","مناخل وألواح مثقبة"]}, choose:{en:"The part meets water, food, dust or chemicals and must not rust.",ar:"القطعة تلامس ماء أو أكل أو غبار أو كيماويات ولازم ما تصدأ."}, avoid:{en:"You need high strength at low cost (it costs about 2.6 times C45E).",ar:"تحتاج قوة عالية بتكلفة قليلة (سعره تقريبا 2.6 مرة من C45E)."}, cond:{en:"Solution treated at 1100 °C, water cooled, outside peeled.",ar:"معالج بالمحلول عند 1100 °م، مبرد بالماء، ومقشور من الخارج."}, no:3, name:"Stainless Steel 304", fam:{en:"Austenitic stainless",ar:"ستانلس أوستنيتي"}, color:"#8FA9B8",
   std:"AISI 304", sample:{d:75,l:25}, rho:7.9, kg:0.87,
   uts:{v:515,txt:"min 515 MPa",std:true}, ys:{v:205,txt:"min 205 MPa",std:true}, el:{v:40,txt:"min 40%",std:true}, hard:"-",
   chem:[["Cr",18.02],["Ni",8.10],["Mn",1.14],["Si",0.34],["C",0.07]],
   heat:[["solution",1100,1100]],
   use:{part:["drum"], en:"The perforated drum of our Project 3 pebble machine (1.5 mm sheet). It does not rust when it meets pebbles and dust.", ar:"الدرم المثقب في آلة الحصى بالمشروع الثالث (لوح 1.5 مم). ما يصدأ مع الحصى والغبار."},
   fact:{en:"18% Cr and 8% Ni make a passive oxide layer, so it resists rust without paint.", ar:"18% كروم و8% نيكل يكوّنان طبقة أكسيد واقية، فيقاوم الصدأ بدون دهان."},
   cert:"Certified Material Test Report, Sanyo Special Steel Co., Ltd., sheet 038727", buy:null, shops:["attiyah"], pdf:"pdf/3_Stainless_304.pdf" },
 { id:"a36", apps:{en:["Frames and bases","Beams and columns","Plates and brackets","Welded structures","Bridges and buildings"],ar:["الهياكل والقواعد","الكمرات والأعمدة","الألواح والكوابيل","المنشآت الملحومة","الجسور والمباني"]}, choose:{en:"You weld plates and sections into a frame or base.",ar:"تلحم ألواح ومقاطع وتسوي هيكل أو قاعدة."}, avoid:{en:"The part is a shaft or gear that needs high strength or hardening.",ar:"القطعة عمود أو ترس يحتاج قوة عالية أو تقسية."}, cond:{en:"Cold drawn round bar.",ar:"قضيب دائري مسحوب على البارد."}, no:4, name:"Structural Steel A36", fam:{en:"Structural steel",ar:"صلب إنشائي"}, color:"#A67B5B",
   std:"ASTM A36, cold drawn", sample:{d:90,l:15}, rho:7.85, kg:0.75,
   uts:{v:400,txt:"400 to 550 MPa",std:true}, ys:{v:250,txt:"min 250 MPa",std:true}, el:{v:20,txt:"min 20%",std:true}, hard:"-",
   chem:[["Mn",0.70],["Si",0.27],["C",0.18],["S",0.040],["P",0.019]],
   heat:[],
   use:{part:["base","frame"], en:"The common baseplate of our Project 2 gearbox and the frame of our Project 3 pebble machine. It is cheap and easy to weld.", ar:"القاعدة المشتركة في المشروع الثاني وهيكل آلة الحصى في المشروع الثالث. رخيص وسهل اللحام."},
   fact:{en:"Low carbon (0.18%) is the reason it welds easily without cracking.", ar:"الكربون القليل (0.18%) هو سبب سهولة لحامه بدون تشقق."},
   cert:"Certificate of Inspection, Sanyu Cold Finished Steel Co., Ltd., charge RX1299", buy:null, shops:["attiyah"], pdf:"pdf/4_ASTM_A36.pdf" },
 { id:"alu6082", apps:{en:["Light frames and trusses","Transport parts","Crane and lifting parts","Machined light parts","Marine parts"],ar:["هياكل وجمالونات خفيفة","قطع وسائل النقل","قطع الرافعات","قطع مشغولة خفيفة","قطع بحرية"]}, choose:{en:"Weight matters most: moving parts, portable machines, frames.",ar:"الوزن أهم شي: قطع متحركة، آلات متنقلة، هياكل."}, avoid:{en:"The part is hot, very stiff or under high wear.",ar:"القطعة حارة أو تحتاج صلابة عالية أو عليها احتكاك قوي."}, cond:{en:"Round bar, temper F32 (as written on the certificate).",ar:"قضيب دائري، حالة F32 (كما في الشهادة)."}, no:5, name:"Aluminium 6082", fam:{en:"Aluminium alloy",ar:"سبيكة ألمنيوم"}, color:"#B9C2CC",
   std:"AlMgSi1, temper F32", sample:{d:110,l:15}, rho:2.70, kg:0.39,
   uts:{v:381,txt:"38.8 kgf/mm² (about 381 MPa)"}, ys:{v:348,txt:"35.5 kgf/mm² (about 348 MPa)"}, el:{v:11,txt:"11%"}, hard:"-",
   chem:[["Si",1.02],["Mg",0.70],["Mn",0.47],["Fe",0.25],["Cu",0.05]],
   heat:[],
   use:{part:[], en:"Not in our designs. It is here to show strength against weight: about one third of the weight of steel.", ar:"غير مستخدم في تصاميمنا. موجود للمقارنة بين القوة والوزن: وزنه تقريبا ثلث وزن الصلب."},
   fact:{en:"Per kilogram it is the strongest material in this box, even stronger than 4140.", ar:"بالنسبة لوزنه، هو أقوى مادة في البوكس، حتى أقوى من 4140."},
   cert:"Quality Certificate 1.435/88, INESPAL, Spain", buy:null, shops:["attiyah"], pdf:"pdf/5_Aluminium_6082.pdf" },
 { id:"aisi4140", apps:{en:["Heavy duty shafts","High load gears","Spindles and arbors","High strength bolts","Oil and gas tools"],ar:["أعمدة الأحمال الثقيلة","تروس الأحمال العالية","عواميد الدوران","براغي عالية القوة","أدوات النفط والغاز"]}, choose:{en:"Loads are high, sections are thick, or the part must be small and strong.",ar:"الأحمال عالية، أو المقاطع سميكة، أو القطعة لازم تكون صغيرة وقوية."}, avoid:{en:"A cheaper carbon steel already meets the load (cost about 1.7 times C45E).",ar:"صلب كربوني أرخص يكفي الحمل (تكلفته تقريبا 1.7 مرة من C45E)."}, cond:{en:"Hot rolled, quenched and tempered, black surface.",ar:"مدرفل على الساخن، مقسّى ومُراجَع، سطح أسود."}, no:6, name:"Alloy Steel 4140", fam:{en:"Cr-Mo alloy steel",ar:"صلب سبائكي كروم موليبدينوم"}, color:"#3E4A5C",
   std:"AISI 4140 (42CrMo4), Q&T", sample:{d:70,l:15}, rho:7.85, kg:0.45,
   uts:{v:985,txt:"985 MPa"}, ys:{v:880,txt:"880 MPa"}, el:{v:16,txt:"16%"}, hard:"28 to 32 HRC",
   chem:[["Cr",1.03],["Mn",0.77],["C",0.42],["Si",0.26],["Mo",0.17]],
   heat:[],
   use:{part:[], en:"Compared in our Project 2 material cost table: about 1.7 times the cost of C45E and stronger than we needed.", ar:"قارنّاه في جدول تكلفة المواد بالمشروع الثاني: تكلفته تقريبا 1.7 مرة من C45E وأقوى من حاجتنا."},
   fact:{en:"Chromium and molybdenum let it harden deep, so thick shafts stay strong in the core.", ar:"الكروم والموليبدينوم يخلّيانه يتقسّى للعمق، فالأعمدة السميكة تبقى قوية من الداخل."},
   cert:"Mills Metallurgical Certificate NAS202406169-3, Hongkong Newasia Steel, heat 24B802737", buy:null, shops:["attiyah"], pdf:"pdf/6_AISI_4140.pdf" }
];
window.T = {
 en:{title:"Engineering Materials Reference", sub:"MENG 410 · Fall 2026 · King Abdulaziz University", sample:"Our sample", weight:"weight", density:"Density",
   uts:"Tensile strength", ys:"Yield strength", el:"Elongation", hard:"Hardness", spec:"Strength per weight", rank:"rank in the box",
   map:"Where it sits among the 6 materials", mapNote:"Tensile strength against density. Up and left is strong and light.",
   chem:"Main alloying elements (%)", heat:"Heat treatment (°C)", use:"Where we used it", cert:"Certificate", bought:"Where we bought it",
   openMap:"Open shop location", pdf:"Download datasheet (PDF)", all:"Compare all 6 materials", std:"* standard value, not from the certificate",
   forge:"Forging", norm:"Normalising", anneal:"Soft annealing", harden:"Hardening", temper:"Tempering", temperOil:"Tempering (oil)", solution:"Solution treatment",
   noHeat:"The certificate gives no heat treatment temperatures.", cond:"Delivery condition", props:"Mechanical properties", notUsed:"Comparison material", fact:"Why it matters", lang:"عربي", apps:"Where it is used", choose:"Choose it when", avoid:"Avoid it when", team:"Used in Team 4 projects", shopsT:"Where to buy in Jeddah", overview:"Overview", projects:"Team 4 projects", ref:"Engineering Materials Reference", refSub:"A free reference for mechanical engineering students: real mill certificates, properties, and where to buy in Jeddah.", madeBy:"Made by Team 4, MENG 410 Mechanical Design II, Fall 2026 (first semester 2026/2027), King Abdulaziz University, Jeddah", updated:"Last updated: 5 Dec 2026", credit:"Website and QR labels by Baraa Mahrouqi, Team 4 leader", byline:"By Baraa Mahrouqi · Team 4 leader", allMats:"All 6 materials", paidT:"What we paid", paidPre:"before VAT", switchMat:"Jump to another material", prev:"Previous material", next:"Next material", videos:"Videos", shopNote:"Shop list checked in Dec 2026. Stock and prices change, so call the shop before you go.", period:"Period", supervisor:"Supervisor", leader:"Team leader", members:"Team members", files:"Final files", summary:"Quick summary", soon:"", guide:"Quick guide: which material for which part", open:"Open",
   intro:"Scan any label in the box. Tap a material to open its passport.", gearbox:"P2 gearbox", machine:"P3 pebble machine", strongest:"Strongest", lightest:"Lightest"},
 ar:{title:"مرجع المواد الهندسية", sub:"MENG 410 · خريف 2026 · جامعة الملك عبدالعزيز", sample:"العينة", weight:"الوزن", density:"الكثافة",
   uts:"مقاومة الشد", ys:"مقاومة الخضوع", el:"الاستطالة", hard:"الصلادة", spec:"القوة بالنسبة للوزن", rank:"الترتيب في البوكس",
   map:"مكانها بين المواد الست", mapNote:"مقاومة الشد مقابل الكثافة. الأعلى ويسار = أقوى وأخف.",
   chem:"أهم العناصر (%)", heat:"المعالجة الحرارية (°م)", use:"وين استخدمناها", cert:"الشهادة", bought:"من وين اشتريناها",
   openMap:"افتح موقع المحل", pdf:"حمّل الداتا شيت (PDF)", all:"قارن المواد الست", std:"* قيمة قياسية، ليست من الشهادة",
   forge:"التشكيل", norm:"التطبيع", anneal:"التلدين", harden:"التقسية", temper:"المراجعة", temperOil:"المراجعة (زيت)", solution:"المعالجة بالمحلول",
   noHeat:"الشهادة لا تذكر درجات معالجة حرارية.", cond:"حالة التوريد", props:"الخواص الميكانيكية", notUsed:"مادة للمقارنة", fact:"ليش مهم", lang:"English", apps:"وين تُستخدم", choose:"اخترها لما", avoid:"تجنبها لما", team:"استخدامها في مشاريع الفريق 4", shopsT:"من وين تشتريها في جدة", overview:"نظرة عامة", projects:"مشاريع الفريق 4", ref:"مرجع المواد الهندسية", refSub:"مرجع مجاني لطلاب الهندسة الميكانيكية: شهادات مصانع حقيقية، خواص، ومن وين تشتري في جدة.", madeBy:"من إعداد الفريق 4، مقرر MENG 410 التصميم الميكانيكي 2، الفصل الأول 2026/2027 (خريف 2026)، جامعة الملك عبدالعزيز، جدة", updated:"آخر تحديث: 5 ديسمبر 2026", credit:"الموقع وبطاقات QR من إعداد براء محروقي، قائد الفريق 4", byline:"إعداد براء محروقي · قائد الفريق 4", allMats:"كل المواد الست", paidT:"كم دفعنا", paidPre:"قبل الضريبة", switchMat:"انتقل لمادة ثانية", prev:"المادة السابقة", next:"المادة التالية", videos:"الفيديوهات", shopNote:"قائمة المحلات تم التحقق منها في ديسمبر 2026. المخزون والأسعار تتغير، فاتصل بالمحل قبل ما تروح.", period:"الفترة", supervisor:"المشرف", leader:"قائد الفريق", members:"أعضاء الفريق", files:"الملفات النهائية", summary:"ملخص سريع", soon:"ملفات المشروع الثالث النهائية (العرض النهائي يوم 6 ديسمبر 2026) تُضاف هنا بعد اعتمادها.", guide:"دليل سريع: أي مادة لأي قطعة", open:"افتح",
   intro:"صوّر أي بطاقة في البوكس، أو اضغط على مادة لفتح جوازها.", gearbox:"صندوق تروس م2", machine:"آلة الحصى م3", strongest:"الأقوى", lightest:"الأخف"}
};

// Prices from our invoices: Attieh tax invoice 89066 (29 Nov 2026) and Al-Nafie invoice JEDCash-109136 (18 Oct 2026).
(() => {
const AT={en:"Attieh invoice, 29 Nov 2026",ar:"فاتورة عطية، 29 نوفمبر 2026"}, ATH={en:"After the 10% shop discount and 15% VAT:",ar:"بعد خصم المحل 10% وضريبة 15%:"};
window.PAID={
 "c45e":{p:11.30,n:13.00,src:{en:"Al-Nafie invoice, 18 Oct 2026",ar:"فاتورة النافع، 18 أكتوبر 2026"},how:{en:"After 15% VAT:",ar:"بعد ضريبة 15%:"}},
 "cast-iron":{p:15,n:15.53,src:AT,how:ATH},"ss304":{p:45,n:46.58,src:AT,how:ATH},"a36":{p:20,n:20.70,src:AT,how:ATH},
 "alu6082":{p:20,n:20.70,src:AT,how:ATH},"aisi4140":{p:15,n:15.53,src:AT,how:ATH}};
})();
