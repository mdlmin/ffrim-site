def L(fr, ar, en):
    return {"fr": fr, "ar": ar, "en": en}


CAT_FFRIM = L("FFRIM", "الاتحاد", "FFRIM")
CAT_SEL = L("Sélection A", "المنتخب الأول", "National Team")
CAT_ARB = L("Arbitrage", "التحكيم", "Refereeing")
CAT_JEUNES = L("Jeunes", "الفئات السنية", "Youth")
CAT_D1 = L("Super D1", "الدوري الممتاز", "Super D1")
CAT_CLUBS = L("Compétitions CAF", "مسابقات الكاف", "CAF competitions")
CAT_BEACH = L("Beach soccer", "كرة القدم الشاطئية", "Beach soccer")

NEWS = [
    {
        "title": L("Super D1 : l’ASC Police conserve son fauteuil de leader malgré sa défaite face aux King’s",
                   "الدوري الممتاز: نادي الشرطة يحافظ على الصدارة رغم خسارته أمام كينغز",
                   "Super D1: ASC Police stay top despite defeat to Nouakchott King’s"),
        "excerpt": L("Malgré sa première défaite de la saison face à Nouakchott King’s (0-1), l’ASC Police reste en tête avec 17 points, à égalité avec l’AS Pompier.",
                     "رغم خسارته الأولى هذا الموسم أمام نواكشوط كينغز (0-1)، يبقى نادي الشرطة في الصدارة برصيد 17 نقطة متساويا مع نادي الإطفاء.",
                     "Despite their first defeat of the season against Nouakchott King’s (0-1), ASC Police remain top on 17 points, level with AS Pompier."),
        "body": L("La huitième journée du championnat national de Super D1, saison 2026-2027, a redistribué certaines cartes sans changement en tête. Malgré sa première défaite de la saison face à Nouakchott King’s (0-1), l’ASC Police conserve la première place avec 17 points (+8), à égalité avec l’AS Pompier (+7), victorieuse de l’ASC Gendrim (1-0).\n\nLe FC Nzidane Atar complète le podium avec 13 points malgré sa lourde défaite (0-5) face à l’ASC SNIM. Deux rencontres de cette journée, AS Douanes-FC Tevragh Zeina et FC Nouadhibou-AS Kedia de Zouérate, ont été reportées.",
                  "أعادت الجولة الثامنة من الدوري الممتاز لموسم 2026-2027 ترتيب بعض الأوراق دون تغيير في الصدارة. فرغم خسارته الأولى أمام نواكشوط كينغز (0-1)، حافظ نادي الشرطة على المركز الأول برصيد 17 نقطة (+8)، متساويا مع نادي الإطفاء (+7) الذي فاز على نادي جندريم (1-0).\n\nويكمل نادي نزيدان أطار منصة الترتيب برصيد 13 نقطة رغم خسارته الثقيلة (0-5) أمام نادي اسنيم. وتأجلت مباراتان من هذه الجولة.",
                  "Matchday eight of the 2026-2027 Super D1 shuffled the table without changing the leader. Despite their first defeat of the season against Nouakchott King’s (0-1), ASC Police stay top on 17 points (+8), level with AS Pompier (+7), who beat ASC Gendrim (1-0).\n\nFC Nzidane Atar complete the podium on 13 points despite a heavy 0-5 defeat to ASC SNIM. Two fixtures, AS Douanes-FC Tevragh Zeina and FC Nouadhibou-AS Kedia de Zouérate, were postponed."),
        "category": CAT_D1, "image": "/img/n-superd1.jpg", "date": "2026-12-06", "featured": True,
    },
    {
        "title": L("CAN Beach Soccer : Cheikh Belkheir sacré meilleur buteur avec 13 réalisations",
                   "كأس أمم إفريقيا للكرة الشاطئية: الشيخ بلخير هدافا للبطولة بـ13 هدفا",
                   "Beach Soccer AFCON: Cheikh Belkheir finishes top scorer with 13 goals"),
        "excerpt": L("L’international mauritanien a remporté le Soulier d’or de la CAN de beach soccer 2026 disputée au Sénégal.",
                     "فاز الدولي الموريتاني بالحذاء الذهبي لكأس أمم إفريقيا للكرة الشاطئية 2026 التي أقيمت في السنغال.",
                     "The Mauritanian international won the Golden Boot at the 2026 Beach Soccer AFCON in Senegal."),
        "body": L("L’international mauritanien de beach soccer, Cheikh Belkheir, a remporté le Soulier d’or de la Coupe d’Afrique des nations de beach soccer 2026, disputée au Sénégal. Avec 13 buts inscrits, il termine en tête du classement des buteurs de la compétition, malgré l’élimination des Mourabitounes en phase de groupes.",
                  "فاز الدولي الموريتاني في الكرة الشاطئية الشيخ بلخير بالحذاء الذهبي لكأس أمم إفريقيا للكرة الشاطئية 2026 في السنغال. وبتسجيله 13 هدفا، تصدر ترتيب هدافي البطولة رغم إقصاء المرابطون من دور المجموعات.",
                  "Mauritanian beach soccer international Cheikh Belkheir won the Golden Boot at the 2026 Beach Soccer Africa Cup of Nations in Senegal. With 13 goals he topped the scoring chart, despite the Mourabitounes’ group-stage exit."),
        "category": CAT_BEACH, "image": "/img/n-belkheir.jpg", "date": "2026-12-07", "featured": True,
    },
    {
        "title": L("Ligue des champions CAF : l’Espérance de Tunis s’impose 3-1 face au FC Nouadhibou",
                   "دوري أبطال إفريقيا: الترجي التونسي يفوز على نادي نواذيبو 3-1",
                   "CAF Champions League: Espérance de Tunis beat FC Nouadhibou 3-1"),
        "excerpt": L("L’Espérance de Tunis s’est imposée 3-1 face au FC Nouadhibou, au stade olympique de Nouakchott.",
                     "فاز الترجي التونسي على نادي نواذيبو 3-1 في الملعب الأولمبي بنواكشوط.",
                     "Espérance de Tunis beat FC Nouadhibou 3-1 at Nouakchott Olympic Stadium."),
        "body": L("L’Espérance sportive de Tunis a battu le FC Nouadhibou (3-1), dimanche 6 décembre, au stade olympique de Nouakchott, lors de la deuxième journée de la phase de groupes de la Ligue des champions de la CAF. Les Tunisiens ont rapidement pris les commandes grâce à Jesus Castillo, auteur de l’ouverture du score.",
                  "فاز الترجي الرياضي التونسي على نادي نواذيبو (3-1) يوم الأحد 6 ديسمبر بالملعب الأولمبي في نواكشوط، ضمن الجولة الثانية من دور المجموعات لدوري أبطال إفريقيا. وافتتح خيسوس كاستيو التسجيل للفريق التونسي مبكرا.",
                  "Espérance Sportive de Tunis beat FC Nouadhibou 3-1 on Sunday 6 December at Nouakchott Olympic Stadium, in matchday two of the CAF Champions League group stage. The Tunisians took control early through Jesus Castillo’s opener."),
        "category": CAT_CLUBS, "image": "/img/n-fcn2.jpg", "date": "2026-12-06", "featured": False,
    },
    {
        "title": L("Communiqué : la FFRIM dépose une plainte auprès de la CAF contre le Burkina Faso",
                   "بيان صحفي: الاتحاد الموريتاني يتقدم بشكوى لدى الكاف ضد بوركينا فاسو",
                   "Statement: FFRIM files a complaint with CAF against Burkina Faso"),
        "excerpt": L("La FFRIM a saisi la CAF le 19 novembre au sujet de l’éligibilité d’un joueur burkinabè aligné lors des matchs des 13 et 17 novembre.",
                     "تقدم الاتحاد يوم 19 نوفمبر بشكوى لدى الكاف بشأن أهلية لاعب بوركيني شارك في مباراتي 13 و17 نوفمبر.",
                     "FFRIM referred the matter to CAF on 19 November over the eligibility of a Burkinabé player fielded on 13 and 17 November."),
        "body": L("La Fédération de Football de la République Islamique de Mauritanie informe qu’elle a déposé, le 19 novembre 2026, une plainte officielle auprès des instances compétentes de la Confédération africaine de football (CAF) concernant l’éligibilité d’un joueur de la sélection du Burkina Faso à participer aux deux rencontres entre les deux équipes, les 13 et 17 novembre 2026, dans le cadre des éliminatoires de la Coupe d’Afrique des nations 2027.\n\nLa FFRIM a engagé cette démarche dès l’obtention des informations relatives au joueur concerné, dans le respect des délais et des procédures applicables, et a confié le suivi du dossier à un cabinet d’avocats international.\n\nLa procédure disciplinaire étant en cours, et par respect pour l’indépendance des instances juridictionnelles de la CAF, la Fédération ne commentera pas davantage ce dossier. Elle informera l’opinion publique de son évolution dès la fin des procédures.\n\nNouakchott, le 25 novembre 2026.",
                  "يعلن الاتحاد الموريتاني لكرة القدم أنه تقدم، يوم 19 نوفمبر 2026، بشكوى رسمية إلى الهيئات المختصة في الاتحاد الإفريقي لكرة القدم بشأن أهلية أحد لاعبي منتخب بوركينا فاسو للمشاركة في المباراتين اللتين جمعتا المنتخبين يومي 13 و17 نوفمبر 2026 ضمن تصفيات كأس أمم إفريقيا 2027.\n\nوقد باشر الاتحاد هذه الإجراءات فور تمكنه من المعلومات المتعلقة باللاعب المعني، مع احترام كامل للآجال والإجراءات القانونية، كما كلف مكتب محاماة دوليا بمتابعة القضية.\n\nونظرا إلى أن الإجراءات التأديبية في هذه القضية ما زالت جارية، يكتفي الاتحاد بهذا التوضيح احتراما لاستقلالية الهيئات القضائية للاتحاد الإفريقي، وسيطلع الرأي العام على مستجدات القضية عند انتهاء هذه الإجراءات.\n\nنواكشوط، 25 نوفمبر 2026.",
                  "The Football Federation of the Islamic Republic of Mauritania announces that on 19 November 2026 it filed an official complaint with the competent bodies of the Confederation of African Football (CAF) regarding the eligibility of a Burkina Faso player who took part in both matches between the two teams on 13 and 17 November 2026, in the 2027 Africa Cup of Nations qualifiers.\n\nFFRIM took this step as soon as it obtained the relevant information on the player, in compliance with the applicable deadlines and procedures, and has instructed an international law firm to follow the case.\n\nAs the disciplinary procedure is ongoing, and out of respect for the independence of CAF’s judicial bodies, the Federation will make no further comment. It will inform the public of developments once the proceedings are complete.\n\nNouakchott, 25 November 2026."),
        "category": L("Communiqué", "بيان صحفي", "Statement"), "image": "/img/n-plainte.jpg", "date": "2026-11-25", "featured": True,
    },
    {
        "title": L("La FFRIM et le sélectionneur Aritz López Garai se séparent à l’amiable",
                   "الاتحاد الموريتاني والمدرب أريتز لوبيز غاراي ينفصلان بالتراضي",
                   "FFRIM and head coach Aritz López Garai part ways by mutual consent"),
        "excerpt": L("Le Conseil de la FFRIM a acté la fin de la collaboration et ouvert un appel à candidatures jusqu’au 10 décembre 2026.",
                     "أقر مجلس الاتحاد إنهاء التعاون وفتح باب الترشح لمنصب المدرب حتى 10 ديسمبر 2026.",
                     "The FFRIM Council ended the collaboration and opened applications until 10 December 2026."),
        "body": L("La FFRIM a annoncé, le mercredi 25 novembre 2026, avoir conclu un accord à l’amiable avec le sélectionneur de l’équipe nationale A, l’Espagnol Aritz López Garai, ainsi qu’avec son staff technique, à l’issue d’une réunion extraordinaire du Conseil de la fédération.\n\nLa fédération remercie le staff sortant pour les efforts consentis au service des Mourabitounes. Un appel à candidatures pour le poste de sélectionneur est ouvert : les dossiers sont à adresser à candidatures@ffrim.org jusqu’au 10 décembre 2026.",
                  "أعلن الاتحاد الموريتاني لكرة القدم يوم الأربعاء 25 نوفمبر 2026 توصله إلى اتفاق بالتراضي مع مدرب المنتخب الأول الإسباني أريتز لوبيز غاراي وطاقمه الفني، إثر اجتماع استثنائي لمجلس الاتحاد.\n\nويشكر الاتحاد الطاقم المغادر على جهوده في خدمة المرابطون. وقد فُتح باب الترشح لمنصب المدرب، وترسل الملفات إلى candidatures@ffrim.org حتى 10 ديسمبر 2026.",
                  "On Wednesday 25 November 2026, FFRIM announced a mutual agreement with national team head coach Aritz López Garai of Spain and his staff, following an extraordinary meeting of the federation Council.\n\nThe federation thanks the outgoing staff for their work with the Mourabitounes. Applications for the head coach role are open: send files to candidatures@ffrim.org until 10 December 2026."),
        "category": CAT_FFRIM, "image": "/img/n-garai.jpg", "date": "2026-11-25", "featured": True,
    },
    {
        "title": L("Éliminatoires CAN 2027 : la Mauritanie s’incline 1-3 face au Burkina Faso à Nouakchott",
                   "تصفيات كأس أمم إفريقيا 2027: موريتانيا تخسر 1-3 أمام بوركينا فاسو في نواكشوط",
                   "AFCON 2027 qualifiers: Mauritania lose 1-3 to Burkina Faso in Nouakchott"),
        "excerpt": L("Au Stade olympique, Mohamed Ali Diadié a réduit l’écart (75e) mais le Burkina Faso s’impose et se qualifie avec le Bénin.",
                     "في الملعب الأولمبي، قلص محمد علي دياديي الفارق (75) لكن بوركينا فاسو فازت وتأهلت رفقة بنين.",
                     "At the Olympic Stadium, Mohamed Ali Diadié pulled one back (75’) but Burkina Faso won and qualified with Benin."),
        "body": L("La sélection nationale s’est inclinée 3-1 face au Burkina Faso, le mardi 17 novembre 2026 au Stade olympique de Nouakchott, lors de la 4e journée des éliminatoires de la CAN 2027. Aboubacar Camara (12e) et Lassina Traoré (27e) ont donné l’avantage aux Étalons avant que Mohamed Ali Diadié ne réduise l’écart (75e). Elohim Kaboré a scellé le score (89e).\n\nLe Burkina Faso et le Bénin (10 points) sont qualifiés. Les Mourabitounes (3 points) clôtureront leur campagne en mars 2027 face à la Centrafrique et au Bénin.",
                  "خسر المنتخب الوطني أمام بوركينا فاسو 3-1 يوم الثلاثاء 17 نوفمبر 2026 في الملعب الأولمبي بنواكشوط، ضمن الجولة الرابعة من تصفيات كأس أمم إفريقيا 2027. سجل أبوبكر كامارا (12) ولاسينا تراوري (27) قبل أن يقلص محمد علي دياديي الفارق (75)، ثم أضاف إيلوهيم كابوري الهدف الثالث (89).\n\nتأهلت بوركينا فاسو وبنين (10 نقاط)، فيما يختتم المرابطون (3 نقاط) مشوارهم في مارس 2027 أمام إفريقيا الوسطى وبنين.",
                  "The national team lost 3-1 to Burkina Faso on Tuesday 17 November 2026 at Nouakchott Olympic Stadium, matchday four of the AFCON 2027 qualifiers. Aboubacar Camara (12’) and Lassina Traoré (27’) scored before Mohamed Ali Diadié pulled one back (75’); Elohim Kaboré sealed it (89’).\n\nBurkina Faso and Benin (10 points) have qualified. The Mourabitounes (3 points) finish their campaign in March 2027 against the Central African Republic and Benin."),
        "category": CAT_SEL, "image": "/img/n-selection.jpg", "date": "2026-11-17", "featured": False,
    },
    {
        "title": L("Éliminatoires CAN 2027 : victoire 3-1 des Mourabitounes face à la Centrafrique",
                   "تصفيات كأس أمم إفريقيا 2027: فوز المرابطون على إفريقيا الوسطى 3-1",
                   "AFCON 2027 qualifiers: Mourabitounes beat Central African Republic 3-1"),
        "excerpt": L("Koïta (sp), Camara et Diallo ont offert la victoire aux Mourabitounes au Stade Larbi Zaouli de Casablanca.",
                     "منح كويتا (ركلة جزاء) وكامارا وديالو الفوز للمرابطون في ملعب العربي الزاولي بالدار البيضاء.",
                     "Koïta (pen), Camara and Diallo gave the Mourabitounes the win at Stade Larbi Zaouli, Casablanca."),
        "body": L("Pour la première journée des éliminatoires de la CAN 2027, le 24 septembre 2026 au Stade Larbi Zaouli de Casablanca, la Mauritanie a battu la République centrafricaine 3-1 grâce à Aboubakary Koïta (32e, sp), Dawda Camara (69e) et Mamadou Diallo (89e).",
                  "في الجولة الأولى من تصفيات كأس أمم إفريقيا 2027، يوم 24 سبتمبر 2026 بملعب العربي الزاولي في الدار البيضاء، فازت موريتانيا على جمهورية إفريقيا الوسطى 3-1 بأهداف أبوبكري كويتا (32، ركلة جزاء) وداودا كامارا (69) وممادو ديالو (89).",
                  "On matchday one of the AFCON 2027 qualifiers, 24 September 2026 at Stade Larbi Zaouli in Casablanca, Mauritania beat the Central African Republic 3-1 thanks to Aboubakary Koïta (32’, pen), Dawda Camara (69’) and Mamadou Diallo (89’)."),
        "category": CAT_SEL, "image": "/img/n-team1.jpg", "date": "2026-09-24", "featured": False,
    },
    {
        "title": L("Éliminatoires de la CAN 2027 : 27 Mourabitounes convoqués pour affronter la Centrafrique et le Bénin",
                   "تصفيات كأس أمم إفريقيا 2027: استدعاء 27 لاعبا من المرابطون لمواجهة إفريقيا الوسطى وبنين",
                   "AFCON 2027 qualifiers: 27 Mourabitounes called up to face Central African Republic and Benin"),
        "excerpt": L("Le sélectionneur national, Aritz López Garai, a dévoilé ce mercredi 16 septembre 2026, lors d’une conférence de presse, la liste des 27 joueurs convoqués.",
                     "كشف المدرب الوطني أريتز لوبيز غاراي يوم الأربعاء 16 سبتمبر 2026، خلال مؤتمر صحفي، عن قائمة 27 لاعبا.",
                     "Head coach Aritz López Garai unveiled the 27-man squad at a press conference on Wednesday 16 September 2026."),
        "body": L("Le sélectionneur national, Aritz López Garai, a dévoilé ce mercredi 16 septembre 2026, lors d’une conférence de presse, la liste des 27 Mourabitounes convoqués pour affronter la République centrafricaine et le Bénin, dans le cadre des éliminatoires de la Coupe d’Afrique des Nations 2027.",
                  "كشف المدرب الوطني أريتز لوبيز غاراي يوم الأربعاء 16 سبتمبر 2026، خلال مؤتمر صحفي، عن قائمة 27 لاعبا من المرابطون لمواجهة جمهورية إفريقيا الوسطى وبنين، في إطار تصفيات كأس أمم إفريقيا 2027.",
                  "Head coach Aritz López Garai unveiled on Wednesday 16 September 2026, at a press conference, the list of 27 Mourabitounes called up to face the Central African Republic and Benin in the 2027 Africa Cup of Nations qualifiers."),
        "category": CAT_SEL, "image": "/img/a266.jpg", "date": "2026-09-16", "featured": False,
    },
    {
        "title": L("Mauritanie-RCA : Ouverture du processus d’accréditation !",
                   "موريتانيا - إفريقيا الوسطى: فتح باب الاعتماد الإعلامي",
                   "Mauritania vs CAR: media accreditation now open!"),
        "excerpt": L("La FFRIM a le plaisir d’informer les médias de l’ouverture du processus d’accréditation pour le match des Mourabitounes contre la République centrafricaine.",
                     "يسر الاتحاد الموريتاني لكرة القدم إبلاغ وسائل الإعلام بفتح باب الاعتماد لمباراة المرابطون ضد جمهورية إفريقيا الوسطى.",
                     "FFRIM is pleased to inform the media that accreditation is open for the Mourabitounes’ match against the Central African Republic."),
        "body": L("La FFRIM a le plaisir d’informer les médias de l’ouverture du processus d’accréditation pour le match des Mourabitounes contre la République centrafricaine, comptant pour la première journée des éliminatoires de la CAN 2027.",
                  "يسر الاتحاد الموريتاني لكرة القدم إبلاغ وسائل الإعلام بفتح باب الاعتماد لمباراة المرابطون ضد جمهورية إفريقيا الوسطى، برسم الجولة الأولى من تصفيات كأس أمم إفريقيا 2027.",
                  "FFRIM is pleased to inform the media that accreditation is open for the Mourabitounes’ match against the Central African Republic, matchday one of the AFCON 2027 qualifiers."),
        "category": CAT_FFRIM, "image": "/img/a265.jpg", "date": "2026-09-15", "featured": False,
    },
    {
        "title": L("L’ASAC Concorde et la Nouakchott Academy sacrées championnes nationales U15 et U17",
                   "أساك كونكورد وأكاديمية نواكشوط تتوجان بطلتين وطنيتين لفئتي أقل من 15 و17 سنة",
                   "ASAC Concorde and Nouakchott Academy crowned U15 and U17 national champions"),
        "excerpt": L("Les finales des Championnats nationaux U15 et U17 se sont disputées le dimanche 23 août au stade Cheikha Boïdiya.",
                     "أقيمت نهائيات البطولات الوطنية لأقل من 15 و17 سنة يوم الأحد 23 أغسطس بملعب الشيخة ولد بيديه.",
                     "The U15 and U17 national championship finals were played on Sunday 23 August at Cheikha Boïdiya stadium."),
        "body": L("Les finales des Championnats nationaux U15 et U17 se sont disputées le dimanche 23 août au stade Cheikha Boïdiya, marquant l’aboutissement de la saison des jeunes catégories.",
                  "أقيمت نهائيات البطولات الوطنية لأقل من 15 و17 سنة يوم الأحد 23 أغسطس بملعب الشيخة ولد بيديه، لتتوج موسم الفئات السنية.",
                  "The U15 and U17 national championship finals were played on Sunday 23 August at Cheikha Boïdiya stadium, crowning the youth season."),
        "category": CAT_JEUNES, "image": "/img/a247.jpg", "date": "2026-08-24", "featured": False,
    },
    {
        "title": L("Communiqué relatif au lieu de la rencontre Mauritanie – République centrafricaine",
                   "بلاغ بخصوص مكان مباراة موريتانيا - جمهورية إفريقيا الوسطى",
                   "Statement on the venue of Mauritania vs Central African Republic"),
        "excerpt": L("Le Stade Larbi Zaouli de Casablanca a été retenu pour accueillir la rencontre prévue le 24 septembre 2026.",
                     "تم اختيار ملعب العربي الزاولي بالدار البيضاء لاحتضان المباراة المقررة يوم 24 سبتمبر 2026.",
                     "Stade Larbi Zaouli in Casablanca has been selected to host the match scheduled for 24 September 2026."),
        "body": L("La Fédération Mauritanienne de Football informe que le Stade Larbi Zaouli de Casablanca a été retenu pour accueillir la rencontre entre la Mauritanie et la République centrafricaine, prévue le 24 septembre 2026, pour le compte de la première journée des éliminatoires de la Coupe d’Afrique des Nations 2027.",
                  "يعلن الاتحاد الموريتاني لكرة القدم أنه تم اختيار ملعب العربي الزاولي بالدار البيضاء لاحتضان المباراة بين موريتانيا وجمهورية إفريقيا الوسطى، المقررة يوم 24 سبتمبر 2026، برسم الجولة الأولى من تصفيات كأس أمم إفريقيا 2027.",
                  "The Mauritanian Football Federation announces that Stade Larbi Zaouli in Casablanca has been selected to host Mauritania vs the Central African Republic on 24 September 2026, matchday one of the 2027 Africa Cup of Nations qualifiers."),
        "category": CAT_FFRIM, "image": "/img/a246.jpg", "date": "2026-08-22", "featured": False,
    },
    {
        "title": L("Clôture du cours FIFA/MA destiné aux arbitres Jeunes Talents",
                   "اختتام دورة FIFA/MA لفائدة الحكام الشباب الموهوبين",
                   "FIFA/MA course for Young Talent referees concludes"),
        "excerpt": L("Le cours s’est achevé le vendredi 21 août au siège de la FFRIM à Nouakchott, après cinq jours de formation.",
                     "اختتمت الدورة يوم الجمعة 21 أغسطس بمقر الاتحاد في نواكشوط بعد خمسة أيام من التكوين.",
                     "The course ended on Friday 21 August at FFRIM headquarters in Nouakchott after five days of training."),
        "body": L("Le cours FIFA/MA consacré aux arbitres Jeunes Talents s’est achevé le vendredi 21 août au siège de la Fédération Mauritanienne de Football à Nouakchott, après cinq jours de formation.",
                  "اختتمت دورة FIFA/MA المخصصة للحكام الشباب الموهوبين يوم الجمعة 21 أغسطس بمقر الاتحاد الموريتاني لكرة القدم في نواكشوط، بعد خمسة أيام من التكوين.",
                  "The FIFA/MA course for Young Talent referees ended on Friday 21 August at the Mauritanian Football Federation headquarters in Nouakchott, after five days of training."),
        "category": CAT_ARB, "image": "/img/a249.jpg", "date": "2026-08-21", "featured": False,
    },
    {
        "title": L("Le président de la Fédération Malienne de Football en visite à la FFRIM",
                   "رئيس الاتحاد المالي لكرة القدم في زيارة للاتحاد الموريتاني",
                   "Malian Football Federation president visits FFRIM"),
        "excerpt": L("M. Ahmed Yahya a reçu au siège de la FFRIM le président de la FEMAFOOT, M. Mahazou dit « Baba » Cisset.",
                     "استقبل السيد أحمد يحيى بمقر الاتحاد رئيس الاتحاد المالي السيد ماهازو المعروف بـ«بابا» سيسي.",
                     "Mr. Ahmed Yahya welcomed FEMAFOOT president Mr. Mahazou “Baba” Cisset at FFRIM headquarters."),
        "body": L("Le président de la Fédération Mauritanienne de Football, M. Ahmed Yahya, a reçu au siège de la FFRIM à Nouakchott le président de la Fédération Malienne de Football (FEMAFOOT), M. Mahazou dit « Baba » Cisset, accompagné de M. Fanyeri Diarra, membre du Comité exécutif de la FEMAFOOT.",
                  "استقبل رئيس الاتحاد الموريتاني لكرة القدم السيد أحمد يحيى بمقر الاتحاد في نواكشوط رئيس الاتحاد المالي لكرة القدم السيد ماهازو المعروف بـ«بابا» سيسي، مرفوقا بالسيد فانييري ديارا عضو اللجنة التنفيذية للاتحاد المالي.",
                  "FFRIM President Mr. Ahmed Yahya welcomed at the Nouakchott headquarters the president of the Malian Football Federation (FEMAFOOT), Mr. Mahazou “Baba” Cisset, accompanied by Mr. Fanyeri Diarra, member of the FEMAFOOT Executive Committee."),
        "category": CAT_FFRIM, "image": "/img/a250.jpg", "date": "2026-08-21", "featured": False,
    },
]

MAU = "/img/t-mau.png"
BFA, BEN, CTA = "/img/t-bfa.png", "/img/t-ben.png", "/img/t-caf.png"
Q = "Q CAN 2027"
MATCHES = [
    {"home": "Centrafrique", "away": "Mauritanie", "home_logo": CTA, "away_logo": MAU, "date": "2027-03-24", "competition": Q, "status": "upcoming"},
    {"home": "Mauritanie", "away": "Bénin", "home_logo": MAU, "away_logo": BEN, "date": "2027-03-28", "competition": Q, "status": "upcoming"},
    {"home": "Mauritanie", "away": "Burkina Faso", "home_logo": MAU, "away_logo": BFA, "home_score": 1, "away_score": 3, "date": "2026-11-17", "competition": Q, "venue": "Stade olympique, Nouakchott", "status": "finished"},
    {"home": "Burkina Faso", "away": "Mauritanie", "home_logo": BFA, "away_logo": MAU, "home_score": 1, "away_score": 0, "date": "2026-11-13", "competition": Q, "venue": "Stade du 4-Août, Ouagadougou", "status": "finished"},
    {"home": "Bénin", "away": "Mauritanie", "home_logo": BEN, "away_logo": MAU, "home_score": 2, "away_score": 1, "date": "2026-09-29", "competition": Q, "venue": "Stade Alassane Ouattara, Abidjan", "status": "finished"},
    {"home": "Mauritanie", "away": "Centrafrique", "home_logo": MAU, "away_logo": CTA, "home_score": 3, "away_score": 1, "date": "2026-09-24", "competition": Q, "venue": "Stade Larbi Zaouli, Casablanca", "status": "finished"},
    {"home": "Mauritanie", "away": "Niger", "home_logo": MAU, "away_logo": "/img/t-ner.png", "home_score": 1, "away_score": 0, "date": "2026-06-08", "competition": "Match amical", "venue": "Stade Père Jégo, Casablanca", "status": "finished"},
    {"home": "Angola", "away": "Mauritanie", "home_logo": "/img/t-ang.png", "away_logo": MAU, "home_score": 1, "away_score": 1, "date": "2026-06-05", "competition": "Match amical", "venue": "Stade Larbi Zaouli, Casablanca", "status": "finished"},
    {"home": "Argentine", "away": "Mauritanie", "home_logo": "/img/t-arg.png", "away_logo": MAU, "home_score": 2, "away_score": 1, "date": "2026-03-27", "competition": "Match amical", "venue": "La Bombonera, Buenos Aires", "status": "finished"},
]


def row(team, logo, pts, played=None, diff=None):
    return {"team": team, "logo": logo, "pts": pts, "played": played, "diff": diff}


GENDRIM = "https://customer-assets-jt897jd0.emergentagent.net/job_foot-mauritanie--61p6p3ko/artifacts/24241c62592a5016_IMG_9975.JPG"

STANDINGS = [
    {"key": "superd1", "order": 1, "name": "Super D1 2026-27", "logo": "/img/superd1.png", "rows": [
        row("ASC Police", "/img/t-police.png", 17, None, 8), row("AS Pompier", "/img/t-pompiers.png", 17, None, 7),
        row("FC Nzidane Atar", "/img/t-nzidane.png", 13), row("ASC Gendrim", GENDRIM, 11), row("Nouakchott King’s", "/img/t-kings.png", 10),
        row("AS Douanes", "/img/t-douanes.png", 9), row("FC Nouadhibou", "/img/t-nouadhibou.png", 9), row("Chemal FC", "/img/t-chemal.png", 9, 7),
        row("FC Tevragh Zeina", "/img/t-tevragh.png", 8), row("ASC SNIM", "/img/t-snim.png", 6), row("Nouakchott Académie", "/img/t-nktt.png", 6),
        row("Kaédi FC", "/img/t-kaedi.png", 5), row("AS Kedia de Zouérate", "/img/t-kedia.png", 5), row("AS Armée", "/img/t-armee.png", 3, 8)]},
    {"key": "can2027", "order": 2, "name": "Q CAN 2027 · Groupe F", "logo": "/img/can2027.png", "rows": [
        row("Bénin", BEN, 10, 4, 5), row("Burkina Faso", BFA, 10, 4, 4), row("Mauritanie", MAU, 3, 4, -2), row("Centrafrique", CTA, 0, 4, -7)]},
]

PRESIDENT = {
    "name": L("M. Ahmed Yahya", "السيد أحمد يحيى", "Mr. Ahmed Yahya"),
    "role": L("Président de la Fédération de Football de la Mauritanie", "رئيس الاتحاد الموريتاني لكرة القدم", "President of the Mauritanian Football Federation"),
    "message": L("Chers amis du football mauritanien,\n\nBienvenue sur le nouveau site officiel de la Fédération de Football de la République Islamique de Mauritanie. Ce portail est le vôtre : il vous permettra de suivre au plus près l’actualité des Mourabitounes, de nos sélections de jeunes, du football féminin, de la Super D1 et de toutes nos compétitions nationales.\n\nNotre ambition reste intacte : bâtir un football mauritanien moderne, structuré et compétitif, qui s’appuie sur la formation de nos jeunes talents, le développement de nos clubs, de nos entraîneurs et de nos arbitres. Les résultats se construisent dans la durée, avec rigueur, travail et unité.\n\nJe remercie nos supporters pour leur fidélité, nos partenaires pour leur confiance, et tous les acteurs du football qui, chaque jour, font vivre notre passion commune. Ensemble, derrière nos couleurs, nous continuerons d’écrire l’histoire du football mauritanien.",
                 "أصدقاء كرة القدم الموريتانية الأعزاء،\n\nمرحبا بكم في الموقع الرسمي الجديد للاتحاد الموريتاني لكرة القدم. هذه البوابة بوابتكم، ستمكنكم من متابعة أخبار المرابطون ومنتخبات الفئات السنية وكرة القدم النسوية والدوري الممتاز وجميع مسابقاتنا الوطنية عن قرب.\n\nيبقى طموحنا ثابتا: بناء كرة قدم موريتانية حديثة ومنظمة وتنافسية، ترتكز على تكوين المواهب الشابة وتطوير أنديتنا ومدربينا وحكامنا. فالنتائج تبنى على المدى الطويل بالصرامة والعمل والوحدة.\n\nأشكر جماهيرنا على وفائها، وشركاءنا على ثقتهم، وكل الفاعلين الذين يحيون شغفنا المشترك كل يوم. معا، خلف ألواننا، سنواصل كتابة تاريخ كرة القدم الموريتانية.",
                 "Dear friends of Mauritanian football,\n\nWelcome to the new official website of the Football Federation of the Islamic Republic of Mauritania. This portal is yours: follow the Mourabitounes, our youth national teams, women’s football, the Super D1 and all our national competitions up close.\n\nOur ambition is unchanged: to build modern, well-structured and competitive Mauritanian football, grounded in developing young talent and strengthening our clubs, coaches and referees. Results are built over time, through rigour, hard work and unity.\n\nI thank our supporters for their loyalty, our partners for their trust, and everyone who brings our shared passion to life every day. Together, behind our colours, we will keep writing the story of Mauritanian football."),
    "photo": "https://customer-assets-jt897jd0.emergentagent.net/job_foot-mauritanie--61p6p3ko/artifacts/f17ceecd1ff7d10d_PHOTO-2026-12-07-23-14-40.jpg",
}
