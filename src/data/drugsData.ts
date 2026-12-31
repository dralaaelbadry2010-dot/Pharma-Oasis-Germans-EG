import { Drug, DrugInteraction } from '../types';

export const INITIAL_DRUGS: Drug[] = [
  {
    id: 'semaglutide',
    genericName: 'Semaglutide',
    genericNameAr: 'سيماجلوتايد',
    brandNames: ['Ozempic', 'Wegovy', 'Rybelsus', 'أوزمبيك', 'ويجوفي', 'ريبيلسوس'],
    drugClass: 'GLP-1 Receptor Agonist',
    drugClassAr: 'محفز مستقبلات GLP-1',
    category: 'Rx',
    route: ['Subcutaneous (أسبوعياً)', 'Oral (يومياً)'],
    isFeaturedToday: true,
    dateFeatured: '2026-08-24',
    targetSpecialties: ['internal_medicine', 'cardiology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'حماية قلبية كلوية مثبتة وخفض السكر التراكمي HbA1c',
      'تأخير إفراغ المعدة (يتطلب الصيام الحذر قبل التخدير والعمليات)',
      'بدء الجرعة تدريجياً لتجنب الغثيان والاضطرابات الهضمية'
    ],
    indications: [
      {
        indication: 'Type 2 Diabetes Mellitus',
        indicationAr: 'السكري من النوع الثاني',
        adultDose: '0.25 mg SC once weekly for 4 weeks, then increase to 0.5 mg once weekly. Max: 2 mg weekly.',
        adultDoseAr: '0.25 مجم تحت الجلد أسبوعياً لمدة 4 أسابيع، ثم ترفع إلى 0.5 مجم أسبوعياً. الحد الأقصى: 2 مجم أسبوعياً.',
        route: 'Subcutaneous'
      },
      {
        indication: 'Chronic Weight Management (Wegovy)',
        indicationAr: 'إدارة الوزن الزائد والسمنة',
        adultDose: 'Initiate at 0.25 mg SC weekly; escalate monthly (0.25 -> 0.5 -> 1.0 -> 1.7 -> 2.4 mg) maintenance.',
        adultDoseAr: 'البدء بـ 0.25 مجم أسبوعياً ثم التدرج شهرياً (0.25 ← 0.5 ← 1.0 ← 1.7 ← 2.4 مجم) كجرعة مداومة.',
        route: 'Subcutaneous'
      },
      {
        indication: 'Cardiovascular Risk Reduction',
        indicationAr: 'تقليل مخاطر الحوادث القلبية الوعائية الكبرى',
        adultDose: '0.5 mg to 1.0 mg SC once weekly.',
        adultDoseAr: '0.5 إلى 1.0 مجم حقن تحت الجلد مرة واحدة أسبوعياً.',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة في القصور الكلوي الخفيف أو المتوسط.',
      crcl10to50: 'يستخدم بحذر؛ مراقبة وظائف الكلى عند وجود جفاف شديد أو قيء مستمر.',
      crclBelow10: 'بيانات محدودة، يوصى بالمراقبة السريرية الحثيثة لسوائل الجسم.',
      hemodialysis: 'لا يلزم تعديل الجرعة، لكن يراقب تحمّل الجهاز الهضمي والترطيب.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي، لكن يوصى بالمراقبة العامة.',
    contraindications: [
      'تاريخ شخصي أو عائلي لسرطان الغدة الدرقية النخاعي (MTC)',
      'متلازمة الأورام الغدية الصماوية المتعددة النوع 2 (MEN 2)',
      'فرط الحساسية المعروف لسيماجلوتايد أو مكوناته',
      'تاريخ سابق للإصابة بالتهاب البنكرياس الحاد الناجم عن محفزات GLP-1'
    ],
    blackBoxWarning: 'Risk of Thyroid C-Cell Tumors (Medullary Thyroid Carcinoma in rodent studies).',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: خطر أورام الخلايا C الدرقية (سرطان الغدة الدرقية النخاعي) الملاحظ في الدراسات الحيوانية.',
    mechanismOfAction: 'Selective GLP-1 receptor agonist that increases insulin secretion in a glucose-dependent manner, suppresses glucagon secretion, and slows gastric emptying.',
    mechanismOfActionAr: 'محفز انتقائي لمستقبلات GLP-1 يزيد من إفراز الإنسولين المعتمد على مستوى الجلوكوز، ويثبط إفراز الجلوكاجون، ويبطئ إفراغ المعدة مما يعزز الشبع.',
    halfLife: '~ 1 week (~ 168 hours)',
    monitoringParameters: [
      'مستوى السكر التراكمي (HbA1c) ومراقبة سكر الدم',
      'أعراض التهاب البنكرياس الحاد (ألم بطني حاد ينتشر إلى الظهر)',
      'وظائف الكلى (Creatinine, BUN) في حال حدوث قيء أو إسهال مستمر',
      'فحص الغدة الدرقية لأي كتل أو بحة بالصوت غير مبررة'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'الأقراص الفموية (Rybelsus): يجب تناولها صباحاً على معدة فارغة تماماً مع رشفة ماء لا تزيد عن 120 مل والانتظار 30 دقيقة قبل أي طعام أو دواء آخر.',
      'تجنب الوجبات الدسمة جداً لتقليل حدة الغثيان والشعور بالامتلاء.'
    ],
    pearls: [
      'تنبيه تخديري وتمريضي هام: أحدث توصيات جمعية التخدير (ASA) تنصح بإيقاف الحقن الأسبوعي قبل أسبوع من العمليات الجراحية المجدولة لتفادي ركود محتويات المعدة وخطر الاستنشاق الرئوي (Aspiration).',
      'إذا نسي المريض الجرعة الأسبوعية، يمكن أخذها خلال 5 أيام من الموعد الأصلي، وإذا تجاوزت 5 أيام يتخطى الجرعة ويستمر في الموعد القادم.',
      'لا يسبب هبوط السكر (Hypoglycemia) بمفرده، لكن ترتفع الخطورة إذا تزامن مع السلفونيل يوريا أو الإنسولين.'
    ]
  },
  {
    id: 'sacubitril_valsartan',
    genericName: 'Sacubitril / Valsartan',
    genericNameAr: 'ساكوبيتريل / فالسارتان',
    brandNames: ['Entresto', 'إنترستو'],
    drugClass: 'Angiotensin Receptor-Neprilysin Inhibitor (ARNI)',
    drugClassAr: 'مثبط النبريلايسين ومستقبلات الأنجيوتنسين (ARNI)',
    category: 'Rx',
    route: ['Oral Tablets (مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-23',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy', 'icu_emergency'],
    keyHighlights: [
      'حجر زاوية في علاج قصور القلب ذي الكسر القذفي المنخفض (HFrEF)',
      'فترة غسيل إجبارية 36 ساعة (Washout Period) بعد التوقف عن مثبطات ACEi',
      'مراقبة ضغط الدم، البوتاسيوم المصل، ووظائف الكلى بشكل دوري'
    ],
    indications: [
      {
        indication: 'Heart Failure with Reduced Ejection Fraction (HFrEF - NYHA II-IV)',
        indicationAr: 'قصور القلب مع انخفاض الكسر القذفي (HFrEF)',
        adultDose: 'Start: 49/51 mg BID. Target: Double every 2-4 weeks to 97/103 mg BID as tolerated.',
        adultDoseAr: 'البدء بـ 49/51 مجم مرتين يومياً. الجرعة المستهدفة: مضاعفة الجرعة كل 2-4 أسابيع للوصول إلى 97/103 مجم مرتين يومياً حسب التحمل.',
        route: 'Oral'
      },
      {
        indication: 'Pediatric Heart Failure (>= 1 year old)',
        indicationAr: 'قصور القلب لدى الأطفال (عمر سنة فما فوق)',
        adultDose: 'Weight-based dosing (tablets or oral suspension) twice daily.',
        adultDoseAr: 'جرعة محسوبة حسب الوزن (أقراص أو معلق فموي) مرتين يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة الابتدائية (49/51 مجم مرتين يومياً).',
      crcl10to50: 'إذا كان eGFR < 30 mL/min: البدء بجرعة مخفضة 24/26 مجم مرتين يومياً.',
      crclBelow10: 'البدء بجرعة 24/26 مجم مرتين يومياً مع مراقبة البوتاسيوم واليوريا.',
      hemodialysis: 'لا توجد بيانات كافية؛ يستخدم بحذر شديد مع مراقبة الضغط والشوارد.'
    },
    hepaticAdjustment: 'القصور الكبدي المعتدل (Child-Pugh B): البدء بـ 24/26 مجم مرتين يومياً. ممنوع في القصور الكبدي الشديد (Child-Pugh C).',
    contraindications: [
      'تزامن الاستخدام مع مثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors) أو خلال 36 ساعة من آخر جرعة',
      'تاريخ وذمة وعائية عصبية (Angioedema) مرتبطة بمثبطات ACE أو ARBs',
      'التزامن مع أليسكيرين (Aliskiren) في مرضى السكري',
      'الحمل والإرضاع (سمية جنينية خطيرة)'
    ],
    blackBoxWarning: 'Fetal Toxicity: When pregnancy is detected, discontinue as soon as possible due to oligohydramnios and fetal injury.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: سمية جنينية - أوقف الدواء فور اكتشاف الحمل لتجنب تشوهات الجنين والقصور الكلوي الجنيني.',
    mechanismOfAction: 'Sacubitril inhibits neprilysin, increasing natriuretic peptides. Valsartan blocks AT1 receptors, inhibiting vasoconstriction and aldosterone.',
    mechanismOfActionAr: 'يثبط ساكوبيتريل إنزيم النبريلايسين مما يرفع الببتيدات المدرة للصوديوم، بينما يحجب فالسارتان مستقبلات AT1 لمنع تضيق الأوعية وإفراز الألدوستيرون.',
    halfLife: 'Sacubitril metabolite: ~11.5 hours, Valsartan: ~9.9 hours',
    monitoringParameters: [
      'ضغط الدم الموضعي (مراقبة هبوط الضغط الانتصابي)',
      'البوتاسيوم في الدم (مراقبة فرط بوتاسيوم الدم)',
      'الكرياتينين و eGFR بعد البدء وزيادة الجرعة',
      'ملاحظة حدوث وذمة وعائية بالوجه أو الحلق'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'تجنب بدائل الملح المحتوية على كلوريد البوتاسيوم.',
      'يمكن تناوله مع أو بدون الطعام.'
    ],
    pearls: [
      'قاعدة الـ 36 ساعة الذهبية: لا تبدأ إنترستو أبداً إلا بعد مرور 36 ساعة كاملة من إيقاف أي ACE inhibitor مثل راميبريل أو كابتوبريل لتفادي الوذمة الوعائية القاتلة.',
      'فحص BNP يرتفع صناعياً بسبب تثبيط النبريلايسين؛ لذلك يجب الاعتماد على NT-proBNP لتقييم تحسن قصور القلب بدقة.'
    ]
  },
  {
    id: 'empagliflozin',
    genericName: 'Empagliflozin',
    genericNameAr: 'إمباجليفلوزين',
    brandNames: ['Jardiance', 'جارديانس'],
    drugClass: 'SGLT2 Inhibitor',
    drugClassAr: 'مثبط الناقل المشترك صوديوم-جلوكوز 2 (SGLT2i)',
    category: 'Rx',
    route: ['Oral (صباحاً)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-22',
    targetSpecialties: ['internal_medicine', 'cardiology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'حماية ثلاثية: خفض السكر، حماية عضلة القلب، وإبطاء تدهور القصور الكلوي',
      'زيادة إدرار البول الطفيف والمساعدة في إنقاص الضغط والوزن',
      'خطر الحماض الكيتوني السكري سوي السكر (Euglycemic DKA) عند الجفاف أو الجراحة'
    ],
    indications: [
      {
        indication: 'Type 2 Diabetes Mellitus',
        indicationAr: 'السكري النوع الثاني',
        adultDose: '10 mg once daily in the morning; may increase to 25 mg once daily.',
        adultDoseAr: '10 مجم مرة واحدة صباحاً، يمكن زيادتها إلى 25 مجم يومياً.',
        route: 'Oral'
      },
      {
        indication: 'Heart Failure (HFrEF & HFpEF)',
        indicationAr: 'قصور القلب (بجميع أنواعه مع نقص أو حفظ الكسر القذفي)',
        adultDose: '10 mg orally once daily.',
        adultDoseAr: '10 مجم فموياً مرة واحدة يومياً.',
        route: 'Oral'
      },
      {
        indication: 'Chronic Kidney Disease (CKD)',
        indicationAr: 'مرض الكلى المزمن لإبطاء التدهور الكلوي',
        adultDose: '10 mg orally once daily for eGFR >= 20 mL/min/1.73m2.',
        adultDoseAr: '10 مجم فموياً مرة واحدة يومياً للمرضى ذوي eGFR أعلى من 20 مل/دقيقة.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: '10 مجم إلى 25 مجم يومياً بدون تعديل.',
      crcl10to50: 'إذا كان eGFR 20 إلى 45: يستمر بجرعة 10 مجم يومياً لحماية القلب والكلى (فاعلية خفض السكر تنخفض).',
      crclBelow10: 'لا يُنصح بالبدء إذا كان eGFR < 20 mL/min، لكن يمكن استمراره حتى الدخول في الغسيل الكلوي.',
      hemodialysis: 'مضاد استطباب في الغسيل الكلوي الدائم.'
    },
    hepaticAdjustment: 'لا يتطلب تعديل الجرعة في القصور الكبدي الخفيف أو المتوسط.',
    contraindications: [
      'غسيل الكلى',
      'تاريخ حساسية مفرطة لإمباجليفلوزين',
      'مرضى السكري النوع الأول دون بروتوكول رقابة كيتونات دقيق'
    ],
    mechanismOfAction: 'Inhibits SGLT2 in the proximal renal tubules, reducing glucose and sodium reabsorption, promoting glycosuria and natriuresis.',
    mechanismOfActionAr: 'يثبط الناقل SGLT2 في الأنابيب الكلوية القريبة مما يمنع إعادة امتصاص السكر والصوديوم ويزيد طرحهما في البول، مما يخفف الحمل على القلب والكلى.',
    halfLife: '~ 12.4 hours',
    monitoringParameters: [
      'علامات الحماض الكيتوني (الغثيان والقيء والوهن حتى لو كان السكر < 200)',
      'العدوى البولية والتناسلية الفطرية (مراقبة النظافة الشخصية)',
      'ضغط الدم والترطيب (خطر انخفاض الضغط الحجمي مع المدرات)'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'يؤخذ مع أو بدون طعام، يفضل صباحاً.',
      'شرب كميات وفيرة من الماء على مدار اليوم لتفادي الجفاف.'
    ],
    pearls: [
      'تنبيه إيقاف قبل العمليات: يجب إيقاف الدواء قبل 3 إلى 4 أيام على الأقل من العمليات الجراحية الكبرى لتجنب حدوث الحماض الكيتوني سوي السكر (Euglycemic DKA).',
      'تثقيف المريض حول النظافة الموضعية الجيدة يقلل خطر الفطريات التناسلية بنسبة تفوق 80%.'
    ]
  },
  {
    id: 'paxlovid',
    genericName: 'Nirmatrelvir / Ritonavir',
    genericNameAr: 'نيرماتريلفير / ريتونافير',
    brandNames: ['Paxlovid', 'باكسلوفيد'],
    drugClass: 'Antiviral / SARS-CoV-2 Protease Inhibitor + CYP3A4 Booster',
    drugClassAr: 'مضاد فيروسات مثبط للبروتياز + معزز حيوي مثبط CYP3A4',
    category: 'Rx',
    route: ['Oral Tablets (صباحاً ومساءً لمدة 5 أيام)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-21',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine', 'icu_emergency'],
    keyHighlights: [
      'يجب البدء خلال 5 أيام من ظهور الأعراض لمرضى الخطورة العالية',
      'تفاعلات دوائية هائلة وحرجة بسبب التثبيط القوي لإنزيم كبدي CYP3A4',
      'حزمة كلوية خاصة لـ eGFR 30-60 مل/دقيقة (تخفيض جرعة نيرماتريلفير)'
    ],
    indications: [
      {
        indication: 'Mild-to-moderate COVID-19 in high-risk patients (>= 12 years)',
        indicationAr: 'علاج كورونا الخفيف إلى المتوسط لمرضى عوامل الخطورة',
        adultDose: '300 mg Nirmatrelvir (two 150 mg tabs) + 100 mg Ritonavir (one 100 mg tab) PO BID for 5 days.',
        adultDoseAr: '300 مجم نيرماتريلفير (قرصان 150 مجم) + 100 مجم ريتونافير (قرص 100 مجم) معاً فموياً مرتين يومياً لمدة 5 أيام.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'جرعة اعتيادية كاملة: قرصان نيرماتريلفير + قرص ريتونافير مرتين يومياً.',
      crcl10to50: 'eGFR 30 إلى 60: قرص واحد نيرماتريلفير (150 مجم) + قرص ريتونافير (100 مجم) مرتين يومياً لمدة 5 أيام.',
      crclBelow10: 'eGFR < 30 mL/min: غير موصى به ومضاد استطباب لعدم وجود جرعة آمنة معتمدة.',
      hemodialysis: 'مضاد استطباب.'
    },
    hepaticAdjustment: 'القصور الكبدي الخفيف/المتوسط: لا تعديل. القصور الكبدي الشديد (Child-Pugh C): مضاد استطباب تماماً.',
    contraindications: [
      'التزامن مع أدوية تعتمد بشدة على CYP3A في الاستقلاب (مثل: أميودارون، سيمفاستاتين، ريفامبيسين، كاربامازيبين، نبتة سانت جونز، ميدازولام فموي)',
      'القصور الكلوي أو الكبدي الشديد'
    ],
    blackBoxWarning: 'Significant, potentially life-threatening drug-drug interactions with CYP3A4 substrates.',
    blackBoxWarningAr: 'تحذير شديد: تفاعلات دوائية خطيرة تهدد الحياة مع الأدوية المستقلبة بـ CYP3A4.',
    mechanismOfAction: 'Nirmatrelvir inhibits SARS-CoV-2 main protease (Mpro/3CLpro); Ritonavir acts as a pharmacokinetic enhancer by strongly inhibiting CYP3A4 to boost Nirmatrelvir levels.',
    mechanismOfActionAr: 'يثبط نيرماتريلفير إنزيم البروتياز الرئيسي للفيروس، بينما يعمل ريتونافير كمعزز دوائي يثبط CYP3A4 لمنع تكسر نيرماتريلفير ورفع تركيزه العلاجي.',
    halfLife: 'Nirmatrelvir: ~6 hours, Ritonavir: ~6.1 hours',
    monitoringParameters: [
      'مراجعة شاملة لجميع الأدوية المزمنة والمكملات لمنع التفاعلات القاتلة',
      'وظائف الكلى قبل الصرف لتحديد نوع العبوة (عادية أم كلوية)',
      'الطعم المعدني المر في الفم (Dysgeusia - عرض جانبي شائع ومؤقت)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يمكن تناوله مع أو بدون الطعام.',
      'يجب بلع الأقراص كاملة دون سحق أو مضغ.'
    ],
    pearls: [
      'تعديل الستاتين: عند بدء باكسلوفيد، يجب إيقاف سيمفاستاتين وأتورفاستاتين مؤقتاً خلال فترة العلاج و3 أيام بعدها لتفادي انحلال العضلات المخططة (Rhabdomyolysis).',
      'فاحص التفاعلات الدوائية إلزامي قبل كتابة وصرف هذه الوصفة.'
    ]
  },
  {
    id: 'apixaban',
    genericName: 'Apixaban',
    genericNameAr: 'أبيكسابان',
    brandNames: ['Eliquis', 'إليكويس'],
    drugClass: 'Direct Oral Anticoagulant (DOAC) / Factor Xa Inhibitor',
    drugClassAr: 'مضاد تخثر فموي مباشر / مثبط العامل العاشر المباشر',
    category: 'Rx',
    route: ['Oral (مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-20',
    targetSpecialties: ['cardiology', 'internal_medicine', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'لا يتطلب مراقبة دورية لـ INR مقارنة بالوارفارين',
      'قاعدة المعايير الثلاثية لتخفيض الجرعة في الرجفان الأذيني (العمر، الوزن، الكرياتينين)',
      'مضاد الترياق النوعي متوفر: أنديكسانيل ألفا (Andexanet alfa)'
    ],
    indications: [
      {
        indication: 'Nonvalvular Atrial Fibrillation (Stroke Prevention)',
        indicationAr: 'الرجفان الأذيني غير الصمامي للوقاية من السكتة الدماغية',
        adultDose: '5 mg orally BID; reduce to 2.5 mg BID if patient meets >= 2 criteria: Age >= 80, Weight <= 60 kg, Serum Cr >= 1.5 mg/dL (133 umol/L).',
        adultDoseAr: '5 مجم فموياً مرتين يومياً؛ تخفض إلى 2.5 مجم مرتين يومياً إذا توافر معياران على الأقل: العمر ≥ 80 سنة، الوزن ≤ 60 كجم، كرياتينين المصل ≥ 1.5 مجم/ديسيلتر.',
        route: 'Oral'
      },
      {
        indication: 'DVT / Pulmonary Embolism Treatment',
        indicationAr: 'علاج الجلطة الوريدية العميقة والصمة الرئوية',
        adultDose: '10 mg orally BID for the first 7 days, followed by 5 mg orally BID.',
        adultDoseAr: '10 مجم فموياً مرتين يومياً لأول 7 أيام، ثم 5 مجم مرتين يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: '5 مجم مرتين يومياً (أو 2.5 مجم حسب معايير ABC الثلاثية).',
      crcl10to50: 'تطبق معايير تخفيض الجرعة المعتمدة.',
      crclBelow10: 'في مرضى الغسيل الكلوي: 5 مجم مرتين يومياً (تخفض إلى 2.5 مجم إذا كان العمر >= 80 أو الوزن <= 60 كجم).',
      hemodialysis: 'معتمد من FDA وفق ضوابط الجرعة المذكورة.'
    },
    hepaticAdjustment: 'القصور الكبدي الخفيف (Child-Pugh A): لا تعديل. المعتدل: يستخدم بحذر. الشديد: غير موصى به.',
    contraindications: [
      'النزيف المرضي النشط الحاد',
      'فرط الحساسية لأبيكسابان',
      'صمامات القلب الاصطناعية الميكانيكية'
    ],
    blackBoxWarning: 'Premature discontinuation increases the risk of thrombotic events. Epidural/spinal hematoma risk with neuraxial anesthesia.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: إيقاف الدواء المبكر يزيد خطر الجلطات. خطر ورم دموي نخاعي مع التخدير الشوكي/فوق الجافية.',
    mechanismOfAction: 'Potent, selective, reversible inhibitor of free and clot-bound factor Xa.',
    mechanismOfActionAr: 'مثبط مباشر وانتقائي وعكوس للعامل العاشر النشط (Factor Xa) الحر والمرتبط بالجلطة مما يمنع تكوين الثرومبين.',
    halfLife: '~ 12 hours',
    monitoringParameters: [
      'علامات النزيف الخفي والظاهر (الهيموغلوبين وضغط الدم والبراز الأسود)',
      'وظائف الكلى والوزن سنوياً على الأقل لإعادة تقييم معايير الجرعة'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام.',
      'يمكن سحق القرص وخلطه مع 30 مل ماء أو عصير تفاح للمرضى ذوي أنبوب التغذية.'
    ],
    pearls: [
      'تذكر قاعدة المعايير الثلاثية المشهورة (ABC criteria): Age >= 80, Body weight <= 60kg, Creatinine >= 1.5 mg/dL. إذا توافر 2 منها فقط يتم تخفيض الجرعة إلى 2.5 مجم مرتين يومياً.',
      'التوقف قبل الإجراءات الجراحية: يوقف قبل 24-48 ساعة من الجراحة حسب خطورة النزيف ووظائف الكلى.'
    ]
  },
  {
    id: 'dexmedetomidine',
    genericName: 'Dexmedetomidine',
    genericNameAr: 'ديكسميديتوميدين',
    brandNames: ['Precedex', 'بريسيدكس'],
    drugClass: 'Selective Alpha-2 Adrenergic Agonist / ICU Sedative',
    drugClassAr: 'محفز انتقائي لمستقبلات ألفا-2 الأدرينالية / مهدئ عناية مركزة',
    category: 'Controlled',
    route: ['IV Continuous Infusion'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-19',
    targetSpecialties: ['icu_emergency', 'nursing', 'cardiology'],
    keyHighlights: [
      'تهدئة تفاعلية واعية بدون تثبيط مركز التنفس (Conscious Sedation)',
      'تقليل مدة التهوية الميكانيكية ونسب الهذيان (Delirium) في العناية المركزة',
      'مراقبة بطء ضربات القلب (Bradycardia) وهبوط الضغط'
    ],
    indications: [
      {
        indication: 'ICU Sedation in Mechanically Ventilated Patients',
        indicationAr: 'تهدئة مرضى العناية المركزة الخاضعين للتنفس الصناعي',
        adultDose: 'Maintenance: 0.2 to 1.5 mcg/kg/hr IV continuous infusion (loading dose generally avoided to prevent severe hypotension/bradycardia).',
        adultDoseAr: 'جرعة الاستمرار: 0.2 إلى 1.5 ميكروجرام/كجم/ساعة تسريب وريدي مستمر (يتم تجنب جرعة التحميل لتفادي هبوط الضغط وبطء القلب).',
        route: 'Intravenous'
      },
      {
        indication: 'Procedural Sedation (Non-intubated)',
        indicationAr: 'التهدئة الإجرائية للعمليات والتشخيص لغير الخاضعين للتنفس',
        adultDose: 'Initiate loading 1 mcg/kg over 10 min, then 0.6 mcg/kg/hr titrated (range: 0.2-1 mcg/kg/hr).',
        adultDoseAr: 'تحميل 1 ميكروجرام/كجم على 10 دقائق ثم 0.6 ميكروجرام/كجم/ساعة معايرة.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'لا تعديل، مراقبة التيقظ والآثار التسكينية.',
      crclBelow10: 'قد تتراكم النواتج الأيضية؛ المراقبة السريرية الحثيثة.',
      hemodialysis: 'لا يلزم جرعة إضافية.'
    },
    hepaticAdjustment: 'القصور الكبدي يتطلب تخفيض معدل التسريب لمعدل التصفية المنخفض.',
    contraindications: [
      'إحصار القلب المتقدم (Advanced Heart Block 2nd or 3rd degree) دون منظم ضربات',
      'الصدمة الإنتانية الشديدة مع انخفاض الضغط غير المعوض',
      'فرط الحساسية للدواء'
    ],
    mechanismOfAction: 'Centrally acting selective alpha-2 adrenergic agonist in locus coeruleus, inducing sedation and anxiolysis without respiratory depression.',
    mechanismOfActionAr: 'محفز انتقائي لمستقبلات ألفا-2 في الموضع الأزرق الدماغي (Locus Coeruleus)، يوفر تهدئة ونوماً يشبه النوم الطبيعي مع الحفاظ على التنفس التلقائي.',
    halfLife: '~ 2 hours (elimination terminal half-life)',
    monitoringParameters: [
      'تخطيط القلب المستمر (مراقبة ضربات القلب وتفادي Bradycardia < 50 bpm)',
      'ضغط الدم المستمر عبر الشريان أو القياس المتكرر',
      'مقياس التهدئة والهياج (RASS Score - الهدف المعتاد -1 إلى 0)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['لا ينطبق (تسريب وريدي حصرياً).'],
    pearls: [
      'جوهرة التمريض والعناية: المريض على البريسيدكس يمكن إيقاظه بسهولة والتواصل معه وإجراء التقييم العصبي دون الحاجة لإيقاف التسريب أو القلق من انسداد مجرى الهواء.',
      'تجنب إعطاء Loading Dose السريعة في العناية لأنها تسبب تقبض أوعية عابر مع ارتفاع ضغط يتبعه هبوط ضغط وبطء قلب حاد.'
    ]
  },
  {
    id: 'meropenem',
    genericName: 'Meropenem',
    genericNameAr: 'ميروبينيم',
    brandNames: ['Meronem', 'ميرونيم'],
    drugClass: 'Carbapenem Antibiotic',
    drugClassAr: 'مضاد حيوي واسع الطيف من زمرة الكاربابينيم',
    category: 'Rx',
    route: ['IV Injection / Infusion'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-18',
    targetSpecialties: ['infectious_diseases', 'icu_emergency', 'pediatrics', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تغطية واسعة تشمل البكتيريا المنتجة للـ ESBL والزوائف الزنجارية (Pseudomonas)',
      'تفاعل حرج وممنوع تماماً مع حمض الفالبرويك (Valproic acid) يؤدي لتشنجات',
      'التسريب الممتد (Extended Infusion على 3-4 ساعات) يحسن الفعالية السريرية'
    ],
    indications: [
      {
        indication: 'Severe Hospital-Acquired Infections / Sepsis',
        indicationAr: 'الإنتانات الشديدة المكتسبة بالمستشفيات والإنتان الدموي',
        adultDose: '1 g to 2 g IV every 8 hours (infused over 30 min or 3-hour extended infusion).',
        adultDoseAr: '1 إلى 2 جرام وريدياً كل 8 ساعات (تسريب عادي 30 دقيقة أو ممتد على 3 ساعات).',
        route: 'Intravenous'
      },
      {
        indication: 'Bacterial Meningitis',
        indicationAr: 'التهاب السحايا الجرثومي',
        adultDose: '2 g IV every 8 hours infused over 30 minutes.',
        adultDoseAr: '2 جرام وريدياً كل 8 ساعات.',
        route: 'Intravenous'
      },
      {
        indication: 'Pediatric Complicated Infections (> 3 months)',
        indicationAr: 'العدوى المعقدة لدى الأطفال (أكبر من 3 شهور)',
        adultDose: '20 to 40 mg/kg/dose IV every 8 hours. Max 2 g per dose.',
        adultDoseAr: '20 إلى 40 مجم/كجم/جرعة وريدياً كل 8 ساعات. الحد الأقصى: 2 جرام للجرعة.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: '1 إلى 2 جرام كل 8 ساعات.',
      crcl10to50: 'CrCl 26-50: 1 جرام كل 12 ساعة. CrCl 10-25: 500 مجم كل 12 ساعة.',
      crclBelow10: 'CrCl < 10: 500 مجم كل 24 ساعة.',
      hemodialysis: '500 مجم بعد جلسة الغسيل الكلوي في أيام الغسيل.'
    },
    hepaticAdjustment: 'لا يتطلب تعديل الجرعة في القصور الكبدي.',
    contraindications: [
      'فرط الحساسية الشديدة الفورية (تأق Anaphylaxis) للبيتا لاكتام أو الكاربابينيم'
    ],
    mechanismOfAction: 'Binds to penicillin-binding proteins (PBPs), inhibiting bacterial cell wall synthesis.',
    mechanismOfActionAr: 'يرتبط بالبروتينات الرابطة للبنسلين (PBPs) مما يمنع تخليق الجدار الخلوي البكتيري ويؤدي لموت الخلية الجرثومية.',
    halfLife: '~ 1 hour in normal renal function',
    monitoringParameters: [
      'وظائف الكلى (Creatinine) لتعديل الفواصل الزمنية',
      'تعداد الدم الكامل (CBC) ونسبة الصفائح الدموية',
      'مراقبة التشنجات لمرضى القصور الكلوي أو آفات الجهاز العصبي'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: ['لا ينطبق (وريدي فقط).'],
    pearls: [
      'تفاعل مميت مع الفالبروات: ميروبينيم يخفض مستويات حمض الفالبرويك (Depakine) في الدم بنسبة 80-90% خلال ساعات، مما يسبب نوبات تشنجية متكررة (Status Epilepticus). هذا المزيج مضاد استطباب مطلق!',
      'التسريب الممتد على 3 ساعات (Extended Infusion) يحقق الزمن الأفضل فوق التركيز المثبط الأدنى (Time > MIC) للتعامل مع الميكروبات المقاومة.'
    ]
  },
  {
    id: 'sugammadex',
    genericName: 'Sugammadex',
    genericNameAr: 'سوجاماديكس',
    brandNames: ['Bridion', 'بريديون'],
    drugClass: 'Selective Relaxant Binding Agent (SRBA)',
    drugClassAr: 'عامل انتقائي رابط وناسخ للحصار العضلي العصبي',
    category: 'Rx',
    route: ['IV Bolus Push'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-17',
    targetSpecialties: ['icu_emergency', 'nursing', 'pharmacy'],
    keyHighlights: [
      'عكس فوري وآمن لحصار روكورونيوم (Rocuronium) وفيكورونيوم (Vecuronium)',
      'بدون تأثيرات كولينية جانبية مقارنة بالنيوستيجمين والأتروبين',
      'يبطل مفعول موانع الحمل الفموية الهرمونية لمدة 7 أيام'
    ],
    indications: [
      {
        indication: 'Routine Reversal of Neuromuscular Blockade (Moderate block: TOF >= 2)',
        indicationAr: 'العكس الروتيني للحصار العضلي المعتدل (TOF >= 2)',
        adultDose: '2 mg/kg IV single bolus injection.',
        adultDoseAr: '2 مجم/كجم حقنة وريدية سريعة لمرة واحدة.',
        route: 'Intravenous'
      },
      {
        indication: 'Deep Block Reversal (PTC 1-2 twitch)',
        indicationAr: 'عكس الحصار العضلي العميق',
        adultDose: '4 mg/kg IV single bolus injection.',
        adultDoseAr: '4 مجم/كجم حقنة وريدية سريعة لمرة واحدة.',
        route: 'Intravenous'
      },
      {
        indication: 'Immediate Urgent Reversal (Cannot Intubate / Cannot Oxygenate after 1.2 mg/kg Rocuronium)',
        indicationAr: 'العكس الطارئ الفوري لإنقاذ مجرى الهواء (CICO)',
        adultDose: '16 mg/kg IV single rapid bolus push.',
        adultDoseAr: '16 مجم/كجم حقنة وريدية سريعة وفورية لمرة واحدة.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'CrCl 30-50: لا تعديل.',
      crclBelow10: 'CrCl < 30 أو الغسيل الكلوي: غير موصى به ومضاد استطباب للتراكم الطويل للمعقد.',
      hemodialysis: 'غير موصى به.'
    },
    hepaticAdjustment: 'لا يتطلب تعديل.',
    contraindications: [
      'فرط الحساسية لسوجاماديكس',
      'القصور الكلوي الشديد (CrCl < 30 mL/min)'
    ],
    mechanismOfAction: 'Modified gamma-cyclodextrin that encapsulates neuromuscular blockers (rocuronium > vecuronium), forming an inactive tight complex excreted in urine.',
    mechanismOfActionAr: 'مركب سيكلودكسترين معدل يقوم بتطويق وابتلاع جزيئات الباسط العضلي (روكورونيوم وفيكورونيوم) مشكلاً معقداً غير نشط يُطرح عبر البول.',
    halfLife: '~ 2 hours',
    monitoringParameters: [
      'مراقبة عودة قوة العضلات والتنفس التلقائي التام',
      'مراقبة تخطيط القلب لبطء ضربات القلب العابر بعد الحقن',
      'إعلام المريضات باستعمال وسيلة منع حمل إضافية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: ['لا ينطبق.'],
    pearls: [
      'تحذير موانع الحمل: يرتبط سوجاماديكس بالبروجسترون أيضاً؛ لذلك يجب إبلاغ أي مريضة تستخدم حبوب منع حمل فموية باستعمال وسيلة مانعة غير هرمونية (مثل الواقي) لمدة 7 أيام بعد العملية.',
      'يحسب وزنه بناءً على الوزن الفعلي للمريض (Actual Body Weight).'
    ]
  },
  {
    id: 'augmentin',
    genericName: 'Amoxicillin / Clavulanate',
    genericNameAr: 'أموكسيسيلين / كلافولانات',
    brandNames: ['Augmentin', 'Curam', 'أوجمنتين', 'كيورام', 'ميجاموكس'],
    drugClass: 'Aminopenicillin + Beta-Lactamase Inhibitor',
    drugClassAr: 'بنسلين أميني + مثبط لإنزيم البيتا لاكتاماز',
    category: 'Rx',
    route: ['Oral', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-16',
    targetSpecialties: ['pediatrics', 'pharmacy', 'internal_medicine', 'nursing'],
    keyHighlights: [
      'المضاد الأكثر وصفاً في عيادات الأطفال والبالغين لالتهابات الجهاز التنفسي',
      'نسبة الأموكسيسيلين إلى الكلافولانات (مثل 7:1 أو 14:1) تحدد حدوث الإسهال',
      'يؤخذ مع بداية الوجبة لتقليل اضطرابات المعدة وتحسين الامتصاص'
    ],
    indications: [
      {
        indication: 'Acute Otitis Media (Pediatrics - High dose protocol)',
        indicationAr: 'التهاب الأذن الوسطى الحاد لدى الأطفال (بروتوكول الجرعة العالية)',
        adultDose: 'N/A (Pediatric indication)',
        adultDoseAr: 'خاص بالأطفال (لا ينطبق للبالغين)',
        pediatricDose: '80-90 mg/kg/day (based on amoxicillin component) divided every 12 hours (Augmentin ES-600 format).',
        pediatricDoseAr: '80 إلى 90 مجم/كجم/اليوم (محسوبة على مركب الأموكسيسيلين) مقسمة على جرعتين كل 12 ساعة.',
        route: 'Oral'
      },
      {
        indication: 'Community Acquired Sinusitis & Respiratory Infections (Adults)',
        indicationAr: 'التهاب الجيوب الأنفية والتهاب الرئة المكتسب بالمجتمع',
        adultDose: '1 g (875/125 mg or 1000 mg) PO BID for 5-7 days.',
        adultDoseAr: '1 جرام (أو 875/125 مجم) فموياً مرتين يومياً لمدة 5-7 أيام.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'CrCl 10-30: 500/125 مجم كل 12 ساعة (تجنب أقراص 875 مجم أو 1000 مجم).',
      crclBelow10: '500/125 مجم كل 24 ساعة.',
      hemodialysis: '500/125 مجم كل 24 ساعة + جرعة إضافية بعد الغسيل.'
    },
    hepaticAdjustment: 'يستخدم بحذر؛ مراقبة وظائف الكبد لتفادي اليرقان الركودي (Cholestatic Jaundice).',
    contraindications: [
      'حساسية مفرطة للبنسلين أو البيتا لاكتام',
      'تاريخ سابق ليرقان أو خلل كبدي مصاحب للأوجمنتين'
    ],
    mechanismOfAction: 'Amoxicillin inhibits bacterial cell wall synthesis; Clavulanate irreversibly inactivates beta-lactamase enzymes.',
    mechanismOfActionAr: 'يعمل الأموكسيسيلين على تثبيط جدار الخلية البكتيرية، بينما يحمي حمض الكلافولانيك الأموكسيسيلين من التكسر عبر تثبيط إنزيمات البيتا لاكتاماز.',
    halfLife: '~ 1 to 1.3 hours',
    monitoringParameters: [
      'مراقبة الإسهال والطفح الجلدي',
      'تحري وظائف الكبد في الدورات العلاجية الطويلة (> 14 يوم)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'تناول الدواء مع اللقمة الأولى من الطعام يقلل بشدة من الغثيان والمغص المعوي ويزيد امتصاص الكلافولانات.'
    ],
    pearls: [
      'سر نسبة 14:1 في شراب الأطفال (Augmentin ES): تم تصميمه بجرعة أموكسيسيلين عالية (600 مجم/5 مل) مع كلافولانات منخفضة (42.9 مجم/5 مل) للقضاء على المكورات العقدية المقاومة دون مضاعفة الكلافولانات المسببة للإسهال.',
      'صلاحية الشراب بعد التحضير بالماء المقطر: 7 إلى 10 أيام فقط داخل الثلاجة (2-8 درجات مئوية).'
    ]
  },
  {
    id: 'warfarin',
    genericName: 'Warfarin',
    genericNameAr: 'وارفارين',
    brandNames: ['Coumadin', 'Marevan', 'كومادين', 'ماريفان'],
    drugClass: 'Vitamin K Antagonist (Anticoagulant)',
    drugClassAr: 'مضاد فيتامين ك / مضاد تخثر فموي كلاسيكي',
    category: 'Rx',
    route: ['Oral Tablets (يومياً مساءً)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-15',
    targetSpecialties: ['cardiology', 'pharmacy', 'internal_medicine', 'nursing'],
    keyHighlights: [
      'مراقبة إلزامية ودقيقة للـ INR (الهدف المعتاد 2.0 - 3.0، أو 2.5 - 3.5 للصمامات الميكانيكية)',
      'تفاعلات دوائية وغذائية واسعة مع الخضار الورقية الغنية بفيتامين K ومضادات الفطريات/الحيوية',
      'مضاد استطباب قطعي أثناء الحمل (تشوهات جنينية ونزيف جنيني)'
    ],
    indications: [
      {
        indication: 'Mechanical Heart Valves (Thromboembolism Prophylaxis)',
        indicationAr: 'صمامات القلب الميكانيكية للوقاية من التخثر والسكتة',
        adultDose: 'Individualized dosing titrated to target INR 2.5 - 3.5.',
        adultDoseAr: 'جرعة فردية يومية تعاير للوصول للهدف العلاجي INR 2.5 إلى 3.5.',
        route: 'Oral'
      },
      {
        indication: 'Atrial Fibrillation & DVT/PE Treatment',
        indicationAr: 'الرجفان الأذيني وعلاج/الوقاية من الجلطة الوريدية العميقة والصمة الرئوية',
        adultDose: 'Initiate 2.5 to 5 mg PO daily, titrate to target INR 2.0 - 3.0.',
        adultDoseAr: 'البدء بـ 2.5 إلى 5 مجم يومياً ثم المعايرة للوصول إلى INR 2.0 إلى 3.0.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة مباشرة، لكن تعاير حسب الـ INR.',
      crcl10to50: 'معايرة دقيقة للـ INR؛ يزداد خطر النزيف لدى مرضى الكلى المزمنين.',
      crclBelow10: 'خيار مفضل على بعض الـ DOACs في الصمامات الميكانيكية مع مراقبة INR أسبوعياً.',
      hemodialysis: 'يستخدم مع مراقبة وثيقة لـ INR.'
    },
    hepaticAdjustment: 'القصور الكبدي ينقص تصنيع عوامل التخثر ويزيد الحساسية للوارفارين؛ تخفيض الجرعة والبدء بجرعات منخفضة.',
    contraindications: [
      'الحمل (تشوهات جنينية واعتلال عظمي وغضروفي جنيني)',
      'النزيف النشط الحاد أو أهبة النزيف الشديدة',
      'الخضوع لجراحة كبرى حديثة في العين أو الدماغ'
    ],
    blackBoxWarning: 'Major or fatal bleeding risk. Perform regular INR monitoring and educate on signs of bleeding.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: خطر نزيف شديد أو قاتل. يجب إجراء فحص INR منتظم وتثقيف المريض حول علامات النزيف.',
    mechanismOfAction: 'Inhibits vitamin K epoxide reductase complex subunit 1 (VKORC1), depleting functional vitamin K-dependent clotting factors (II, VII, IX, X) and proteins C and S.',
    mechanismOfActionAr: 'يثبط إنزيم اختزال فيتامين K مما يمنع تنشيط عوامل التخثر المعتمدة على فيتامين K (العوامل 2 و 7 و 9 و 10) والبروتينين C و S.',
    halfLife: '~ 20 to 60 hours (mean: 40 hours)',
    monitoringParameters: [
      'النسبة المعيارية الدولية للسيولة (INR) بانتظام',
      'علامات النزيف (الكدمات غير المبررة، بيلة دموية، براز أسود)',
      'مراجعة أي أدوية جديدة أو مكملات عشبية'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Safe',
    foodInteractions: [
      'الأطعمة الغنية بفيتامين K (السبانخ، البروكلي، الكرنب، الخس) تنقص مفعول الوارفارين؛ يجب الحفاظ على كمية ثابتة يومياً دون تغييرات مفاجئة.',
      'الكحول والمكملات مثل الثوم والجينكو والزنجبيل تزيد خطر النزيف.'
    ],
    pearls: [
      'الترياق النوعي للوارفارين في حالات النزيف الحاد: مركب البروثرومبين المركز (4-Factor PCC / Kcentra) بالإضافة إلى فيتامين K وريدياً ببطء.',
      'تفاعل المضادات الحيوية: الكوتريموكسازول، السيبروفلوكساسين، والمترونيدازول ترفع الـ INR بشكل حاد ويجب تخفيض جرعة الوارفارين بنسبة 25-50% عند البدء بها.'
    ]
  },
  {
    id: 'atorvastatin',
    genericName: 'Atorvastatin',
    genericNameAr: 'أتورفاستاتين',
    brandNames: ['Lipitor', 'Ator', 'ليبيتور', 'أتور', 'ليبيماكس'],
    drugClass: 'HMG-CoA Reductase Inhibitor (Statin)',
    drugClassAr: 'مثبط إنزيم HMG-CoA المختزل / خافض كوليسترول عالي الفعالية',
    category: 'Rx',
    route: ['Oral Tablets (يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-14',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'علاج عالي الكثافة (High-Intensity Statin: 40-80 mg) يخفض كوليسترول LDL بأكثر من 50%',
      'يؤخذ في أي وقت من اليوم (له عمر نصفي طويل 14 ساعة مقارنة بالستاتينات القديمة)',
      'تفاعل دوائي هام مع مثبطات CYP3A4 القوية مثل باكسلوفيد وكلاريثروميسين'
    ],
    indications: [
      {
        indication: 'Hypercholesterolemia & Atherosclerotic Cardiovascular Disease (ASCVD)',
        indicationAr: 'فرط كوليسترول الدم والوقاية الثانوية من أمراض الشرايين التاجية والجلطات',
        adultDose: 'Moderate intensity: 10-20 mg PO daily. High intensity: 40-80 mg PO daily.',
        adultDoseAr: 'شدة متوسطة: 10-20 مجم يومياً. شدة عالية: 40-80 مجم فموياً مرة واحدة يومياً.',
        route: 'Oral'
      },
      {
        indication: 'Primary Prevention in Diabetic Patients (Age 40-75)',
        indicationAr: 'الوقاية الأولية لدى مرضى السكري (40-75 سنة)',
        adultDose: '20 to 40 mg PO once daily.',
        adultDoseAr: '20 إلى 40 مجم فموياً مرة واحدة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'لا يتطلب تعديل الجرعة (إطراح كبدي في المقام الأول).',
      crclBelow10: 'لا يتطلب تعديل الجرعة، وهو من الخيارات المفضلة لمرضى الكلى.',
      hemodialysis: 'لا يلزم تعديل ولا يمكن إزالته بالغسيل.'
    },
    hepaticAdjustment: 'مضاد استطباب في أمراض الكبد النشطة أو الارتفاع المستمر غير المبرر لإنزيمات الكبد AST/ALT أكثر من 3 أضعاف الحد الأعلى.',
    contraindications: [
      'مرض كبدي نشط أو يرقان غير مفسر',
      'الحمل والإرضاع (ممنوع ومضاد استطباب لتثبيط تصنيع الكوليسترول الجنيني)',
      'التزامن مع مثبطات CYP3A4 الشديدة مثل باكسلوفيد'
    ],
    mechanismOfAction: 'Competitively inhibits HMG-CoA reductase, the rate-limiting enzyme in cholesterol biosynthesis, upregulating LDL receptors on hepatocytes.',
    mechanismOfActionAr: 'يثبط تنافسياً إنزيم HMG-CoA المختزل المحدد لمعدل تصنيع الكوليسترول في الكبد، مما يحفز التعبير عن مستقبلات LDL ويسرع تنقية الكوليسترول الضار من الدم.',
    halfLife: '~ 14 hours (active metabolites: 20-30 hours)',
    monitoringParameters: [
      'فحص الدهون المصلية (Lipid Panel) بعد 4-12 أسبوعاً من البدء',
      'إنزيمات الكبد (ALT/AST) قبل البدء وعند ظهور أعراض كبدية',
      'إنزيم العضلات (CK) عند شكوى المريض من آلام أو ضعف عضلي شديد'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'تجنب عصير الجريب فروت بكميات كبيرة (> 1 لتر/يوم) لتفادي تثبيط CYP3A4 وزيادة تراكم الدواء.',
      'يمكن تناوله في أي وقت من اليوم مع أو بدون طعام.'
    ],
    pearls: [
      'الجرعة عالية الكثافة (40 أو 80 مجم) إلزامية لجميع مرضى متلازمة الشريان التاجي الحادة (ACS) بغض النظر عن مستوى الكوليسترول الأولي في التحليل.',
      'إذا ظهرت آلام عضلية (Myalgia): يتم فحص مستوى CK وإيقاف الدواء مؤقتاً، ثم يمكن تجربة ستاتين آخر مثل روزوفاستاتين بجرعة منخفضة.'
    ]
  },
  {
    id: 'metformin',
    genericName: 'Metformin',
    genericNameAr: 'ميتفورمين',
    brandNames: ['Glucophage', 'Cidophage', 'جلوكوفاج', 'سيدوفاج'],
    drugClass: 'Biguanide (Antidiabetic)',
    drugClassAr: 'مركب بيجوانيد / خافض سكر فموي حجر الأساس',
    category: 'Rx',
    route: ['Oral (مع الوجبات)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-13',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'cardiology', 'nursing'],
    keyHighlights: [
      'الخط العلاجي الأول المعتمد في السكري من النوع الثاني',
      'لا يسبب هبوط السكر عند استخدامه بمفرده ولا يسبب زيادة الوزن',
      'يجب إيقافه قبل الصبغات الشعاعية المعالجة باليود لمرضى eGFR < 60'
    ],
    indications: [
      {
        indication: 'Type 2 Diabetes Mellitus',
        indicationAr: 'السكري من النوع الثاني',
        adultDose: 'Start: 500 mg PO once or twice daily with meals; titrate weekly up to 2000-2550 mg/day divided.',
        adultDoseAr: 'البدء بـ 500 مجم مرة أو مرتين يومياً مع الطعام، ثم التدرج أسبوعياً حتى 2000-2550 مجم يومياً مقسمة على جرعات.',
        route: 'Oral'
      },
      {
        indication: 'Polycystic Ovary Syndrome (PCOS - Off-label)',
        indicationAr: 'متلازمة تكيس المبايض ومقاومة الإنسولين',
        adultDose: '500 mg PO TID or 850 mg PO BID with meals.',
        adultDoseAr: '500 مجم 3 مرات يومياً أو 850 مجم مرتين يومياً مع الوجبات.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'eGFR >= 45: جرعة كاملة طبيعية (حتى 2000 مجم يومياً).',
      crcl10to50: 'eGFR 30-44: الحد الأقصى 1000 مجم يومياً؛ لا يُنصح ببدء علاج جديد.',
      crclBelow10: 'eGFR < 30 mL/min: مضاد استطباب قطعي لخطر الحماض اللبني.',
      hemodialysis: 'مضاد استطباب مطلق.'
    },
    hepaticAdjustment: 'تجنب الاستخدام في القصور الكبدي الشديد لزيادة خطر الحماض اللبني (Lactic Acidosis).',
    contraindications: [
      'القصور الكلوي الشديد (eGFR < 30 mL/min)',
      'الحماض الأيضي الحاد أو الحماض اللبني (Lactic acidosis)',
      'قصور القلب اللا تعويضي الحاد أو الصدمة الإنتانية أو نقص الأكسجة'
    ],
    blackBoxWarning: 'Lactic Acidosis: Rare but fatal accumulation risk in severe renal/hepatic impairment, sepsis, or contrast procedures.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: خطر الحماض اللبني (Lactic Acidosis) القاتل في القصور الكلوي الشديد أو الإنتان أو الصبغات الوريدية.',
    mechanismOfAction: 'Decreases hepatic glucose production (gluconeogenesis), decreases intestinal absorption of glucose, and improves insulin sensitivity by increasing peripheral glucose uptake.',
    mechanismOfActionAr: 'يقلل من إنتاج الكبد للجلوكوز، ويقلل امتصاص السكر المعوي، ويزيد من حساسية الأنسجة المحيطية للإنسولين واستهلاكها للجلوكوز.',
    halfLife: '~ 4 to 9 hours',
    monitoringParameters: [
      'معدل الترشيح الكبيبي (eGFR) سنوياً على الأقل',
      'فيتامين B12 دورياً كل 1-2 سنة (يقلل الميتفورمين امتصاصه مع الاستخدام المزمن)',
      'السكر التراكمي (HbA1c)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يؤخذ دائماً مع الوجبات أو بعدها مباشرة للحد من الاضطرابات الهضمية والغثيان والإسهال.',
      'تجنب الإفراط في الكحول لتفادي الحماض اللبني.'
    ],
    pearls: [
      'قاعدة الصبغات المتباينة (Contrast Media): أوقف الميتفورمين قبل إجراء الأشعة المقطعية بالصبغة إذا كان eGFR بين 30-60 وأعد فحص وظائف الكلى بعد 48 ساعة قبل استئنافه.',
      'نقص فيتامين B12: قد يسبب اعتلالاً عصبياً مشابهاً لاعتلال السكري العصبي؛ افحص B12 عند ظهور خدر أو تنميل.'
    ]
  },
  {
    id: 'clopidogrel',
    genericName: 'Clopidogrel',
    genericNameAr: 'كلوبيدوجريل',
    brandNames: ['Plavix', 'بلافيكس', 'بلافوكس'],
    drugClass: 'P2Y12 Platelet Inhibitor (Thienopyridine)',
    drugClassAr: 'مثبط تجمع الصفائح الدموية / حاصب مستقبلات P2Y12',
    category: 'Rx',
    route: ['Oral (يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-12',
    targetSpecialties: ['cardiology', 'internal_medicine', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'مضاد صفائح أساسي بعد تركيب الدعامات القلبية (DAPT مع الأسبرين)',
      'دواء أولي (Prodrug) يحتاج للتنشيط عبر إنزيم كبدي CYP2C19',
      'تفاعل سلبي خطير مع أوميبرازول (Omeprazole) ينقص فاعلية حماية القلب'
    ],
    indications: [
      {
        indication: 'Acute Coronary Syndrome (ACS) & Post-PCI Stenting (DAPT)',
        indicationAr: 'متلازمة الشريان التاجي الحادة وبعد زراعة الدعامات القلبية (علاج ثنائي)',
        adultDose: 'Loading: 300 to 600 mg PO once. Maintenance: 75 mg PO once daily (with Aspirin 81-100 mg).',
        adultDoseAr: 'جرعة تحميل: 300 إلى 600 مجم فموياً لمرة واحدة، ثم مداومة: 75 مجم فموياً مرة واحدة يومياً مع الأسبرين.',
        route: 'Oral'
      },
      {
        indication: 'Recent Stroke, Peripheral Arterial Disease (PAD)',
        indicationAr: 'السكتة الدماغية الإقفارية الحديثة ومرض الشرايين المحيطية',
        adultDose: '75 mg PO once daily.',
        adultDoseAr: '75 مجم فموياً مرة واحدة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'لا يتطلب تعديل الجرعة؛ مراقبة أهبة النزيف.',
      crclBelow10: 'لا يتطلب تعديل الجرعة.',
      hemodialysis: 'لا يتطلب تعديل الجرعة.'
    },
    hepaticAdjustment: 'يستخدم بحذر في القصور الكبدي المعتدل؛ مضاد استطباب في القصور الكبدي الشديد مع أهبة النزيف.',
    contraindications: [
      'النزيف المرضي النشط (مثل القرحة الهضمية النازفة أو النزيف داخل القحف)',
      'فرط الحساسية للكلوبيدوجريل'
    ],
    blackBoxWarning: 'Diminished antiplatelet effect in CYP2C19 poor metabolizers (higher cardiovascular event rate).',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: ضعف مفعول حماية القلب لدى المرضى ذوي الاستقلاب الضعيف لـ CYP2C19.',
    mechanismOfAction: 'Irreversibly binds to P2Y12 ADP receptors on platelets, inhibiting activation of the GPIIb/IIIa complex and platelet aggregation.',
    mechanismOfActionAr: 'يرتبط بشكل غير عكوس بمستقبلات P2Y12 على الصفائح الدموية مما يمنع تنشيط معقد GPIIb/IIIa ويثبط تراكم الصفائح طوال دورة حياتها (7-10 أيام).',
    halfLife: 'Parent: ~6 hours, Active metabolite: ~30 minutes',
    monitoringParameters: [
      'تعداد الصفائح الدموية والهيموغلوبين (CBC)',
      'علامات النزيف الخفي',
      'فحص النمط الجيني CYP2C19 عند المرضى المعرضين لانسداد الدعامة'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يمكن تناوله مع أو بدون الطعام.',
      'تجنب مضادات الالتهاب غير الستيرويدية (NSAIDs) دون استشارة لمنع النزيف الهضمي.'
    ],
    pearls: [
      'تفاعل أوميبرازول (Omeprazole): يثبط أوميبرازول إنزيم CYP2C19 ويمنع تحول كلوبيدوجريل لشكله الفعال، مما يزيد خطر انسداد الدعامة؛ إذا كان حامي المعدة ضرورياً، يفضل بانتوبرازول (Pantoprazole).',
      'التوقف قبل العمليات الجراحية: يجب إيقافه قبل 5 أيام على الأقل من العمليات الجراحية المجدولة.'
    ]
  },
  {
    id: 'vancomycin',
    genericName: 'Vancomycin',
    genericNameAr: 'فانكومايسين',
    brandNames: ['Vancocin', 'فانكوسين'],
    drugClass: 'Glycopeptide Antibiotic',
    drugClassAr: 'مضاد حيوي جلايكوببتيدي قاتل للبكتيريا إيجابية الجرام',
    category: 'Rx',
    route: ['IV Infusion (للعدوى الجهازية)', 'Oral (خاص بـ C. difficile فقط)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-11',
    targetSpecialties: ['infectious_diseases', 'icu_emergency', 'pharmacy', 'internal_medicine', 'pediatrics'],
    keyHighlights: [
      'المضاد المرجعي لمكورات المكورات العنقودية الذهبية المقاومة للميثيسيلين (MRSA)',
      'الفانكومايسين الفموي لا يُمتص جهازياً ومخصص فقط لعلاج بكتيريا المطثية العسيرة (C. diff)',
      'يتطلب مراقبة AUC/MIC (الهدف 400-600) والتركيز القاعي (Trough level) لتفادي الفشل الكلوي'
    ],
    indications: [
      {
        indication: 'MRSA Sepsis, Pneumonia, Bacteremia & Osteomyelitis (IV)',
        indicationAr: 'الإنتان الدموي، ذات الرئة، وعدوى العظام بالمكورات المقاومة MRSA (وريدياً)',
        adultDose: '15 to 20 mg/kg IV every 8 to 12 hours (target AUC/MIC: 400-600 mg*h/L). Max initial single dose: 2 g.',
        adultDoseAr: '15 إلى 20 مجم/كجم وريدياً كل 8 إلى 12 ساعة (معدل التسريب: لا يتجاوز 1 جم/ساعة).',
        route: 'Intravenous'
      },
      {
        indication: 'Clostridioides difficile Infection (Oral)',
        indicationAr: 'عدوى المطثية العسيرة والتهاب القولون الغشائي الكاذب (فموياً فقط)',
        adultDose: '125 mg PO QID for 10 days (severe/fulminant: 500 mg PO QID).',
        adultDoseAr: '125 مجم فموياً 4 مرات يومياً لمدة 10 أيام (الحالات الصاعقة: 500 مجم 4 مرات يومياً).',
        route: 'Oral'
      },
      {
        indication: 'Pediatric Severe Gram-Positive Infections',
        indicationAr: 'العدوى الشديدة لدى الأطفال بموجبات الجرام',
        adultDose: 'N/A',
        adultDoseAr: 'خاص بالأطفال',
        pediatricDose: '15 mg/kg IV every 6-8 hours.',
        pediatricDoseAr: '15 مجم/كجم وريدياً كل 6 إلى 8 ساعات.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: '15-20 مجم/كجم كل 8 إلى 12 ساعة.',
      crcl10to50: 'CrCl 30-49: 15 مجم/كجم كل 24 ساعة. CrCl 15-29: 15 مجم/كجم كل 24-48 ساعة.',
      crclBelow10: 'جرعة تحميل 20-25 مجم/كجم، ثم إعطاء جرعات إضافية بناءً على مستوى الدواء في الدم (Level-based).',
      hemodialysis: 'جرعة تحميل ثم جرعة صيانة (500-1000 مجم) بعد كل جلسة غسيل كلوي حسب التحليل.'
    },
    hepaticAdjustment: 'لا يتطلب تعديل الجرعة (إطراح كلوي بنسبة 80-90%).',
    contraindications: [
      'فرط الحساسية المعروف للفانكومايسين'
    ],
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by blocking glycopeptide polymerization through tight binding to D-alanyl-D-alanine portion of cell wall precursor.',
    mechanismOfActionAr: 'يثبط بناء جدار الخلية البكتيرية بالارتباط الوثيق بمركب D-alanyl-D-alanine مانعاً بلمرة الببتيدوجلايكان.',
    halfLife: '~ 4 to 6 hours in normal renal function (extended up to 7-10 days in anuria)',
    monitoringParameters: [
      'وظائف الكلى اليومية (Creatinine, eGFR) لتحري السمية الكلوية مبكراً',
      'المستوى العلاجي القاعي (Trough level: 10-15 or 15-20 mcg/mL) أو AUC/MIC',
      'فحص السمع في العلاج المطول وعند المشاركة مع الأمينوغليكوزيدات'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Safe',
    foodInteractions: ['لا ينطبق للحقن الوريدي.'],
    pearls: [
      'متلازمة الرجل الأحمر (Red Man Syndrome / RMS): ليست حساسية حقيقية بل تحرر هيستامين ناتج عن سرعة التسريب؛ علاجها بإبطاء معدل التسريب الوريدي (1 جرام على مدار 60-120 دقيقة) وإعطاء مضاد هيستامين.',
      'الفانكومايسين الوريدي لا يعالج التهاب القولون بـ C. diff لأنه لا يفرز في تجويف الأمعاء إطلاقاً، ويجب استخدام الكبسولات الفموية.'
    ]
  },
  {
    id: 'insulin_glargine',
    genericName: 'Insulin Glargine',
    genericNameAr: 'إنسولين جلارجين',
    brandNames: ['Lantus', 'Toujeo', 'Basaglar', 'Semglee', 'لانتوس', 'توجيو'],
    drugClass: 'Long-Acting Basal Insulin Analog',
    drugClassAr: 'إنسولين قاعدي طويل المفعول (نظير الإنسولين)',
    category: 'Rx',
    route: ['Subcutaneous (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-10',
    targetSpecialties: ['internal_medicine', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'إنسولين قاعدي بدون قمة تأثير واضحة (Peakless) يغطي 24 ساعة تقريباً',
      'لا يُمزج أبداً في نفس المحقنة مع أنواع إنسولين أخرى',
      'تبديل نوع أو ماركة الإنسولين يتطلب مراقبة دقيقة للسكر لتفادي نقص أو ارتفاع السكر'
    ],
    indications: [
      {
        indication: 'Type 1 Diabetes Mellitus',
        indicationAr: 'السكري من النوع الأول',
        adultDose: 'Initiate 0.2-0.4 units/kg/day SC once daily as part of basal-bolus regimen; titrate per glucose readings.',
        adultDoseAr: 'البدء بـ 0.2-0.4 وحدة/كجم/يوم تحت الجلد مرة يومياً كجزء من نظام القاعدي-الوجبات، مع تعديل الجرعة حسب قراءات السكر.',
        route: 'Subcutaneous'
      },
      {
        indication: 'Type 2 Diabetes Mellitus (insulin-requiring)',
        indicationAr: 'السكري من النوع الثاني (المحتاج للإنسولين)',
        adultDose: 'Start 10 units or 0.1-0.2 units/kg SC once daily; titrate by 2-4 units every 3-4 days to reach fasting glucose goal.',
        adultDoseAr: 'البدء بـ 10 وحدات أو 0.1-0.2 وحدة/كجم تحت الجلد مرة يومياً، مع رفع الجرعة 2-4 وحدات كل 3-4 أيام للوصول لهدف سكر الصيام.',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل جرعة مبدئي، لكن يتابع السكر بحذر.',
      crcl10to50: 'قد يتراكم الإنسولين ويقل الاحتياج؛ يخفض الجرعة تدريجياً مع مراقبة لصيقة لنقص السكر.',
      crclBelow10: 'يقل إطراح الإنسولين الكلوي بشدة؛ يخفض الجرعة بنسبة قد تصل 25-50% مع مراقبة متكررة.',
      hemodialysis: 'تعديل فردي حسب نمط السكر حول جلسات الغسيل؛ خطر نقص السكر مرتفع خلال وبعد الجلسة.'
    },
    hepaticAdjustment: 'قد يقل تكسير الإنسولين في القصور الكبدي الشديد مما يزيد خطر نقص السكر؛ يبدأ بجرعة حذرة مع مراقبة لصيقة.',
    contraindications: [
      'نقص سكر الدم الحالي أو المتكرر غير المُسيطر عليه',
      'فرط الحساسية المعروف للإنسولين جلارجين أو أحد مكوناته'
    ],
    mechanismOfAction: 'Binds to insulin receptors, promoting peripheral glucose uptake and suppressing hepatic glucose production; forms microprecipitates at the injection site for a slow, prolonged, relatively flat absorption profile.',
    mechanismOfActionAr: 'يرتبط بمستقبلات الإنسولين فيعزز امتصاص الجلوكوز المحيطي ويثبط إنتاج الجلوكوز الكبدي؛ يترسب جزئياً تحت الجلد مما يعطي امتصاصاً بطيئاً وممتداً وثابتاً نسبياً طوال 24 ساعة.',
    halfLife: '~ 12 to 19 hours (duration of action up to 24 hours)',
    monitoringParameters: [
      'سكر الدم الصيامي والعشوائي (Self-Monitoring of Blood Glucose)',
      'مستوى السكر التراكمي HbA1c كل 3 أشهر',
      'أعراض نقص السكر (تعرق، رعشة، تسرع قلب، تشوش)',
      'موضع الحقن دورياً لتفادي الحثل الشحمي (Lipodystrophy)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا يرتبط بوجبة محددة لأنه إنسولين قاعدي، لكن يجب ثبات مواعيد ومحتوى الوجبات لتفادي تقلبات السكر.',
      'الكحول يزيد خطر نقص السكر المتأخر؛ يُنصح بالحذر الشديد.'
    ],
    pearls: [
      'لا يُخفف ولا يُمزج أبداً مع إنسولينات أخرى في نفس المحقنة أو المحلول الوريدي.',
      'القلم يُستخدم لمريض واحد فقط حتى مع تغيير الإبرة لتفادي انتقال العدوى.',
      'عند التبديل من NPH إلى جلارجين تقل الجرعة الكلية عادة بنسبة 20% لتفادي نقص السكر الليلي.'
    ]
  },
  {
    id: 'enoxaparin',
    genericName: 'Enoxaparin',
    genericNameAr: 'إينوكسابارين',
    brandNames: ['Clexane', 'Lovenox', 'كليكسان'],
    drugClass: 'Low Molecular Weight Heparin (LMWH)',
    drugClassAr: 'هيبارين منخفض الوزن الجزيئي',
    category: 'Rx',
    route: ['Subcutaneous', 'Intravenous (حالات محددة)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-09',
    targetSpecialties: ['internal_medicine', 'cardiology', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'لا يحتاج مراقبة روتينية بـ aPTT بعكس الهيبارين غير المجزأ',
      'تعديل الجرعة إلزامي في القصور الكلوي الشديد (CrCl < 30)',
      'يُحقن تحت الجلد في الأنسجة الدهنية بالبطن مع عدم فرك الموضع بعد الحقن لتقليل الكدمات'
    ],
    indications: [
      {
        indication: 'VTE Prophylaxis (Medical/Surgical patients)',
        indicationAr: 'الوقاية من الجلطات الوريدية',
        adultDose: '40 mg SC once daily.',
        adultDoseAr: '40 مجم تحت الجلد مرة يومياً.',
        route: 'Subcutaneous'
      },
      {
        indication: 'Treatment of DVT/PE',
        indicationAr: 'علاج الجلطات الوريدية العميقة والانصمام الرئوي',
        adultDose: '1 mg/kg SC every 12 hours, or 1.5 mg/kg SC once daily.',
        adultDoseAr: '1 مجم/كجم تحت الجلد كل 12 ساعة، أو 1.5 مجم/كجم تحت الجلد مرة يومياً.',
        route: 'Subcutaneous'
      },
      {
        indication: 'ACS (STEMI/NSTEMI)',
        indicationAr: 'المتلازمة التاجية الحادة',
        adultDose: '1 mg/kg SC every 12 hours (with aspirin); first dose may be preceded by a 30 mg IV bolus in STEMI.',
        adultDoseAr: '1 مجم/كجم تحت الجلد كل 12 ساعة (مع الأسبرين)؛ قد تُسبق الجرعة الأولى بجرعة وريدية 30 مجم في حالات STEMI.',
        route: 'Subcutaneous/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'يستخدم بحذر مع مراقبة سريرية لعلامات النزيف؛ لا تعديل رسمي حتى CrCl 30.',
      crclBelow10: 'إذا CrCl < 30: تخفض جرعة العلاج إلى 1 مجم/كجم مرة يومياً (بدلاً من مرتين)، وجرعة الوقاية إلى 30 مجم مرة يومياً.',
      hemodialysis: 'يُفضل الهيبارين غير المجزأ لقصر مدة تأثيره القابلة للعكس؛ إن استُخدم الإينوكسابارين يُخفض الجرعة بشدة مع مراقبة لصيقة.'
    },
    hepaticAdjustment: 'لا توجد توصية رسمية لتعديل الجرعة، لكن يستخدم بحذر في تليف الكبد المتقدم مع خطر النزيف المرتفع أصلاً.',
    contraindications: [
      'نزيف نشط حاد أو خطر نزيف مرتفع غير مُسيطر عليه',
      'قلة الصفائح المحرّضة بالهيبارين (HIT) الحالية أو بالتاريخ المرضي',
      'حساسية مفرطة للهيبارين أو منتجات الخنازير'
    ],
    blackBoxWarning: 'Spinal/Epidural Hematoma risk with neuraxial anesthesia or spinal puncture in patients receiving LMWH, potentially causing long-term or permanent paralysis.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: خطر تكوّن ورم دموي فوق أو تحت الجافية عند إجراء تخدير نصفي أو بزل شوكي لمريض يتلقى هيبارين منخفض الوزن الجزيئي، وقد يؤدي لشلل طويل أو دائم.',
    mechanismOfAction: 'Potentiates antithrombin III, predominantly inhibiting Factor Xa (with lesser effect on thrombin/Factor IIa), interrupting the coagulation cascade.',
    mechanismOfActionAr: 'يُعزز نشاط الأنتيثرومبين III فيثبط بشكل أساسي عامل التخثر Xa (مع تأثير أقل على الثرومبين)، مما يقطع سلسلة التخثر.',
    halfLife: '~ 4.5 to 7 hours (SC)',
    monitoringParameters: [
      'علامات النزيف الظاهر والخفي (البراز، البول، موضع الحقن)',
      'تعداد الصفائح الدموية (خاصة بين اليوم 4-14 لاستبعاد HIT)',
      'وظائف الكلى (Creatinine Clearance) قبل البدء وعند أي تغير سريري',
      'مستوى Anti-Xa في حالات خاصة (سمنة شديدة، حمل، قصور كلوي)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية مباشرة مهمة.',
      'تجنب مكملات الأعشاب ذات التأثير المضاد للتخثر (الجنكة، الثوم المركّز) لتقليل خطر النزيف التراكمي.'
    ],
    pearls: [
      'لا يُعطى بالحقن العضلي أبداً بسبب خطر الورم الدموي العضلي.',
      'فقاعة الهواء الموجودة مسبقاً في المحقنة المعبأة جزء من آلية التجهيز ولا تُطرد قبل الحقن في حالة جرعة كاملة المحقنة.',
      'يُفضل التوقف 12 ساعة قبل التخدير النصفي للجرعة الوقائية، و24 ساعة للجرعة العلاجية.'
    ]
  },
  {
    id: 'levothyroxine',
    genericName: 'Levothyroxine',
    genericNameAr: 'ليفوثيروكسين',
    brandNames: ['Synthroid', 'Eltroxin', 'Euthyrox', 'يوثيروكس', 'إلتروكسين'],
    drugClass: 'Thyroid Hormone Replacement (T4)',
    drugClassAr: 'هرمون الغدة الدرقية البديل (T4)',
    category: 'Rx',
    route: ['Oral', 'Intravenous (حالات الغيبوبة المخاطية)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-08',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يُؤخذ صباحاً على معدة فارغة قبل الطعام بـ 30-60 دقيقة لضمان امتصاص ثابت',
      'له نافذة علاجية ضيقة؛ التبديل بين الماركات التجارية قد يغير الفعالية السريرية',
      'التعديل في الجرعة يحتاج 6-8 أسابيع لتقييم مستوى TSH قبل أي تغيير جديد'
    ],
    indications: [
      {
        indication: 'Primary Hypothyroidism',
        indicationAr: 'قصور الغدة الدرقية الأولي',
        adultDose: '1.6 mcg/kg/day PO once daily; start lower (25-50 mcg) in elderly or cardiac patients.',
        adultDoseAr: '1.6 ميكروجرام/كجم/يوم فموياً مرة يومياً؛ يبدأ بجرعة أقل (25-50 ميكروجرام) لكبار السن أو مرضى القلب.',
        route: 'Oral'
      },
      {
        indication: 'Myxedema Coma',
        indicationAr: 'الغيبوبة المخاطية (نادرة وطارئة)',
        adultDose: '200-400 mcg IV loading dose, then 50-100 mcg IV once daily.',
        adultDoseAr: 'جرعة تحميل وريدية 200-400 ميكروجرام، ثم 50-100 ميكروجرام وريدياً مرة يومياً.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'لا يتطلب تعديل روتيني؛ يتابع TSH حسب الاستجابة السريرية.',
      crclBelow10: 'لا يتطلب تعديل جرعة مرتبط بالكلى مباشرة؛ الفشل الكلوي المزمن قد يصاحبه قصور غدة درقية يحتاج جرعة معدلة سريرياً لا كلوياً.',
      hemodialysis: 'لا يُزال بالغسيل الكلوي بشكل مؤثر؛ لا حاجة لجرعة إضافية بعد الجلسة.'
    },
    hepaticAdjustment: 'يستخدم بحذر في القصور الكبدي الشديد لأن استقلاب الهرمون قد يتأثر؛ يُتابع سريرياً بدون تعديل جرعة ثابت.',
    contraindications: [
      'قصور كظري غير معالج (يجب تعويض الكورتيزون أولاً لتفادي أزمة كظرية)',
      'نوبة قلبية حادة غير مُستقرة',
      'فرط نشاط الغدة الدرقية غير المُعالج'
    ],
    mechanismOfAction: 'Synthetic T4 that is peripherally converted to active T3, binding nuclear thyroid hormone receptors to regulate metabolic rate, growth, and development.',
    mechanismOfActionAr: 'هرمون T4 مُصنّع يتحول محيطياً إلى الشكل الفعال T3، ويرتبط بمستقبلات الهرمون النووية لتنظيم معدل التمثيل الغذائي والنمو.',
    halfLife: '~ 6 to 7 days',
    monitoringParameters: [
      'مستوى TSH بعد 6-8 أسابيع من بدء أو تعديل الجرعة',
      'أعراض فرط النشاط الدرقي عند الجرعة الزائدة (خفقان، أرق، فقدان وزن)',
      'تخطيط القلب الكهربائي في مرضى القلب عند بدء العلاج'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يتفاعل بشدة مع الكالسيوم والحديد ومضادات الحموضة المحتوية على ألمنيوم/مغنيسيوم؛ يُفصل بينهما 4 ساعات على الأقل.',
      'القهوة ومنتجات الصويا قد تقلل الامتصاص إذا تم تناولها بالقرب من موعد الجرعة.',
      'يجب تناوله بثبات بالنسبة للوجبات؛ تغيير التوقيت يغير مستوى الامتصاص.'
    ],
    pearls: [
      'التبديل بين ماركة وأخرى (حتى لو نفس الجرعة الرقمية) قد يستدعي إعادة فحص TSH بعد 6 أسابيع.',
      'في كبار السن ومرضى القلب التاجي: البدء بجرعة منخفضة جداً (12.5-25 ميكروجرام) والتصعيد التدريجي لتفادي نوبة قلبية أو عدم انتظام ضربات.',
      'الحمل بوزن الجسم المثالي (لا الفعلي) هو الأساس لحساب الجرعة في السمنة لتفادي جرعة زائدة.'
    ]
  },
  {
    id: 'omeprazole',
    genericName: 'Omeprazole',
    genericNameAr: 'أوميبرازول',
    brandNames: ['Losec', 'Gasec', 'Omez', 'لوسيك', 'جاسيك'],
    drugClass: 'Proton Pump Inhibitor (PPI)',
    drugClassAr: 'مثبط مضخة البروتون',
    category: 'Rx',
    route: ['Oral', 'Intravenous'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-07',
    targetSpecialties: ['internal_medicine', 'cardiology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يُثبط بشدة إنزيم CYP2C19 الكبدي مما يقلل تفعيل الكلوبيدوجريل (تفاعل دوائي خطير)',
      'الاستخدام طويل المدى (> سنة) مرتبط بنقص فيتامين B12 والمغنيسيوم وزيادة خطر كسور العظام',
      'يُؤخذ قبل الطعام بـ 30-60 دقيقة لتحقيق أقصى تثبيط لإفراز الحمض'
    ],
    indications: [
      {
        indication: 'GERD / Peptic Ulcer Disease',
        indicationAr: 'الارتجاع المريئي والقرحة الهضمية',
        adultDose: '20-40 mg PO once daily for 4-8 weeks.',
        adultDoseAr: '20-40 مجم فموياً مرة يومياً لمدة 4-8 أسابيع.',
        route: 'Oral'
      },
      {
        indication: 'H. pylori Eradication (Triple Therapy)',
        indicationAr: 'علاج جرثومة المعدة (العلاج الثلاثي)',
        adultDose: '20 mg PO twice daily with Amoxicillin and Clarithromycin for 10-14 days.',
        adultDoseAr: '20 مجم فموياً مرتين يومياً مع أموكسيسيلين وكلاريثروميسين لمدة 10-14 يوم.',
        route: 'Oral'
      },
      {
        indication: 'Stress Ulcer Prophylaxis (ICU)',
        indicationAr: 'الوقاية من قرحة الإجهاد في العناية المركزة',
        adultDose: '40 mg IV once daily.',
        adultDoseAr: '40 مجم وريدياً مرة يومياً.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'لا يتطلب تعديل الجرعة.',
      crclBelow10: 'لا يتطلب تعديل الجرعة (استقلاب كبدي بالأساس).',
      hemodialysis: 'لا يُزال بالغسيل الكلوي؛ لا حاجة لجرعة إضافية.'
    },
    hepaticAdjustment: 'في القصور الكبدي الشديد: لا تتجاوز الجرعة 20 مجم يومياً مع مراقبة سريرية.',
    contraindications: [
      'فرط الحساسية المعروف للأوميبرازول أو مثبطات مضخة البروتون الأخرى',
      'الاستخدام المتزامن مع ريلبيفيرين (Rilpivirine) بسبب نقص الامتصاص الحرج'
    ],
    mechanismOfAction: 'Irreversibly inhibits the H+/K+ ATPase pump on gastric parietal cells, blocking the final step of gastric acid secretion.',
    mechanismOfActionAr: 'يُثبط بشكل لا رجعي مضخة H+/K+ ATPase في خلايا جدار المعدة، فيوقف الخطوة الأخيرة لإفراز حمض المعدة.',
    halfLife: '~ 0.5 to 1 hour (duration of acid suppression up to 24-72 hours)',
    monitoringParameters: [
      'الأعراض الهضمية والاستجابة العلاجية',
      'مستوى المغنيسيوم وفيتامين B12 في الاستخدام طويل المدى',
      'مراجعة الكلوبيدوجريل أو أي أدوية تعتمد على CYP2C19 عند بدء العلاج'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'يُنصح بتناوله قبل أول وجبة في اليوم بـ 30-60 دقيقة لأقصى فعالية.',
      'لا توجد تفاعلات غذائية خطيرة مباشرة، لكن الاستخدام المزمن قد يقلل امتصاص الحديد وB12 من الطعام.'
    ],
    pearls: [
      'عند مرضى الدعامات القلبية الذين يحتاجون PPI: يُفضل Pantoprazole بدلاً من Omeprazole لتقليل التعارض مع الكلوبيدوجريل.',
      'التوقف المفاجئ بعد استخدام طويل قد يسبب فرط إفراز حمض ارتدادي (Rebound Acid Hypersecretion).'
    ]
  },
  {
    id: 'amiodarone',
    genericName: 'Amiodarone',
    genericNameAr: 'أميودارون',
    brandNames: ['Cordarone', 'Pacerone', 'كوردارون'],
    drugClass: 'Class III Antiarrhythmic',
    drugClassAr: 'مضاد لاضطراب نظم القلب - الفئة الثالثة',
    category: 'Rx',
    route: ['Oral', 'Intravenous'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-06',
    targetSpecialties: ['cardiology', 'icu_emergency', 'internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'نصف عمر طويل جداً (أسابيع) يستمر تأثيره وتفاعلاته لفترة طويلة بعد التوقف',
      'يحتاج جرعة تحميل عالية ثم جرعة صيانة منخفضة بسبب تراكمه الواسع في الأنسجة الدهنية',
      'متابعة وظائف الغدة الدرقية والكبد والرئة دورية إلزامية طوال فترة العلاج'
    ],
    indications: [
      {
        indication: 'Ventricular Fibrillation / Pulseless VT (ACLS)',
        indicationAr: 'الرجفان البطيني أو تسرع البطين بدون نبض (الإنعاش القلبي)',
        adultDose: '300 mg IV push, then 150 mg IV push if needed.',
        adultDoseAr: '300 مجم حقن وريدي سريع، ثم 150 مجم إضافية عند الحاجة.',
        route: 'Intravenous'
      },
      {
        indication: 'Atrial Fibrillation (Rhythm Control)',
        indicationAr: 'الرجفان الأذيني (ضبط النظم)',
        adultDose: 'Loading: 400 mg PO 2-3 times daily for 1-4 weeks, then taper to 200 mg once daily maintenance; or IV load 150 mg over 10 min then infusion.',
        adultDoseAr: 'جرعة تحميل: 400 مجم فموياً 2-3 مرات يومياً لمدة 1-4 أسابيع، ثم تخفف إلى 200 مجم يومياً للمداومة؛ أو تحميل وريدي 150 مجم خلال 10 دقائق ثم تسريب مستمر.',
        route: 'Oral/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة (استقلاب كبدي بالكامل تقريباً).',
      crcl10to50: 'لا يتطلب تعديل الجرعة.',
      crclBelow10: 'لا يتطلب تعديل الجرعة؛ يُتابع سريرياً.',
      hemodialysis: 'لا يُزال بالغسيل الكلوي؛ لا حاجة لجرعة إضافية.'
    },
    hepaticAdjustment: 'يستخدم بحذر شديد في أمراض الكبد؛ يُراقب إنزيمات الكبد قبل البدء وكل 6 أشهر لخطر التليف الكبدي الدوائي.',
    contraindications: [
      'بطء القلب الشديد أو إحصار القلب من الدرجة الثانية/الثالثة بدون جهاز تنظيم ضربات',
      'صدمة قلبية (Cardiogenic Shock)',
      'فرط حساسية معروف لليود (قد يسبب تفاعل تحسسي لاحتوائه على اليود)'
    ],
    blackBoxWarning: 'Pulmonary toxicity (interstitial pneumonitis/fibrosis), hepatotoxicity, and proarrhythmic effects including worsening of existing arrhythmias, particularly with IV use.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: سمية رئوية (التهاب أو تليف رئوي خلالي)، سمية كبدية، وتأثير مُحفّز لاضطراب النظم قد يُفاقم عدم انتظام ضربات القلب الموجود أصلاً، خصوصاً مع الاستخدام الوريدي.',
    mechanismOfAction: 'Blocks potassium channels (prolonging repolarization/QT), with additional sodium channel, beta-adrenergic, and calcium channel blocking properties (multi-channel antiarrhythmic).',
    mechanismOfActionAr: 'يُثبط قنوات البوتاسيوم (يُطيل إعادة الاستقطاب وفترة QT)، مع تأثيرات إضافية على قنوات الصوديوم ومستقبلات بيتا وقنوات الكالسيوم (مضاد نظم متعدد القنوات).',
    halfLife: '~ 20 to 100 days (extensive tissue accumulation)',
    monitoringParameters: [
      'تخطيط القلب الكهربائي (فترة QT) بشكل دوري',
      'وظائف الغدة الدرقية (TSH, Free T4) كل 6 أشهر',
      'وظائف الكبد (ALT/AST) كل 6 أشهر',
      'أشعة صدر سنوية ووظائف الرئة عند ظهور أي أعراض تنفسية',
      'فحص العين (ترسبات قرنية) عند الاستخدام طويل المدى'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'يتفاعل بشدة مع عصير الجريب فروت (Grapefruit) الذي يزيد تركيزه بالدم عبر تثبيط CYP3A4.',
      'يزيد تركيز الوارفارين والديجوكسين بشكل ملحوظ ويحتاج تقليل جرعتهما عند البدء المتزامن.'
    ],
    pearls: [
      'عند إضافته لمريض على وارفارين: تُخفض جرعة الوارفارين تلقائياً 30-50% عند البدء مع مراقبة لصيقة لـ INR.',
      'يحتوي على مكون اليود؛ قد يُسبب قصور أو فرط نشاط درقي حتى بعد التوقف عن الدواء بفترة طويلة.',
      'التسريب الوريدي السريع قد يسبب هبوط ضغط حاد؛ يُعطى ببطء عبر مضخة تسريب مع مراقبة الضغط المستمرة.'
    ]
  },
  {
    id: 'furosemide',
    genericName: 'Furosemide',
    genericNameAr: 'فوروسيميد',
    brandNames: ['Lasix', 'لازكس'],
    drugClass: 'Loop Diuretic',
    drugClassAr: 'مدر بول من فئة العروة',
    category: 'Rx',
    route: ['Oral', 'Intravenous'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-05',
    targetSpecialties: ['cardiology', 'internal_medicine', 'icu_emergency', 'nursing'],
    keyHighlights: [
      'الخط الأول لعلاج الاحتقان الحاد في قصور القلب والوذمة الرئوية',
      'الجرعة الوريدية تعادل تقريباً ضعف الفاعلية مقارنة بنفس الجرعة الفموية',
      'يسبب فقدان البوتاسيوم والمغنيسيوم، يحتاج تعويض دوري ومراقبة الشوارد'
    ],
    indications: [
      {
        indication: 'Edema (Heart Failure, Hepatic, Renal)',
        indicationAr: 'الوذمة الناتجة عن قصور القلب أو الكبد أو الكلى',
        adultDose: '20-80 mg PO/IV once or twice daily; titrate based on response.',
        adultDoseAr: '20-80 مجم فموياً أو وريدياً مرة أو مرتين يومياً، مع تعديل الجرعة حسب الاستجابة.',
        route: 'Oral/IV'
      },
      {
        indication: 'Acute Pulmonary Edema',
        indicationAr: 'الوذمة الرئوية الحادة',
        adultDose: '40-80 mg IV push, may repeat or double dose if inadequate response within 1-2 hours.',
        adultDoseAr: '40-80 مجم حقن وريدي سريع، ويمكن تكرار أو مضاعفة الجرعة إذا كانت الاستجابة غير كافية خلال 1-2 ساعة.',
        route: 'Intravenous'
      },
      {
        indication: 'Hypertension (adjunct)',
        indicationAr: 'ارتفاع ضغط الدم (كعلاج مساعد)',
        adultDose: '20-40 mg PO twice daily.',
        adultDoseAr: '20-40 مجم فموياً مرتين يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'قد يحتاج جرعات أعلى للوصول لنفس الفاعلية الإدرارية؛ يُعدّل حسب الاستجابة السريرية.',
      crclBelow10: 'يحتاج جرعات أعلى بكثير (قد تصل 160-200 مجم) مع مراقبة لصيقة للسوائل والشوارد.',
      hemodialysis: 'محدود الفائدة في المرضى عديمي البول (Anuric)؛ يُستخدم أحياناً للمساعدة في إزالة السوائل الزائدة بين الجلسات.'
    },
    hepaticAdjustment: 'يستخدم بحذر في تليف الكبد مع الاستسقاء؛ البدء بجرعة منخفضة لتفادي اعتلال الدماغ الكبدي الناتج عن اضطراب الشوارد.',
    contraindications: [
      'انقطاع البول التام (Anuria) غير المستجيب للعلاج',
      'فرط الحساسية المعروف للفوروسيميد أو السلفوناميدات (حساسية متصالبة نادرة)',
      'الجفاف الشديد أو نقص حجم الدم غير المصحح'
    ],
    mechanismOfAction: 'Inhibits the Na-K-2Cl cotransporter in the thick ascending loop of Henle, causing profound natriuresis and diuresis.',
    mechanismOfActionAr: 'يثبط ناقل الصوديوم-بوتاسيوم-كلوريد المشترك في الفرع الصاعد السميك من عروة هينلي، مسبباً إدراراً قوياً للصوديوم والماء.',
    halfLife: '~ 2 hours (prolonged in renal impairment)',
    monitoringParameters: [
      'الشوارد (البوتاسيوم، الصوديوم، المغنيسيوم) بشكل دوري',
      'وظائف الكلى (Creatinine, BUN)',
      'الوزن اليومي وعلامات الجفاف أو الاحتقان',
      'ضغط الدم عند الوقوف (Orthostatic hypotension)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله صباحاً لتفادي كثرة التبول ليلاً.',
      'يُنصح بزيادة تناول الأطعمة الغنية بالبوتاسيوم (الموز) لتعويض الفقد ما لم يُمنع طبياً.'
    ],
    pearls: [
      'عند الإعطاء الوريدي السريع (خاصة بجرعات عالية) قد يسبب سمية أذنية عابرة (Ototoxicity)؛ يُعطى ببطء لا يتجاوز 4 مجم/دقيقة.',
      'مقاومة الفوروسيميد (Diuretic Resistance) تُعالج بإضافة مدر ثيازيدي (مثل ميتولازون) للحصول على حصار متسلسل للنيفرون (Sequential Nephron Blockade).',
      'مع مثبطات SGLT2 (إمباجليفلوزين): تأثير إدراري تراكمي يزيد خطر الجفاف وانخفاض الضغط الانتصابي لدى كبار السن.'
    ]
  },
  {
    id: 'ramipril_enalapril',
    genericName: 'Ramipril / Enalapril (ACE Inhibitors)',
    genericNameAr: 'راميبريل / إينالابريل (مثبطات الإنزيم المحول للأنجيوتنسين)',
    brandNames: ['Tritace', 'Renitec', 'Amprace', 'تريتاس', 'رينيتك'],
    drugClass: 'ACE Inhibitor',
    drugClassAr: 'مثبط الإنزيم المحول للأنجيوتنسين (ACEi)',
    category: 'Rx',
    route: ['Oral'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-04',
    targetSpecialties: ['cardiology', 'internal_medicine', 'nursing'],
    keyHighlights: [
      'حجر أساس في علاج ارتفاع ضغط الدم وقصور القلب وحماية الكلى لدى مرضى السكري',
      'يسبب سعالاً جافاً مزعجاً لدى 10-20% من المرضى بسبب تراكم البراديكينين',
      'يتطلب غسيل 36 ساعة قبل البدء بإنترستو (Sacubitril/Valsartan) لتفادي الوذمة الوعائية'
    ],
    indications: [
      {
        indication: 'Hypertension',
        indicationAr: 'ارتفاع ضغط الدم',
        adultDose: 'Ramipril: Start 2.5 mg PO once daily, titrate to 10 mg daily. Enalapril: Start 5 mg PO once/twice daily, titrate to 40 mg daily.',
        adultDoseAr: 'راميبريل: البدء بـ 2.5 مجم فموياً مرة يومياً، والتصعيد حتى 10 مجم يومياً. إينالابريل: البدء بـ 5 مجم مرة أو مرتين يومياً حتى 40 مجم يومياً.',
        route: 'Oral'
      },
      {
        indication: 'Heart Failure with Reduced Ejection Fraction',
        indicationAr: 'قصور القلب مع انخفاض الكسر القذفي',
        adultDose: 'Ramipril: Start 1.25-2.5 mg PO daily, target 5 mg BID or 10 mg daily.',
        adultDoseAr: 'راميبريل: البدء بـ 1.25-2.5 مجم يومياً، والوصول لجرعة مستهدفة 5 مجم مرتين يومياً أو 10 مجم يومياً.',
        route: 'Oral'
      },
      {
        indication: 'Diabetic Nephropathy / Renal Protection',
        indicationAr: 'الحماية الكلوية لدى مرضى السكري',
        adultDose: 'Ramipril 5-10 mg PO once daily.',
        adultDoseAr: 'راميبريل 5-10 مجم فموياً مرة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة الابتدائية.',
      crcl10to50: 'يبدأ بنصف الجرعة الاعتيادية مع مراقبة لصيقة للبوتاسيوم ووظائف الكلى.',
      crclBelow10: 'يُستخدم بحذر شديد بجرعات منخفضة جداً؛ قد يُفضل تجنبه في الفشل الكلوي المتقدم غير المغسول.',
      hemodialysis: 'يُعطى بعد جلسة الغسيل (قابل للإزالة جزئياً بالغسيل)؛ جرعة مخفضة مع مراقبة الضغط.'
    },
    hepaticAdjustment: 'لا يتطلب تعديل جرعة روتيني، لكن يُراقب سريرياً في القصور الكبدي الشديد.',
    contraindications: [
      'تاريخ سابق للوذمة الوعائية المرتبطة بمثبطات ACE',
      'الحمل (مُشوّه للجنين في الثلثين الثاني والثالث)',
      'تضيق الشريان الكلوي الثنائي الشديد',
      'الاستخدام المتزامن مع Sacubitril/Valsartan أو خلال أقل من 36 ساعة من التحول بينهما'
    ],
    blackBoxWarning: 'Fetal toxicity: can cause injury and death to the developing fetus when used during pregnancy.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: سمية جنينية خطيرة قد تؤدي لإصابة الجنين أو وفاته عند الاستخدام أثناء الحمل.',
    mechanismOfAction: 'Inhibits angiotensin-converting enzyme, reducing angiotensin II formation and aldosterone secretion, while increasing bradykinin levels.',
    mechanismOfActionAr: 'يثبط إنزيم تحويل الأنجيوتنسين فيقلل تكوّن الأنجيوتنسين II وإفراز الألدوستيرون، مع ارتفاع مستوى البراديكينين المسبب للسعال والوذمة الوعائية.',
    halfLife: 'Ramipril (active metabolite ramiprilat): ~ 13-17 hours; Enalapril (active metabolite enalaprilat): ~ 11 hours',
    monitoringParameters: [
      'وظائف الكلى والبوتاسيوم خلال أسبوع إلى أسبوعين من البدء أو تعديل الجرعة',
      'ضغط الدم بشكل دوري',
      'ظهور السعال الجاف أو علامات الوذمة الوعائية (تورم الوجه/الشفاه/الحنجرة)'
    ],
    pregnancyCategory: 'X',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'تجنب بدائل الملح الغنية بالبوتاسيوم ومكملات البوتاسيوم لتفادي فرط بوتاسيوم الدم.',
      'لا يتأثر الامتصاص بشكل كبير بالطعام، يمكن تناوله مع أو بدون طعام.'
    ],
    pearls: [
      'السعال الجاف المرتبط بـ ACEi لا يستجيب لتغيير الجرعة؛ الحل الوحيد هو التحويل لحاصرات مستقبلات الأنجيوتنسين (ARBs).',
      'يجب فترة غسيل 36 ساعة كاملة عند التحويل من أو إلى إنترستو (Sacubitril/Valsartan) لتفادي الوذمة الوعائية القاتلة.',
      'الجمع مع مدرات بوتاسيوم أو مثبطات الألدوستيرون (سبيرونولاكتون) يحتاج مراقبة لصيقة لفرط بوتاسيوم الدم.'
    ]
  },
  {
    id: 'simvastatin_atorvastatin',
    genericName: 'Simvastatin / Atorvastatin (Statins)',
    genericNameAr: 'سيمفاستاتين / أتورفاستاتين (الستاتينات)',
    brandNames: ['Zocor', 'Lipitor', 'زوكور', 'ليبيتور'],
    drugClass: 'HMG-CoA Reductase Inhibitor',
    drugClassAr: 'مثبط إنزيم HMG-CoA Reductase',
    category: 'Rx',
    route: ['Oral (مساءً يُفضل للسيمفاستاتين)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-03',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يُستقلب معظمها (خاصة سيمفاستاتين) عبر CYP3A4 مما يجعلها عرضة لتفاعلات خطيرة مع مثبطات هذا الإنزيم',
      'خطر الاعتلال العضلي وانحلال العضلات يزيد بشكل كبير مع الجرعات العالية أو التفاعلات الدوائية',
      'سيمفاستاتين يُفضل إعطاؤه مساءً لتزامنه مع ذروة تصنيع الكوليسترول الكبدي ليلاً'
    ],
    indications: [
      {
        indication: 'Primary Prevention of Cardiovascular Disease (Hyperlipidemia)',
        indicationAr: 'الوقاية الأولية من أمراض القلب (ارتفاع الدهون)',
        adultDose: 'Atorvastatin: 10-20 mg PO once daily. Simvastatin: 10-20 mg PO once daily (evening).',
        adultDoseAr: 'أتورفاستاتين: 10-20 مجم فموياً مرة يومياً. سيمفاستاتين: 10-20 مجم مرة يومياً مساءً.',
        route: 'Oral'
      },
      {
        indication: 'High-Intensity Statin Therapy (Post-ACS, High ASCVD Risk)',
        indicationAr: 'علاج ستاتيني عالي الكثافة (بعد متلازمة تاجية حادة)',
        adultDose: 'Atorvastatin 40-80 mg PO once daily.',
        adultDoseAr: 'أتورفاستاتين 40-80 مجم فموياً مرة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'لا يتطلب تعديل جرعة روتيني لأتورفاستاتين؛ يُحذر من جرعات سيمفاستاتين العالية.',
      crclBelow10: 'يُبدأ بجرعة منخفضة مع مراقبة لصيقة للأعراض العضلية.',
      hemodialysis: 'لا يُزال بالغسيل الكلوي؛ لا حاجة لجرعة إضافية.'
    },
    hepaticAdjustment: 'مضاد استطباب في أمراض الكبد النشطة أو الارتفاع غير المبرر لإنزيمات الكبد (> 3 أضعاف الحد الطبيعي).',
    contraindications: [
      'أمراض الكبد النشطة أو الحاد',
      'الحمل والرضاعة',
      'الاستخدام المتزامن مع مثبطات CYP3A4 القوية (مثل باكسلوفيد) خاصة مع سيمفاستاتين'
    ],
    mechanismOfAction: 'Competitively inhibits HMG-CoA reductase, the rate-limiting enzyme in hepatic cholesterol synthesis, upregulating LDL receptors.',
    mechanismOfActionAr: 'يثبط تنافسياً إنزيم HMG-CoA reductase المحدد لسرعة تصنيع الكوليسترول الكبدي، مما يزيد التعبير عن مستقبلات LDL ويخفض مستواه بالدم.',
    halfLife: 'Atorvastatin: ~ 14 hours (active metabolites up to 20-30 hours); Simvastatin: ~ 2-3 hours',
    monitoringParameters: [
      'صورة الدهون (LDL, HDL, Triglycerides) بعد 4-12 أسبوع من بدء العلاج',
      'إنزيمات الكبد (ALT) عند وجود أعراض أو عوامل خطورة',
      'أعراض الاعتلال العضلي (ألم أو ضعف عضلي غير مبرر) وفحص CK عند الاشتباه'
    ],
    pregnancyCategory: 'X',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'عصير الجريب فروت (خاصة مع سيمفاستاتين) يثبط CYP3A4 المعوي ويرفع التركيز الدموي بشكل خطير؛ يُمنع تماماً.',
      'لا يتأثر الأتورفاستاتين بعصير الجريب فروت بنفس درجة السيمفاستاتين لكن يُنصح بالحذر.'
    ],
    pearls: [
      'مع باكسلوفيد (مضاد كورونا): يجب إيقاف سيمفاستاتين/لوفاستاتين تماماً، وإيقاف أتورفاستاتين مؤقتاً خلال وبعد العلاج بـ3-5 أيام.',
      'الاعتلال العضلي البسيط (ألم بدون ارتفاع CK كبير) لا يستدعي دائماً وقف الدواء؛ يمكن تجربة ستاتين آخر أو تقليل الجرعة.',
      'روزوفاستاتين وبرافاستاتين أقل اعتماداً على CYP3A4 ويُعتبران بديلاً أكثر أماناً عند وجود تفاعلات دوائية محتملة.'
    ]
  },
  {
    id: 'valproic_acid',
    genericName: 'Valproic Acid / Sodium Valproate',
    genericNameAr: 'حمض الفالبرويك / فالبروات الصوديوم',
    brandNames: ['Depakine', 'Depakote', 'ديباكين'],
    drugClass: 'Anticonvulsant / Mood Stabilizer',
    drugClassAr: 'مضاد صرع ومثبت مزاج',
    category: 'Rx',
    route: ['Oral', 'Intravenous'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-02',
    targetSpecialties: ['internal_medicine', 'icu_emergency', 'pharmacy', 'pediatrics'],
    keyHighlights: [
      'خطر كارثي من انخفاض مستواه الدموي بنسبة تصل 80-90% خلال 24 ساعة عند الجمع مع الكاربابينيمات',
      'مُشوّه للجنين بدرجة عالية (عيوب الأنبوب العصبي)؛ مضاد استطباب في الحمل لعلاج الصداع النصفي',
      'يحتاج مراقبة وظائف الكبد والصفائح الدموية دورياً خاصة في بداية العلاج'
    ],
    indications: [
      {
        indication: 'Epilepsy (Generalized & Focal Seizures)',
        indicationAr: 'الصرع (النوبات المعممة والبؤرية)',
        adultDose: '10-15 mg/kg/day PO in divided doses, titrate weekly to 1000-2000 mg/day (target level 50-100 mcg/mL).',
        adultDoseAr: '10-15 مجم/كجم/يوم فموياً مقسمة على جرعات، مع رفع الجرعة أسبوعياً حتى 1000-2000 مجم/يوم (المستوى المستهدف 50-100 ميكروجرام/مل).',
        route: 'Oral'
      },
      {
        indication: 'Bipolar Disorder (Acute Mania)',
        indicationAr: 'اضطراب ثنائي القطب (نوبة الهوس الحادة)',
        adultDose: '750 mg/day PO in divided doses, titrate to max 60 mg/kg/day.',
        adultDoseAr: '750 مجم/يوم فموياً مقسمة على جرعات، مع رفع الجرعة حتى الحد الأقصى 60 مجم/كجم/يوم.',
        route: 'Oral'
      },
      {
        indication: 'Status Epilepticus (IV)',
        indicationAr: 'الحالة الصرعية المستمرة (وريدياً)',
        adultDose: '20-40 mg/kg IV loading dose over 10 minutes, then maintenance infusion.',
        adultDoseAr: 'جرعة تحميل وريدية 20-40 مجم/كجم خلال 10 دقائق، ثم تسريب مستمر للمداومة.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة.',
      crcl10to50: 'لا يتطلب تعديل جرعة روتيني؛ مراقبة المستوى الحر (Free level) إذا كان نقص الألبومين موجوداً.',
      crclBelow10: 'قد يحتاج تخفيض الجرعة مع مراقبة المستوى الحر للدواء وليس الكلي فقط.',
      hemodialysis: 'يُزال جزئياً بالغسيل الكلوي؛ قد يحتاج جرعة إضافية بعد الجلسة.'
    },
    hepaticAdjustment: 'مضاد استطباب في أمراض الكبد الحادة أو الشديدة؛ يُراقب ALT/AST قبل البدء وبشكل دوري خاصة في أول 6 أشهر.',
    contraindications: [
      'أمراض الكبد النشطة أو تاريخ سابق للسمية الكبدية مع فالبروات',
      'اضطرابات دورة اليوريا (Urea Cycle Disorders)',
      'الحمل لعلاج الصداع النصفي (مضاد استطباب قطعي)',
      'الاستخدام المتزامن مع الكاربابينيمات (ميروبينيم، إيميبينيم)'
    ],
    blackBoxWarning: 'Hepatotoxicity (fatal in rare cases), teratogenicity (neural tube defects), and pancreatitis.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: سمية كبدية (قد تكون قاتلة في حالات نادرة)، تشوهات جنينية (عيوب الأنبوب العصبي)، والتهاب البنكرياس الحاد.',
    mechanismOfAction: 'Increases GABAergic transmission and blocks voltage-gated sodium channels, stabilizing neuronal membranes and reducing seizure activity.',
    mechanismOfActionAr: 'يزيد النقل العصبي عبر GABA ويثبط قنوات الصوديوم المعتمدة على الفولتية، مما يثبط الغشاء العصبي ويقلل النشاط التشنجي.',
    halfLife: '~ 9 to 16 hours',
    monitoringParameters: [
      'المستوى الدموي العلاجي (50-100 mcg/mL) خاصة عند تغيير الجرعة أو إضافة أدوية متفاعلة',
      'وظائف الكبد (ALT, AST, Ammonia) خاصة في الأشهر الستة الأولى',
      'تعداد الصفائح الدموية (قد يسبب قلة الصفائح)',
      'علامات التهاب البنكرياس (ألم بطني حاد)'
    ],
    pregnancyCategory: 'X',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية كبرى؛ يُفضل تناوله مع الطعام لتقليل اضطرابات المعدة.'
    ],
    pearls: [
      'تفاعل الكاربابينيمات (ميروبينيم) مع الفالبروات خطير جداً ولا يُعالج برفع الجرعة؛ يجب تبديل المضاد الحيوي أو مضاد الصرع.',
      'ارتفاع الأمونيا مع أعراض تخليط ذهني (حتى مع وظائف كبد طبيعية) قد يشير لاعتلال دماغي ناتج عن فرط الأمونيا ويستدعي التقييم الفوري.',
      'يُستخدم بحذر شديد في الأطفال أقل من سنتين لارتفاع خطر السمية الكبدية القاتلة.'
    ]
  },
  {
    id: 'ibuprofen_ketorolac',
    genericName: 'Ibuprofen / Ketorolac (NSAIDs)',
    genericNameAr: 'إيبوبروفين / كيتورولاك (مضادات الالتهاب غير الستيرويدية)',
    brandNames: ['Brufen', 'Toradol', 'بروفين', 'تورادول'],
    drugClass: 'Nonsteroidal Anti-Inflammatory Drug (NSAID)',
    drugClassAr: 'مضاد التهاب غير ستيرويدي',
    category: 'Rx',
    route: ['Oral', 'Intravenous/Intramuscular (كيتورولاك)'],
    isFeaturedToday: false,
    dateFeatured: '2026-08-01',
    targetSpecialties: ['internal_medicine', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'كيتورولاك له حد أقصى صارم لمدة الاستخدام (5 أيام إجمالاً) لخطورة النزيف الهضمي والكلوي',
      'يرفع خطر النزيف بشدة عند الجمع مع مضادات التخثر (وارفارين، أبيكسابان)',
      'يُجنّب قدر الإمكان في المرضى كبار السن أو ذوي القصور الكلوي'
    ],
    indications: [
      {
        indication: 'Mild to Moderate Pain & Inflammation',
        indicationAr: 'الألم والالتهاب الخفيف إلى المتوسط',
        adultDose: 'Ibuprofen 400-800 mg PO every 6-8 hours (max 3200 mg/day).',
        adultDoseAr: 'إيبوبروفين 400-800 مجم فموياً كل 6-8 ساعات (الحد الأقصى 3200 مجم/يوم).',
        route: 'Oral'
      },
      {
        indication: 'Acute Moderate-Severe Pain (Postoperative)',
        indicationAr: 'الألم الحاد المتوسط إلى الشديد (بعد العمليات)',
        adultDose: 'Ketorolac 30 mg IV/IM every 6 hours (max 120 mg/day); max duration 5 days total.',
        adultDoseAr: 'كيتورولاك 30 مجم وريدياً أو عضلياً كل 6 ساعات (الحد الأقصى 120 مجم/يوم)؛ الحد الأقصى للاستخدام 5 أيام إجمالاً.',
        route: 'IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يتطلب تعديل الجرعة، لكن يُستخدم بأقل جرعة فعالة ولأقصر مدة.',
      crcl10to50: 'يُجنّب قدر الإمكان؛ إن لزم الاستخدام، جرعات منخفضة مع مراقبة لصيقة لوظائف الكلى.',
      crclBelow10: 'مضاد استطباب نسبي؛ خطر مرتفع لتدهور وظائف الكلى الحاد.',
      hemodialysis: 'يُجنّب الاستخدام؛ خطر مرتفع للنزيف ولا يُزال بفعالية بالغسيل.'
    },
    hepaticAdjustment: 'يستخدم بحذر في القصور الكبدي؛ يُجنّب في أمراض الكبد المتقدمة لخطر النزيف واحتباس السوائل.',
    contraindications: [
      'قرحة هضمية نشطة أو نزيف هضمي حديث',
      'القصور الكلوي المتقدم أو الجفاف الشديد',
      'الاستخدام حول عملية جراحة المجازة التاجية (CABG)',
      'الثلث الثالث من الحمل (إغلاق مبكر للقناة الشريانية الجنينية)'
    ],
    mechanismOfAction: 'Nonselectively inhibits cyclooxygenase enzymes (COX-1 and COX-2), reducing prostaglandin synthesis responsible for pain, inflammation, and fever.',
    mechanismOfActionAr: 'يثبط إنزيمي الأكسدة الحلقية COX-1 وCOX-2 بشكل غير انتقائي، مما يقلل تصنيع البروستاجلاندين المسؤول عن الألم والالتهاب والحمى.',
    halfLife: 'Ibuprofen: ~ 2 hours; Ketorolac: ~ 5 hours',
    monitoringParameters: [
      'وظائف الكلى (Creatinine) خاصة قبل البدء وفي الاستخدام المطول',
      'علامات النزيف الهضمي (البراز الأسود، فقر الدم)',
      'ضغط الدم (قد يسبب احتباس سوائل وارتفاع ضغط)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله مع الطعام لتقليل تهيج المعدة.',
      'تجنب الكحول لتقليل خطر النزيف الهضمي.'
    ],
    pearls: [
      'كيتورولاك ممنوع استخدامه لأكثر من 5 أيام إجمالاً (وريدي + فموي مجتمعين) بسبب التراكم السام.',
      'مع مضادات التخثر (أبيكسابان، وارفارين): خطر نزيف مضاعف؛ يُفضل الباراسيتامول كبديل آمن للألم.',
      'يُعتبر كيتورولاك مسكناً قوياً يعادل فاعلية بعض الأفيونيات دون آثارها الإدمانية، لكن مخاطره الهضمية والكلوية أعلى بكثير من NSAIDs الفموية الاعتيادية.'
    ]
  },
  {
    id: 'contrast_media',
    genericName: 'Iodinated Radiocontrast Media',
    genericNameAr: 'الصبغة الإشعاعية اليودية (صبغة الأشعة المقطعية)',
    brandNames: ['Omnipaque', 'Visipaque', 'أومنيباك', 'فيزيباك'],
    drugClass: 'Radiographic Contrast Agent',
    drugClassAr: 'عامل تباين إشعاعي',
    category: 'Rx',
    route: ['Intravenous'],
    isFeaturedToday: false,
    dateFeatured: '2026-07-31',
    targetSpecialties: ['internal_medicine', 'icu_emergency', 'cardiology', 'pharmacy'],
    keyHighlights: [
      'السبب الرئيسي الثالث للفشل الكلوي الحاد المكتسب داخل المستشفى',
      'يجب إيقاف الميتفورمين قبل أو عند إعطاء الصبغة في مرضى القصور الكلوي المتوسط',
      'الترطيب الوريدي قبل وبعد الإجراء هو أهم إجراء وقائي مثبت لتقليل الاعتلال الكلوي بالصبغة'
    ],
    indications: [
      {
        indication: 'Contrast-Enhanced CT / Angiography',
        indicationAr: 'التصوير المقطعي أو تصوير الأوعية بالصبغة',
        adultDose: 'Dose varies by study and body weight, typically 50-150 mL IV per procedure (per radiology protocol).',
        adultDoseAr: 'الجرعة تختلف حسب نوع الفحص ووزن الجسم، عادة 50-150 مل وريدياً حسب بروتوكول الأشعة.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'خطر منخفض نسبياً؛ يُنصح بالترطيب الوقائي في المرضى ذوي عوامل الخطورة الإضافية.',
      crcl10to50: 'خطر مرتفع للاعتلال الكلوي بالصبغة؛ يتطلب ترطيب وريدي وقائي وإيقاف الميتفورمين والأدوية السامة كلوياً.',
      crclBelow10: 'يُجنّب إن أمكن أو يُستبدل بتصوير بديل لا يعتمد على اليود (مثل الرنين المغناطيسي)؛ إن لزم الأمر يُستخدم بأقل حجم ممكن.',
      hemodialysis: 'يمكن إزالته بالغسيل الكلوي إذا لزم بعد الإجراء مباشرة في حالات نادرة شديدة الخطورة.'
    },
    hepaticAdjustment: 'لا يتطلب تعديل جرعة كبدي؛ الإطراح كلوي بشكل أساسي.',
    contraindications: [
      'تاريخ سابق لتفاعل تحسسي شديد تجاه صبغة اليود',
      'فرط نشاط الغدة الدرقية غير المُعالج (خطر أزمة درقية)',
      'الفشل الكلوي الحاد غير المُقيّم'
    ],
    mechanismOfAction: 'Iodine-based molecules absorb X-rays, providing radiographic opacity to enhance visualization of blood vessels and organs; can cause direct renal tubular toxicity and medullary hypoxia.',
    mechanismOfActionAr: 'جزيئات تحتوي على اليود تمتص الأشعة السينية فتعطي تبايناً إشعاعياً يُحسّن رؤية الأوعية الدموية والأعضاء؛ وقد تسبب سمية مباشرة للنبيبات الكلوية ونقص أكسجين في لب الكلية.',
    halfLife: '~ 2 hours (renal elimination, prolonged in renal impairment)',
    monitoringParameters: [
      'وظائف الكلى (Creatinine, eGFR) قبل الإجراء وبعده بـ 48-72 ساعة في المرضى عاليي الخطورة',
      'حالة الترطيب قبل وبعد الإجراء',
      'أعراض التحسس الفوري (طفح، ضيق تنفس، هبوط ضغط) أثناء وبعد الحقن مباشرة'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية مباشرة؛ يُنصح بالصيام القصير قبل بعض الإجراءات حسب بروتوكول القسم.'
    ],
    pearls: [
      'إيقاف الميتفورمين وقت إعطاء الصبغة في مرضى eGFR بين 30-60، وعدم استئنافه إلا بعد تأكيد سلامة وظائف الكلى بعد 48 ساعة.',
      'الترطيب بمحلول ملحي طبيعي (0.9% NaCl) قبل وبعد الإجراء هو التدخل الوقائي الوحيد المثبت علمياً بشكل قوي ضد الاعتلال الكلوي بالصبغة.',
      'يُفرّق بين الحساسية الحقيقية لليود وبين كون المريض "حساساً من المأكولات البحرية" الذي لا يُعد مؤشراً موثوقاً لرد فعل تجاه الصبغة.'
    ]
  },
  {
    id: 'azithromycin',
    genericName: 'Azithromycin',
    genericNameAr: 'أزيثرومايسين',
    brandNames: ['Zithromax', 'Z-Pak', 'زيثروماكس'],
    drugClass: 'Macrolide Antibiotic',
    drugClassAr: 'مضاد حيوي ماكروليد',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'infectious_diseases', 'internal_medicine'],
    keyHighlights: [
      'جرعة واحدة يومياً بسبب نصف العمر الطويل جداً (68 ساعة)',
      'يتراكم داخل الخلايا ويستمر تأثيره بعد إيقافه لعدة أيام',
      'يطيل فترة QT - احذر مع أدوية أخرى مطيلة لها'
    ],
    indications: [
      {
        indication: 'Community-acquired pneumonia / Upper respiratory infections',
        indicationAr: 'التهاب رئوي مكتسب من المجتمع / التهابات الجهاز التنفسي العلوي',
        adultDose: '500 mg PO on day 1, then 250 mg PO once daily on days 2-5',
        adultDoseAr: '500 مج فموياً يوم 1، ثم 250 مج يومياً من اليوم 2 إلى 5',
        pediatricDose: '10 mg/kg PO on day 1 (max 500 mg), then 5 mg/kg/day on days 2-5',
        pediatricDoseAr: '10 مج/كجم فموياً يوم 1 (حد أقصى 500 مج)، ثم 5 مج/كجم يومياً من اليوم 2 إلى 5',
        route: 'PO'
      },
      {
        indication: 'Chlamydia trachomatis infection',
        indicationAr: 'عدوى الكلاميديا التناسلية',
        adultDose: '1 g PO as a single dose',
        adultDoseAr: '1 جرام فموياً جرعة واحدة',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; use with caution',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; discontinue if signs of hepatitis occur',
    contraindications: [
      'فرط الحساسية لأي ماكروليد',
      'تاريخ اليرقان الركودي الصفراوي أو خلل وظائف الكبد مع استخدام سابق للأزيثرومايسين',
      'إطالة QT الخلقية أو الحادة'
    ],
    mechanismOfAction: 'Binds to the 50S ribosomal subunit, inhibiting bacterial protein synthesis (bacteriostatic)',
    mechanismOfActionAr: 'يرتبط بالوحدة الريبوسومية 50S فيثبط تخليق البروتين البكتيري (مثبط للنمو)',
    halfLife: '68 hours (tissue half-life)',
    monitoringParameters: [
      'تخطيط القلب (ECG) في مرضى الخطورة العالية لإطالة QT',
      'وظائف الكبد عند الاستخدام المطول',
      'الاستجابة السريرية والأعراض'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'الطعام الدسم يقلل امتصاص الأقراص العادية قليلاً، لا يؤثر على الكبسولات المعوية',
      'مضادات الحموضة المحتوية على الألومنيوم أو المغنيسيوم تقلل الامتصاص - يفصل بساعتين'
    ],
    pearls: [
      'الدواء المفضل للمرضى الذين لا يتحملون البنسلين في عدوى الجهاز التنفسي',
      'لا يحتاج تعديل جرعة في القصور الكلوي - ميزة كبيرة مقارنة بالماكروليدات الأخرى',
      'كورس Z-Pak الشهير (5 أيام) يعطي تغطية علاجية تعادل 10 أيام بسبب التراكم النسيجي'
    ]
  },
  {
    id: 'ceftriaxone',
    genericName: 'Ceftriaxone',
    genericNameAr: 'سيفترياكسون',
    brandNames: ['Rocephin', 'روسيفين'],
    drugClass: 'Third-Generation Cephalosporin',
    drugClassAr: 'سيفالوسبورين من الجيل الثالث',
    category: 'Rx',
    route: ['IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'infectious_diseases', 'pediatrics', 'nursing'],
    keyHighlights: [
      'لا يُعطى مع محاليل الكالسيوم الوريدية في حديثي الولادة - خطر ترسب قاتل',
      'يفرز في الصفراء والبول - لا يحتاج تعديل كلوي في معظم الحالات',
      'جرعة واحدة يومياً تسهل العلاج خارج المستشفى (OPAT)'
    ],
    indications: [
      {
        indication: 'Meningitis (empiric therapy)',
        indicationAr: 'التهاب السحايا (علاج تجريبي)',
        adultDose: '2 g IV every 12 hours',
        adultDoseAr: '2 جرام وريدي كل 12 ساعة',
        pediatricDose: '100 mg/kg/day IV divided every 12-24 hours (max 4 g/day)',
        pediatricDoseAr: '100 مج/كجم/يوم وريدي مقسمة كل 12-24 ساعة (حد أقصى 4 جم/يوم)',
        route: 'IV'
      },
      {
        indication: 'Community-acquired pneumonia / Intra-abdominal infection',
        indicationAr: 'التهاب رئوي مكتسب من المجتمع / عدوى داخل البطن',
        adultDose: '1-2 g IV/IM once daily',
        adultDoseAr: '1-2 جرام وريدي/عضلي مرة يومياً',
        route: 'IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment typically needed; monitor levels if combined hepatic/renal failure',
      hemodialysis: 'Not significantly removed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Max 2 g/day if both hepatic and renal impairment present simultaneously',
    contraindications: [
      'فرط الحساسية للسيفالوسبورينات',
      'حديثو الولادة (خاصة الخدج) الذين يتلقون أو سيتلقون محاليل كالسيوم وريدية - خطر ترسب قاتل في الرئة والكلى',
      'حديثو الولادة المصابون بفرط بيليروبين الدم'
    ],
    blackBoxWarning: 'Fatal reactions with calcium-containing solutions in neonates: concomitant use of ceftriaxone and calcium-containing IV products can cause fatal calcium-ceftriaxone precipitates in neonatal lungs and kidneys',
    blackBoxWarningAr: 'تفاعلات قاتلة مع محاليل الكالسيوم في حديثي الولادة: الاستخدام المتزامن للسيفترياكسون مع محاليل الكالسيوم الوريدية قد يسبب ترسبات قاتلة في رئة وكلى حديثي الولادة',
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding to penicillin-binding proteins',
    mechanismOfActionAr: 'يثبط تخليق جدار الخلية البكتيرية عن طريق الارتباط ببروتينات ربط البنسلين',
    halfLife: '5.8-8.7 hours',
    monitoringParameters: [
      'علامات الحساسية المفرطة',
      'وظائف الكلى والكبد',
      'علامات التهاب الكيس الصفراوي الكاذب (pseudolithiasis)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية معروفة ذات أهمية سريرية'
    ],
    pearls: [
      'لا يُخلط أبداً مع محاليل تحتوي على كالسيوم (مثل رينجر لاكتات) في نفس الخط الوريدي حتى في البالغين',
      'يُستخدم على نطاق واسع في العلاج المنزلي بالمضادات الوريدية (OPAT) بسبب جرعته اليومية الواحدة',
      'قد يسبب ترسب حصوات صفراوية كاذبة قابلة للعكس عند إيقاف الدواء'
    ]
  },
  {
    id: 'prednisone',
    genericName: 'Prednisone',
    genericNameAr: 'بريدنيزون',
    brandNames: ['Deltasone', 'بريدنيزون'],
    drugClass: 'Systemic Corticosteroid',
    drugClassAr: 'كورتيكوستيرويد جهازي',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يجب تدريج الإيقاف (tapering) عند الاستخدام لأكثر من 2-3 أسابيع لتجنب قصور الكظر',
      'يُعطى صباحاً لتقليد الإيقاع اليومي الطبيعي للكورتيزول',
      'يحتاج تحويل كبدي إلى الشكل الفعال بريدنيزولون'
    ],
    indications: [
      {
        indication: 'Anti-inflammatory / Immunosuppressive therapy (e.g., asthma exacerbation, autoimmune disease)',
        indicationAr: 'علاج مضاد للالتهاب / مثبط للمناعة (مثل نوبة الربو، أمراض المناعة الذاتية)',
        adultDose: '5-60 mg PO once daily, depending on indication and severity',
        adultDoseAr: '5-60 مج فموياً مرة يومياً حسب دواعي الاستعمال والشدة',
        pediatricDose: '0.5-2 mg/kg/day PO divided once or twice daily',
        pediatricDoseAr: '0.5-2 مج/كجم/يوم فموياً مرة أو مرتين يومياً',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'In severe hepatic impairment, consider prednisolone directly as prednisone requires hepatic activation',
    contraindications: [
      'العدوى الفطرية الجهازية النشطة',
      'فرط الحساسية للبريدنيزون',
      'استخدام لقاحات حية في المرضى على جرعات مثبطة للمناعة'
    ],
    mechanismOfAction: 'Binds to glucocorticoid receptors, suppressing inflammatory gene transcription and immune cell function',
    mechanismOfActionAr: 'يرتبط بمستقبلات الجلوكوكورتيكويد فيثبط نسخ الجينات الالتهابية ووظيفة الخلايا المناعية',
    halfLife: '2-3 hours (biological effect 18-36 hours)',
    monitoringParameters: [
      'سكر الدم',
      'ضغط الدم',
      'كثافة العظام عند الاستخدام المزمن',
      'علامات العدوى المقنعة',
      'الوزن والسوائل'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُفضل تناوله مع الطعام لتقليل تهيج المعدة',
      'يزيد الحاجة لمراقبة السكر مع الأطعمة عالية السكريات'
    ],
    pearls: [
      'لا يُوقف فجأة بعد استخدام أكثر من 3 أسابيع - يجب التدريج التدريجي لتجنب أزمة أديسون',
      'يزيد خطر هشاشة العظام والقرحة الهضمية والعدوى عند الاستخدام المزمن',
      'يُفضل إعطاؤه في الصباح الباكر لتقليل تثبيط محور الكظر النخامي'
    ]
  },
  {
    id: 'digoxin',
    genericName: 'Digoxin',
    genericNameAr: 'ديجوكسين',
    brandNames: ['Lanoxin', 'لانوكسين'],
    drugClass: 'Cardiac Glycoside',
    drugClassAr: 'جليكوسيد قلبي',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'نطاق علاجي ضيق جداً - مراقبة المستوى الدموي ضرورية (0.5-0.9 ng/mL للفشل القلبي)',
      'نقص بوتاسيوم الدم يزيد خطر التسمم الديجوكسيني بشدة',
      'يوجد ترياق نوعي: Digoxin Immune Fab (DigiFab) للتسمم الحاد'
    ],
    indications: [
      {
        indication: 'Heart failure with reduced ejection fraction / Atrial fibrillation (rate control)',
        indicationAr: 'فشل القلب مع انخفاض الكسر القذفي / الرجفان الأذيني (للتحكم في المعدل)',
        adultDose: 'Loading: 0.25-0.5 mg IV/PO then 0.25 mg every 6-8h to total 0.75-1.5 mg; Maintenance: 0.125-0.25 mg once daily',
        adultDoseAr: 'جرعة تحميل: 0.25-0.5 مج وريدي/فموي ثم 0.25 مج كل 6-8 ساعات حتى إجمالي 0.75-1.5 مج؛ جرعة صيانة: 0.125-0.25 مج يومياً',
        maxDose: '1.5 mg loading dose total',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce maintenance dose by 25-50%; monitor levels closely',
      crclBelow10: 'Reduce maintenance dose by 50-75%; extend dosing interval; monitor levels closely',
      hemodialysis: 'Not significantly dialyzed (large volume of distribution); no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment; digoxin is primarily renally eliminated',
    contraindications: [
      'الرجفان البطيني',
      'اعتلال عضلة القلب الضخامي الانسدادي',
      'الحصار الأذيني البطيني من الدرجة الثانية أو الثالثة بدون جهاز تنظيم ضربات',
      'متلازمة وولف باركنسون وايت مع الرجفان الأذيني'
    ],
    mechanismOfAction: 'Inhibits Na+/K+-ATPase pump, increasing intracellular calcium and myocardial contractility (positive inotrope); also increases vagal tone slowing AV conduction',
    mechanismOfActionAr: 'يثبط مضخة Na+/K+-ATPase فيزيد الكالسيوم داخل الخلية وقوة انقباض عضلة القلب؛ كما يزيد النغمة المبهمية فيبطئ التوصيل الأذيني البطيني',
    halfLife: '36-48 hours (longer in renal impairment)',
    monitoringParameters: [
      'مستوى الديجوكسين الدموي (0.5-0.9 ng/mL)',
      'البوتاسيوم والمغنيسيوم والكالسيوم في الدم',
      'وظائف الكلى',
      'تخطيط القلب لعلامات التسمم (بطء القلب، اضطراب النظم)',
      'الأعراض: غثيان، تقيؤ، اضطرابات بصرية (رؤية صفراء/خضراء)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'الألياف العالية (نخالة الشوفان) قد تقلل الامتصاص - يفصل بساعتين',
      'لا يُعطى مع مضادات الحموضة في نفس الوقت'
    ],
    pearls: [
      'نقص بوتاسيوم أو مغنيسيوم الدم يزيد حساسية القلب لتأثير الديجوكسين السام حتى مع مستوى دموي طبيعي',
      'التفاعلات الدوائية الشائعة: الأميودارون والفيراباميل والكينيدين ترفع مستوى الديجوكسين بشكل كبير',
      'الأعراض المبكرة للتسمم غالباً هضمية (غثيان، فقدان شهية) قبل ظهور اضطرابات النظم'
    ]
  },
  {
    id: 'phenytoin',
    genericName: 'Phenytoin',
    genericNameAr: 'فينيتوين',
    brandNames: ['Dilantin', 'ديلانتين'],
    drugClass: 'Hydantoin Anticonvulsant',
    drugClassAr: 'مضاد اختلاج من فئة الهيدانتوين',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'حركية غير خطية (zero-order) - زيادة بسيطة في الجرعة قد تسبب ارتفاع كبير في المستوى الدموي',
      'يجب تصحيح المستوى الدموي حسب الألبومين في نقص بروتين الدم',
      'لا يُعطى وريدياً بمعدل أسرع من 50 mg/min لخطر اضطراب النظم القلبي وانخفاض الضغط'
    ],
    indications: [
      {
        indication: 'Status epilepticus / Tonic-clonic and partial seizures',
        indicationAr: 'الحالة الصرعية / نوبات الصرع التوترية الرمعية والجزئية',
        adultDose: 'Loading: 15-20 mg/kg IV at max rate 50 mg/min; Maintenance: 100 mg PO/IV every 8 hours',
        adultDoseAr: 'جرعة تحميل: 15-20 مج/كجم وريدي بمعدل أقصى 50 مج/دقيقة؛ جرعة صيانة: 100 مج فموي/وريدي كل 8 ساعات',
        pediatricDose: 'Loading: 15-20 mg/kg IV; Maintenance: 4-8 mg/kg/day divided every 8-12 hours',
        pediatricDoseAr: 'جرعة تحميل: 15-20 مج/كجم وريدي؛ جرعة صيانة: 4-8 مج/كجم/يوم مقسمة كل 8-12 ساعة',
        maxDose: 'Infusion rate not to exceed 50 mg/min (25 mg/min in elderly)',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed; monitor free phenytoin level',
      crclBelow10: 'No adjustment needed; monitor free phenytoin level closely due to altered protein binding',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution; reduce dose in significant hepatic impairment and monitor levels closely',
    contraindications: [
      'فرط الحساسية للهيدانتوينات',
      'الحصار الأذيني البطيني من الدرجة الثانية أو الثالثة أو بطء القلب الجيبي الشديد (للشكل الوريدي)',
      'بورفيريا حادة متقطعة'
    ],
    blackBoxWarning: 'Cardiovascular risk with rapid IV administration: rapid IV infusion can cause severe hypotension and cardiac arrhythmias; infusion rate must not exceed 50 mg/min',
    blackBoxWarningAr: 'خطورة قلبية وعائية مع الحقن الوريدي السريع: الحقن الوريدي السريع قد يسبب انخفاض ضغط شديد واضطرابات نظم قلبي؛ يجب ألا يتجاوز معدل التسريب 50 مج/دقيقة',
    mechanismOfAction: 'Blocks voltage-gated sodium channels, stabilizing neuronal membranes and reducing repetitive neuronal firing',
    mechanismOfActionAr: 'يحجب قنوات الصوديوم المعتمدة على الجهد فيثبت الأغشية العصبية ويقلل الإطلاق العصبي المتكرر',
    halfLife: '7-42 hours (dose-dependent, non-linear kinetics)',
    monitoringParameters: [
      'المستوى الدموي للفينيتوين (المدى العلاجي الكلي: 10-20 mcg/mL، الحر: 1-2 mcg/mL)',
      'الألبومين في الدم لتصحيح المستوى في نقص بروتين الدم',
      'تخطيط القلب والضغط أثناء الحقن الوريدي',
      'علامات التسمم (رأرأة، ترنح، تخليط ذهني)',
      'تعداد الدم الكامل ووظائف الكبد دورياً'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'التغذية الأنبوبية (enteral feeding) تقلل امتصاصه بشكل كبير - يفصل بساعتين قبل وبعد',
      'حمض الفوليك قد يقلل مستوى الفينيتوين الدموي'
    ],
    pearls: [
      'الحركية غير الخطية تعني أن زيادة الجرعة بنسبة صغيرة قد تؤدي لقفزة كبيرة وغير متناسبة في المستوى الدموي والتسمم',
      'الفوسفينيتوين (Fosphenytoin) بديل أكثر أماناً للحقن الوريدي السريع وفي العضل',
      'يصحح المستوى الدموي حسب معادلة: Corrected = Measured / ((0.2 × Albumin) + 0.1)'
    ]
  },
  {
    id: 'heparin_unfractionated',
    genericName: 'Heparin (Unfractionated)',
    genericNameAr: 'هيبارين غير مجزأ',
    brandNames: ['Heparin Sodium', 'هيبارين صوديوم'],
    drugClass: 'Anticoagulant',
    drugClassAr: 'مضاد تخثر',
    category: 'Rx',
    route: ['IV', 'SC'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'nursing', 'pharmacy'],
    keyHighlights: [
      'يُفضل عن الإينوكسابارين في القصور الكلوي الشديد لأنه لا يعتمد على الكلى للإفراز',
      'نصف عمر قصير (60-90 دقيقة) يجعله مثالياً في الحالات التي تحتاج إيقاف سريع (قبل الجراحة)',
      'خطر نقص الصفائح المحرض بالهيبارين (HIT) - يراقب تعداد الصفائح'
    ],
    indications: [
      {
        indication: 'Acute venous thromboembolism / ACS / Anticoagulation bridging',
        indicationAr: 'الانصمام الخثاري الوريدي الحاد / المتلازمة التاجية الحادة / الربط العلاجي بمضادات التخثر',
        adultDose: 'Bolus 80 units/kg IV then infusion 18 units/kg/hour, adjusted per aPTT protocol',
        adultDoseAr: 'جرعة بلعية 80 وحدة/كجم وريدي ثم تسريب 18 وحدة/كجم/ساعة، يُعدل حسب بروتوكول aPTT',
        route: 'IV continuous infusion'
      },
      {
        indication: 'VTE prophylaxis',
        indicationAr: 'الوقاية من الانصمام الخثاري الوريدي',
        adultDose: '5000 units SC every 8-12 hours',
        adultDoseAr: '5000 وحدة تحت الجلد كل 8-12 ساعة',
        route: 'SC'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed - preferred over LMWH in severe renal impairment',
      hemodialysis: 'No adjustment needed; commonly used for dialysis circuit anticoagulation'
    },
    hepaticAdjustment: 'Use with caution in severe hepatic impairment due to coagulopathy risk',
    contraindications: [
      'نزيف نشط غير محكوم',
      'نقص الصفائح المحرض بالهيبارين (HIT) الحالي أو في التاريخ المرضي',
      'فرط الحساسية للهيبارين',
      'جراحة حديثة بالعين أو الجهاز العصبي المركزي مع خطر نزيف عالي'
    ],
    mechanismOfAction: 'Binds to antithrombin III, potentiating its inhibition of thrombin (factor IIa) and factor Xa',
    mechanismOfActionAr: 'يرتبط بمضاد الثرومبين الثالث فيعزز تثبيطه للثرومبين (العامل IIa) والعامل Xa',
    halfLife: '60-90 minutes (dose-dependent)',
    monitoringParameters: [
      'زمن الثرومبوبلاستين الجزئي المنشط (aPTT) كل 6 ساعات حتى الاستقرار',
      'تعداد الصفائح الدموية يومياً (لمراقبة HIT)',
      'الهيموجلوبين والهيماتوكريت',
      'علامات النزيف'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية؛ يُتجنب مع الأعشاب المضادة للتخثر (الجنكة، الثوم بجرعات عالية)'
    ],
    pearls: [
      'الترياق النوعي هو بروتامين سلفات (1 mg لكل 100 وحدة هيبارين تقريباً)',
      'يُفضل في المرضى ذوي القصور الكلوي الشديد أو من يحتاجون إيقاف سريع قبل التداخلات الجراحية',
      'يجب مراقبة تعداد الصفائح للكشف المبكر عن HIT، عادة بين اليوم 5-10 من العلاج'
    ]
  },
  {
    id: 'metoprolol',
    genericName: 'Metoprolol',
    genericNameAr: 'ميتوبرولول',
    brandNames: ['Lopressor', 'Toprol-XL', 'لوبريسور'],
    drugClass: 'Beta-1 Selective Blocker',
    drugClassAr: 'حاصر بيتا 1 انتقائي',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'الشكل الممتد المفعول (succinate/XL) لا يُكسر أو يُمضغ لأنه نظام إطلاق متحكم',
      'لا يُوقف فجأة في مرضى القلب - خطر الارتداد (rebound tachycardia/ischemia)',
      'يُفضل عن حاصرات بيتا غير الانتقائية في الربو والسكري لتأثيره الانتقائي على القلب'
    ],
    indications: [
      {
        indication: 'Hypertension / Angina / Post-MI / Heart failure (succinate form)',
        indicationAr: 'ارتفاع ضغط الدم / الذبحة الصدرية / بعد احتشاء عضلة القلب / فشل القلب (شكل السكسينات)',
        adultDose: 'Tartrate: 25-100 mg PO twice daily; Succinate XL: 25-200 mg PO once daily',
        adultDoseAr: 'تارترات: 25-100 مج فموياً مرتين يومياً؛ سكسينات ممتد المفعول: 25-200 مج فموياً مرة يومياً',
        maxDose: '400 mg/day',
        route: 'PO'
      },
      {
        indication: 'Acute MI / Rate control (acute)',
        indicationAr: 'احتشاء عضلة القلب الحاد / التحكم في معدل القلب (حاد)',
        adultDose: '5 mg IV every 5 minutes for up to 3 doses, then transition to oral',
        adultDoseAr: '5 مج وريدي كل 5 دقائق حتى 3 جرعات، ثم التحويل للفموي',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce initial dose in significant hepatic impairment; metoprolol undergoes extensive hepatic metabolism via CYP2D6',
    contraindications: [
      'بطء القلب الجيبي الشديد',
      'الحصار الأذيني البطيني من الدرجة الثانية أو الثالثة',
      'الصدمة القلبية',
      'الربو الشديد غير المستقر (حذر نسبي)',
      'فشل القلب غير المعاوض الحاد'
    ],
    mechanismOfAction: 'Selectively blocks beta-1 adrenergic receptors in the heart, reducing heart rate, contractility, and myocardial oxygen demand',
    mechanismOfActionAr: 'يحجب انتقائياً مستقبلات بيتا-1 الأدرينالية في القلب فيقلل معدل ضربات القلب وقوة الانقباض واستهلاك الأكسجين',
    halfLife: '3-7 hours',
    monitoringParameters: [
      'معدل ضربات القلب وضغط الدم',
      'تخطيط القلب في الاستخدام الوريدي',
      'علامات تفاقم فشل القلب أو بطء القلب',
      'سكر الدم في مرضى السكري (قد يخفي أعراض نقص السكر)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'الطعام يزيد التوافر الحيوي للشكل التارترات بشكل طفيف - يُؤخذ بانتظام مع أو بدون طعام',
      'يُتجنب مع الكحول لزيادة خطر انخفاض الضغط'
    ],
    pearls: [
      'لا يُوقف فجأة أبداً في مرضى الشريان التاجي - يجب التدريج على مدى 1-2 أسبوع',
      'الشكل الممتد المفعول (Toprol-XL) مختلف صيدلانياً عن العادي (Lopressor) وليسا قابلين للتبديل مباشرة بنفس الجرعة اليومية',
      'يُفضل استخدامه بحذر في مرضى الربو لأن الانتقائية لبيتا-1 تقل مع زيادة الجرعة'
    ]
  },
  {
    id: 'amlodipine',
    genericName: 'Amlodipine',
    genericNameAr: 'أملوديبين',
    brandNames: ['Norvasc', 'نورفاسك'],
    drugClass: 'Dihydropyridine Calcium Channel Blocker',
    drugClassAr: 'حاصر قنوات الكالسيوم من فئة الديهيدروبيريدين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'نصف عمر طويل جداً (30-50 ساعة) يسمح بجرعة واحدة يومياً وتغطية ثابتة',
      'أكثر أسباب الوذمة المحيطية شيوعاً بين خافضات الضغط',
      'لا يحتاج تعديل جرعة في القصور الكلوي'
    ],
    indications: [
      {
        indication: 'Hypertension / Chronic stable angina',
        indicationAr: 'ارتفاع ضغط الدم / الذبحة الصدرية المزمنة المستقرة',
        adultDose: '5-10 mg PO once daily',
        adultDoseAr: '5-10 مج فموياً مرة يومياً',
        pediatricDose: '2.5-5 mg PO once daily (ages 6-17)',
        pediatricDoseAr: '2.5-5 مج فموياً مرة يومياً (6-17 سنة)',
        maxDose: '10 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not dialyzable (highly protein bound); no supplemental dose needed'
    },
    hepaticAdjustment: 'Start with 2.5 mg once daily in significant hepatic impairment and titrate slowly',
    contraindications: [
      'فرط الحساسية لحاصرات قنوات الكالسيوم من فئة الديهيدروبيريدين',
      'تضيق الأبهر الشديد (حذر نسبي)'
    ],
    mechanismOfAction: 'Inhibits calcium ion influx across vascular smooth muscle cell membranes, causing vasodilation and reduced peripheral vascular resistance',
    mechanismOfActionAr: 'يثبط دخول أيونات الكالسيوم عبر أغشية خلايا العضلات الملساء الوعائية فيسبب توسع الأوعية وانخفاض المقاومة الوعائية المحيطية',
    halfLife: '30-50 hours',
    monitoringParameters: [
      'ضغط الدم',
      'الوذمة المحيطية في الأطراف السفلية',
      'معدل ضربات القلب',
      'وظائف الكبد عند الاستخدام المزمن'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'عصير الجريب فروت قد يزيد مستوى الدواء في الدم قليلاً - يُفضل تجنب الكميات الكبيرة'
    ],
    pearls: [
      'الوذمة المحيطية تعتمد على الجرعة وليست بسبب احتباس السوائل - لا تستجيب جيداً لمدرات البول',
      'يُفضل في المرضى المسنين وذوي الضغط الانقباضي المعزول لثباته وتحمله الجيد',
      'بداية التأثير بطيئة (أيام) مما يقلل من هبوط الضغط الانتصابي المفاجئ'
    ]
  },
  {
    id: 'losartan',
    genericName: 'Losartan',
    genericNameAr: 'لوسارتان',
    brandNames: ['Cozaar', 'كوزار'],
    drugClass: 'Angiotensin II Receptor Blocker (ARB)',
    drugClassAr: 'حاصر مستقبلات الأنجيوتنسين الثاني',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'بديل جيد لمثبطات الإيس في مرضى السعال المزعج - خطر وذمة وعائية أقل بكثير',
      'يُمنع تماماً مع مثبطات الإيس أو أليسكيرين (خطر فرط بوتاسيوم وقصور كلوي)',
      'تأثير خافض لحمض اليوريك إضافي مفيد في النقرس'
    ],
    indications: [
      {
        indication: 'Hypertension / Diabetic nephropathy / Stroke risk reduction',
        indicationAr: 'ارتفاع ضغط الدم / اعتلال الكلى السكري / تقليل خطر السكتة الدماغية',
        adultDose: '50 mg PO once daily, may increase to 100 mg once daily',
        adultDoseAr: '50 مج فموياً مرة يومياً، يمكن زيادتها إلى 100 مج مرة يومياً',
        pediatricDose: '0.7 mg/kg PO once daily (max 50 mg) for ages 6-16',
        pediatricDoseAr: '0.7 مج/كجم فموياً مرة يومياً (حد أقصى 50 مج) للأعمار 6-16 سنة',
        maxDose: '100 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment typically needed; monitor renal function and potassium',
      crclBelow10: 'Use with caution; start at lower dose and monitor closely',
      hemodialysis: 'Not significantly removed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Consider lower starting dose (25 mg) in hepatic impairment due to reduced metabolism to active metabolite',
    contraindications: [
      'الحمل',
      'الاستخدام المتزامن مع أليسكيرين في مرضى السكري',
      'فرط الحساسية للدواء',
      'التضيق الثنائي لشرايين الكلى'
    ],
    blackBoxWarning: 'Fetal toxicity: can cause injury and death to the developing fetus when used in pregnancy; discontinue as soon as pregnancy is detected',
    blackBoxWarningAr: 'سمية جنينية: قد يسبب أذى ووفاة للجنين النامي عند الاستخدام أثناء الحمل؛ يجب إيقافه فور اكتشاف الحمل',
    mechanismOfAction: 'Blocks angiotensin II receptor type 1 (AT1), preventing vasoconstriction and aldosterone secretion',
    mechanismOfActionAr: 'يحجب مستقبل الأنجيوتنسين الثاني نوع 1 فيمنع تضيق الأوعية وإفراز الألدوستيرون',
    halfLife: '2 hours (6-9 hours for active metabolite)',
    monitoringParameters: [
      'ضغط الدم',
      'وظائف الكلى والبوتاسيوم خاصة بعد بدء العلاج أو تعديل الجرعة',
      'اختبار الحمل في النساء في سن الإنجاب'
    ],
    pregnancyCategory: 'X',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية كبيرة؛ يُنصح بالحذر مع بدائل الملح الغنية بالبوتاسيوم'
    ],
    pearls: [
      'لا يسبب السعال الجاف المصاحب لمثبطات الإيس لأنه لا يؤثر على تكسير البراديكينين',
      'يحتاج تحويلاً كبدياً جزئياً إلى مستقلب نشط أقوى 10-40 ضعف',
      'يُستخدم أيضاً كعلاج مساعد في النقرس بسبب تأثيره الخافض لحمض اليوريك الفريد بين الـ ARBs'
    ]
  },
  {
    id: 'tramadol',
    genericName: 'Tramadol',
    genericNameAr: 'ترامادول',
    brandNames: ['Ultram', 'ترامال'],
    drugClass: 'Opioid Analgesic (Atypical)',
    drugClassAr: 'مسكن أفيوني (غير نمطي)',
    category: 'Controlled',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'icu_emergency', 'internal_medicine'],
    keyHighlights: [
      'يخفض عتبة التشنج - يُستخدم بحذر شديد في مرضى الصرع أو مع أدوية أخرى تخفض العتبة',
      'خطر متلازمة السيروتونين عند الدمج مع SSRIs/SNRIs/MAOIs',
      'استقلابه يعتمد على إنزيم CYP2D6 - فعاليته تختلف حسب النمط الجيني للمريض'
    ],
    indications: [
      {
        indication: 'Moderate to moderately severe pain',
        indicationAr: 'الألم المتوسط إلى المتوسط الشديد',
        adultDose: '50-100 mg PO every 4-6 hours as needed',
        adultDoseAr: '50-100 مج فموياً كل 4-6 ساعات عند الحاجة',
        maxDose: '400 mg/day (300 mg/day in patients over 75 years)',
        duration: 'Short-term use preferred',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Increase dosing interval to every 12 hours; max 200 mg/day',
      crclBelow10: 'Avoid use or use with extreme caution; extend interval further',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'Severe hepatic impairment: 50 mg PO every 12 hours maximum',
    contraindications: [
      'فرط الحساسية للترامادول أو الأفيونات',
      'الاستخدام المتزامن أو خلال 14 يوماً من مثبطات MAO',
      'انسداد معوي حاد أو انسداد شللي',
      'التسمم الحاد بالكحول أو المنومات أو الأفيونات أو الأدوية النفسية'
    ],
    blackBoxWarning: 'Risk of addiction, abuse, and misuse; respiratory depression; neonatal opioid withdrawal syndrome; risk of serotonin syndrome with serotonergic drugs; increased seizure risk',
    blackBoxWarningAr: 'خطر الإدمان وسوء الاستخدام؛ تثبيط الجهاز التنفسي؛ متلازمة انسحاب الأفيون عند حديثي الولادة؛ خطر متلازمة السيروتونين مع الأدوية السيروتونينية؛ زيادة خطر التشنجات',
    mechanismOfAction: 'Weak mu-opioid receptor agonist plus inhibits serotonin and norepinephrine reuptake (dual mechanism)',
    mechanismOfActionAr: 'ناهض ضعيف لمستقبلات مو الأفيونية بالإضافة إلى تثبيط إعادة امتصاص السيروتونين والنورإبينفرين (آلية مزدوجة)',
    halfLife: '6-7 hours (parent drug), 7-9 hours (active metabolite)',
    monitoringParameters: [
      'مستوى الألم والوظيفة',
      'معدل التنفس ومستوى الوعي',
      'علامات متلازمة السيروتونين',
      'علامات التشنج في المرضى المعرضين للخطر',
      'علامات الإدمان أو سوء الاستخدام'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'الكحول يزيد خطر التثبيط التنفسي والتخدير بشكل خطير - يُمنع الدمج'
    ],
    pearls: [
      'ليس بديلاً "آمناً تماماً" عن الأفيونات التقليدية - له نفس مخاطر الإدمان والتثبيط التنفسي بدرجة أقل',
      'يتفاعل بخطورة مع مضادات الاكتئاب السيروتونينية مسبباً متلازمة السيروتونين',
      'ضعاف الأيض عبر CYP2D6 قد لا يستفيدون من التأثير المسكن الكامل'
    ]
  },
  {
    id: 'ondansetron',
    genericName: 'Ondansetron',
    genericNameAr: 'أوندانسيترون',
    brandNames: ['Zofran', 'زوفران'],
    drugClass: '5-HT3 Receptor Antagonist (Antiemetic)',
    drugClassAr: 'مضاد مستقبلات 5-HT3 (مضاد للقيء)',
    category: 'Rx',
    route: ['PO', 'IV', 'ODT'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['oncology', 'pharmacy', 'icu_emergency', 'pediatrics'],
    keyHighlights: [
      'يطيل فترة QT بطريقة مرتبطة بالجرعة - يُراقب تخطيط القلب في المرضى عاليي الخطورة',
      'الحد الأقصى للجرعة الوريدية الواحدة 16 مج بسبب خطورة إطالة QT',
      'فعال جداً ضد غثيان العلاج الكيماوي والجراحة وليس ضد دوار الحركة'
    ],
    indications: [
      {
        indication: 'Chemotherapy/radiotherapy/postoperative-induced nausea and vomiting',
        indicationAr: 'الغثيان والتقيؤ الناتج عن العلاج الكيماوي/الإشعاعي/ما بعد الجراحة',
        adultDose: '8 mg PO twice daily or 4-8 mg IV, not to exceed 16 mg per single IV dose',
        adultDoseAr: '8 مج فموياً مرتين يومياً أو 4-8 مج وريدياً، بحد أقصى 16 مج للجرعة الوريدية الواحدة',
        pediatricDose: '0.15 mg/kg IV (max 16 mg) for chemotherapy-induced nausea',
        pediatricDoseAr: '0.15 مج/كجم وريدياً (حد أقصى 16 مج) لغثيان العلاج الكيماوي',
        maxDose: '16 mg per single IV dose',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Severe hepatic impairment (Child-Pugh C): maximum 8 mg/day',
    contraindications: [
      'فرط الحساسية للأوندانسيترون',
      'الاستخدام المتزامن مع أبوموروفين (خطر انخفاض ضغط شديد وفقدان وعي)',
      'متلازمة QT الطويل الخلقية'
    ],
    mechanismOfAction: 'Selectively blocks serotonin 5-HT3 receptors both peripherally (vagal afferents) and centrally (chemoreceptor trigger zone)',
    mechanismOfActionAr: 'يحجب انتقائياً مستقبلات السيروتونين 5-HT3 محيطياً (الألياف المبهمية الواردة) ومركزياً (منطقة المستقبلات الكيميائية المحفزة)',
    halfLife: '3-6 hours',
    monitoringParameters: [
      'تخطيط القلب في المرضى عاليي الخطورة لإطالة QT أو اضطراب الكهارل',
      'البوتاسيوم والمغنيسيوم في الدم',
      'شدة الغثيان والتقيؤ',
      'وظائف الكبد قبل الجرعات العالية'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية معروفة'
    ],
    pearls: [
      'الشكل القابل للذوبان الفموي (ODT) لا يحتاج ماء - مفيد جداً للمرضى الذين يعانون من القيء الشديد',
      'يُصحح نقص البوتاسيوم والمغنيسيوم قبل الإعطاء الوريدي في المرضى عاليي الخطورة لتقليل خطر اضطراب النظم',
      'أقل فعالية ضد دوار الحركة أو الغثيان الناتج عن أسباب دهليزية مقارنة بمضادات الهيستامين'
    ]
  },
  {
    id: 'fluconazole',
    genericName: 'Fluconazole',
    genericNameAr: 'فلوكونازول',
    brandNames: ['Diflucan', 'ديفلوكان'],
    drugClass: 'Triazole Antifungal',
    drugClassAr: 'مضاد فطريات من فئة التريازول',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'مثبط قوي لإنزيم CYP2C9 و CYP3A4 - تفاعلات دوائية كثيرة ومهمة (الوارفارين، الفينيتوين، السلفونيل يوريا)',
      'يفرز دون تغيير في البول بنسبة كبيرة - يحتاج تعديل جرعة كبير في القصور الكلوي',
      'توافر حيوي فموي ممتاز (>90%) يجعل التحويل من الوريدي للفموي سهلاً بنفس الجرعة'
    ],
    indications: [
      {
        indication: 'Vaginal candidiasis / Oropharyngeal and esophageal candidiasis / Systemic candidiasis / Cryptococcal meningitis',
        indicationAr: 'داء المبيضات المهبلي / داء المبيضات الفموي البلعومي والمريئي / داء المبيضات الجهازي / التهاب السحايا الكريبتوكوكي',
        adultDose: 'Vaginal: 150 mg PO single dose; Esophageal candidiasis: 200-400 mg PO/IV on day 1 then 100-200 mg daily; Cryptococcal meningitis: 400 mg daily',
        adultDoseAr: 'المهبلي: 150 مج فموياً جرعة واحدة؛ المريئي: 200-400 مج فموي/وريدي يوم 1 ثم 100-200 مج يومياً؛ التهاب السحايا الكريبتوكوكي: 400 مج يومياً',
        pediatricDose: '3-12 mg/kg/day depending on indication severity',
        pediatricDoseAr: '3-12 مج/كجم/يوم حسب شدة الحالة',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Give 50% of standard dose',
      crclBelow10: 'Give 25% of standard dose (without regular dialysis)',
      hemodialysis: 'Administer 100% of standard dose after each dialysis session'
    },
    hepaticAdjustment: 'Use with caution; monitor liver enzymes; discontinue if signs of progressive liver disease develop',
    contraindications: [
      'فرط الحساسية للتريازولات',
      'الاستخدام المتزامن مع تيرفينادين أو سيزابرايد أو أدوية أخرى مطيلة لـ QT وتعتمد على CYP3A4 (خطر اضطراب النظم القاتل)'
    ],
    mechanismOfAction: 'Inhibits fungal cytochrome P450-dependent enzyme lanosterol 14-alpha-demethylase, blocking ergosterol synthesis and disrupting fungal cell membrane',
    mechanismOfActionAr: 'يثبط إنزيم اللانوستيرول 14-ألفا-ديميثيليز المعتمد على السيتوكروم P450 الفطري، فيمنع تخليق الإرغوستيرول ويخرب غشاء الخلية الفطرية',
    halfLife: '20-50 hours',
    monitoringParameters: [
      'وظائف الكبد (خط الأساس ودورياً)',
      'تخطيط القلب في المرضى عاليي الخطورة لإطالة QT',
      'وظائف الكلى لتعديل الجرعة',
      'مستوى الوارفارين/INR عند الاستخدام المصاحب',
      'الاستجابة السريرية لعدوى الفطريات'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُمتص جيداً بغض النظر عن الطعام',
      'يزيد مستوى الكافيين في الدم عبر تثبيط استقلابه'
    ],
    pearls: [
      'من أخطر التفاعلات الدوائية: يرفع مستوى الوارفارين بشكل كبير مسبباً خطر نزيف - يُراقب INR عن كثب',
      'جرعة 150 مج فموية واحدة كافية لعلاج معظم حالات داء المبيضات المهبلي غير المعقد',
      'التوافر الحيوي الفموي الممتاز (>90%) يعني أن الجرعة الفموية والوريدية متماثلة تقريباً'
    ]
  },
  {
    id: 'ciprofloxacin',
    genericName: 'Ciprofloxacin',
    genericNameAr: 'سيبروفلوكساسين',
    brandNames: ['Cipro', 'سيبروباي'],
    drugClass: 'Fluoroquinolone Antibiotic',
    drugClassAr: 'مضاد حيوي من فئة الفلوروكينولون',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'تحذير صندوق أسود لخطر التهاب واعتلال وتمزق الأوتار خاصة وتر أخيل',
      'يخلب مع الكاتيونات متعددة التكافؤ (كالسيوم، حديد، مغنيسيوم) فيقلل الامتصاص بشدة',
      'يطيل فترة QT ويزيد خطر التشنجات خاصة مع NSAIDs'
    ],
    indications: [
      {
        indication: 'Urinary tract infection / Intra-abdominal infection / Pseudomonal infections',
        indicationAr: 'عدوى المسالك البولية / عدوى داخل البطن / عدوى الزائفة الزنجارية',
        adultDose: '250-750 mg PO every 12 hours or 400 mg IV every 8-12 hours',
        adultDoseAr: '250-750 مج فموياً كل 12 ساعة أو 400 مج وريدياً كل 8-12 ساعة',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 50% or extend interval to every 18-24 hours',
      crclBelow10: 'Reduce dose by 50% and extend interval; max 500 mg PO every 24 hours',
      hemodialysis: 'Dialyzable; administer dose after dialysis session'
    },
    hepaticAdjustment: 'No specific adjustment needed; primarily renally eliminated',
    contraindications: [
      'فرط الحساسية للفلوروكينولونات',
      'الاستخدام المتزامن مع تيزانيدين',
      'تاريخ التهاب أو تمزق الأوتار المرتبط بالفلوروكينولونات',
      'وهن العضلات الوبيل (قد يفاقم الضعف العضلي)'
    ],
    blackBoxWarning: 'Risk of tendinitis and tendon rupture, peripheral neuropathy, CNS effects, and exacerbation of myasthenia gravis; reserve for use when no alternative treatment options exist for uncomplicated infections',
    blackBoxWarningAr: 'خطر التهاب الأوتار وتمزقها، الاعتلال العصبي المحيطي، تأثيرات الجهاز العصبي المركزي، وتفاقم وهن العضلات الوبيل؛ يُحفظ للاستخدام عند عدم وجود بدائل علاجية أخرى في العدوى غير المعقدة',
    mechanismOfAction: 'Inhibits bacterial DNA gyrase and topoisomerase IV, preventing DNA replication',
    mechanismOfActionAr: 'يثبط إنزيمي الجايريز وتوبويزوميريز IV البكتيريين فيمنع تضاعف الحمض النووي',
    halfLife: '4 hours',
    monitoringParameters: [
      'علامات التهاب الأوتار (خاصة في المسنين ومستخدمي الكورتيزون)',
      'وظائف الكلى',
      'تخطيط القلب في المرضى عاليي الخطورة',
      'الأعراض العصبية (دوخة، تخليط، تشنجات)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'منتجات الألبان ومضادات الحموضة والمكملات المعدنية (حديد، كالسيوم، زنك) تقلل الامتصاص بشدة - يفصل بساعتين قبل أو 6 ساعات بعد',
      'الكافيين قد يتراكم بسبب تثبيط استقلابه'
    ],
    pearls: [
      'يُفضل تجنبه كخط أول في العدوى غير المعقدة بسبب الآثار الجانبية الخطيرة المحتملة (أوتار، أعصاب، نفسية)',
      'من أقوى الكينولونات ضد الزائفة الزنجارية',
      'يرفع مستوى الثيوفيلين والوارفارين بشكل ملحوظ عبر تثبيط CYP1A2'
    ]
  },
  {
    id: 'gentamicin',
    genericName: 'Gentamicin',
    genericNameAr: 'جنتاميسين',
    brandNames: ['Garamycin', 'جاراميسين'],
    drugClass: 'Aminoglycoside Antibiotic',
    drugClassAr: 'مضاد حيوي من فئة الأمينوجليكوزيد',
    category: 'Rx',
    route: ['IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'سمية أذنية وكلوية جرعة-معتمدة - يحتاج مراقبة مستوى دموي دقيقة (peak/trough)',
      'جرعة واحدة يومية ممتدة (extended-interval dosing) أصبحت المعيار لتقليل السمية',
      'تآزر قوي مع البيتالاكتام ضد العقديات والمكورات المعوية'
    ],
    indications: [
      {
        indication: 'Serious gram-negative infections / Synergy for endocarditis',
        indicationAr: 'العدوى الخطيرة بالجراثيم سالبة الجرام / التآزر في التهاب الشغاف',
        adultDose: 'Extended interval: 5-7 mg/kg IV once daily; Traditional: 1-2.5 mg/kg IV every 8 hours',
        adultDoseAr: 'الفترة الممتدة: 5-7 مج/كجم وريدياً مرة يومياً؛ التقليدي: 1-2.5 مج/كجم وريدياً كل 8 ساعات',
        pediatricDose: '2.5 mg/kg IV every 8 hours (neonates and infants dosed by age/weight protocol)',
        pediatricDoseAr: '2.5 مج/كجم وريدياً كل 8 ساعات (حديثو الولادة والرضع حسب بروتوكول العمر والوزن)',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed; monitor levels',
      crcl10to50: 'Extend dosing interval based on levels (typically every 24-48 hours)',
      crclBelow10: 'Extend interval significantly (every 48-72 hours); dose per levels only',
      hemodialysis: 'Dialyzable; administer dose after dialysis session and monitor levels'
    },
    hepaticAdjustment: 'No specific adjustment needed; renally eliminated',
    contraindications: [
      'فرط الحساسية للأمينوجليكوزيدات',
      'وهن العضلات الوبيل (يزيد الحصار العصبي العضلي)',
      'الاستخدام المتزامن مع أدوية أخرى سامة للكلى أو الأذن دون مراقبة دقيقة'
    ],
    blackBoxWarning: 'Nephrotoxicity and ototoxicity (auditory and vestibular), neuromuscular blockade leading to respiratory paralysis; increased risk with renal impairment or prolonged therapy',
    blackBoxWarningAr: 'سمية كلوية وأذنية (سمعية ودهليزية)، حصار عصبي عضلي قد يؤدي لشلل تنفسي؛ يزداد الخطر مع القصور الكلوي أو العلاج المطول',
    mechanismOfAction: 'Irreversibly binds to the bacterial 30S ribosomal subunit, causing misreading of mRNA and inhibiting protein synthesis (bactericidal)',
    mechanismOfActionAr: 'يرتبط بشكل لا رجعي بالوحدة الريبوسومية 30S البكتيرية مسبباً قراءة خاطئة للـ mRNA ويثبط تخليق البروتين (قاتل للبكتيريا)',
    halfLife: '2-3 hours (normal renal function)',
    monitoringParameters: [
      'مستوى الذروة والقاع الدموي (peak/trough) أو مستوى عشوائي للجرعة الممتدة',
      'وظائف الكلى (كرياتينين) يومياً إلى كل يومين',
      'اختبار السمع عند العلاج المطول',
      'علامات الدوار أو اضطراب التوازن (سمية دهليزية)'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية (يُعطى حقناً فقط)'
    ],
    pearls: [
      'الجرعة الممتدة اليومية الواحدة تقلل السمية الكلوية مقارنة بالجرعات المقسمة التقليدية',
      'يُستخدم بجرعات منخفضة للتآزر في التهاب الشغاف مع البنسلين أو الأمبيسيلين',
      'الوزن المستخدم في حساب الجرعة يُعدل في السمنة (Adjusted Body Weight) لتجنب الجرعة الزائدة'
    ]
  },
  {
    id: 'metronidazole',
    genericName: 'Metronidazole',
    genericNameAr: 'ميترونيدازول',
    brandNames: ['Flagyl', 'فلاجيل'],
    drugClass: 'Nitroimidazole Antimicrobial',
    drugClassAr: 'مضاد ميكروبي من فئة النيتروإيميدازول',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'تفاعل ديسولفيرام-مثل مع الكحول (احمرار، غثيان، خفقان) - يُمنع الكحول أثناء العلاج ولمدة 3 أيام بعده',
      'تغطية ممتازة ضد اللاهوائيات والطفيليات (الجيارديا، الأميبا، المشعرات)',
      'غالباً يُستخدم مع سيفترياكسون أو سيبروفلوكساسين لتغطية مزدوجة هوائية/لاهوائية'
    ],
    indications: [
      {
        indication: 'Anaerobic infections / C. difficile colitis / Trichomoniasis / Giardiasis / Amebiasis',
        indicationAr: 'العدوى اللاهوائية / التهاب القولون بـ C. difficile / داء المشعرات / الجيارديا / الأميبا',
        adultDose: '500 mg PO/IV every 8 hours; C. diff: 500 mg PO every 8 hours for 10-14 days',
        adultDoseAr: '500 مج فموياً/وريدياً كل 8 ساعات؛ C. diff: 500 مج فموياً كل 8 ساعات لمدة 10-14 يوم',
        pediatricDose: '7.5 mg/kg PO/IV every 6-8 hours depending on indication',
        pediatricDoseAr: '7.5 مج/كجم فموياً/وريدياً كل 6-8 ساعات حسب الحالة',
        maxDose: '4 g/day',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment typically needed; monitor for accumulation of metabolites',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'Severe hepatic impairment: reduce dose by 50%',
    contraindications: [
      'فرط الحساسية للنيتروإيميدازولات',
      'الثلث الأول من الحمل (لداء المشعرات، نسبي)',
      'استخدام الكحول أو منتجات تحتوي على بروبيلين جليكول أثناء العلاج'
    ],
    mechanismOfAction: 'Reduced intracellularly to toxic free radicals that damage microbial DNA (bactericidal/amebicidal)',
    mechanismOfActionAr: 'يُختزل داخل الخلية إلى جذور حرة سامة تتلف الحمض النووي الميكروبي (قاتل للبكتيريا والأميبا)',
    halfLife: '6-8 hours',
    monitoringParameters: [
      'الأعراض العصبية (اعتلال عصبي محيطي عند الاستخدام المطول)',
      'تعداد الدم الكامل عند العلاج المطول',
      'وظائف الكبد',
      'الاستجابة السريرية للعدوى'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُمنع الكحول تماماً أثناء العلاج ولمدة 3 أيام بعد آخر جرعة - تفاعل ديسولفيرام شديد',
      'يُفضل تناوله مع الطعام لتقليل الغثيان والطعم المعدني'
    ],
    pearls: [
      'يعطي طعماً معدنياً مميزاً في الفم يُحذر منه المريض مسبقاً',
      'العلاج الفموي بالفانكومايسين أصبح مفضلاً على الميترونيدازول في حالات C. diff الشديدة حسب أحدث الإرشادات',
      'يسبب اعتلال عصبي محيطي قابل للعكس عند الاستخدام المطول أو الجرعات التراكمية العالية'
    ]
  },
  {
    id: 'piperacillin_tazobactam',
    genericName: 'Piperacillin-Tazobactam',
    genericNameAr: 'بيبيراسيلين-تازوباكتام',
    brandNames: ['Zosyn', 'Tazocin', 'تازوسين'],
    drugClass: 'Extended-Spectrum Penicillin/Beta-Lactamase Inhibitor',
    drugClassAr: 'بنسلين واسع الطيف مع مثبط بيتا لاكتاماز',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'تغطية واسعة جداً تشمل الزائفة الزنجارية واللاهوائيات والمكورات المعوية الحساسة',
      'التسريب الممتد (extended infusion 3-4 ساعات) يحسن النتائج السريرية في العدوى الشديدة',
      'يحتوي على صوديوم بكمية معتبرة - حذر في فشل القلب أو القصور الكلوي'
    ],
    indications: [
      {
        indication: 'Hospital-acquired pneumonia / Intra-abdominal infection / Febrile neutropenia / Pseudomonal infections',
        indicationAr: 'الالتهاب الرئوي المكتسب من المستشفى / عدوى داخل البطن / الحمى العصبية الناتجة عن قلة العدلات / عدوى الزائفة',
        adultDose: '3.375-4.5 g IV every 6-8 hours (extended infusion over 4 hours preferred for severe infection)',
        adultDoseAr: '3.375-4.5 جرام وريدياً كل 6-8 ساعات (يُفضل تسريب ممتد 4 ساعات في العدوى الشديدة)',
        pediatricDose: '100 mg/kg (piperacillin component) IV every 8 hours',
        pediatricDoseAr: '100 مج/كجم (مكون البيبيراسيلين) وريدياً كل 8 ساعات',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: '2.25-3.375 g IV every 6 hours',
      crclBelow10: '2.25 g IV every 8 hours',
      hemodialysis: '2.25 g IV every 8 hours with supplemental 0.75 g after each dialysis session'
    },
    hepaticAdjustment: 'No specific adjustment typically needed',
    contraindications: [
      'فرط الحساسية للبنسلينات',
      'تاريخ تفاعل حساسية شديد تجاه أي بيتا لاكتام'
    ],
    mechanismOfAction: 'Piperacillin inhibits bacterial cell wall synthesis; tazobactam irreversibly inhibits beta-lactamase enzymes, protecting piperacillin from degradation',
    mechanismOfActionAr: 'البيبيراسيلين يثبط تخليق جدار الخلية البكتيرية؛ التازوباكتام يثبط إنزيمات البيتالاكتاماز بشكل لا رجعي فيحمي البيبيراسيلين من التحلل',
    halfLife: '0.7-1.2 hours',
    monitoringParameters: [
      'وظائف الكلى',
      'علامات الحساسية المفرطة',
      'تعداد الدم الكامل عند العلاج المطول (قلة العدلات، قلة الصفائح)',
      'وظائف الكبد'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية (يُعطى وريدياً فقط)'
    ],
    pearls: [
      'التسريب الممتد لمدة 4 ساعات يحقق تغطية صيدلانية حركية أفضل خاصة ضد الزائفة مقارنة بالتسريب السريع',
      'يرفع INR بشكل غير متوقع عند الاستخدام مع الوارفارين - يراقب عن كثب',
      'من أكثر المضادات استخداماً كعلاج تجريبي واسع الطيف في وحدات العناية المركزة'
    ]
  },
  {
    id: 'rivaroxaban',
    genericName: 'Rivaroxaban',
    genericNameAr: 'ريفاروكسابان',
    brandNames: ['Xarelto', 'زاريلتو'],
    drugClass: 'Factor Xa Inhibitor (DOAC)',
    drugClassAr: 'مثبط العامل Xa (مضاد تخثر فموي مباشر)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'يُؤخذ مع الطعام (الجرعات 15 و20 مج) لتحقيق امتصاص كافٍ - فرق جوهري عن أبيكسابان',
      'الترياق النوعي أنديكسانيت ألفا (Andexxa) متاح لعكس النزيف الحاد',
      'لا يحتاج مراقبة دورية لـ INR مثل الوارفارين'
    ],
    indications: [
      {
        indication: 'Non-valvular atrial fibrillation (stroke prevention) / VTE treatment and prevention',
        indicationAr: 'الرجفان الأذيني غير الصمامي (الوقاية من السكتة) / علاج والوقاية من الانصمام الخثاري الوريدي',
        adultDose: 'AFib: 20 mg PO once daily with food; VTE treatment: 15 mg twice daily x21 days then 20 mg once daily',
        adultDoseAr: 'الرجفان الأذيني: 20 مج فموياً مرة يومياً مع الطعام؛ علاج الانصمام: 15 مج مرتين يومياً لمدة 21 يوم ثم 20 مج مرة يومياً',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'AFib: reduce to 15 mg once daily if CrCl 15-50 mL/min',
      crclBelow10: 'Avoid use if CrCl less than 15 mL/min',
      hemodialysis: 'Not recommended; avoid use in dialysis-dependent patients'
    },
    hepaticAdjustment: 'Avoid in moderate to severe hepatic impairment (Child-Pugh B and C) or any hepatic disease with coagulopathy',
    contraindications: [
      'نزيف نشط ذو أهمية سريرية',
      'أمراض الكبد المصحوبة باعتلال تخثر',
      'الحمل الاصطناعي للصمامات القلبية الميكانيكية',
      'متلازمة أضداد الفوسفوليبيد الثلاثية الإيجابية'
    ],
    blackBoxWarning: 'Premature discontinuation increases risk of thrombotic events; epidural/spinal hematoma risk with neuraxial anesthesia',
    blackBoxWarningAr: 'الإيقاف المبكر يزيد خطر الأحداث الخثارية؛ خطر ورم دموي فوق الجافية/النخاعي مع التخدير النخاعي',
    mechanismOfAction: 'Directly and selectively inhibits factor Xa, interrupting both intrinsic and extrinsic coagulation pathways',
    mechanismOfActionAr: 'يثبط بشكل مباشر وانتقائي العامل Xa، فيقطع مسارات التخثر الداخلية والخارجية',
    halfLife: '5-9 hours (11-13 hours in elderly)',
    monitoringParameters: [
      'وظائف الكلى دورياً (خاصة في المسنين)',
      'علامات النزيف',
      'الهيموجلوبين والهيماتوكريت',
      'الالتزام بتناوله مع الطعام للجرعات العالية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'يجب تناول جرعتي 15 و20 مج مع الطعام لضمان امتصاص كافٍ (يرتفع التوافر الحيوي من 66% إلى ~100%)',
      'مثبطات CYP3A4 وP-gp القوية (كيتوكونازول، ريتونافير) ترفع مستواه بشكل خطير'
    ],
    pearls: [
      'خلافاً لأبيكسابان، يُعطى مرة واحدة يومياً في معظم الاستطبابات مما يحسن الالتزام',
      'يجب التأكيد على المريض بضرورة تناوله مع وجبة طعام كاملة وليس على معدة فارغة',
      'لا يحتاج جسر هيبارين عند التحويل من الوارفارين في معظم الحالات'
    ]
  },
  {
    id: 'sertraline',
    genericName: 'Sertraline',
    genericNameAr: 'سيرترالين',
    brandNames: ['Zoloft', 'زولوفت'],
    drugClass: 'Selective Serotonin Reuptake Inhibitor (SSRI)',
    drugClassAr: 'مثبط انتقائي لإعادة امتصاص السيروتونين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تحذير صندوق أسود لزيادة الأفكار والسلوك الانتحاري عند الأطفال والمراهقين والشباب حتى 24 عاماً',
      'يحتاج 4-6 أسابيع لظهور التأثير العلاجي الكامل على المزاج',
      'لا يُوقف فجأة - خطر متلازمة التوقف (دوخة، أعراض شبيهة بالإنفلونزا، تنميل)'
    ],
    indications: [
      {
        indication: 'Major depressive disorder / Panic disorder / OCD / PTSD / Social anxiety disorder',
        indicationAr: 'الاكتئاب الجسيم / اضطراب الهلع / الوسواس القهري / اضطراب ما بعد الصدمة / الرهاب الاجتماعي',
        adultDose: 'Start 25-50 mg PO once daily, titrate to 50-200 mg once daily',
        adultDoseAr: 'البدء بـ 25-50 مج فموياً مرة يومياً، يُعدل تدريجياً إلى 50-200 مج مرة يومياً',
        pediatricDose: 'OCD ages 6-12: start 25 mg once daily; ages 13-17: start 50 mg once daily',
        pediatricDoseAr: 'الوسواس القهري 6-12 سنة: البدء بـ 25 مج مرة يومياً؛ 13-17 سنة: البدء بـ 50 مج مرة يومياً',
        maxDose: '200 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; use with caution',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use lower dose and slower titration in hepatic impairment; consider alternative in severe impairment',
    contraindications: [
      'الاستخدام المتزامن أو خلال 14 يوماً من مثبطات MAO',
      'الاستخدام المتزامن مع بيموزايد',
      'المحلول الفموي لا يُعطى مع ديسلفرام (يحتوي على كحول)'
    ],
    blackBoxWarning: 'Increased risk of suicidal thinking and behavior in children, adolescents, and young adults up to age 24, particularly during initial treatment and dose changes',
    blackBoxWarningAr: 'زيادة خطر الأفكار والسلوكيات الانتحارية لدى الأطفال والمراهقين والشباب حتى سن 24، خاصة في بداية العلاج وتغيير الجرعة',
    mechanismOfAction: 'Selectively inhibits presynaptic serotonin reuptake, increasing serotonergic neurotransmission',
    mechanismOfActionAr: 'يثبط انتقائياً إعادة امتصاص السيروتونين قبل المشبكي فيزيد النقل العصبي السيروتونيني',
    halfLife: '26 hours',
    monitoringParameters: [
      'المزاج والأفكار الانتحارية (خاصة في أول شهرين)',
      'علامات متلازمة السيروتونين',
      'الصوديوم في الدم (خطر نقص صوديوم الدم خاصة في المسنين)',
      'وظائف الكبد'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Safe',
    foodInteractions: [
      'المحلول الفموي يُخفف بالماء أو العصير فقط، لا يُخلط مع الكحول',
      'يُؤخذ مع الطعام لتقليل الغثيان'
    ],
    pearls: [
      'يُعتبر من أكثر SSRIs أماناً نسبياً أثناء الحمل والرضاعة مقارنة بالفئة',
      'التأثير العلاجي الكامل يحتاج وقتاً (4-6 أسابيع) - يجب توعية المريض لعدم التوقف المبكر',
      'خطر متلازمة السيروتونين يزداد بشدة مع الترامادول والمثبطات الأخرى للسيروتونين'
    ]
  },
  {
    id: 'haloperidol',
    genericName: 'Haloperidol',
    genericNameAr: 'هالوبيريدول',
    brandNames: ['Haldol', 'هالدول'],
    drugClass: 'Typical (First-Generation) Antipsychotic',
    drugClassAr: 'مضاد ذهان تقليدي (الجيل الأول)',
    category: 'Rx',
    route: ['PO', 'IM', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تحذير صندوق أسود لزيادة الوفيات في المرضى المسنين المصابين بالخرف',
      'الإعطاء الوريدي غير معتمد رسمياً من FDA لكنه شائع الاستخدام في الهياج الحاد - يحتاج تخطيط قلب لمراقبة QT',
      'خطر مرتفع لأعراض خارج هرمية (EPS) مقارنة بمضادات الذهان غير التقليدية'
    ],
    indications: [
      {
        indication: 'Acute psychosis / Severe agitation / Delirium (off-label) / Tourette syndrome',
        indicationAr: 'الذهان الحاد / الهياج الشديد / الهذيان (خارج الاستطباب المعتمد) / متلازمة توريت',
        adultDose: '0.5-5 mg PO/IM every 4-8 hours as needed; acute agitation: 2-5 mg IM',
        adultDoseAr: '0.5-5 مج فموياً/عضلياً كل 4-8 ساعات عند الحاجة؛ الهياج الحاد: 2-5 مج عضلياً',
        maxDose: '20 mg/day (higher doses used in refractory psychosis under specialist supervision)',
        route: 'PO/IM/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed; use with caution',
      crclBelow10: 'Use lower starting dose and titrate slowly',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use lower starting dose in hepatic impairment; metabolized extensively by the liver',
    contraindications: [
      'مرض باركنسون الشديد',
      'الغيبوبة أو الاكتئاب الشديد للجهاز العصبي المركزي',
      'إطالة QT الخلقية أو تاريخ اضطراب نظم بطيني',
      'فرط الحساسية للبوتيروفينونات'
    ],
    blackBoxWarning: 'Increased mortality in elderly patients with dementia-related psychosis; not approved for treatment of dementia-related psychosis',
    blackBoxWarningAr: 'زيادة معدل الوفيات في المرضى المسنين المصابين بذهان مرتبط بالخرف؛ غير معتمد لعلاج الذهان المرتبط بالخرف',
    mechanismOfAction: 'Blocks postsynaptic dopamine D2 receptors in the mesolimbic pathway',
    mechanismOfActionAr: 'يحجب مستقبلات الدوبامين D2 بعد المشبكية في المسار الطرفي الجاذبي',
    halfLife: '14-26 hours (oral), 20.7 hours (IM)',
    monitoringParameters: [
      'تخطيط القلب (QTc) خاصة مع الإعطاء الوريدي',
      'الأعراض خارج الهرمية (رعاش، تيبس، عسر الحركة)',
      'علامات المتلازمة الخبيثة للذهان (حمى، تيبس عضلي، تخليط)',
      'البوتاسيوم والمغنيسيوم في الدم'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية كبيرة؛ يُتجنب الكحول لزيادة التثبيط المركزي'
    ],
    pearls: [
      'الإعطاء الوريدي يحمل خطراً أعلى لإطالة QT ونوبات تورساد دي بوينت مقارنة بالعضلي أو الفموي',
      'لا يزال الخيار الشائع في حالات الهياج الحاد بالطوارئ رغم توفر بدائل أحدث',
      'ديفينهيدرامين أو بنزتروبين يُستخدمان لعلاج الأعراض خارج الهرمية الحادة الناتجة عنه'
    ]
  },
  {
    id: 'lorazepam',
    genericName: 'Lorazepam',
    genericNameAr: 'لورازيبام',
    brandNames: ['Ativan', 'أتيفان'],
    drugClass: 'Benzodiazepine',
    drugClassAr: 'بنزوديازيبين',
    category: 'Controlled',
    route: ['PO', 'IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يُستقلب مباشرة بالاقتران الجلوكورونيدي دون أكسدة كبدية - الأفضل في كبار السن والقصور الكبدي',
      'الخط الأول في الحالة الصرعية الحادة',
      'تحذير صندوق أسود للاستخدام المتزامن مع الأفيونات - خطر تثبيط تنفسي قاتل'
    ],
    indications: [
      {
        indication: 'Status epilepticus / Anxiety / Alcohol withdrawal / Procedural sedation',
        indicationAr: 'الحالة الصرعية / القلق / أعراض انسحاب الكحول / التخدير الإجرائي',
        adultDose: 'Status epilepticus: 4 mg IV, may repeat once after 10-15 min; Anxiety: 0.5-2 mg PO 2-3 times daily',
        adultDoseAr: 'الحالة الصرعية: 4 مج وريدياً، يمكن تكرارها مرة بعد 10-15 دقيقة؛ القلق: 0.5-2 مج فموياً 2-3 مرات يومياً',
        maxDose: '10 mg/day (varies by indication)',
        route: 'PO/IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'Use with caution; may accumulate glucuronide metabolite',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Preferred benzodiazepine in hepatic impairment due to glucuronidation (non-oxidative) metabolism; still use lowest effective dose',
    contraindications: [
      'الزرق الحاد مغلق الزاوية',
      'فرط الحساسية للبنزوديازيبينات',
      'قصور تنفسي حاد شديد (ما عدا عند التنبيب)',
      'انقطاع التنفس أثناء النوم الشديد'
    ],
    blackBoxWarning: 'Concomitant use with opioids may result in profound sedation, respiratory depression, coma, and death',
    blackBoxWarningAr: 'الاستخدام المتزامن مع الأفيونات قد يسبب تخديراً عميقاً وتثبيطاً تنفسياً وغيبوبة ووفاة',
    mechanismOfAction: 'Enhances GABA-A receptor-mediated chloride channel opening, increasing inhibitory neurotransmission',
    mechanismOfActionAr: 'يعزز فتح قناة الكلوريد المرتبطة بمستقبل GABA-A فيزيد النقل العصبي المثبط',
    halfLife: '12-18 hours',
    monitoringParameters: [
      'مستوى الوعي ومعدل التنفس',
      'علامات الإدمان أو التحمل عند الاستخدام المطول',
      'أعراض الانسحاب عند الإيقاف المفاجئ',
      'وظائف الكبد والكلى'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُمنع الكحول تماماً لخطر التثبيط التنفسي الشديد والتخدير العميق'
    ],
    pearls: [
      'الخيار المفضل بين البنزوديازيبينات في المرضى كبار السن أو ذوي القصور الكبدي بسبب استقلابه البسيط',
      'يُستخدم كخط أول معتمد عالمياً لعلاج الحالة الصرعية الحادة قبل الفينيتوين',
      'لا يُوقف فجأة بعد استخدام مطول - خطر نوبات انسحاب قد تكون قاتلة'
    ]
  },
  {
    id: 'salbutamol',
    genericName: 'Salbutamol (Albuterol)',
    genericNameAr: 'سالبوتامول (ألبوتيرول)',
    brandNames: ['Ventolin', 'ProAir', 'فنتولين'],
    drugClass: 'Short-Acting Beta-2 Agonist (SABA)',
    drugClassAr: 'ناهض بيتا-2 قصير المفعول',
    category: 'Rx',
    route: ['Inhalation', 'Nebulized', 'PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pediatrics', 'internal_medicine', 'nursing'],
    keyHighlights: [
      'دواء الإنقاذ الأساسي في نوبات الربو الحادة والـ COPD المتفاقم',
      'الإفراط في الاستخدام (أكثر من علبة شهرياً) مؤشر خطر لسوء التحكم بالربو',
      'قد يسبب تسرعاً قلبياً ورعاشاً ونقص بوتاسيوم عابر خاصة بالجرعات العالية المنبهة'
    ],
    indications: [
      {
        indication: 'Acute bronchospasm / Asthma exacerbation / COPD exacerbation / Exercise-induced bronchospasm prevention',
        indicationAr: 'تشنج قصبي حاد / نوبة ربو / تفاقم الانسداد الرئوي المزمن / الوقاية من تشنج القصبات الناتج عن الرياضة',
        adultDose: 'MDI: 2 puffs (90-180 mcg) every 4-6 hours PRN; Nebulizer: 2.5 mg every 4-6 hours PRN; Acute severe: may repeat every 20 min x3',
        adultDoseAr: 'بخاخ جرعة مقننة: نفثتان (90-180 ميكروجرام) كل 4-6 ساعات عند الحاجة؛ بالبخار: 2.5 مج كل 4-6 ساعات؛ الحالات الحادة: تكرار كل 20 دقيقة 3 مرات',
        pediatricDose: 'Nebulizer: 0.15 mg/kg (min 2.5 mg) every 4-6 hours PRN',
        pediatricDoseAr: 'بالبخار: 0.15 مج/كجم (حد أدنى 2.5 مج) كل 4-6 ساعات عند الحاجة',
        route: 'Inhalation/Nebulized'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'فرط الحساسية للسالبوتامول',
      'عدم تحمل اللاكتوز الشديد مع بعض أشكال البودرة الجافة (تحتوي بروتين الحليب)'
    ],
    mechanismOfAction: 'Selectively stimulates beta-2 adrenergic receptors in bronchial smooth muscle, causing bronchodilation via increased cAMP',
    mechanismOfActionAr: 'ينبه انتقائياً مستقبلات بيتا-2 الأدرينالية في العضلات الملساء القصبية مسبباً توسع القصبات عبر زيادة cAMP',
    halfLife: '2.7-5 hours',
    monitoringParameters: [
      'معدل ضربات القلب',
      'البوتاسيوم في الدم خاصة مع الجرعات العالية المتكررة',
      'ذروة التدفق الزفيري (Peak Flow) ووظائف الرئة',
      'تكرار استخدام دواء الإنقاذ (مؤشر للتحكم بالربو)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية'
    ],
    pearls: [
      'زيادة استخدام بخاخ الإنقاذ (أكثر من مرتين أسبوعياً) يشير لحاجة تصعيد العلاج الوقائي',
      'يُعطى بالتقنية الصحيحة مع غرفة استنشاق (spacer) لتحسين الوصول الرئوي وتقليل الترسب الفموي',
      'في نوبات الربو الحادة الشديدة يُستخدم بجرعات متكررة ومستمرة تحت المراقبة'
    ]
  },
  {
    id: 'insulin_regular',
    genericName: 'Insulin Regular (Short-Acting)',
    genericNameAr: 'إنسولين عادي (قصير المفعول)',
    brandNames: ['Humulin R', 'Novolin R', 'هيومولين آر'],
    drugClass: 'Short-Acting Insulin',
    drugClassAr: 'إنسولين قصير المفعول',
    category: 'Rx',
    route: ['SC', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'النوع الوحيد من الإنسولين المعتمد للإعطاء الوريدي - أساسي في بروتوكولات الحماض الكيتوني السكري',
      'يُعطى تحت الجلد 30 دقيقة قبل الوجبة بخلاف نظائر الإنسولين سريعة المفعول',
      'خطر نقص سكر الدم يتطلب مراقبة دقيقة خاصة في التسريب الوريدي المستمر'
    ],
    indications: [
      {
        indication: 'Diabetic ketoacidosis / Hyperglycemic emergencies / Perioperative glucose control / Mealtime coverage',
        indicationAr: 'الحماض الكيتوني السكري / طوارئ ارتفاع سكر الدم / التحكم بالسكر المحيط بالجراحة / تغطية الوجبات',
        adultDose: 'DKA: 0.1 units/kg/hour IV infusion after initial bolus; Subcutaneous mealtime: individualized per sliding scale or carb ratio',
        adultDoseAr: 'الحماض الكيتوني: 0.1 وحدة/كجم/ساعة تسريب وريدي بعد جرعة بلعية أولية؛ تحت الجلد للوجبات: فردي حسب المقياس المتدرج أو نسبة الكربوهيدرات',
        route: 'IV/SC'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 25%; monitor glucose closely',
      crclBelow10: 'Reduce dose by 25-50%; monitor glucose closely',
      hemodialysis: 'Dose per glucose monitoring; insulin requirements may decrease'
    },
    hepaticAdjustment: 'Reduce dose in significant hepatic impairment; monitor glucose closely as hepatic gluconeogenesis is impaired',
    contraindications: [
      'نوبة نقص سكر الدم الحالية',
      'فرط الحساسية لمكونات التركيبة'
    ],
    mechanismOfAction: 'Binds to insulin receptors, facilitating cellular glucose uptake and promoting glycogen, protein, and lipid synthesis',
    mechanismOfActionAr: 'يرتبط بمستقبلات الإنسولين فيسهل دخول الجلوكوز للخلايا ويعزز تخليق الجليكوجين والبروتين والدهون',
    halfLife: '30-60 minutes (IV); clinical effect subcutaneous 5-8 hours',
    monitoringParameters: [
      'سكر الدم كل ساعة في التسريب الوريدي المستمر',
      'البوتاسيوم في الدم (ينخفض مع الإنسولين، خطير في بروتوكول الحماض الكيتوني)',
      'الفجوة الأنيونية وغازات الدم في الحماض الكيتوني',
      'علامات نقص سكر الدم'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُعطى 30 دقيقة قبل الوجبة للسماح ببدء التأثير مع رفع سكر الطعام',
      'الكحول يزيد خطر نقص سكر الدم المتأخر'
    ],
    pearls: [
      'الإنسولين الوريدي الوحيد المعتمد وأساس بروتوكولات علاج الحماض الكيتوني السكري وفرط الأسمولية',
      'يجب تصحيح البوتاسيوم قبل أو مع بدء الإنسولين في الحماض الكيتوني لتجنب نقص بوتاسيوم خطير',
      'يلتصق بأنابيب التسريب البلاستيكية - يُنصح بتمرير كمية من المحلول عبر الأنبوب قبل التوصيل بالمريض'
    ]
  },
  {
    id: 'norepinephrine',
    genericName: 'Norepinephrine',
    genericNameAr: 'نورإبينفرين',
    brandNames: ['Levophed', 'ليفوفيد'],
    drugClass: 'Vasopressor (Alpha/Beta Adrenergic Agonist)',
    drugClassAr: 'رافع للضغط (ناهض أدريناليني ألفا/بيتا)',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'nursing'],
    keyHighlights: [
      'الرافع الضغطي من الخط الأول في الصدمة الإنتانية حسب إرشادات Surviving Sepsis',
      'يُفضل إعطاؤه عبر قسطرة وريدية مركزية لتقليل خطر النخر الجلدي عند التسرب',
      'التسرب خارج الوعاء يُعالج فوراً بحقن الفينتولامين موضعياً'
    ],
    indications: [
      {
        indication: 'Septic shock / Cardiogenic shock / Severe hypotension',
        indicationAr: 'الصدمة الإنتانية / الصدمة القلبية / انخفاض الضغط الشديد',
        adultDose: 'Start 0.05-0.1 mcg/kg/min IV infusion, titrate to target MAP (usually ≥65 mmHg)',
        adultDoseAr: 'البدء بـ 0.05-0.1 ميكروجرام/كجم/دقيقة تسريب وريدي، يُعدل للوصول لضغط شرياني متوسط مستهدف (عادة ≥65)',
        maxDose: 'Typically up to 1-3 mcg/kg/min in refractory shock under specialist guidance',
        route: 'IV continuous infusion (central line preferred)'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; titrate to hemodynamic response',
      hemodialysis: 'Not dialyzed; titrate to hemodynamic effect'
    },
    hepaticAdjustment: 'No specific adjustment; titrate to hemodynamic response',
    contraindications: [
      'نقص حجم الدم غير المصحح (يجب تعويض السوائل أولاً)',
      'الرجفان البطيني',
      'فرط الحساسية للسلفايت (بعض التركيبات)'
    ],
    mechanismOfAction: 'Potent alpha-1 agonist causing vasoconstriction, with moderate beta-1 agonism increasing cardiac contractility and heart rate',
    mechanismOfActionAr: 'ناهض قوي لمستقبلات ألفا-1 يسبب تضيقاً وعائياً، مع تأثير معتدل على بيتا-1 يزيد انقباضية القلب ومعدل ضرباته',
    halfLife: '2-2.5 minutes',
    monitoringParameters: [
      'ضغط الدم الشرياني المستمر (يُفضل قسطرة شريانية)',
      'معدل ضربات القلب وتخطيط القلب',
      'علامات نقص التروية الطرفية (تغير لون الأصابع)',
      'موقع الحقن لعلامات التسرب خارج الوعاء',
      'لاكتات الدم كمؤشر على كفاية التروية'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'لا توجد تفاعلات غذائية (يُعطى وريدياً فقط في بيئة العناية المركزة)'
    ],
    pearls: [
      'يُعتبر الرافع الضغطي الأول المفضل في الصدمة الإنتانية بدلاً من الدوبامين بسبب ملف أمان أفضل',
      'يجب تصحيح نقص حجم الدم بالسوائل قبل أو بالتوازي مع بدء الرافع الضغطي',
      'التسرب خارج الوعاء خطر جداً وقد يسبب نخراً جلدياً - الفينتولامين هو الترياق الموضعي'
    ]
  },
  {
    id: 'midazolam',
    genericName: 'Midazolam',
    genericNameAr: 'ميدازولام',
    brandNames: ['Versed', 'فيرسيد'],
    drugClass: 'Benzodiazepine (Short-Acting)',
    drugClassAr: 'بنزوديازيبين قصير المفعول',
    category: 'Controlled',
    route: ['IV', 'IM', 'Intranasal', 'PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تحذير صندوق أسود لخطر التثبيط التنفسي القاتل، خاصة مع الأفيونات أو الحقن الوريدي السريع',
      'أكثر البنزوديازيبينات استخداماً في التخدير الإجرائي والتسكين في العناية المركزة',
      'نصف عمر قصير لكنه يتراكم عند التسريب المستمر المطول خاصة في السمنة والقصور الكلوي'
    ],
    indications: [
      {
        indication: 'Procedural sedation / ICU sedation / Status epilepticus (alternative) / Pre-anesthetic',
        indicationAr: 'التخدير الإجرائي / التسكين في العناية المركزة / الحالة الصرعية (بديل) / ما قبل التخدير',
        adultDose: 'Procedural sedation: 1-2.5 mg IV slowly, titrate; ICU infusion: 0.02-0.1 mg/kg/hour',
        adultDoseAr: 'التخدير الإجرائي: 1-2.5 مج وريدياً ببطء، يُعدل تدريجياً؛ تسريب العناية المركزة: 0.02-0.1 مج/كجم/ساعة',
        pediatricDose: '0.05-0.1 mg/kg IV for procedural sedation (max initial dose 2 mg)',
        pediatricDoseAr: '0.05-0.1 مج/كجم وريدياً للتخدير الإجرائي (حد أقصى للجرعة الأولى 2 مج)',
        route: 'IV/IM/Intranasal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose; active metabolite may accumulate',
      crclBelow10: 'Reduce dose significantly; active metabolite accumulates markedly',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose by 50% in significant hepatic impairment due to prolonged half-life',
    contraindications: [
      'الزرق الحاد مغلق الزاوية',
      'الصدمة الحادة أو الغيبوبة',
      'فرط الحساسية للبنزوديازيبينات',
      'عدم توفر معدات مراقبة التنفس والإنعاش'
    ],
    blackBoxWarning: 'Can cause respiratory depression and arrest, especially when used for sedation in noncritical care settings or combined with opioids; requires continuous monitoring of respiratory and cardiac function',
    blackBoxWarningAr: 'قد يسبب تثبيطاً وتوقفاً تنفسياً، خاصة عند الاستخدام للتسكين خارج بيئة العناية الحرجة أو مع الأفيونات؛ يتطلب مراقبة مستمرة للوظيفة التنفسية والقلبية',
    mechanismOfAction: 'Enhances GABA-A receptor-mediated chloride influx, producing sedation, anxiolysis, and anterograde amnesia',
    mechanismOfActionAr: 'يعزز دخول الكلوريد عبر مستقبل GABA-A فيُحدث تسكيناً وتخفيف قلق وفقدان ذاكرة تقدمي',
    halfLife: '1.8-6.4 hours (prolonged with continuous infusion or hepatic/renal impairment)',
    monitoringParameters: [
      'معدل التنفس وتشبع الأكسجين المستمر',
      'ضغط الدم ومعدل ضربات القلب',
      'مستوى التسكين (مقياس RASS في العناية المركزة)',
      'علامات التراكم عند التسريب المطول'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'عصير الجريب فروت يرفع مستواه الدموي عبر تثبيط CYP3A4 - يُتجنب',
      'يُمنع الكحول لخطر التثبيط التنفسي المضاعف'
    ],
    pearls: [
      'الفلومازينيل هو الترياق النوعي لعكس تأثير البنزوديازيبينات الحاد عند الجرعة الزائدة',
      'يسبب فقدان ذاكرة تقدمي مفيد في الإجراءات لكنه قد يُقلق المريض إذا لم يُشرح مسبقاً',
      'التسريب المطول في العناية المركزة يرتبط بإطالة مدة التهوية الميكانيكية - تُفضل البروبوفول أو الديكسميديتوميدين في كثير من البروتوكولات الحديثة'
    ]
  },
  {
    id: 'propofol',
    genericName: 'Propofol',
    genericNameAr: 'بروبوفول',
    brandNames: ['Diprivan', 'ديبريفان'],
    drugClass: 'General Anesthetic/Sedative-Hypnotic',
    drugClassAr: 'مخدر عام ومهدئ منوم',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'مستحلب دهني - خطر عدوى بكتيرية إذا لم يُستخدم بتقنية معقمة صارمة؛ يُستبدل كل 12 ساعة',
      'متلازمة التسريب بالبروبوفول (PRIS) خطر قاتل نادر مع الجرعات العالية أو المطولة',
      'لا يملك تأثيراً مسكناً - يحتاج دمج مع مسكن أفيوني في الإجراءات المؤلمة'
    ],
    indications: [
      {
        indication: 'Induction and maintenance of general anesthesia / ICU sedation / Procedural sedation',
        indicationAr: 'بدء واستمرار التخدير العام / التسكين في العناية المركزة / التخدير الإجرائي',
        adultDose: 'Induction: 1.5-2.5 mg/kg IV; ICU sedation infusion: 5-50 mcg/kg/min, titrate to effect',
        adultDoseAr: 'البدء: 1.5-2.5 مج/كجم وريدياً؛ تسريب تسكين العناية المركزة: 5-50 ميكروجرام/كجم/دقيقة، يُعدل حسب الاستجابة',
        route: 'IV continuous infusion or bolus'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; titrate to effect',
      hemodialysis: 'Not dialyzed (highly lipophilic); no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment needed; titrate to clinical effect',
    contraindications: [
      'فرط الحساسية للبروبوفول أو مكونات المستحلب (فول الصويا، البيض)',
      'عدم توفر معدات دعم التنفس والدورة الدموية',
      'حذر في عدم استقرار الدورة الدموية الشديد'
    ],
    blackBoxWarning: 'Not indicated for ICU sedation in pediatric patients due to increased mortality risk observed in trials',
    blackBoxWarningAr: 'غير معتمد للتسكين في العناية المركزة للأطفال بسبب زيادة خطر الوفيات الملاحظة في الدراسات',
    mechanismOfAction: 'Potentiates GABA-A receptor activity, producing rapid onset sedation and hypnosis with minimal analgesic effect',
    mechanismOfActionAr: 'يعزز نشاط مستقبل GABA-A فيُحدث تسكيناً وتنويماً سريع البداية مع تأثير مسكن ضئيل',
    halfLife: '2-24 hours (context-sensitive, rapid redistribution)',
    monitoringParameters: [
      'ضغط الدم المستمر (خطر انخفاض ضغط كبير عند البدء)',
      'معدل التنفس وتشبع الأكسجين',
      'الدهون الثلاثية عند التسريب المطول (أكثر من 48 ساعة)',
      'علامات متلازمة تسريب البروبوفول (حماض استقلابي، اضطراب نظم، فشل كلوي)',
      'الكرياتين كيناز عند الاشتباه بـ PRIS'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'المستحلب يحتوي سعرات دهنية (1.1 kcal/mL) يجب احتسابها في التغذية الكلية عند التسريب المطول'
    ],
    pearls: [
      'يُستبدل خط التسريب والمحلول كل 12 ساعة بسبب قابلية المستحلب الدهني لدعم نمو البكتيريا',
      'بداية ونهاية تأثير سريعة جداً تجعله مثالياً للإجراءات القصيرة والتخدير الذي يحتاج استيقاظاً سريعاً',
      'متلازمة تسريب البروبوفول نادرة لكنها قاتلة - تُشتبه بها عند حماض استقلابي غير مفسر مع اضطراب نظم قلبي في مريض على تسريب مطول بجرعة عالية'
    ]
  },
  {
    id: 'fentanyl',
    genericName: 'Fentanyl',
    genericNameAr: 'فنتانيل',
    brandNames: ['Sublimaze', 'Duragesic', 'فنتانيل'],
    drugClass: 'Synthetic Opioid Analgesic',
    drugClassAr: 'مسكن أفيوني اصطناعي',
    category: 'Controlled',
    route: ['IV', 'Transdermal', 'Transmucosal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'oncology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'أقوى 50-100 ضعف من المورفين - الجرعات تُقاس بالميكروجرام وليس الملليجرام',
      'اللصقة الجلدية غير مناسبة للألم الحاد بسبب بطء بداية التأثير (12-24 ساعة) - للألم المزمن المستقر فقط',
      'الحرارة المرتفعة (حمى، ساونا، وسادة تدفئة) تزيد امتصاص اللصقة بشكل خطير'
    ],
    indications: [
      {
        indication: 'Severe acute pain / Procedural analgesia / Chronic cancer pain (transdermal) / Anesthesia adjunct',
        indicationAr: 'الألم الحاد الشديد / التسكين الإجرائي / ألم السرطان المزمن (اللصقة) / مساعد في التخدير',
        adultDose: 'IV: 25-100 mcg every 1-2 hours PRN or 25-200 mcg/hour infusion; Transdermal: 12-100 mcg/hour patch every 72 hours (opioid-tolerant patients only)',
        adultDoseAr: 'وريدي: 25-100 ميكروجرام كل 1-2 ساعة عند الحاجة أو تسريب 25-200 ميكروجرام/ساعة؛ لصقة جلدية: 12-100 ميكروجرام/ساعة كل 72 ساعة (للمرضى المتحملين للأفيونات فقط)',
        route: 'IV/Transdermal/Transmucosal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Use with caution; reduce dose by 25%',
      crclBelow10: 'Use with caution; reduce dose by 50%; preferred opioid in renal failure due to inactive metabolites',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose and extend interval in hepatic impairment; monitor closely for prolonged effect',
    contraindications: [
      'القصور التنفسي الشديد غير المدعوم',
      'انسداد معوي شللي',
      'الاستخدام المتزامن مع مثبطات MAO خلال 14 يوماً',
      'اللصقة الجلدية في المرضى غير المتحملين للأفيونات (opioid-naive)'
    ],
    blackBoxWarning: 'Addiction, abuse, and misuse risk; life-threatening respiratory depression; accidental exposure risk especially in children with transdermal patches; neonatal opioid withdrawal syndrome; CYP3A4 drug interaction risk',
    blackBoxWarningAr: 'خطر الإدمان وسوء الاستخدام؛ تثبيط تنفسي مهدد للحياة؛ خطر التعرض العرضي خاصة للأطفال مع اللصقات الجلدية؛ متلازمة انسحاب الأفيون عند حديثي الولادة؛ خطر التفاعل الدوائي عبر CYP3A4',
    mechanismOfAction: 'Potent mu-opioid receptor agonist in the central nervous system, producing analgesia and sedation',
    mechanismOfActionAr: 'ناهض قوي لمستقبلات مو الأفيونية في الجهاز العصبي المركزي، يُحدث تسكيناً وتخديراً',
    halfLife: '2-4 hours (IV); 17 hours (transdermal, due to skin depot)',
    monitoringParameters: [
      'معدل التنفس ومستوى الوعي',
      'ضغط الدم',
      'مستوى الألم',
      'علامات الإدمان أو سوء الاستخدام',
      'موقع اللصقة وعلامات الحرارة الموضعية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُمنع الكحول تماماً لخطر التثبيط التنفسي الشديد',
      'عصير الجريب فروت يرفع مستواه عبر تثبيط CYP3A4 المعوي'
    ],
    pearls: [
      'اللصقات الجلدية المستعملة تحتوي كمية متبقية كافية لقتل طفل عند الملامسة - يجب التخلص منها بطيها على نفسها',
      'النالوكسون هو الترياق النوعي، وقد يحتاج جرعات متكررة بسبب قصر نصف عمره مقارنة بالفنتانيل طويل التأثير',
      'يُفضل في القصور الكلوي لأن مستقلباته غير نشطة خلافاً للمورفين'
    ]
  },
  {
    id: 'morphine',
    genericName: 'Morphine',
    genericNameAr: 'مورفين',
    brandNames: ['MS Contin', 'Roxanol', 'مورفين سلفات'],
    drugClass: 'Opioid Analgesic (Full Agonist)',
    drugClassAr: 'مسكن أفيوني (ناهض كامل)',
    category: 'Controlled',
    route: ['PO', 'IV', 'IM', 'SC'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'oncology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'المستقلب النشط (M6G) يتراكم في القصور الكلوي مسبباً تثبيطاً تنفسياً مطولاً وغير متوقع',
      'معيار المقارنة (gold standard) لجميع المسكنات الأفيونية الأخرى في حساب الجرعات المكافئة',
      'يُستخدم على نطاق واسع في رعاية نهاية الحياة والرعاية التلطيفية'
    ],
    indications: [
      {
        indication: 'Moderate to severe acute and chronic pain / Dyspnea in palliative care',
        indicationAr: 'الألم الحاد والمزمن المتوسط إلى الشديد / ضيق التنفس في الرعاية التلطيفية',
        adultDose: 'IV: 2-4 mg every 2-4 hours PRN; Oral immediate-release: 15-30 mg every 4 hours PRN',
        adultDoseAr: 'وريدي: 2-4 مج كل 2-4 ساعات عند الحاجة؛ فموي سريع المفعول: 15-30 مج كل 4 ساعات عند الحاجة',
        pediatricDose: '0.1-0.2 mg/kg IV every 2-4 hours PRN',
        pediatricDoseAr: '0.1-0.2 مج/كجم وريدياً كل 2-4 ساعات عند الحاجة',
        route: 'PO/IV/IM/SC'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed; monitor for accumulation',
      crcl10to50: 'Reduce dose by 25%; extend interval; monitor closely for sedation',
      crclBelow10: 'Avoid use if possible; active metabolites accumulate significantly; consider fentanyl instead',
      hemodialysis: 'Partially dialyzed; dose per clinical response, monitor closely'
    },
    hepaticAdjustment: 'Reduce dose and extend interval in significant hepatic impairment',
    contraindications: [
      'القصور التنفسي الشديد غير المدعوم',
      'الربو الحاد الشديد',
      'انسداد معوي شللي أو انسداد معوي معروف أو مشتبه به',
      'الاستخدام المتزامن مع مثبطات MAO خلال 14 يوماً'
    ],
    blackBoxWarning: 'Addiction, abuse, and misuse risk; life-threatening respiratory depression; accidental ingestion risk especially in children; neonatal opioid withdrawal syndrome; CYP interaction risks',
    blackBoxWarningAr: 'خطر الإدمان وسوء الاستخدام؛ تثبيط تنفسي مهدد للحياة؛ خطر الابتلاع العرضي خاصة للأطفال؛ متلازمة انسحاب الأفيون عند حديثي الولادة؛ مخاطر التفاعل عبر إنزيمات السيتوكروم',
    mechanismOfAction: 'Binds mu-opioid receptors in the central nervous system, inhibiting ascending pain pathways and altering pain perception',
    mechanismOfActionAr: 'يرتبط بمستقبلات مو الأفيونية في الجهاز العصبي المركزي فيثبط مسارات الألم الصاعدة ويغير إدراك الألم',
    halfLife: '2-4 hours (parent); active metabolite morphine-6-glucuronide accumulates in renal impairment',
    monitoringParameters: [
      'معدل التنفس ومستوى الوعي',
      'مستوى الألم باستخدام مقياس موثق',
      'وظائف الكلى (لخطر تراكم المستقلبات)',
      'حركة الأمعاء (الإمساك شائع جداً)',
      'علامات الإدمان أو سوء الاستخدام'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُمنع الكحول تماماً لخطر التثبيط التنفسي الشديد',
      'الأقراص المعدلة الإطلاق لا تُكسر أو تُمضغ - خطر إطلاق الجرعة الكاملة دفعة واحدة'
    ],
    pearls: [
      'الإمساك الناتج عن الأفيونات لا يتطور له تحمل - يحتاج ملين وقائي روتيني طوال مدة العلاج',
      'يُستخدم بجرعات منخفضة ومتكررة في علاج ضيق التنفس في الرعاية التلطيفية دون الحاجة لتسكين كامل للألم',
      'النالوكسون ترياق نوعي فعال، لكن مدة تأثيره أقصر من المورفين فقد يحتاج جرعات متكررة'
    ]
  },
  {
    id: 'acetaminophen',
    genericName: 'Acetaminophen (Paracetamol)',
    genericNameAr: 'أسيتامينوفين (باراسيتامول)',
    brandNames: ['Tylenol', 'Panadol', 'بانادول'],
    drugClass: 'Non-Opioid Analgesic/Antipyretic',
    drugClassAr: 'مسكن وخافض حرارة غير أفيوني',
    category: 'OTC',
    route: ['PO', 'IV', 'PR'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'pediatrics', 'internal_medicine'],
    keyHighlights: [
      'السبب الأول للفشل الكبدي الحاد الناتج عن الأدوية - الجرعة القصوى الصارمة 4 جم/يوم (أقل في مدمني الكحول)',
      'الترياق النوعي N-أسيتيل سيستئين فعال جداً إذا أُعطي خلال 8-10 ساعات من التسمم',
      'آمن نسبياً في القصور الكلوي والكبدي الخفيف بالجرعات المعتادة خلافاً لـ NSAIDs'
    ],
    indications: [
      {
        indication: 'Mild to moderate pain / Fever',
        indicationAr: 'الألم الخفيف إلى المتوسط / الحمى',
        adultDose: '500-1000 mg PO every 4-6 hours PRN',
        adultDoseAr: '500-1000 مج فموياً كل 4-6 ساعات عند الحاجة',
        pediatricDose: '10-15 mg/kg PO every 4-6 hours PRN',
        pediatricDoseAr: '10-15 مج/كجم فموياً كل 4-6 ساعات عند الحاجة',
        maxDose: '4000 mg/day (3000 mg/day or less in chronic alcohol use or hepatic disease)',
        route: 'PO/IV/PR'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Extend dosing interval to every 6 hours',
      crclBelow10: 'Extend dosing interval to every 8 hours',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'Avoid in severe hepatic impairment or active liver disease; reduce max daily dose to 2-3 g in chronic liver disease',
    contraindications: [
      'فرط الحساسية للأسيتامينوفين',
      'مرض الكبد الحاد الشديد',
      'حذر شديد مع تعاطي الكحول المزمن'
    ],
    mechanismOfAction: 'Inhibits central prostaglandin synthesis (COX inhibition primarily in CNS); exact mechanism not fully elucidated; minimal peripheral anti-inflammatory effect',
    mechanismOfActionAr: 'يثبط تخليق البروستاجلاندين مركزياً (تثبيط COX بشكل أساسي في الجهاز العصبي المركزي)؛ الآلية الدقيقة غير مكتملة الفهم؛ تأثير مضاد التهاب محيطي ضئيل',
    halfLife: '2-3 hours',
    monitoringParameters: [
      'وظائف الكبد عند الاستخدام المزمن أو الجرعات العالية',
      'الجرعة اليومية التراكمية من جميع المصادر (شامل تركيبات البرد المركبة)',
      'الاستجابة للألم والحرارة'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'الاستهلاك المزمن للكحول يزيد خطر السمية الكبدية بشكل كبير حتى بالجرعات العلاجية'
    ],
    pearls: [
      'أكثر سبب شائع للتسمم الدوائي المقصود وغير المقصود المؤدي للفشل الكبدي الحاد في العالم',
      'يجب تنبيه المرضى لفحص المكونات في أدوية البرد والإنفلونزا المركبة لتجنب تجاوز الجرعة القصوى اليومية عن غير قصد',
      'الأسلوب الأفضل لعلاج الجرعة الزائدة: مخطط Rumack-Matthew لتحديد الحاجة لـ N-أسيتيل سيستئين حسب مستوى الدواء الدموي والوقت منذ التناول'
    ]
  },
  {
    id: 'aspirin',
    genericName: 'Aspirin (Acetylsalicylic Acid)',
    genericNameAr: 'أسبرين (حمض أسيتيل الساليسيليك)',
    brandNames: ['Bayer Aspirin', 'Ecotrin', 'أسبوكيد'],
    drugClass: 'Salicylate / Antiplatelet (low-dose) / NSAID (high-dose)',
    drugClassAr: 'ساليسيلات / مضاد صفائح (بجرعة منخفضة) / مضاد التهاب غير ستيرويدي (بجرعة عالية)',
    category: 'OTC',
    route: ['PO', 'PR'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'تثبيط لا رجعي لـ COX-1 في الصفائح - التأثير المضاد للتجلط يستمر طوال عمر الصفيحة (7-10 أيام)',
      'يُمنع في الأطفال والمراهقين المصابين بعدوى فيروسية لخطر متلازمة راي القاتلة',
      'جرعة التحميل 162-325 مج تُمضغ فوراً عند الاشتباه باحتشاء عضلة القلب الحاد'
    ],
    indications: [
      {
        indication: 'Acute coronary syndrome (loading dose) / Secondary prevention of MI and stroke / Pain and fever (high dose, less common now)',
        indicationAr: 'المتلازمة التاجية الحادة (جرعة تحميل) / الوقاية الثانوية من احتشاء عضلة القلب والسكتة / الألم والحمى (جرعة عالية، أقل شيوعاً حالياً)',
        adultDose: 'ACS loading: 162-325 mg PO chewed once; Secondary prevention: 75-100 mg PO once daily',
        adultDoseAr: 'جرعة تحميل للمتلازمة التاجية: 162-325 مج فموياً تُمضغ مرة واحدة؛ الوقاية الثانوية: 75-100 مج فموياً مرة يومياً',
        maxDose: '4000 mg/day (analgesic/antipyretic use, rarely used at this dose now)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed at antiplatelet doses',
      crcl10to50: 'Use with caution; avoid high anti-inflammatory doses',
      crclBelow10: 'Avoid high doses; low-dose antiplatelet use with caution',
      hemodialysis: 'Dialyzable; monitor levels with high-dose use'
    },
    hepaticAdjustment: 'Avoid in severe hepatic impairment, particularly at anti-inflammatory doses',
    contraindications: [
      'الأطفال والمراهقون مع عدوى فيروسية نشطة (خطر متلازمة راي)',
      'فرط الحساسية للساليسيلات أو الربو المحرض بالـ NSAIDs',
      'نزيف نشط أو اضطراب نزفي شديد',
      'القرحة الهضمية النشطة'
    ],
    mechanismOfAction: 'Irreversibly inhibits cyclooxygenase (COX-1 and COX-2), blocking thromboxane A2 synthesis in platelets (antiplatelet) and prostaglandin synthesis (analgesic/anti-inflammatory at higher doses)',
    mechanismOfActionAr: 'يثبط بشكل لا رجعي إنزيم الأكسدة الحلقية (COX-1 وCOX-2)، فيمنع تخليق الثرومبوكسان A2 في الصفائح (مضاد للصفائح) وتخليق البروستاجلاندين (مسكن ومضاد التهاب بجرعات أعلى)',
    halfLife: '15-20 minutes (parent); salicylate effect lasts life of platelet (7-10 days) at low doses',
    monitoringParameters: [
      'علامات النزيف الهضمي',
      'وظائف الكلى عند الاستخدام المزمن بجرعات عالية',
      'طنين الأذن (علامة مبكرة للتسمم بالساليسيلات)',
      'الالتزام بجرعة الوقاية الثانوية المنخفضة'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله مع الطعام لتقليل تهيج المعدة',
      'الكحول يزيد خطر النزيف الهضمي'
    ],
    pearls: [
      'يُمضغ (لا يُبلع كاملاً) عند الاشتباه باحتشاء عضلة القلب الحاد لتسريع الامتصاص عبر الغشاء المخاطي الفموي',
      'يُوقف عادة 7 أيام قبل الجراحات الكبرى بسبب التأثير اللارجعي على الصفائح',
      'التسمم بالساليسيلات يسبب حماضاً استقلابياً مع قلاءً تنفسياً مركباً - نمط تشخيصي مميز في غازات الدم'
    ]
  },
  {
    id: 'methylprednisolone',
    genericName: 'Methylprednisolone',
    genericNameAr: 'ميثيل بريدنيزولون',
    brandNames: ['Solu-Medrol', 'Medrol', 'سولو ميدرول'],
    drugClass: 'Systemic Corticosteroid',
    drugClassAr: 'كورتيكوستيرويد جهازي',
    category: 'Rx',
    route: ['PO', 'IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'لا يحتاج تحويلاً كبدياً مثل البريدنيزون - الخيار المفضل في القصور الكبدي الشديد',
      'الشكل الوريدي (Solu-Medrol) أساسي في علاج نوبات الربو والـ COPD الحادة ورفض الطعم',
      'نسبة فعالية مضادة للالتهاب أعلى من البريدنيزون بحوالي 25%'
    ],
    indications: [
      {
        indication: 'Acute asthma/COPD exacerbation / Severe allergic reactions / Autoimmune flares / Spinal cord injury (historically, now controversial)',
        indicationAr: 'تفاقم الربو/الانسداد الرئوي الحاد / التفاعلات التحسسية الشديدة / نوبات أمراض المناعة الذاتية / إصابة الحبل الشوكي (تاريخياً، مثير للجدل حالياً)',
        adultDose: 'Acute exacerbation: 40-125 mg IV every 6-12 hours; Oral taper: 4-48 mg/day divided',
        adultDoseAr: 'التفاقم الحاد: 40-125 مج وريدياً كل 6-12 ساعة؛ التدريج الفموي: 4-48 مج/يوم مقسمة',
        pediatricDose: '0.5-1.7 mg/kg/day IV/PO divided every 6-12 hours',
        pediatricDoseAr: '0.5-1.7 مج/كجم/يوم وريدي/فموي مقسمة كل 6-12 ساعة',
        route: 'PO/IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No conversion required (active form); use with caution in severe hepatic impairment',
    contraindications: [
      'العدوى الفطرية الجهازية النشطة',
      'فرط الحساسية للميثيل بريدنيزولون',
      'استخدام اللقاحات الحية في جرعات مثبطة للمناعة'
    ],
    mechanismOfAction: 'Binds glucocorticoid receptors, suppressing inflammatory cytokine production and immune cell migration',
    mechanismOfActionAr: 'يرتبط بمستقبلات الجلوكوكورتيكويد فيثبط إنتاج السيتوكينات الالتهابية وهجرة الخلايا المناعية',
    halfLife: '18-36 hours (biological)',
    monitoringParameters: [
      'سكر الدم',
      'ضغط الدم',
      'علامات العدوى المقنعة',
      'وظائف الكظر عند الاستخدام المطول',
      'كثافة العظام في العلاج المزمن'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُفضل تناول الشكل الفموي مع الطعام لتقليل تهيج المعدة'
    ],
    pearls: [
      'لا يحتاج تفعيلاً كبدياً خلافاً للبريدنيزون مما يجعله مفضلاً في فشل الكبد الحاد',
      'جرعات النبض العالية (pulse dose) تُستخدم في حالات المناعة الذاتية الشديدة تحت إشراف متخصص',
      'الإيقاف المفاجئ بعد استخدام مطول يسبب قصور كظر حاد - يجب التدريج دائماً'
    ]
  },
  {
    id: 'hydrochlorothiazide',
    genericName: 'Hydrochlorothiazide',
    genericNameAr: 'هيدروكلوروثيازيد',
    brandNames: ['Microzide', 'HCTZ', 'هيدروكلوروثيازيد'],
    drugClass: 'Thiazide Diuretic',
    drugClassAr: 'مدر بول من فئة الثيازيد',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يفقد فعاليته عند CrCl أقل من 30 مل/دقيقة تقريباً - يُفضل مدر عروي (لوب) في القصور الكلوي المتقدم',
      'يسبب نقص بوتاسيوم وصوديوم الدم، وقد يرفع الكالسيوم (خلافاً للمدرات العروية)',
      'خط أول شائع لارتفاع ضغط الدم الأساسي بجرعات منخفضة'
    ],
    indications: [
      {
        indication: 'Hypertension / Edema (mild to moderate)',
        indicationAr: 'ارتفاع ضغط الدم / الوذمة (خفيفة إلى متوسطة)',
        adultDose: '12.5-25 mg PO once daily, may increase to 50 mg once daily',
        adultDoseAr: '12.5-25 مج فموياً مرة يومياً، يمكن زيادتها إلى 50 مج مرة يومياً',
        maxDose: '50 mg/day for hypertension',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'May have reduced efficacy; monitor response',
      crclBelow10: 'Generally ineffective; avoid use, consider loop diuretic instead',
      hemodialysis: 'Not effective; avoid use'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; monitor electrolytes closely (risk of hepatic encephalopathy with electrolyte imbalance)',
    contraindications: [
      'انقطاع البول',
      'فرط الحساسية للسلفوناميدات أو الثيازيدات',
      'نقص صوديوم أو بوتاسيوم الدم الشديد غير المصحح'
    ],
    mechanismOfAction: 'Inhibits sodium-chloride reabsorption in the distal convoluted tubule, increasing sodium, chloride, and water excretion',
    mechanismOfActionAr: 'يثبط إعادة امتصاص الصوديوم والكلوريد في الأنبوب الملتوي البعيد فيزيد إخراج الصوديوم والكلوريد والماء',
    halfLife: '6-15 hours',
    monitoringParameters: [
      'البوتاسيوم والصوديوم والمغنيسيوم في الدم',
      'وظائف الكلى',
      'سكر الدم وحمض اليوريك (قد يرتفعان)',
      'الكالسيوم في الدم',
      'ضغط الدم'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله صباحاً لتجنب التبول الليلي المتكرر',
      'بدائل الملح الغنية بالبوتاسيوم قد تتفاعل عند الدمج مع أدوية أخرى حافظة للبوتاسيوم'
    ],
    pearls: [
      'يرفع الكالسيوم في الدم خلافاً للمدرات العروية التي تخفضه - ميزة مفيدة في هشاشة العظام',
      'غالباً يُستخدم بالاشتراك مع حاصرات الإيس أو ARBs لتعزيز خفض الضغط وموازنة تأثيرات البوتاسيوم',
      'يفقد فعاليته الإدرارية الكبيرة عند القصور الكلوي المتقدم (CrCl < 30) على عكس المدرات العروية'
    ]
  },
  {
    id: 'spironolactone',
    genericName: 'Spironolactone',
    genericNameAr: 'سبيرونولاكتون',
    brandNames: ['Aldactone', 'ألداكتون'],
    drugClass: 'Potassium-Sparing Diuretic (Aldosterone Antagonist)',
    drugClassAr: 'مدر بول حافظ للبوتاسيوم (مضاد الألدوستيرون)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يحسن البقيا في فشل القلب مع انخفاض الكسر القذفي (علاج موجه لا مجرد مدر بول)',
      'خطر فرط بوتاسيوم الدم كبير خاصة مع مثبطات الإيس أو ARBs أو القصور الكلوي',
      'له تأثيرات هرمونية مضادة للأندروجين (تثدي الرجال، اضطراب الدورة الشهرية)'
    ],
    indications: [
      {
        indication: 'Heart failure with reduced ejection fraction / Resistant hypertension / Primary hyperaldosteronism / Ascites (cirrhosis)',
        indicationAr: 'فشل القلب مع انخفاض الكسر القذفي / ارتفاع الضغط المقاوم / فرط الألدوستيرونية الأولي / الاستسقاء (تشمع الكبد)',
        adultDose: 'Heart failure: 12.5-25 mg PO once daily; Ascites: 100-200 mg PO once daily, often combined with furosemide',
        adultDoseAr: 'فشل القلب: 12.5-25 مج فموياً مرة يومياً؛ الاستسقاء: 100-200 مج فموياً مرة يومياً، غالباً مع فوروسيميد',
        maxDose: '400 mg/day (higher doses for ascites/hyperaldosteronism)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed; monitor potassium',
      crcl10to50: 'Use with caution; reduce dose; monitor potassium closely',
      crclBelow10: 'Avoid use; high risk of life-threatening hyperkalemia',
      hemodialysis: 'Avoid use; not recommended in dialysis-dependent patients'
    },
    hepaticAdjustment: 'No specific dose adjustment, but used therapeutically at higher doses in cirrhotic ascites',
    contraindications: [
      'فرط بوتاسيوم الدم',
      'مرض أديسون (قصور الكظر)',
      'القصور الكلوي الحاد أو الشديد',
      'الاستخدام المتزامن مع إبليرينون'
    ],
    mechanismOfAction: 'Competitively antagonizes aldosterone receptors in the distal nephron, increasing sodium and water excretion while retaining potassium',
    mechanismOfActionAr: 'يضاد تنافسياً مستقبلات الألدوستيرون في النيفرون البعيد فيزيد إخراج الصوديوم والماء مع الاحتفاظ بالبوتاسيوم',
    halfLife: '1.4 hours (parent); active metabolites up to 20 hours',
    monitoringParameters: [
      'البوتاسيوم في الدم (خط الأساس وبعد أسبوع من البدء ودورياً)',
      'وظائف الكلى',
      'ضغط الدم',
      'علامات تثدي الرجال أو اضطراب الدورة الشهرية'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'بدائل الملح الغنية بالبوتاسيوم تزيد خطر فرط بوتاسيوم الدم بشدة - يجب تجنبها'
    ],
    pearls: [
      'جزء أساسي من "العلاج الرباعي" الموجه لفشل القلب مع انخفاض الكسر القذفي إلى جانب حاصرات بيتا وARNI/ACE-I ومثبطات SGLT2',
      'التأثيرات الهرمونية الجانبية (تثدي الرجال) أقل بكثير مع الإبليرينون الأكثر انتقائية',
      'يُراقب البوتاسيوم بصرامة خاصة عند الجمع مع مثبطات الإيس أو ARBs لخطر فرط بوتاسيوم قاتل'
    ]
  },
  {
    id: 'doxycycline',
    genericName: 'Doxycycline',
    genericNameAr: 'دوكسيسيكلين',
    brandNames: ['Vibramycin', 'فيبراميسين'],
    drugClass: 'Tetracycline Antibiotic',
    drugClassAr: 'مضاد حيوي من فئة التتراسيكلين',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'يُمنع في الحمل والأطفال دون 8 سنوات - يسبب تلوناً دائماً للأسنان وتثبيط نمو العظام',
      'يُفصل بساعتين عن منتجات الألبان ومضادات الحموضة والمكملات المعدنية لتجنب الخلب وفقدان الامتصاص',
      'خط أول للريكتسيا وداء لايم والملاريا الوقائي والعديد من عدوى الجهاز التنفسي'
    ],
    indications: [
      {
        indication: 'Community-acquired pneumonia / Lyme disease / Rickettsial infections / Chlamydia / Acne',
        indicationAr: 'التهاب رئوي مكتسب من المجتمع / داء لايم / عدوى الريكتسيا / الكلاميديا / حب الشباب',
        adultDose: '100 mg PO/IV every 12 hours (may load with 200 mg on day 1 for severe infections)',
        adultDoseAr: '100 مج فموياً/وريدياً كل 12 ساعة (يمكن جرعة تحميل 200 مج يوم 1 للعدوى الشديدة)',
        pediatricDose: '2.2 mg/kg PO/IV every 12 hours (ages 8+; max 200 mg/day)',
        pediatricDoseAr: '2.2 مج/كجم فموياً/وريدياً كل 12 ساعة (من عمر 8 سنوات؛ حد أقصى 200 مج/يوم)',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed (unlike other tetracyclines, safe in renal impairment)',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; avoid high doses due to hepatotoxicity risk',
    contraindications: [
      'الحمل',
      'الأطفال دون 8 سنوات (ما عدا دواعي استعمال محددة مثل الجمرة الخبيثة)',
      'فرط الحساسية للتتراسيكلينات'
    ],
    blackBoxWarning: 'Use during tooth development (pregnancy, infancy, childhood through age 8) causes permanent tooth discoloration and may affect bone growth',
    blackBoxWarningAr: 'الاستخدام أثناء تكوّن الأسنان (الحمل، الرضاعة، الطفولة حتى عمر 8 سنوات) يسبب تلوناً دائماً للأسنان وقد يؤثر على نمو العظام',
    mechanismOfAction: 'Binds to the 30S ribosomal subunit, inhibiting bacterial protein synthesis (bacteriostatic)',
    mechanismOfActionAr: 'يرتبط بالوحدة الريبوسومية 30S فيثبط تخليق البروتين البكتيري (مثبط للنمو)',
    halfLife: '12-25 hours',
    monitoringParameters: [
      'علامات الحساسية للضوء (photosensitivity)',
      'وظائف الكبد عند الجرعات العالية أو الاستخدام المطول',
      'الاستجابة السريرية للعدوى'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'منتجات الألبان ومضادات الحموضة والحديد تقلل الامتصاص بشكل كبير - يفصل بساعتين',
      'يزيد الحساسية للشمس - يُنصح باستخدام واقي شمسي'
    ],
    pearls: [
      'الاستثناء بين التتراسيكلينات في عدم حاجته لتعديل جرعة في القصور الكلوي',
      'دواء الاختيار الأول للوقاية والعلاج من الملاريا في بعض المناطق، وللريكتسيا (حمى الجبال الصخرية)',
      'يمكن تناوله مع الطعام (غير الألبان) لتقليل تهيج المريء، لكن يُنصح بالجلوس منتصباً بعده لتجنب تقرح المريء'
    ]
  },
  {
    id: 'cefepime',
    genericName: 'Cefepime',
    genericNameAr: 'سيفيبيم',
    brandNames: ['Maxipime', 'ماكسيبيم'],
    drugClass: 'Fourth-Generation Cephalosporin',
    drugClassAr: 'سيفالوسبورين من الجيل الرابع',
    category: 'Rx',
    route: ['IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'infectious_diseases', 'oncology', 'pharmacy'],
    keyHighlights: [
      'تغطية ممتازة ضد الزائفة الزنجارية مع ثبات أعلى ضد البيتالاكتاماز من الجيل الثالث',
      'خطر سمية عصبية (تخليط، نوبات، اعتلال دماغي) عند تراكمه في القصور الكلوي غير المعدل الجرعة',
      'خط أول شائع للحمى العصبية الناتجة عن قلة العدلات (febrile neutropenia)'
    ],
    indications: [
      {
        indication: 'Febrile neutropenia / Hospital-acquired pneumonia / Severe pseudomonal infections / Complicated UTI',
        indicationAr: 'الحمى العصبية الناتجة عن قلة العدلات / التهاب رئوي مكتسب من المستشفى / عدوى الزائفة الشديدة / عدوى مسالك بولية معقدة',
        adultDose: '1-2 g IV every 8-12 hours depending on severity and renal function',
        adultDoseAr: '1-2 جرام وريدياً كل 8-12 ساعة حسب الشدة ووظائف الكلى',
        pediatricDose: '50 mg/kg IV every 8-12 hours (max 2 g/dose)',
        pediatricDoseAr: '50 مج/كجم وريدياً كل 8-12 ساعة (حد أقصى 2 جم/جرعة)',
        route: 'IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed (standard dose)',
      crcl10to50: 'Reduce dose and/or extend interval (e.g., 1-2 g every 12-24 hours based on CrCl)',
      crclBelow10: '500 mg-1 g IV every 24 hours',
      hemodialysis: '1 g loading dose then 500 mg every 24 hours, with supplemental dose after dialysis'
    },
    hepaticAdjustment: 'No specific adjustment needed; primarily renally eliminated',
    contraindications: [
      'فرط الحساسية للسيفالوسبورينات',
      'تاريخ تفاعل حساسية شديد تجاه البنسلينات (حذر نسبي لتفاعل متصالب)'
    ],
    blackBoxWarning: 'Neurotoxicity including encephalopathy, myoclonus, and seizures reported, particularly in patients with renal impairment who did not receive appropriate dose adjustment',
    blackBoxWarningAr: 'سمية عصبية شملت اعتلال دماغي ورمعاً عضلياً وتشنجات، خاصة في مرضى القصور الكلوي الذين لم تُعدل جرعتهم بشكل مناسب',
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding to penicillin-binding proteins; broad spectrum with enhanced stability against beta-lactamases',
    mechanismOfActionAr: 'يثبط تخليق جدار الخلية البكتيرية عن طريق الارتباط ببروتينات ربط البنسلين؛ طيف واسع مع ثبات معزز ضد إنزيمات البيتالاكتاماز',
    halfLife: '2 hours (normal renal function)',
    monitoringParameters: [
      'وظائف الكلى (أساسي لتعديل الجرعة)',
      'الحالة العصبية والذهنية خاصة في المسنين وذوي القصور الكلوي',
      'علامات الحساسية المفرطة',
      'تعداد الدم الكامل عند العلاج المطول'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية (يُعطى حقناً فقط)'
    ],
    pearls: [
      'تعديل الجرعة حسب وظائف الكلى أمر بالغ الأهمية - الفشل في ذلك هو السبب الأشهر للسمية العصبية',
      'من أوسع السيفالوسبورينات طيفاً، يغطي موجبات وسالبات الجرام شاملة الزائفة',
      'يُستخدم كعلاج تجريبي أساسي للحمى العصبية الناتجة عن قلة العدلات في مرضى الأورام'
    ]
  },
  {
    id: 'linezolid',
    genericName: 'Linezolid',
    genericNameAr: 'لينزوليد',
    brandNames: ['Zyvox', 'زيفوكس'],
    drugClass: 'Oxazolidinone Antibiotic',
    drugClassAr: 'مضاد حيوي من فئة الأوكسازوليدينون',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'توافر حيوي فموي 100% - يسمح بالتحويل المباشر من الوريدي للفموي بنفس الجرعة',
      'مثبط ضعيف لإنزيم MAO - خطر متلازمة السيروتونين مع SSRIs/SNRIs ومتلازمة ارتفاع ضغط مع التيرامين',
      'الاستخدام لأكثر من 2-4 أسابيع يزيد خطر تثبيط نخاع العظم والاعتلال العصبي المحيطي/البصري'
    ],
    indications: [
      {
        indication: 'MRSA infections / VRE infections / Complicated skin and soft tissue infections / Hospital-acquired pneumonia',
        indicationAr: 'عدوى المكورات العنقودية المقاومة للميثيسيلين / عدوى المكورات المعوية المقاومة للفانكومايسين / عدوى الجلد والأنسجة الرخوة المعقدة / التهاب رئوي مكتسب من المستشفى',
        adultDose: '600 mg PO/IV every 12 hours',
        adultDoseAr: '600 مج فموياً/وريدياً كل 12 ساعة',
        pediatricDose: '10 mg/kg PO/IV every 8 hours (neonates/infants) or every 12 hours (older children)',
        pediatricDoseAr: '10 مج/كجم فموياً/وريدياً كل 8 ساعات (حديثو الولادة/الرضع) أو كل 12 ساعة (الأطفال الأكبر)',
        duration: 'Typically 10-14 days; max 28 days due to toxicity risk',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; monitor for accumulation of metabolites',
      hemodialysis: 'Administer dose after dialysis session; metabolites may accumulate'
    },
    hepaticAdjustment: 'No specific adjustment needed in mild to moderate impairment; use with caution in severe impairment',
    contraindications: [
      'الاستخدام المتزامن أو خلال أسبوعين من مثبطات MAO',
      'فرط الحساسية للينزوليد',
      'الاستخدام غير المحكوم مع أدوية سيروتونينية دون مراقبة دقيقة في حالات معينة (ما لم تكن فائدة العلاج تفوق الخطر)'
    ],
    blackBoxWarning: 'Myelosuppression (anemia, leukopenia, thrombocytopenia) with use beyond 2 weeks; risk of serotonin syndrome with serotonergic agents; should not be used in patients taking MAO inhibitors',
    blackBoxWarningAr: 'تثبيط نخاع العظم (فقر دم، نقص كريات بيضاء، نقص صفائح) مع الاستخدام لأكثر من أسبوعين؛ خطر متلازمة السيروتونين مع الأدوية السيروتونينية؛ لا يُستخدم مع مثبطات MAO',
    mechanismOfAction: 'Binds to the 23S ribosomal RNA of the 50S subunit, inhibiting formation of the bacterial initiation complex and protein synthesis',
    mechanismOfActionAr: 'يرتبط بالـ RNA الريبوسومي 23S في الوحدة 50S فيثبط تكوين مركب البدء البكتيري وتخليق البروتين',
    halfLife: '5-7 hours',
    monitoringParameters: [
      'تعداد الدم الكامل أسبوعياً (خاصة عند الاستخدام لأكثر من أسبوعين)',
      'علامات متلازمة السيروتونين خاصة مع الأدوية السيروتونينية',
      'الاعتلال العصبي المحيطي والبصري عند الاستخدام المطول',
      'ضغط الدم إذا استُهلكت أطعمة غنية بالتيرامين'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'الأطعمة الغنية بالتيرامين (الجبن المعتق، النبيذ الأحمر، اللحوم المخللة) قد تسبب أزمة ارتفاع ضغط بسبب تثبيط MAO الضعيف'
    ],
    pearls: [
      'التوافر الحيوي الفموي الكامل (100%) يجعله فريداً بين المضادات المضادة لـ MRSA في سهولة التحويل للعلاج المنزلي الفموي',
      'يجب إيقاف أي مضاد اكتئاب سيروتونيني قبل البدء به إن أمكن لتجنب متلازمة السيروتونين',
      'تثبيط نخاع العظم عادة قابل للعكس عند إيقاف الدواء، لكنه يتطلب مراقبة دورية بتعداد دم كامل'
    ]
  },
  {
    id: 'epinephrine',
    genericName: 'Epinephrine (Adrenaline)',
    genericNameAr: 'إبينفرين (أدرينالين)',
    brandNames: ['EpiPen', 'Adrenalin', 'إيبي بن'],
    drugClass: 'Catecholamine (Alpha/Beta Adrenergic Agonist)',
    drugClassAr: 'كاتيكولامين (ناهض أدريناليني ألفا/بيتا)',
    category: 'Rx',
    route: ['IM', 'IV', 'SC', 'Inhalation'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pediatrics', 'nursing', 'pharmacy'],
    keyHighlights: [
      'العلاج الأول والأهم في الصدمة التأقية - يُعطى عضلياً في الفخذ الأمامي الوحشي فوراً دون تأخير',
      'جرعة الإنعاش القلبي الرئوي الوريدية (1 مج كل 3-5 دقائق) مختلفة تماماً عن جرعة التأق العضلية',
      'لا يوجد مضاد استطباب مطلق في حالة التأق المهدد للحياة'
    ],
    indications: [
      {
        indication: 'Anaphylaxis / Cardiac arrest (ACLS) / Severe asthma/anaphylactic bronchospasm',
        indicationAr: 'الصدمة التأقية / السكتة القلبية (بروتوكول الإنعاش المتقدم) / تشنج قصبي شديد تأقي',
        adultDose: 'Anaphylaxis: 0.3-0.5 mg IM (1:1000) every 5-15 min as needed; Cardiac arrest: 1 mg IV (1:10,000) every 3-5 min',
        adultDoseAr: 'التأق: 0.3-0.5 مج عضلياً (1:1000) كل 5-15 دقيقة عند الحاجة؛ السكتة القلبية: 1 مج وريدياً (1:10000) كل 3-5 دقائق',
        pediatricDose: 'Anaphylaxis: 0.01 mg/kg IM (max 0.3 mg) every 5-15 min as needed',
        pediatricDoseAr: 'التأق: 0.01 مج/كجم عضلياً (حد أقصى 0.3 مج) كل 5-15 دقيقة عند الحاجة',
        maxDose: '0.5 mg per IM dose for anaphylaxis',
        route: 'IM/IV/SC'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; titrate to clinical effect',
      hemodialysis: 'Not dialyzed; titrate to hemodynamic/clinical effect'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'لا يوجد مضاد استطباب مطلق في التأق المهدد للحياة',
      'حذر نسبي في أمراض القلب التاجية الشديدة أو اضطراب النظم (لا يمنع الاستخدام في التأق)'
    ],
    mechanismOfAction: 'Potent agonist at alpha-1, beta-1, and beta-2 adrenergic receptors, causing vasoconstriction, increased cardiac contractility/rate, and bronchodilation',
    mechanismOfActionAr: 'ناهض قوي لمستقبلات ألفا-1 وبيتا-1 وبيتا-2 الأدرينالية، يسبب تضيقاً وعائياً وزيادة انقباضية ومعدل القلب وتوسع القصبات',
    halfLife: '2-3 minutes',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب المستمر',
      'تخطيط القلب (خطر اضطراب النظم)',
      'الأعراض التنفسية والجلدية للتأق',
      'سكر الدم (قد يرتفع)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية؛ يُستخدم في حالات الطوارئ بغض النظر عن توقيت الطعام'
    ],
    pearls: [
      'الحقن العضلي في الفخذ الأمامي الوحشي (ليس الألوية) يحقق أسرع امتصاص في التأق',
      'قلم الإيبينفرين الذاتي (EpiPen) يجب أن يحمله كل مريض لديه تاريخ تأق معروف',
      'لا يُؤخر إعطاؤه في التأق المشتبه به انتظاراً لتأكيد التشخيص - التأخير يزيد الوفيات بشكل كبير'
    ]
  },
  {
    id: 'naloxone',
    genericName: 'Naloxone',
    genericNameAr: 'نالوكسون',
    brandNames: ['Narcan', 'نارکان'],
    drugClass: 'Opioid Receptor Antagonist',
    drugClassAr: 'مضاد مستقبلات الأفيون',
    category: 'Rx',
    route: ['IV', 'IM', 'SC', 'Intranasal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'nursing', 'pharmacy'],
    keyHighlights: [
      'نصف عمره أقصر من معظم الأفيونات - قد يحتاج جرعات متكررة أو تسريباً مستمراً لمنع عودة التثبيط التنفسي',
      'متاح بدون وصفة طبية في كثير من الدول كبخاخ أنفي (Narcan) للاستخدام من غير المختصين',
      'يُعطى بجرعات صغيرة ومتدرجة في مدمني الأفيونات المزمنين لتجنب متلازمة انسحاب حادة'
    ],
    indications: [
      {
        indication: 'Opioid overdose / Reversal of opioid-induced respiratory depression',
        indicationAr: 'جرعة زائدة من الأفيونات / عكس تثبيط التنفس الناتج عن الأفيونات',
        adultDose: '0.4-2 mg IV/IM/SC every 2-3 minutes as needed (titrate carefully in opioid-dependent patients, start 0.04-0.1 mg)',
        adultDoseAr: '0.4-2 مج وريدياً/عضلياً/تحت الجلد كل 2-3 دقائق عند الحاجة (يُعدل بحذر في معتادي الأفيونات، البدء بـ 0.04-0.1 مج)',
        pediatricDose: '0.01 mg/kg IV/IM/SC, may repeat every 2-3 minutes',
        pediatricDoseAr: '0.01 مج/كجم وريدياً/عضلياً/تحت الجلد، يمكن تكرارها كل 2-3 دقائق',
        maxDose: '10 mg cumulative dose (consider alternative diagnosis if no response)',
        route: 'IV/IM/SC/Intranasal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'فرط الحساسية للنالوكسون (نادر جداً)',
      'لا يوجد مضاد استطباب حقيقي في حالة جرعة الأفيون الزائدة المهددة للحياة'
    ],
    mechanismOfAction: 'Competitively antagonizes mu, kappa, and delta opioid receptors, rapidly reversing opioid agonist effects',
    mechanismOfActionAr: 'يضاد تنافسياً مستقبلات مو وكابا ودلتا الأفيونية، فيعكس بسرعة تأثيرات ناهضات الأفيون',
    halfLife: '30-100 minutes',
    monitoringParameters: [
      'معدل التنفس ومستوى الوعي بعد الإعطاء',
      'علامات عودة التثبيط التنفسي (خاصة مع الأفيونات طويلة المفعول)',
      'علامات متلازمة انسحاب الأفيون الحادة (في المعتادين)',
      'الحاجة لجرعات متكررة أو تسريب مستمر'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية'
    ],
    pearls: [
      'نصف عمره القصير يعني أن الأفيونات طويلة المفعول (مثل الميثادون أو الفنتانيل اللاصق) قد تتطلب مراقبة مطولة أو تسريب نالوكسون مستمر',
      'في معتادي الأفيونات، الجرعة العالية قد تسبب متلازمة انسحاب حادة ومؤلمة - يُفضل البدء بجرعات صغيرة متدرجة',
      'عدم الاستجابة للنالوكسون يستدعي البحث عن سبب آخر للتثبيط التنفسي أو تعدد مواد'
    ]
  },
  {
    id: 'flumazenil',
    genericName: 'Flumazenil',
    genericNameAr: 'فلومازينيل',
    brandNames: ['Romazicon', 'روماذيكون'],
    drugClass: 'Benzodiazepine Receptor Antagonist',
    drugClassAr: 'مضاد مستقبلات البنزوديازيبين',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy'],
    keyHighlights: [
      'يُستخدم بحذر شديد في المدمنين المزمنين على البنزوديازيبينات - خطر إحداث تشنجات بإزالة التثبيط المفاجئة',
      'نصف عمره أقصر من معظم البنزوديازيبينات - خطر عودة التخدير يتطلب مراقبة مطولة',
      'غير فعال ولا يُستخدم لعكس تثبيط الأفيونات (النالوكسون هو المناسب لذلك)'
    ],
    indications: [
      {
        indication: 'Reversal of benzodiazepine-induced sedation (procedural or overdose)',
        indicationAr: 'عكس التسكين الناتج عن البنزوديازيبينات (إجرائي أو جرعة زائدة)',
        adultDose: '0.2 mg IV over 15 seconds, may repeat 0.2 mg every minute up to total 1 mg (3 mg in overdose)',
        adultDoseAr: '0.2 مج وريدياً خلال 15 ثانية، يمكن تكرار 0.2 مج كل دقيقة حتى إجمالي 1 مج (3 مج في الجرعة الزائدة)',
        maxDose: '3 mg total in any single episode',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution and lower initial doses in hepatic impairment due to reduced clearance',
    contraindications: [
      'المرضى الذين يتناولون البنزوديازيبينات لعلاج حالة تهدد الحياة (مثل التحكم بضغط داخل الجمجمة أو حالة صرعية)',
      'تاريخ الإدمان المزمن على البنزوديازيبينات (خطر تشنجات شديد)',
      'علامات التسمم بمضادات الاكتئاب الحلقية الثلاثية المصاحب (خطر تشنج واضطراب نظم)'
    ],
    mechanismOfAction: 'Competitively antagonizes the benzodiazepine binding site on the GABA-A receptor complex',
    mechanismOfActionAr: 'يضاد تنافسياً موقع ارتباط البنزوديازيبين على مركب مستقبل GABA-A',
    halfLife: '40-80 minutes',
    monitoringParameters: [
      'مستوى الوعي ومعدل التنفس لمدة ساعتين على الأقل بعد آخر جرعة (خطر عودة التخدير)',
      'علامات التشنج خاصة في المدمنين المزمنين',
      'تخطيط القلب إذا اشتُبه بتسمم مشترك بمضادات الاكتئاب الحلقية'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية'
    ],
    pearls: [
      'يُستخدم بحذر بالغ في حالات الجرعة الزائدة المختلطة لأنه قد يكشف تسمماً مصاحباً بمضادات الاكتئاب الحلقية ويحرض تشنجات',
      'عودة التخدير شائعة بسبب قصر نصف العمر مقارنة بالبنزوديازيبينات طويلة المفعول - يحتاج مراقبة مطولة',
      'غير مفيد كعلاج روتيني للجرعة الزائدة من البنزوديازيبين بسبب هامش الأمان الواسع لهذه الأدوية أصلاً في معظم الحالات'
    ]
  },
  {
    id: 'dopamine',
    genericName: 'Dopamine',
    genericNameAr: 'دوبامين',
    brandNames: ['Intropin', 'إنتروبين'],
    drugClass: 'Catecholamine Vasopressor/Inotrope',
    drugClassAr: 'كاتيكولامين رافع للضغط ومقوي للقلب',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'nursing'],
    keyHighlights: [
      'تأثيره جرعة-معتمد: منخفضة (دوبامينرجي) متوسطة (بيتا-1) عالية (ألفا-1) لكن هذا التصنيف التقليدي محل نقاش علمي حديث',
      'يُعطى عبر خط مركزي قدر الإمكان لتقليل خطر النخر الجلدي عند التسرب',
      'تراجع استخدامه لصالح النورإبينفرين كخط أول في معظم أنواع الصدمة بسبب زيادة خطر اضطراب النظم القلبي'
    ],
    indications: [
      {
        indication: 'Cardiogenic shock / Symptomatic bradycardia (after atropine failure) / Hypotension',
        indicationAr: 'الصدمة القلبية / بطء القلب العرضي (بعد فشل الأتروبين) / انخفاض الضغط',
        adultDose: '2-20 mcg/kg/min IV infusion, titrate to hemodynamic response',
        adultDoseAr: '2-20 ميكروجرام/كجم/دقيقة تسريب وريدي، يُعدل حسب الاستجابة الدموية',
        maxDose: 'Up to 50 mcg/kg/min in refractory cases under specialist guidance',
        route: 'IV continuous infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; titrate to hemodynamic response',
      hemodialysis: 'Not dialyzed; titrate to hemodynamic effect'
    },
    hepaticAdjustment: 'No specific adjustment; titrate to hemodynamic response',
    contraindications: [
      'الرجفان البطيني',
      'ورم القواتم (pheochromocytoma)',
      'عدم تصحيح نقص حجم الدم قبل البدء',
      'اضطراب نظم تسرعي بطيني غير مصحح'
    ],
    mechanismOfAction: 'Dose-dependent agonism: low doses stimulate dopaminergic receptors (renal/mesenteric vasodilation), moderate doses stimulate beta-1 (increased contractility), high doses stimulate alpha-1 (vasoconstriction)',
    mechanismOfActionAr: 'تنبيه معتمد على الجرعة: الجرعات المنخفضة تنبه مستقبلات الدوبامين (توسع وعائي كلوي ومساريقي)، المتوسطة تنبه بيتا-1 (زيادة الانقباضية)، العالية تنبه ألفا-1 (تضيق وعائي)',
    halfLife: '2 minutes',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب المستمر',
      'تخطيط القلب (خطر اضطراب نظم تسرعي)',
      'إنتاج البول',
      'موقع الحقن لعلامات التسرب خارج الوعاء'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'لا توجد تفاعلات غذائية (يُعطى وريدياً فقط في بيئة العناية المركزة)'
    ],
    pearls: [
      'مفهوم "الجرعة الكلوية" المنخفضة الذي كان شائعاً لتحسين تروية الكلى لم يعد مدعوماً بالأدلة الحديثة',
      'يُفضل عليه النورإبينفرين في الصدمة الإنتانية لانخفاض خطر اضطراب النظم القلبي',
      'التسرب خارج الوعاء يُعالج بالفينتولامين الموضعي مثل النورإبينفرين'
    ]
  },
  {
    id: 'dobutamine',
    genericName: 'Dobutamine',
    genericNameAr: 'دوبوتامين',
    brandNames: ['Dobutrex', 'دوبوتريكس'],
    drugClass: 'Synthetic Catecholamine (Inotrope)',
    drugClassAr: 'كاتيكولامين اصطناعي (مقوي للقلب)',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'nursing'],
    keyHighlights: [
      'يزيد النتاج القلبي دون رفع كبير في المقاومة الوعائية المحيطية - مفيد في فشل القلب الحاد مع ضغط مقبول',
      'قد يسبب انخفاض ضغط بسبب تأثيره الموسع الوعائي بيتا-2 الخفيف - يختلف عن الدوبامين',
      'يُستخدم أيضاً كعامل إجهاد دوائي في اختبارات الإجهاد القلبي بالصدى (stress echo)'
    ],
    indications: [
      {
        indication: 'Acute decompensated heart failure with adequate blood pressure / Cardiogenic shock (with adequate preload) / Dobutamine stress echocardiography',
        indicationAr: 'فشل القلب الحاد غير المعاوض مع ضغط دم مقبول / الصدمة القلبية (مع حمل أولي كافٍ) / تخطيط صدى القلب بالإجهاد الدوائي',
        adultDose: '2.5-20 mcg/kg/min IV infusion, titrate to hemodynamic response',
        adultDoseAr: '2.5-20 ميكروجرام/كجم/دقيقة تسريب وريدي، يُعدل حسب الاستجابة الدموية',
        maxDose: 'Up to 40 mcg/kg/min in refractory cases under specialist guidance',
        route: 'IV continuous infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; titrate to hemodynamic response',
      hemodialysis: 'Not dialyzed; titrate to hemodynamic effect'
    },
    hepaticAdjustment: 'No specific adjustment; titrate to hemodynamic response',
    contraindications: [
      'تضيق تحت الأبهر الضخامي الانسدادي (HOCM)',
      'عدم تصحيح نقص حجم الدم قبل البدء',
      'فرط الحساسية للسلفايت (بعض التركيبات)'
    ],
    mechanismOfAction: 'Selective beta-1 adrenergic agonist with mild beta-2 activity, increasing myocardial contractility and cardiac output with minimal chronotropic effect at lower doses',
    mechanismOfActionAr: 'ناهض انتقائي لبيتا-1 الأدرينالي مع نشاط خفيف لبيتا-2، يزيد انقباضية عضلة القلب والنتاج القلبي مع تأثير ضئيل على معدل القلب بالجرعات المنخفضة',
    halfLife: '2 minutes',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب المستمر',
      'تخطيط القلب (خطر اضطراب نظم)',
      'علامات نقص التروية العضلية القلبية (زيادة استهلاك الأكسجين)',
      'النتاج القلبي والعلامات السريرية لفشل القلب'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'لا توجد تفاعلات غذائية (يُعطى وريدياً فقط في بيئة العناية المركزة)'
    ],
    pearls: [
      'خلافاً للنورإبينفرين والدوبامين، لا يرفع المقاومة الوعائية المحيطية بشكل كبير مما قد يسبب انخفاض ضغط في بعض المرضى',
      'يُستخدم غالباً بالاشتراك مع رافع ضغطي آخر (نورإبينفرين) في الصدمة القلبية المصحوبة بانخفاض ضغط',
      'التحمل (tachyphylaxis) قد يتطور مع التسريب المطول لأكثر من 72 ساعة'
    ]
  },
  {
    id: 'calcium_gluconate',
    genericName: 'Calcium Gluconate',
    genericNameAr: 'غلوكونات الكالسيوم',
    brandNames: ['Calcium Gluconate Injection', 'غلوكونات الكالسيوم'],
    drugClass: 'Electrolyte Replacement',
    drugClassAr: 'معوض كهارل',
    category: 'Rx',
    route: ['IV', 'PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'nursing', 'pharmacy'],
    keyHighlights: [
      'العلاج الأول لتثبيت غشاء عضلة القلب في فرط بوتاسيوم الدم الخطير - يعمل خلال دقائق لكن لا يخفض البوتاسيوم',
      'الترياق الأساسي للتسمم بحاصرات قنوات الكالسيوم وفرط مغنيسيوم الدم ولسع الحمض الهيدروفلوريك',
      'لا يُخلط أبداً مع السيفترياكسون أو محاليل البيكربونات في نفس الخط الوريدي - خطر ترسب'
    ],
    indications: [
      {
        indication: 'Severe hyperkalemia (cardiac membrane stabilization) / Calcium channel blocker toxicity / Hypocalcemia / Hypermagnesemia',
        indicationAr: 'فرط بوتاسيوم الدم الشديد (تثبيت غشاء القلب) / تسمم حاصرات قنوات الكالسيوم / نقص كالسيوم الدم / فرط مغنيسيوم الدم',
        adultDose: 'Hyperkalemia: 1-2 g (10-20 mL of 10% solution) IV over 2-5 minutes, may repeat if ECG changes persist',
        adultDoseAr: 'فرط البوتاسيوم: 1-2 جرام (10-20 مل من محلول 10%) وريدياً خلال 2-5 دقائق، يمكن تكرارها إذا استمرت تغيرات تخطيط القلب',
        pediatricDose: '60-100 mg/kg IV (max 2-3 g) for severe hyperkalemia or hypocalcemia',
        pediatricDoseAr: '60-100 مج/كجم وريدياً (حد أقصى 2-3 جم) لفرط بوتاسيوم الدم الشديد أو نقص الكالسيوم',
        route: 'IV/PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed; monitor calcium levels',
      crclBelow10: 'No adjustment needed; monitor calcium levels closely (common in renal failure)',
      hemodialysis: 'No adjustment needed; often required in dialysis-dependent hypocalcemia'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'فرط كالسيوم الدم',
      'الرجفان البطيني (ما عدا في سياق علاج فرط البوتاسيوم القاتل)',
      'تسمم الديجوكسين النشط (حذر شديد - قد يفاقم السمية)'
    ],
    mechanismOfAction: 'Raises extracellular calcium concentration, stabilizing cardiac cell membrane threshold potential and antagonizing calcium channel blocker effects',
    mechanismOfActionAr: 'يرفع تركيز الكالسيوم خارج الخلية، فيثبت جهد عتبة غشاء الخلية القلبية ويضاد تأثيرات حاصرات قنوات الكالسيوم',
    halfLife: 'N/A (physiological regulation)',
    monitoringParameters: [
      'تخطيط القلب المستمر أثناء الإعطاء الوريدي',
      'الكالسيوم الدموي (الكلي والمتأين)',
      'موقع الحقن (خطر نخر الأنسجة عند التسرب)',
      'مستوى الديجوكسين إذا كان المريض يتناوله'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'الشكل الفموي يتفاعل مع التتراسيكلينات والفلوروكينولونات (يقلل امتصاصها) - يفصل بساعتين'
    ],
    pearls: [
      'يُعطى خلال دقائق لتثبيت القلب في فرط البوتاسيوم الخطير بينما تُستخدم علاجات أخرى (إنسولين/جلوكوز، سالبوتامول) لخفض البوتاسيوم فعلياً',
      'كلوريد الكالسيوم يحتوي كالسيوم أولي أكثر 3 أضعاف من الغلوكونات لكنه أكثر تآكلاً للأوردة المحيطية - يُفضل عبر خط مركزي',
      'لا يُخلط مع محاليل تحتوي فوسفات أو بيكربونات أو سيفترياكسون لخطر الترسب'
    ]
  },
  {
    id: 'magnesium_sulfate',
    genericName: 'Magnesium Sulfate',
    genericNameAr: 'كبريتات المغنيسيوم',
    brandNames: ['Magnesium Sulfate Injection', 'كبريتات المغنيسيوم'],
    drugClass: 'Electrolyte Replacement/Anticonvulsant',
    drugClassAr: 'معوض كهارل ومضاد اختلاج',
    category: 'Rx',
    route: ['IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'nursing', 'pharmacy'],
    keyHighlights: [
      'العلاج الأول لمنع وعلاج تشنجات تسمم الحمل (eclampsia) - ليس مضاد اختلاج تقليدي لكن فعال نوعياً هنا',
      'الترياق النوعي لفرط مغنيسيوم الدم السام هو غلوكونات الكالسيوم الوريدية',
      'يُراقب المنعكس الرضفي ومعدل التنفس أثناء التسريب لاكتشاف السمية مبكراً'
    ],
    indications: [
      {
        indication: 'Eclampsia/preeclampsia seizure prophylaxis / Torsades de pointes / Severe asthma exacerbation / Hypomagnesemia',
        indicationAr: 'الوقاية من تشنجات تسمم الحمل / تسرع القلب البطيني متعدد الأشكال / تفاقم الربو الشديد / نقص المغنيسيوم',
        adultDose: 'Eclampsia: 4-6 g IV loading over 15-20 min then 1-2 g/hour infusion; Torsades: 1-2 g IV over 5-60 min',
        adultDoseAr: 'تسمم الحمل: 4-6 جرام وريدياً تحميل خلال 15-20 دقيقة ثم تسريب 1-2 جم/ساعة؛ تورساد: 1-2 جرام وريدياً خلال 5-60 دقيقة',
        route: 'IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed; monitor levels',
      crcl10to50: 'Reduce dose by 25-50%; monitor magnesium levels closely',
      crclBelow10: 'Reduce dose significantly (25% of standard) or avoid; high risk of toxic accumulation',
      hemodialysis: 'Dialyzable; dose with extreme caution and monitor levels closely'
    },
    hepaticAdjustment: 'No specific adjustment needed; renally eliminated',
    contraindications: [
      'القصور الكلوي الشديد (حذر بالغ وليس منعاً مطلقاً حسب الاستطباب)',
      'الحصار القلبي أو بطء القلب الشديد',
      'وهن العضلات الوبيل (قد يفاقم الضعف العضلي)',
      'فرط مغنيسيوم الدم الحالي'
    ],
    mechanismOfAction: 'Acts as a physiological calcium antagonist at the neuromuscular junction and vascular smooth muscle, causing vasodilation, CNS depression, and reduced acetylcholine release',
    mechanismOfActionAr: 'يعمل كمضاد فسيولوجي للكالسيوم عند الوصلة العصبية العضلية والعضلات الملساء الوعائية، مسبباً توسعاً وعائياً وتثبيطاً للجهاز العصبي المركزي وتقليل إفراز الأسيتيل كولين',
    halfLife: '1 hour (longer with renal impairment)',
    monitoringParameters: [
      'المنعكس الرضفي (العلامة الأولى لفرط المغنيسيوم عند غيابه)',
      'معدل التنفس',
      'وظائف الكلى وإخراج البول',
      'مستوى المغنيسيوم الدموي',
      'تخطيط القلب عند استخدامه لاضطراب النظم'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية (يُعطى حقناً في معظم الاستطبابات الحرجة)'
    ],
    pearls: [
      'غياب المنعكس الرضفي هو أول علامة سريرية لفرط مغنيسيوم الدم السام قبل تثبيط التنفس - يُفحص بانتظام أثناء التسريب',
      'غلوكونات الكالسيوم (1 جم وريدياً) هي الترياق الفوري عند ظهور علامات السمية (غياب المنعكسات، تثبيط تنفسي)',
      'فعال بشكل خاص في علاج تورساد دي بوينت حتى مع مستوى مغنيسيوم دموي طبيعي'
    ]
  },
  {
    id: 'sodium_bicarbonate',
    genericName: 'Sodium Bicarbonate',
    genericNameAr: 'بيكربونات الصوديوم',
    brandNames: ['Sodium Bicarbonate Injection', 'بيكربونات الصوديوم'],
    drugClass: 'Alkalinizing Agent',
    drugClassAr: 'عامل مقلون',
    category: 'Rx',
    route: ['IV', 'PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'nursing'],
    keyHighlights: [
      'علاج فعال لعكس السمية القلبية لمضادات الاكتئاب الحلقية الثلاثية (توسع QRS) عبر آلية حصار الصوديوم',
      'يُستخدم لقلونة البول في بعض حالات الجرعة الزائدة (الساليسيلات) لتسريع الإخراج الكلوي',
      'لا يُخلط مع الكالسيوم أو الكاتيكولامينات في نفس المحلول - خطر الترسب أو التعطيل'
    ],
    indications: [
      {
        indication: 'Severe metabolic acidosis / TCA cardiotoxicity / Salicylate toxicity (urinary alkalinization) / Hyperkalemia (adjunct)',
        indicationAr: 'الحماض الاستقلابي الشديد / السمية القلبية لمضادات الاكتئاب الحلقية / تسمم الساليسيلات (قلونة البول) / فرط بوتاسيوم الدم (مساعد)',
        adultDose: 'TCA toxicity: 1-2 mEq/kg IV bolus, repeat to maintain serum pH 7.45-7.55; Severe acidosis: per calculated base deficit',
        adultDoseAr: 'سمية مضادات الاكتئاب الحلقية: 1-2 ملي مكافئ/كجم جرعة بلعية وريدية، تُكرر للحفاظ على pH الدم 7.45-7.55؛ الحماض الشديد: حسب عجز القاعدة المحسوب',
        route: 'IV/PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Use with caution; monitor sodium and fluid status',
      crclBelow10: 'Use with caution; risk of sodium and fluid overload; monitor closely',
      hemodialysis: 'Dose per acid-base status; sodium bicarbonate may be part of dialysate'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'القلاء الاستقلابي أو التنفسي',
      'نقص كالسيوم الدم (قد يفاقم أعراض التكزز)',
      'فرط صوديوم الدم الشديد',
      'فشل القلب غير المعاوض (حذر لحمل الصوديوم العالي)'
    ],
    mechanismOfAction: 'Dissociates to provide bicarbonate ion, buffering excess hydrogen ions and raising blood pH; sodium load also narrows QRS in sodium channel blocker toxicity',
    mechanismOfActionAr: 'يتفكك ليوفر أيون البيكربونات الذي يعادل زيادة أيونات الهيدروجين ويرفع pH الدم؛ حمل الصوديوم أيضاً يضيق QRS في تسمم حاصرات قنوات الصوديوم',
    halfLife: 'N/A (rapidly metabolized/excreted)',
    monitoringParameters: [
      'غازات الدم الشريانية وpH',
      'الصوديوم والبوتاسيوم في الدم',
      'تخطيط القلب (عرض QRS في سمية TCA)',
      'حالة السوائل وعلامات الحمل الزائد'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُقلل امتصاص بعض الأدوية الحمضية عبر رفع pH المعدة عند الاستخدام الفموي'
    ],
    pearls: [
      'في سمية مضادات الاكتئاب الحلقية الثلاثية، الهدف هو تضييق مركب QRS وليس تصحيح الحماض بالضرورة - يُعطى حتى مع pH طبيعي أحياناً',
      'لا يُستخدم روتينياً في السكتة القلبية العامة إلا في حالات محددة (فرط بوتاسيوم، حماض شديد موثق، تسمم بمضادات الاكتئاب الحلقية)',
      'الإعطاء السريع أو الزائد قد يسبب قلاءً استقلابياً وانزياحاً يسارياً لمنحنى تفكك الأكسجين'
    ]
  },
  {
    id: 'gabapentin',
    genericName: 'Gabapentin',
    genericNameAr: 'جابابنتين',
    brandNames: ['Neurontin', 'نيورونتين'],
    drugClass: 'Gabapentinoid (Anticonvulsant/Neuropathic Pain Agent)',
    drugClassAr: 'جابابنتينويد (مضاد اختلاج وعلاج الألم العصبي)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'internal_medicine', 'nursing'],
    keyHighlights: [
      'يحتاج تعديل جرعة كبير جداً في القصور الكلوي - يُفرز كلياً دون تغيير',
      'امتصاصه غير خطي (يقل نسبياً مع زيادة الجرعة الواحدة) - يُقسم على جرعات متعددة لتحسين التوافر الحيوي',
      'خطر تثبيط تنفسي متزايد عند الدمج مع الأفيونات أو في أمراض الرئة الانسدادية'
    ],
    indications: [
      {
        indication: 'Postherpetic neuralgia / Diabetic peripheral neuropathy / Adjunctive therapy for partial seizures / Restless legs syndrome',
        indicationAr: 'الألم العصبي التالي للهربس النطاقي / اعتلال الأعصاب السكري المحيطي / علاج مساعد للنوبات الجزئية / متلازمة تململ الساقين',
        adultDose: 'Start 300 mg PO once daily, titrate to 300-600 mg three times daily (max 3600 mg/day divided)',
        adultDoseAr: 'البدء بـ 300 مج فموياً مرة يومياً، يُعدل تدريجياً إلى 300-600 مج ثلاث مرات يومياً (حد أقصى 3600 مج/يوم مقسمة)',
        pediatricDose: '10-15 mg/kg/day divided three times daily for seizures (ages 3+)',
        pediatricDoseAr: '10-15 مج/كجم/يوم مقسمة ثلاث مرات يومياً للنوبات (من عمر 3 سنوات)',
        maxDose: '3600 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed (CrCl > 60)',
      crcl10to50: 'Reduce total daily dose significantly (e.g., 200-700 mg/day divided based on exact CrCl)',
      crclBelow10: 'Maximum 300 mg/day or every other day dosing',
      hemodialysis: '125-350 mg after each dialysis session (supplemental dose required)'
    },
    hepaticAdjustment: 'No specific adjustment needed; not hepatically metabolized',
    contraindications: [
      'فرط الحساسية للجابابنتين'
    ],
    mechanismOfAction: 'Binds to the alpha-2-delta subunit of voltage-gated calcium channels, reducing calcium influx and neurotransmitter release',
    mechanismOfActionAr: 'يرتبط بالوحدة الفرعية ألفا-2-دلتا لقنوات الكالسيوم المعتمدة على الجهد، فيقلل دخول الكالسيوم وإفراز النواقل العصبية',
    halfLife: '5-7 hours',
    monitoringParameters: [
      'مستوى الألم والوظيفة',
      'الدوخة والنعاس خاصة عند البدء',
      'وظائف الكلى لتعديل الجرعة',
      'معدل التنفس عند الدمج مع الأفيونات أو المهدئات'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'مضادات الحموضة المحتوية على الألومنيوم أو المغنيسيوم تقلل الامتصاص - يفصل بساعتين'
    ],
    pearls: [
      'امتصاصه غير الخطي يعني أن تقسيم الجرعة اليومية على 3 مرات أفضل من جرعة واحدة كبيرة لتحقيق توافر حيوي أعلى',
      'أصبح يُصنف كمادة خاضعة للرقابة في بعض الولايات/الدول بسبب تزايد سوء الاستخدام مع الأفيونات',
      'الإيقاف المفاجئ بعد استخدام مطول قد يسبب أعراض انسحاب تشمل القلق والأرق والتشنجات النادرة'
    ]
  },
  {
    id: 'quetiapine',
    genericName: 'Quetiapine',
    genericNameAr: 'كويتيابين',
    brandNames: ['Seroquel', 'سيروكويل'],
    drugClass: 'Atypical (Second-Generation) Antipsychotic',
    drugClassAr: 'مضاد ذهان غير تقليدي (الجيل الثاني)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تحذير صندوق أسود لزيادة الوفيات في المرضى المسنين المصابين بالخرف وزيادة الأفكار الانتحارية في الشباب',
      'تأثير مهدئ قوي بالجرعات المنخفضة (يُستخدم أحياناً خارج الاستطباب للأرق) وتأثير مضاد ذهان بالجرعات الأعلى',
      'خطر متلازمة الأيض (زيادة وزن، سكري، شحوم) من أعلى مضادات الذهان غير التقليدية'
    ],
    indications: [
      {
        indication: 'Schizophrenia / Bipolar disorder (mania and depression) / Major depressive disorder (adjunct)',
        indicationAr: 'الفصام / الاضطراب ثنائي القطب (الهوس والاكتئاب) / الاكتئاب الجسيم (مساعد)',
        adultDose: 'Immediate-release: start 25 mg twice daily, titrate to 150-800 mg/day divided; Extended-release: 50-300 mg once daily',
        adultDoseAr: 'سريع الإطلاق: البدء بـ 25 مج مرتين يومياً، يُعدل إلى 150-800 مج/يوم مقسمة؛ ممتد الإطلاق: 50-300 مج مرة يومياً',
        maxDose: '800 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No specific adjustment typically needed; use with caution',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Start at 25 mg/day and titrate slowly (by 25-50 mg/day increments) in hepatic impairment',
    contraindications: [
      'فرط الحساسية للكويتيابين'
    ],
    blackBoxWarning: 'Increased mortality in elderly patients with dementia-related psychosis; increased risk of suicidal thinking and behavior in children, adolescents, and young adults',
    blackBoxWarningAr: 'زيادة معدل الوفيات في المرضى المسنين المصابين بذهان مرتبط بالخرف؛ زيادة خطر الأفكار والسلوكيات الانتحارية لدى الأطفال والمراهقين والشباب',
    mechanismOfAction: 'Antagonizes dopamine D2 and serotonin 5-HT2A receptors; also has significant antihistaminic and alpha-1 adrenergic antagonist activity (sedation, hypotension)',
    mechanismOfActionAr: 'يضاد مستقبلات الدوبامين D2 والسيروتونين 5-HT2A؛ وله نشاط مضاد للهيستامين وألفا-1 الأدريناليني ملحوظ (تسكين وانخفاض ضغط)',
    halfLife: '6-7 hours',
    monitoringParameters: [
      'الوزن ومحيط الخصر دورياً',
      'سكر الدم والشحوم الصائمة (خط الأساس وكل 3-6 أشهر)',
      'ضغط الدم (خطر انخفاض ضغط انتصابي خاصة عند البدء)',
      'علامات الأعراض خارج الهرمية (أقل من مضادات الذهان التقليدية)',
      'علامات المتلازمة الخبيثة للذهان'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'عصير الجريب فروت قد يرفع مستواه الدموي عبر تثبيط CYP3A4 - يُفضل تجنبه',
      'يُتجنب الكحول لزيادة التأثير المهدئ'
    ],
    pearls: [
      'يُستخدم على نطاق واسع خارج الاستطباب المعتمد كمساعد منوم بجرعات منخفضة (25-100 مج) رغم عدم الموافقة الرسمية لهذا الغرض',
      'من أقل مضادات الذهان تسبباً بالأعراض خارج الهرمية لكنه من أكثرها تسبباً بزيادة الوزن والتأثيرات الأيضية',
      'لا يُوقف فجأة بعد استخدام مطول - خطر أعراض ارتدادية (أرق، غثيان، دوخة)'
    ]
  },
  {
    id: 'escitalopram',
    genericName: 'Escitalopram',
    genericNameAr: 'إسيتالوبرام',
    brandNames: ['Lexapro', 'ليكسابرو'],
    drugClass: 'Selective Serotonin Reuptake Inhibitor (SSRI)',
    drugClassAr: 'مثبط انتقائي لإعادة امتصاص السيروتونين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تحذير صندوق أسود لزيادة الأفكار والسلوك الانتحاري عند الأطفال والمراهقين والشباب حتى 24 عاماً',
      'يطيل QT بطريقة جرعة-معتمدة - الجرعة القصوى 20 مج/يوم في المرضى فوق 65 عاماً',
      'من أكثر SSRIs انتقائية مع تفاعلات دوائية أقل عبر CYP450 مقارنة بالفلوكسيتين أو الباروكسيتين'
    ],
    indications: [
      {
        indication: 'Major depressive disorder / Generalized anxiety disorder',
        indicationAr: 'الاكتئاب الجسيم / اضطراب القلق المعمم',
        adultDose: 'Start 10 mg PO once daily, may increase to 20 mg once daily after at least 1 week',
        adultDoseAr: 'البدء بـ 10 مج فموياً مرة يومياً، يمكن زيادتها إلى 20 مج مرة يومياً بعد أسبوع على الأقل',
        pediatricDose: '10 mg PO once daily for ages 12-17 (MDD), may increase to 20 mg after 3 weeks',
        pediatricDoseAr: '10 مج فموياً مرة يومياً للأعمار 12-17 (الاكتئاب الجسيم)، يمكن زيادتها إلى 20 مج بعد 3 أسابيع',
        maxDose: '20 mg/day (10 mg/day in patients over 65 or with hepatic impairment)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'Use with caution; limited data in severe renal impairment',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Maximum 10 mg/day in hepatic impairment',
    contraindications: [
      'الاستخدام المتزامن أو خلال 14 يوماً من مثبطات MAO',
      'الاستخدام المتزامن مع بيموزايد',
      'متلازمة QT الطويل الخلقية (حذر، ليس مانعاً مطلقاً دائماً لكن يُراعى)'
    ],
    blackBoxWarning: 'Increased risk of suicidal thinking and behavior in children, adolescents, and young adults up to age 24, particularly during initial treatment and dose changes',
    blackBoxWarningAr: 'زيادة خطر الأفكار والسلوكيات الانتحارية لدى الأطفال والمراهقين والشباب حتى سن 24، خاصة في بداية العلاج وتغيير الجرعة',
    mechanismOfAction: 'Selectively and potently inhibits presynaptic serotonin reuptake, increasing serotonergic neurotransmission',
    mechanismOfActionAr: 'يثبط بشكل انتقائي وقوي إعادة امتصاص السيروتونين قبل المشبكي فيزيد النقل العصبي السيروتونيني',
    halfLife: '27-32 hours',
    monitoringParameters: [
      'المزاج والأفكار الانتحارية (خاصة في أول شهرين)',
      'تخطيط القلب في المرضى عاليي الخطورة لإطالة QT',
      'الصوديوم في الدم (خطر نقص صوديوم الدم خاصة في المسنين)',
      'علامات متلازمة السيروتونين'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُؤخذ مع أو بدون طعام',
      'يُتجنب الكحول لزيادة التأثير المركزي'
    ],
    pearls: [
      'المستقلب النشط الوحيد (s-enantiomer) من السيتالوبرام - يحقق نفس الفعالية بنصف الجرعة تقريباً مع آثار جانبية أقل',
      'الجرعة القصوى محدودة بـ 20 مج/يوم في كبار السن بسبب خطر إطالة QT الجرعة-معتمد',
      'يُعتبر من أفضل SSRIs تحملاً مع أقل تفاعلات دوائية عبر نظام السيتوكروم P450'
    ]
  },
  {
    id: 'nitroglycerin',
    genericName: 'Nitroglycerin',
    genericNameAr: 'نيتروجليسرين',
    brandNames: ['Nitrostat', 'Nitro-Bid', 'نيتروستات'],
    drugClass: 'Nitrate Vasodilator',
    drugClassAr: 'موسع وعائي من فئة النترات',
    category: 'Rx',
    route: ['SL', 'IV', 'Transdermal', 'PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'يُمنع تماماً مع مثبطات PDE5 (سيلدينافيل، تادالافيل) خلال 24-48 ساعة - خطر انخفاض ضغط قاتل',
      'التحمل (tolerance) يتطور بسرعة مع الاستخدام المستمر - يحتاج فترة خالية من النترات 10-12 ساعة يومياً',
      'الصداع أثر جانبي شائع جداً ومؤشر على فعالية الدواء وليس سبباً للإيقاف'
    ],
    indications: [
      {
        indication: 'Acute angina / Acute coronary syndrome / Hypertensive emergency / Acute heart failure with pulmonary edema',
        indicationAr: 'الذبحة الصدرية الحادة / المتلازمة التاجية الحادة / أزمة ارتفاع ضغط الدم / فشل القلب الحاد مع وذمة رئوية',
        adultDose: 'SL: 0.3-0.4 mg every 5 min x3 PRN; IV infusion: start 5-10 mcg/min, titrate by 5-10 mcg/min every 5 min to effect',
        adultDoseAr: 'تحت اللسان: 0.3-0.4 مج كل 5 دقائق حتى 3 مرات عند الحاجة؛ تسريب وريدي: البدء بـ 5-10 ميكروجرام/دقيقة، يُزاد بـ 5-10 ميكروجرام/دقيقة كل 5 دقائق',
        maxDose: 'IV infusion typically up to 200 mcg/min',
        route: 'SL/IV/Transdermal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; titrate to hemodynamic response',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'الاستخدام المتزامن مع مثبطات فوسفوديستراز-5 (سيلدينافيل خلال 24 ساعة، تادالافيل خلال 48 ساعة)',
      'احتشاء البطين الأيمن',
      'نقص حجم الدم الشديد أو انخفاض الضغط الشديد',
      'فقر الدم الشديد',
      'زيادة الضغط داخل الجمجمة'
    ],
    mechanismOfAction: 'Releases nitric oxide, activating guanylate cyclase and increasing cGMP, causing venous (predominant) and arterial smooth muscle relaxation',
    mechanismOfActionAr: 'يُطلق أكسيد النيتريك فينشط إنزيم جوانيليت سيكليز ويزيد cGMP، مسبباً استرخاء العضلات الملساء الوريدية (بشكل أساسي) والشريانية',
    halfLife: '1-4 minutes',
    monitoringParameters: [
      'ضغط الدم المستمر أثناء التسريب الوريدي',
      'معدل ضربات القلب',
      'شدة الصداع والذبحة الصدرية',
      'علامات التحمل مع الاستخدام المطول'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'يُمنع الكحول لزيادة خطر انخفاض الضغط الشديد'
    ],
    pearls: [
      'يجب سؤال المريض دائماً عن استخدام أدوية الانتصاب (سيلدينافيل وأشباهه) قبل إعطاء أي شكل من النترات',
      'اللصقات الجلدية تُزال لمدة 10-12 ساعة يومياً (عادة ليلاً) لمنع تطور التحمل والحفاظ على الفعالية',
      'الحبوب تحت اللسان تفقد فعاليتها بسرعة بعد فتح العلبة (حوالي 3 أشهر) بسبب التطاير - يُنصح بالتجديد الدوري'
    ]
  },
  {
    id: 'ipratropium',
    genericName: 'Ipratropium Bromide',
    genericNameAr: 'إيبراتروبيوم بروميد',
    brandNames: ['Atrovent', 'أتروفنت'],
    drugClass: 'Short-Acting Muscarinic Antagonist (SAMA)',
    drugClassAr: 'مضاد مسكاريني قصير المفعول',
    category: 'Rx',
    route: ['Inhalation', 'Nebulized'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'nursing'],
    keyHighlights: [
      'يُستخدم بالاشتراك مع السالبوتامول (Combivent) لتأثير تآزري في تفاقم الربو والـ COPD',
      'امتصاصه الجهازي ضئيل جداً لأنه كاتيون رباعي - آثار جانبية جهازية أقل من الأتروبين',
      'بداية تأثيره أبطأ من بيتا-2 ناهضات - ليس دواء إنقاذ أول للنوبة الحادة وحده'
    ],
    indications: [
      {
        indication: 'COPD maintenance and exacerbation / Acute asthma (adjunct to SABA)',
        indicationAr: 'العلاج الصياني وتفاقم الانسداد الرئوي المزمن / الربو الحاد (مساعد لناهضات بيتا-2 قصيرة المفعول)',
        adultDose: 'MDI: 2 puffs (34 mcg) four times daily; Nebulizer: 500 mcg every 6-8 hours (acute: every 20 min x3 then per protocol)',
        adultDoseAr: 'بخاخ جرعة مقننة: نفثتان (34 ميكروجرام) أربع مرات يومياً؛ بالبخار: 500 ميكروجرام كل 6-8 ساعات (الحالات الحادة: كل 20 دقيقة 3 مرات ثم حسب البروتوكول)',
        pediatricDose: 'Nebulizer: 250-500 mcg every 20 min x3 for acute asthma (ages 2-12)',
        pediatricDoseAr: 'بالبخار: 250-500 ميكروجرام كل 20 دقيقة 3 مرات للربو الحاد (2-12 سنة)',
        route: 'Inhalation/Nebulized'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'فرط الحساسية للإيبراتروبيوم أو الأتروبين ومشتقاته',
      'حذر في تضخم البروستاتا أو احتباس البول أو الزرق ضيق الزاوية (امتصاص جهازي ضئيل لكن يُراعى عند الاستنشاق بالقناع قرب العين)'
    ],
    mechanismOfAction: 'Blocks muscarinic acetylcholine receptors in bronchial smooth muscle, preventing cGMP-mediated bronchoconstriction',
    mechanismOfActionAr: 'يحجب مستقبلات الأسيتيل كولين المسكارينية في العضلات الملساء القصبية فيمنع تضيق القصبات الوسيط بـ cGMP',
    halfLife: '2 hours',
    monitoringParameters: [
      'وظائف الرئة (ذروة التدفق، FEV1)',
      'الأعراض التنفسية',
      'جفاف الفم (أثر جانبي شائع)',
      'علامات احتباس البول في المرضى المعرضين للخطر'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية'
    ],
    pearls: [
      'يُعطى عبر ماسك وجه محكم أو ماصة فموية وليس بالقرب من العينين لتجنب تفاقم الزرق ضيق الزاوية عرضياً',
      'التآزر مع السالبوتامول (مستقبلات مختلفة) يحقق توسعاً قصبياً أكبر من أي منهما بمفرده في تفاقم COPD/الربو',
      'بداية تأثيره أبطأ (15-30 دقيقة) من SABA لذا لا يُعتمد عليه وحده كدواء إنقاذ سريع'
    ]
  },
  {
    id: 'montelukast',
    genericName: 'Montelukast',
    genericNameAr: 'مونتيلوكاست',
    brandNames: ['Singulair', 'سنجولير'],
    drugClass: 'Leukotriene Receptor Antagonist',
    drugClassAr: 'مضاد مستقبلات الليكوترايين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pediatrics', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'تحذير صندوق أسود لتأثيرات نفسية عصبية خطيرة (كوابيس، عدوانية، أفكار انتحارية) خاصة في الأطفال',
      'يُؤخذ مساءً لأن الليكوترايينات ترتفع ليلاً وتسبب تدهور أعراض الربو الليلي',
      'ليس دواء إنقاذ - لا يُستخدم لعلاج النوبة الحادة، فقط للعلاج الوقائي المزمن'
    ],
    indications: [
      {
        indication: 'Chronic asthma maintenance / Allergic rhinitis / Exercise-induced bronchoconstriction prevention',
        indicationAr: 'العلاج الصياني للربو المزمن / التهاب الأنف التحسسي / الوقاية من تضيق القصبات الناتج عن الرياضة',
        adultDose: '10 mg PO once daily in the evening',
        adultDoseAr: '10 مج فموياً مرة يومياً مساءً',
        pediatricDose: '4 mg (ages 2-5) or 5 mg (ages 6-14) PO once daily in the evening',
        pediatricDoseAr: '4 مج (2-5 سنوات) أو 5 مج (6-14 سنة) فموياً مرة يومياً مساءً',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No adjustment needed in mild to moderate hepatic impairment; limited data in severe impairment',
    contraindications: [
      'فرط الحساسية للمونتيلوكاست'
    ],
    blackBoxWarning: 'Serious neuropsychiatric events including agitation, aggression, nightmares, depression, and suicidal thoughts/behavior have been reported',
    blackBoxWarningAr: 'أحداث نفسية عصبية خطيرة شملت الهياج والعدوانية والكوابيس والاكتئاب والأفكار/السلوكيات الانتحارية',
    mechanismOfAction: 'Selectively blocks the cysteinyl leukotriene receptor (CysLT1), inhibiting leukotriene-mediated bronchoconstriction and inflammation',
    mechanismOfActionAr: 'يحجب انتقائياً مستقبل سيستينيل ليكوترايين (CysLT1) فيثبط تضيق القصبات والالتهاب الوسيط بالليكوترايين',
    halfLife: '2.7-5.5 hours',
    monitoringParameters: [
      'الأعراض النفسية والسلوكية (خاصة في الأطفال والمراهقين)',
      'التحكم بأعراض الربو (تكرار النوبات، استخدام دواء الإنقاذ)',
      'وظائف الكبد (نادراً)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية'
    ],
    pearls: [
      'يجب تحذير الأهل بوضوح من مراقبة أي تغيرات سلوكية أو مزاجية عند بدء العلاج في الأطفال',
      'فعال بشكل خاص في الربو المرتبط بالحساسية والتهاب الأنف التحسسي المصاحب',
      'لا يُستبدل بأي حال بدواء الإنقاذ السريع (SABA) في النوبة الحادة'
    ]
  },
  {
    id: 'budesonide',
    genericName: 'Budesonide (Inhaled)',
    genericNameAr: 'بوديزونايد (مستنشق)',
    brandNames: ['Pulmicort', 'بولميكورت'],
    drugClass: 'Inhaled Corticosteroid (ICS)',
    drugClassAr: 'كورتيكوستيرويد مستنشق',
    category: 'Rx',
    route: ['Inhalation', 'Nebulized'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pediatrics', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'المضمضة وبصق الماء بعد كل استخدام ضرورية للوقاية من داء المبيضات الفموي وبحة الصوت',
      'الآثار الجانبية الجهازية أقل بكثير من الكورتيزون الفموي بسبب الاستقلاب الكبدي الأول العالي',
      'العلاج الأساسي الوقائي طويل المدى للربو - ليس لعلاج النوبة الحادة'
    ],
    indications: [
      {
        indication: 'Chronic asthma maintenance (long-term control) / Croup (nebulized)',
        indicationAr: 'العلاج الصياني طويل المدى للربو المزمن / الخناق الحنجري (بالبخار)',
        adultDose: 'DPI: 180-720 mcg twice daily depending on severity',
        adultDoseAr: 'بخاخ بودرة جافة: 180-720 ميكروجرام مرتين يومياً حسب الشدة',
        pediatricDose: 'Nebulizer (croup/asthma): 0.5-1 mg twice daily; DPI: 90-180 mcg twice daily depending on age',
        pediatricDoseAr: 'بالبخار (الخناق/الربو): 0.5-1 مج مرتين يومياً؛ بخاخ بودرة جافة: 90-180 ميكروجرام مرتين يومياً حسب العمر',
        route: 'Inhalation/Nebulized'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in significant hepatic impairment; systemic exposure may increase',
    contraindications: [
      'فرط الحساسية للبوديزونايد',
      'العدوى الفطرية الفموية أو التنفسية النشطة غير المعالجة (حذر نسبي)',
      'السل الرئوي النشط (حذر)'
    ],
    mechanismOfAction: 'Binds glucocorticoid receptors locally in airway tissue, reducing bronchial inflammation, mucosal edema, and mucus secretion',
    mechanismOfActionAr: 'يرتبط بمستقبلات الجلوكوكورتيكويد موضعياً في نسيج مجرى الهواء فيقلل الالتهاب القصبي والوذمة المخاطية وإفراز المخاط',
    halfLife: '2-3.6 hours',
    monitoringParameters: [
      'علامات داء المبيضات الفموي',
      'بحة الصوت',
      'التحكم بأعراض الربو ووظائف الرئة',
      'الطول في الأطفال عند الاستخدام طويل المدى (تأثير بسيط محتمل على النمو)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية'
    ],
    pearls: [
      'يُعتبر من أكثر الكورتيزونات المستنشقة أماناً في الحمل وأفضلها توثيقاً للاستخدام في الأطفال الصغار',
      'استخدام غرفة استنشاق (spacer) مع البخاخ يقلل الترسب الفموي البلعومي ويحسن الوصول الرئوي',
      'النبولايزر بالبوديزونايد علاج فعال وشائع في الخناق الحنجري المتوسط إلى الشديد عند الأطفال'
    ]
  },
  {
    id: 'lithium',
    genericName: 'Lithium',
    genericNameAr: 'ليثيوم',
    brandNames: ['Eskalith', 'Lithobid', 'إسكاليث'],
    drugClass: 'Mood Stabilizer',
    drugClassAr: 'مثبت مزاج',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'نطاق علاجي ضيق جداً (0.6-1.2 mEq/L) - مراقبة المستوى الدموي ضرورية مع كل تعديل جرعة',
      'نقص صوديوم الدم أو الجفاف يزيد مستوى الليثيوم بشكل خطير - تفاعلات مع مدرات الثيازيد ومثبطات الإيس وNSAIDs',
      'يحتاج مراقبة وظائف الكلى والغدة الدرقية الدورية طوال مدة العلاج'
    ],
    indications: [
      {
        indication: 'Bipolar disorder (mania prevention and treatment) / Treatment-resistant depression (adjunct)',
        indicationAr: 'الاضطراب ثنائي القطب (علاج ووقاية الهوس) / الاكتئاب المقاوم للعلاج (مساعد)',
        adultDose: 'Start 300 mg PO 2-3 times daily, titrate based on serum levels to target 0.6-1.2 mEq/L',
        adultDoseAr: 'البدء بـ 300 مج فموياً 2-3 مرات يومياً، يُعدل حسب المستوى الدموي للوصول إلى 0.6-1.2 ملي مكافئ/لتر',
        maxDose: 'Individualized based on serum levels; typically up to 2400 mg/day divided',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed; monitor levels closely',
      crcl10to50: 'Reduce dose by 25-50%; monitor levels closely',
      crclBelow10: 'Reduce dose by 50-75% or avoid; monitor levels very closely',
      hemodialysis: 'Dialyzable; dose after dialysis session and monitor levels closely'
    },
    hepaticAdjustment: 'No specific adjustment needed; not hepatically metabolized',
    contraindications: [
      'القصور الكلوي الشديد غير المراقب',
      'نقص الصوديوم الشديد أو الجفاف غير المصحح',
      'أمراض القلب والأوعية الشديدة غير المستقرة',
      'الحمل (خاصة الثلث الأول - خطر تشوهات قلبية)'
    ],
    blackBoxWarning: 'Lithium toxicity is closely related to serum levels and can occur at doses close to therapeutic levels; requires regular monitoring of serum lithium concentration',
    blackBoxWarningAr: 'سمية الليثيوم ترتبط ارتباطاً وثيقاً بالمستوى الدموي وقد تحدث بجرعات قريبة من المستوى العلاجي؛ يتطلب مراقبة منتظمة لتركيز الليثيوم الدموي',
    mechanismOfAction: 'Exact mechanism unclear; modulates neurotransmitter release, affects second messenger systems (inositol phosphate pathway), and influences G-protein coupled receptor signaling',
    mechanismOfActionAr: 'الآلية الدقيقة غير واضحة تماماً؛ ينظم إفراز النواقل العصبية، يؤثر على أنظمة الرسول الثاني (مسار إينوزيتول فوسفات)، ويؤثر على إشارات المستقبلات المقترنة ببروتين G',
    halfLife: '18-36 hours (longer in elderly or renal impairment)',
    monitoringParameters: [
      'مستوى الليثيوم الدموي (12 ساعة بعد آخر جرعة) كل 1-2 أسبوع عند البدء ثم كل 3-6 أشهر',
      'وظائف الكلى والغدة الدرقية كل 6-12 شهر',
      'الصوديوم في الدم',
      'علامات التسمم (رعاش، ترنح، تخليط، تقيؤ)',
      'تخطيط القلب في المرضى عاليي الخطورة'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'الجفاف أو تقييد الصوديوم (حمية قليلة الملح) يرفع مستوى الليثيوم بشكل خطير',
      'الكافيين المفرط قد يقلل مستواه قليلاً عبر زيادة إخراج الكلى'
    ],
    pearls: [
      'يجب الحفاظ على استهلاك ثابت ومنتظم من الملح والسوائل لأن أي تغيير مفاجئ يؤثر بشكل كبير على مستوى الليثيوم الدموي',
      'مدرات الثيازيد ومثبطات الإيس وNSAIDs من أخطر التفاعلات الدوائية الشائعة التي ترفع مستوى الليثيوم وتسبب تسمماً',
      'التسمم الحاد يُعالج بالإماهة الوريدية وقد يحتاج غسيل كلوي في الحالات الشديدة (مستوى > 4 mEq/L مع أعراض شديدة)'
    ]
  },
  {
    id: 'levetiracetam',
    genericName: 'Levetiracetam',
    genericNameAr: 'ليفيتيراسيتام',
    brandNames: ['Keppra', 'كيبرا'],
    drugClass: 'Anticonvulsant (SV2A Modulator)',
    drugClassAr: 'مضاد اختلاج (منظم SV2A)',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'لا يحتاج مراقبة مستوى دموي روتينية ولا يتفاعل بشكل كبير عبر CYP450 - سهل الاستخدام في المرضى متعددي الأدوية',
      'الجرعة الوريدية والفموية متماثلة تماماً (توافر حيوي 100%) - يسهل التحويل الفوري',
      'قد يسبب تغيرات سلوكية ونفسية (عدوانية، اكتئاب، تهيج) يجب مراقبتها خاصة عند البدء'
    ],
    indications: [
      {
        indication: 'Partial-onset seizures / Myoclonic seizures / Generalized tonic-clonic seizures / Status epilepticus (second-line)',
        indicationAr: 'النوبات الجزئية البداية / النوبات الرمعية العضلية / النوبات التوترية الرمعية المعممة / الحالة الصرعية (خط ثانٍ)',
        adultDose: 'Start 500 mg PO/IV twice daily, titrate to 1000-1500 mg twice daily; Status epilepticus: 60 mg/kg IV (max 4500 mg)',
        adultDoseAr: 'البدء بـ 500 مج فموياً/وريدياً مرتين يومياً، يُعدل إلى 1000-1500 مج مرتين يومياً؛ الحالة الصرعية: 60 مج/كجم وريدياً (حد أقصى 4500 مج)',
        pediatricDose: '10 mg/kg PO/IV twice daily, titrate up to 30 mg/kg twice daily',
        pediatricDoseAr: '10 مج/كجم فموياً/وريدياً مرتين يومياً، يُعدل حتى 30 مج/كجم مرتين يومياً',
        maxDose: '3000 mg/day (up to 4500 mg loading in status epilepticus)',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: '500-1000 mg every 12 hours (dose reduction based on exact CrCl)',
      crclBelow10: '500-1000 mg once daily',
      hemodialysis: '500-1000 mg once daily with supplemental 250-500 mg dose after dialysis session'
    },
    hepaticAdjustment: 'No specific adjustment needed; not hepatically metabolized',
    contraindications: [
      'فرط الحساسية لليفيتيراسيتام'
    ],
    mechanismOfAction: 'Binds to synaptic vesicle protein SV2A, modulating neurotransmitter release and inhibiting neuronal hypersynchronization',
    mechanismOfActionAr: 'يرتبط ببروتين الحويصلة المشبكية SV2A، فينظم إفراز النواقل العصبية ويثبط التزامن العصبي المفرط',
    halfLife: '6-8 hours (longer in renal impairment)',
    monitoringParameters: [
      'التحكم بالنوبات',
      'التغيرات السلوكية والمزاجية (عدوانية، اكتئاب)',
      'وظائف الكلى لتعديل الجرعة',
      'تعداد الدم الكامل (نادراً يسبب قلة كريات)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية؛ يُؤخذ مع أو بدون طعام'
    ],
    pearls: [
      'أصبح من أكثر مضادات الاختلاج استخداماً في الحالة الصرعية كخط ثانٍ بعد البنزوديازيبينات لسهولة الإعطاء الوريدي السريع وقلة التفاعلات',
      'خلافاً لمعظم مضادات الاختلاج القديمة، لا يحتاج مراقبة مستوى دموي روتينية في معظم الحالات',
      'التغيرات السلوكية (خاصة العدوانية) أثر جانبي معروف يستدعي تنبيه المريض وأسرته عند البدء'
    ]
  },
  {
    id: 'carbamazepine',
    genericName: 'Carbamazepine',
    genericNameAr: 'كاربامازيبين',
    brandNames: ['Tegretol', 'تجريتول'],
    drugClass: 'Anticonvulsant (Sodium Channel Blocker)',
    drugClassAr: 'مضاد اختلاج (حاصر قنوات الصوديوم)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تحذير صندوق أسود لفقر الدم اللاتنسجي وقلة المحببات - يحتاج تعداد دم كامل قبل البدء ودورياً',
      'يحرض استقلابه الذاتي (autoinduction) - قد تحتاج زيادة الجرعة خلال أول 3-5 أسابيع للحفاظ على نفس المستوى الدموي',
      'ارتباط قوي بمتلازمة ستيفنز جونسون في حاملي الأليل HLA-B*1502 (شائع في أصول جنوب شرق آسيا) - يُنصح بالفحص الجيني قبل البدء'
    ],
    indications: [
      {
        indication: 'Partial and generalized tonic-clonic seizures / Trigeminal neuralgia / Bipolar disorder (adjunct)',
        indicationAr: 'النوبات الجزئية والتوترية الرمعية المعممة / ألم العصب مثلث التوائم / الاضطراب ثنائي القطب (مساعد)',
        adultDose: 'Start 200 mg PO twice daily, titrate gradually to 800-1200 mg/day divided (due to autoinduction)',
        adultDoseAr: 'البدء بـ 200 مج فموياً مرتين يومياً، يُعدل تدريجياً إلى 800-1200 مج/يوم مقسمة (بسبب التحريض الذاتي)',
        pediatricDose: '10-20 mg/kg/day divided twice or three times daily',
        pediatricDoseAr: '10-20 مج/كجم/يوم مقسمة مرتين أو ثلاث مرات يومياً',
        maxDose: '1600-2000 mg/day (varies by indication)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'Use with caution; start with lower dose',
      hemodialysis: 'Partially dialyzed; supplemental dose may be needed after dialysis'
    },
    hepaticAdjustment: 'Use with caution; reduce dose in hepatic impairment and monitor liver enzymes closely',
    contraindications: [
      'تاريخ تثبيط نخاع العظم',
      'بورفيريا حادة متقطعة',
      'الاستخدام المتزامن مع مثبطات MAO',
      'الحساسية المتصالبة مع مضادات الاكتئاب الحلقية الثلاثية',
      'حاملو HLA-B*1502 (حذر شديد / يُفضل تجنبه)'
    ],
    blackBoxWarning: 'Serious and sometimes fatal dermatologic reactions (Stevens-Johnson syndrome, toxic epidermal necrolysis), aplastic anemia, and agranulocytosis; HLA-B*1502 testing recommended in patients of Asian ancestry before starting',
    blackBoxWarningAr: 'تفاعلات جلدية خطيرة وقد تكون قاتلة (متلازمة ستيفنز جونسون، انحلال البشرة السمي)، فقر الدم اللاتنسجي، وقلة المحببات؛ يُنصح بفحص HLA-B*1502 في المرضى ذوي الأصول الآسيوية قبل البدء',
    mechanismOfAction: 'Blocks voltage-gated sodium channels, stabilizing hyperexcited neuronal membranes and reducing repetitive neuronal firing',
    mechanismOfActionAr: 'يحجب قنوات الصوديوم المعتمدة على الجهد فيثبت الأغشية العصبية المفرطة الاستثارة ويقلل الإطلاق العصبي المتكرر',
    halfLife: '25-65 hours initially, decreasing to 12-17 hours with chronic use (autoinduction)',
    monitoringParameters: [
      'تعداد الدم الكامل (خط الأساس ودورياً)',
      'مستوى الكاربامازيبين الدموي (4-12 mcg/mL)',
      'وظائف الكبد',
      'الصوديوم في الدم (خطر نقص صوديوم)',
      'علامات الطفح الجلدي الخطير'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'عصير الجريب فروت يرفع مستواه الدموي عبر تثبيط CYP3A4 - يُتجنب',
      'يُفضل تناوله مع الطعام لتقليل الغثيان'
    ],
    pearls: [
      'التحريض الذاتي لاستقلابه يعني أن المستوى الدموي قد ينخفض تلقائياً خلال أول شهر من العلاج دون تغيير الجرعة - يحتاج إعادة تقييم',
      'فحص HLA-B*1502 أصبح معياراً موصى به في المرضى من أصول آسيوية قبل بدء العلاج لتقليل خطر التفاعلات الجلدية القاتلة',
      'محرض قوي لإنزيمات الكبد - يقلل فعالية العديد من الأدوية شاملة موانع الحمل الفموية ومضادات التخثر'
    ]
  },
  {
    id: 'allopurinol',
    genericName: 'Allopurinol',
    genericNameAr: 'ألوبيورينول',
    brandNames: ['Zyloprim', 'زيلوبريم'],
    drugClass: 'Xanthine Oxidase Inhibitor',
    drugClassAr: 'مثبط إنزيم الزانثين أوكسيديز',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy'],
    keyHighlights: [
      'لا يُبدأ أبداً أثناء نوبة النقرس الحادة - قد يطيل أو يفاقم النوبة؛ يُبدأ بعد انحسارها بأسابيع',
      'فحص HLA-B*5801 موصى به في بعض الأعراق (آسيويون، أفارقة) قبل البدء لتقليل خطر متلازمة ستيفنز جونسون',
      'يتفاعل بخطورة مع الآزاثيوبرين والميركابتوبورين - يثبط استقلابهما مسبباً تسمماً شديداً'
    ],
    indications: [
      {
        indication: 'Chronic gout (urate-lowering therapy) / Prevention of tumor lysis syndrome / Recurrent uric acid stones',
        indicationAr: 'النقرس المزمن (علاج خافض لحمض اليوريك) / الوقاية من متلازمة تحلل الورم / حصوات حمض اليوريك المتكررة',
        adultDose: 'Start 100 mg PO once daily, titrate gradually every 2-4 weeks to target serum urate < 6 mg/dL (usual maintenance 200-300 mg/day)',
        adultDoseAr: 'البدء بـ 100 مج فموياً مرة يومياً، يُعدل تدريجياً كل 2-4 أسابيع للوصول لحمض يوريك دموي أقل من 6 مج/دل (الصيانة المعتادة 200-300 مج/يوم)',
        maxDose: '800 mg/day',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce starting dose (e.g., 50-100 mg/day) and titrate slowly',
      crclBelow10: 'Start at 50 mg/day or every other day; titrate very slowly',
      hemodialysis: 'Administer dose after dialysis session (200-300 mg three times weekly post-dialysis)'
    },
    hepaticAdjustment: 'Use with caution; reduce dose in significant hepatic impairment',
    contraindications: [
      'نوبة النقرس الحادة النشطة (لا يُبدأ أثناءها)',
      'فرط الحساسية للألوبيورينول',
      'الاستخدام المتزامن مع الآزاثيوبرين أو الميركابتوبورين بدون تعديل جرعة كبير لهما'
    ],
    mechanismOfAction: 'Inhibits xanthine oxidase, reducing conversion of hypoxanthine and xanthine to uric acid',
    mechanismOfActionAr: 'يثبط إنزيم الزانثين أوكسيديز فيقلل تحويل الهيبوزانثين والزانثين إلى حمض اليوريك',
    halfLife: '1-3 hours (active metabolite oxypurinol: 12-30 hours)',
    monitoringParameters: [
      'حمض اليوريك الدموي (الهدف < 6 مج/دل)',
      'وظائف الكلى والكبد',
      'تعداد الدم الكامل',
      'علامات الطفح الجلدي أو فرط الحساسية في الأسابيع الأولى'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله بعد الوجبات لتقليل تهيج المعدة',
      'يُنصح بزيادة شرب السوائل لتقليل خطر تكون حصوات الزانثين'
    ],
    pearls: [
      'البدء أثناء نوبة حادة قد يطيلها - يُستخدم الكولشيسين أو NSAIDs للوقاية أثناء أول 3-6 أشهر من بدء الألوبيورينول',
      'التعديل التدريجي البطيء للجرعة (start low, go slow) يقلل خطر إطلاق نوبات نقرس جديدة ناتجة عن التذبذب السريع لمستوى حمض اليوريك',
      'التفاعل مع الآزاثيوبرين/الميركابتوبورين خطير جداً - يتطلب تقليل جرعتهما بنسبة 65-75% إذا كان لا بد من الجمع'
    ]
  },
  {
    id: 'colchicine',
    genericName: 'Colchicine',
    genericNameAr: 'كولشيسين',
    brandNames: ['Colcrys', 'كولكريس'],
    drugClass: 'Anti-Gout/Anti-Inflammatory Agent',
    drugClassAr: 'مضاد للنقرس ومضاد التهاب',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'cardiology'],
    keyHighlights: [
      'هامش أمان ضيق جداً - الجرعة الزائدة قد تكون قاتلة؛ التسمم يسبب فشلاً متعدد الأعضاء',
      'يتفاعل بخطورة مع مثبطات CYP3A4/P-gp القوية (كلاريثرومايسين، كيتوكونازول) - قد يسبب تسمماً قاتلاً حتى بالجرعة العلاجية',
      'يحتاج تقليل جرعة كبير في القصور الكلوي والكبدي لتراكمه وزيادة خطر التسمم'
    ],
    indications: [
      {
        indication: 'Acute gout flare / Gout flare prophylaxis / Familial Mediterranean fever / Pericarditis (adjunct)',
        indicationAr: 'نوبة النقرس الحادة / الوقاية من نوبات النقرس / الحمى المتوسطية العائلية / التهاب التامور (مساعد)',
        adultDose: 'Acute gout: 1.2 mg PO at first sign, then 0.6 mg 1 hour later (max 1.8 mg in 1 hour); Prophylaxis: 0.6 mg once or twice daily',
        adultDoseAr: 'النقرس الحاد: 1.2 مج فموياً عند أول علامة، ثم 0.6 مج بعد ساعة (حد أقصى 1.8 مج خلال ساعة)؛ الوقاية: 0.6 مج مرة أو مرتين يومياً',
        maxDose: '1.8 mg within 1 hour for acute flare',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 50%; use with caution',
      crclBelow10: 'Avoid repeat dosing within 14 days; use with extreme caution',
      hemodialysis: 'Avoid use or use single dose only with extreme caution; not well dialyzed'
    },
    hepaticAdjustment: 'Reduce dose in hepatic impairment; avoid in severe hepatic impairment combined with renal impairment',
    contraindications: [
      'القصور الكلوي والكبدي الشديد المشترك',
      'الاستخدام المتزامن مع مثبطات قوية لـ CYP3A4 وP-gp في مرضى القصور الكلوي أو الكبدي',
      'فرط الحساسية للكولشيسين'
    ],
    blackBoxWarning: 'Fatal colchicine toxicity reported with concomitant use of P-glycoprotein or strong CYP3A4 inhibitors in patients with renal or hepatic impairment',
    blackBoxWarningAr: 'سمية كولشيسين قاتلة تم الإبلاغ عنها مع الاستخدام المتزامن لمثبطات P-glycoprotein أو مثبطات قوية لـ CYP3A4 في مرضى القصور الكلوي أو الكبدي',
    mechanismOfAction: 'Binds tubulin, inhibiting microtubule polymerization and disrupting neutrophil chemotaxis and inflammatory response',
    mechanismOfActionAr: 'يرتبط بالتوبيولين فيثبط بلمرة الأنيبيبات الدقيقة ويعطل الانجذاب الكيميائي للعدلات والاستجابة الالتهابية',
    halfLife: '26-31 hours',
    monitoringParameters: [
      'وظائف الكلى والكبد',
      'تعداد الدم الكامل عند الاستخدام المزمن',
      'الأعراض الهضمية (إسهال، غثيان - مؤشر مبكر للتسمم)',
      'علامات اعتلال العضلات (ألم عضلي، ضعف) خاصة مع الستاتينات'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'عصير الجريب فروت يرفع مستواه عبر تثبيط CYP3A4 المعوي - يُتجنب'
    ],
    pearls: [
      'الإسهال أو الغثيان المبكر غالباً أول علامة على اقتراب الجرعة السامة ويستدعي إيقاف الدواء فوراً',
      'لا يوجد ترياق نوعي للتسمم بالكولشيسين - العلاج داعم بحت في وحدة العناية المركزة',
      'يجب مراجعة جميع أدوية المريض بدقة قبل الوصف بسبب تفاعلاته الخطيرة مع مثبطات CYP3A4/P-gp الشائعة'
    ]
  },
  {
    id: 'methotrexate',
    genericName: 'Methotrexate',
    genericNameAr: 'ميثوتريكسات',
    brandNames: ['Trexall', 'Rheumatrex', 'تريكسال'],
    drugClass: 'Antimetabolite (Folate Antagonist) / DMARD',
    drugClassAr: 'مضاد أيض (مضاد حمض الفوليك) / دواء مضاد للروماتيزم معدل للمرض',
    category: 'Rx',
    route: ['PO', 'SC', 'IM', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'oncology', 'pharmacy'],
    keyHighlights: [
      'يُعطى مرة واحدة أسبوعياً فقط في أمراض الروماتيزم - الجرعة اليومية الخاطئة سببت وفيات موثقة عديدة',
      'حمض الفوليك التكميلي (1-5 مج يومياً باستثناء يوم جرعة الميثوتريكسات) يقلل الآثار الجانبية دون تقليل الفعالية',
      'تحذير صندوق أسود لتثبيط نخاع العظم والسمية الكبدية والرئوية - يحتاج مراقبة دورية صارمة'
    ],
    indications: [
      {
        indication: 'Rheumatoid arthritis / Psoriasis / Psoriatic arthritis (low-dose weekly) / Various malignancies (high-dose, oncology protocols)',
        indicationAr: 'التهاب المفاصل الروماتويدي / الصدفية / التهاب المفاصل الصدفي (جرعة منخفضة أسبوعية) / أورام خبيثة متنوعة (جرعة عالية، بروتوكولات الأورام)',
        adultDose: 'Rheumatoid arthritis: 7.5-25 mg PO/SC ONCE WEEKLY (not daily)',
        adultDoseAr: 'التهاب المفاصل الروماتويدي: 7.5-25 مج فموياً/تحت الجلد مرة واحدة أسبوعياً فقط (وليس يومياً)',
        pediatricDose: 'Juvenile idiopathic arthritis: 10-15 mg/m² PO/SC once weekly',
        pediatricDoseAr: 'التهاب المفاصل الروماتويدي اليفعي: 10-15 مج/م² فموياً/تحت الجلد مرة أسبوعياً',
        duration: 'Once weekly dosing for rheumatologic/dermatologic indications - critical safety point',
        route: 'PO/SC/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed for low-dose weekly regimen; monitor closely',
      crcl10to50: 'Reduce dose by 50%; avoid in significant impairment if possible',
      crclBelow10: 'Avoid use; methotrexate is primarily renally eliminated and accumulates significantly',
      hemodialysis: 'Avoid use if possible; poorly dialyzed and highly toxic if accumulated'
    },
    hepaticAdjustment: 'Avoid or use with extreme caution in significant hepatic impairment; monitor liver enzymes closely',
    contraindications: [
      'الحمل (مسبب تشوهات جنينية موثق - Category X)',
      'القصور الكلوي الشديد',
      'أمراض الكبد المزمنة الشديدة',
      'تثبيط نخاع العظم الموجود مسبقاً',
      'نقص المناعة الشديد',
      'الإرضاع'
    ],
    blackBoxWarning: 'Must be used only by physicians experienced with antimetabolite therapy; can cause severe, sometimes fatal toxicity including bone marrow suppression, hepatotoxicity, pulmonary toxicity, and dermatologic reactions; fatal errors have occurred from incorrect daily dosing instead of weekly dosing for non-oncologic indications',
    blackBoxWarningAr: 'يجب أن يُستخدم فقط من قبل أطباء ذوي خبرة بعلاج مضادات الأيض؛ قد يسبب سمية شديدة وقد تكون قاتلة تشمل تثبيط نخاع العظم والسمية الكبدية والرئوية وتفاعلات جلدية؛ حدثت أخطاء قاتلة من إعطاء الجرعة يومياً بدلاً من أسبوعياً في دواعي الاستعمال غير السرطانية',
    mechanismOfAction: 'Inhibits dihydrofolate reductase, blocking folic acid metabolism and DNA/RNA synthesis in rapidly dividing cells',
    mechanismOfActionAr: 'يثبط إنزيم ديهيدروفولات ريدكتيز، فيمنع استقلاب حمض الفوليك وتخليق الحمض النووي في الخلايا سريعة الانقسام',
    halfLife: '3-10 hours (low dose)',
    monitoringParameters: [
      'تعداد الدم الكامل كل 2-4 أسابيع عند البدء ثم دورياً',
      'وظائف الكبد والكلى بانتظام',
      'اختبار الحمل قبل البدء في النساء في سن الإنجاب',
      'أعراض السمية الرئوية (سعال، ضيق تنفس)',
      'الالتزام الصارم بالجرعة الأسبوعية وليس اليومية'
    ],
    pregnancyCategory: 'X',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'الكحول يزيد خطر السمية الكبدية بشكل كبير - يُمنع تماماً',
      'حمض الفوليك التكميلي يُؤخذ في الأيام غير يوم جرعة الميثوتريكسات لتقليل الآثار الجانبية'
    ],
    pearls: [
      'أخطر خطأ دوائي موثق مع هذا الدواء هو وصفه أو صرفه كجرعة يومية بدلاً من أسبوعية في أمراض الروماتيزم - يجب التأكيد المزدوج دائماً',
      'حمض الفولينيك (ليوكوفورين) هو الترياق النوعي للسمية الحادة أو الجرعة الزائدة',
      'يُمنع منعاً باتاً في الحمل حتى بالجرعات المنخفضة المستخدمة في أمراض الروماتيزم - يجب التأكد من عدم الحمل ووسيلة منع حمل فعالة'
    ]
  },
  {
    id: 'clozapine',
    genericName: 'Clozapine',
    genericNameAr: 'كلوزابين',
    brandNames: ['Clozaril', 'كلوزاريل'],
    drugClass: 'Atypical Antipsychotic (Reserved for Treatment-Resistant Cases)',
    drugClassAr: 'مضاد ذهان غير تقليدي (محجوز للحالات المقاومة للعلاج)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يتطلب التسجيل في برنامج REMS ومراقبة إلزامية لتعداد العدلات المطلقة (ANC) أسبوعياً ثم شهرياً مدى الحياة',
      'أكثر مضادات الذهان فعالية في الفصام المقاوم للعلاج لكن الأكثر خطورة من حيث الآثار الجانبية',
      'خطر التهاب عضلة القلب خاصة في أول شهرين - يحتاج مراقبة أعراض القلب'
    ],
    indications: [
      {
        indication: 'Treatment-resistant schizophrenia / Reducing suicidal behavior in schizophrenia/schizoaffective disorder',
        indicationAr: 'الفصام المقاوم للعلاج / تقليل السلوك الانتحاري في الفصام/الاضطراب الفصامي الوجداني',
        adultDose: 'Start 12.5 mg PO once or twice daily, titrate slowly to 300-450 mg/day divided (max 900 mg/day)',
        adultDoseAr: 'البدء بـ 12.5 مج فموياً مرة أو مرتين يومياً، يُعدل تدريجياً ببطء إلى 300-450 مج/يوم مقسمة (حد أقصى 900 مج/يوم)',
        maxDose: '900 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Use with caution; start with lower dose',
      crclBelow10: 'Use with caution; start with lower dose and titrate slowly',
      hemodialysis: 'Not significantly dialyzed; dose per clinical response'
    },
    hepaticAdjustment: 'Use with caution; avoid in severe hepatic impairment or active liver disease',
    contraindications: [
      'تاريخ قلة المحببات أو فشل نخاع العظم الناتج عن الكلوزابين',
      'الصرع غير المسيطر عليه',
      'الذهان المرتبط بالخرف',
      'الانسداد المعوي الشللي',
      'عدم القدرة على الالتزام بمراقبة تعداد الدم المنتظمة'
    ],
    blackBoxWarning: 'Severe neutropenia requiring mandatory blood monitoring; seizures; myocarditis; orthostatic hypotension with risk of cardiac arrest; increased mortality in elderly patients with dementia-related psychosis',
    blackBoxWarningAr: 'قلة محببات شديدة تتطلب مراقبة دم إلزامية؛ تشنجات؛ التهاب عضلة القلب؛ انخفاض ضغط انتصابي مع خطر توقف القلب؛ زيادة الوفيات في المرضى المسنين المصابين بذهان مرتبط بالخرف',
    mechanismOfAction: 'Antagonizes multiple receptor systems including dopamine D1-D4, serotonin 5-HT2A, histamine H1, and muscarinic receptors with relatively weak D2 affinity',
    mechanismOfActionAr: 'يضاد أنظمة مستقبلات متعددة شاملة الدوبامين D1-D4 والسيروتونين 5-HT2A والهيستامين H1 والمستقبلات المسكارينية مع تقارب ضعيف نسبياً لـ D2',
    halfLife: '12 hours',
    monitoringParameters: [
      'تعداد العدلات المطلق (ANC) أسبوعياً لأول 6 أشهر ثم حسب البروتوكول (REMS)',
      'علامات التهاب عضلة القلب (حمى، ألم صدري، تسرع قلب) خاصة في أول شهرين',
      'الوزن وسكر الدم والشحوم',
      'ضغط الدم (خطر انخفاض ضغط انتصابي شديد عند البدء)',
      'علامات التشنج'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'التدخين يحرض استقلابه (يقلل المستوى الدموي) - التوقف المفاجئ عن التدخين قد يرفع المستوى بشكل خطير',
      'الكافيين قد يرفع مستواه الدموي'
    ],
    pearls: [
      'الدواء الوحيد المعتمد رسمياً لتقليل السلوك الانتحاري في الفصام، لكن يتطلب التزاماً صارماً ببرنامج المراقبة مدى الحياة',
      'يُحجز للفصام المقاوم للعلاج (فشل دوائين مضادين للذهان على الأقل) بسبب ملف الآثار الجانبية الخطير',
      'يجب التنسيق الدقيق عند تغيير عادات التدخين لأن ذلك يغير مستوى الدواء الدموي بشكل كبير عبر تأثيره على CYP1A2'
    ]
  },
  {
    id: 'clindamycin',
    genericName: 'Clindamycin',
    genericNameAr: 'كليندامايسين',
    brandNames: ['Cleocin', 'كليوسين'],
    drugClass: 'Lincosamide Antibiotic',
    drugClassAr: 'مضاد حيوي من فئة اللينكوساميد',
    category: 'Rx',
    route: ['PO', 'IV', 'Topical'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'من أعلى المضادات الحيوية خطراً لإحداث التهاب القولون بـ C. difficile',
      'تغطية ممتازة ضد اللاهوائيات والمكورات العنقودية والعقدية شاملة بعض سلالات MRSA المجتمعية',
      'يُستخدم لتثبيط إنتاج السموم البكتيرية (مثل السموم العقدية) بآلية مستقلة عن قتل البكتيريا'
    ],
    indications: [
      {
        indication: 'Anaerobic infections / Skin and soft tissue infections (including some CA-MRSA) / Toxin suppression in necrotizing fasciitis / Aspiration pneumonia',
        indicationAr: 'العدوى اللاهوائية / عدوى الجلد والأنسجة الرخوة (شاملة بعض سلالات MRSA المجتمعية) / تثبيط السموم في التهاب اللفافة الناخر / الالتهاب الرئوي الاستنشاقي',
        adultDose: '300-450 mg PO every 6-8 hours or 600-900 mg IV every 8 hours',
        adultDoseAr: '300-450 مج فموياً كل 6-8 ساعات أو 600-900 مج وريدياً كل 8 ساعات',
        pediatricDose: '10-13 mg/kg PO/IV every 6-8 hours',
        pediatricDoseAr: '10-13 مج/كجم فموياً/وريدياً كل 6-8 ساعات',
        maxDose: '2700 mg/day IV (4800 mg/day in life-threatening infections under specialist guidance)',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; primarily hepatically metabolized',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose or extend interval in severe hepatic impairment; monitor liver function',
    contraindications: [
      'فرط الحساسية للكليندامايسين أو اللينكومايسين',
      'تاريخ التهاب القولون المرتبط بالمضادات الحيوية (حذر شديد)'
    ],
    blackBoxWarning: 'Clostridioides difficile-associated diarrhea and pseudomembranous colitis have been reported with nearly all antibacterial agents, including clindamycin, ranging from mild to fatal',
    blackBoxWarningAr: 'تم الإبلاغ عن إسهال مرتبط بالـ C. difficile والتهاب القولون الغشائي الكاذب مع جميع المضادات الحيوية تقريباً شاملة الكليندامايسين، بدرجات تتراوح من خفيفة إلى قاتلة',
    mechanismOfAction: 'Binds to the 50S ribosomal subunit, inhibiting bacterial protein synthesis; also suppresses bacterial exotoxin production',
    mechanismOfActionAr: 'يرتبط بالوحدة الريبوسومية 50S فيثبط تخليق البروتين البكتيري؛ كما يثبط إنتاج السموم الخارجية البكتيرية',
    halfLife: '2-3 hours',
    monitoringParameters: [
      'علامات الإسهال أو التهاب القولون (يجب إيقاف الدواء فوراً عند الاشتباه)',
      'وظائف الكبد عند الاستخدام المطول',
      'تعداد الدم الكامل',
      'الاستجابة السريرية للعدوى'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة؛ يُفضل تناوله مع كوب ماء كامل لتقليل تهيج المريء'
    ],
    pearls: [
      'يُستخدم بالاشتراك مع البنسلين في التهاب اللفافة الناخر العقدي لتثبيط إنتاج السموم البكتيرية وليس فقط لقتل الجراثيم',
      'أي إسهال يحدث أثناء أو بعد العلاج بالكليندامايسين (حتى بعد أسابيع من الإيقاف) يجب تقييمه لاستبعاد C. difficile',
      'خيار جيد للمرضى ذوي الحساسية للبنسلين في عدوى الجلد والأنسجة الرخوة بما فيها بعض سلالات MRSA المكتسبة من المجتمع'
    ]
  },
  {
    id: 'diltiazem',
    genericName: 'Diltiazem',
    genericNameAr: 'ديلتيازيم',
    brandNames: ['Cardizem', 'كارديزيم'],
    drugClass: 'Non-Dihydropyridine Calcium Channel Blocker',
    drugClassAr: 'حاصر قنوات الكالسيوم غير ديهيدروبيريديني',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'يُمنع تماماً مع حاصرات بيتا الوريدية - خطر حصار قلبي شديد وتوقف جيبي',
      'العلاج الوريدي الأول شائعاً للتحكم السريع في معدل الرجفان الأذيني الحاد',
      'يُمنع في فشل القلب مع انخفاض الكسر القذفي بسبب تأثيره السلبي على الانقباضية'
    ],
    indications: [
      {
        indication: 'Atrial fibrillation/flutter rate control / Hypertension / Angina',
        indicationAr: 'التحكم في معدل الرجفان/الرفرفة الأذينية / ارتفاع ضغط الدم / الذبحة الصدرية',
        adultDose: 'IV: 0.25 mg/kg bolus over 2 min, may repeat 0.35 mg/kg, then infusion 5-15 mg/hour; Oral ER: 120-360 mg once daily',
        adultDoseAr: 'وريدي: 0.25 مج/كجم جرعة بلعية خلال دقيقتين، يمكن تكرار 0.35 مج/كجم، ثم تسريب 5-15 مج/ساعة؛ فموي ممتد المفعول: 120-360 مج مرة يومياً',
        maxDose: 'Infusion max 15 mg/hour',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; use with caution',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose in significant hepatic impairment; monitor closely due to prolonged half-life',
    contraindications: [
      'متلازمة العقدة الجيبية المريضة أو الحصار الأذيني البطيني من الدرجة الثانية أو الثالثة بدون جهاز تنظيم',
      'انخفاض الضغط الشديد (أقل من 90 ملم زئبق انقباضي)',
      'فشل القلب الحاد مع انخفاض الكسر القذفي',
      'الاستخدام المتزامن مع حاصرات بيتا الوريدية',
      'متلازمة وولف باركنسون وايت مع الرجفان الأذيني'
    ],
    mechanismOfAction: 'Blocks L-type calcium channels in cardiac and vascular smooth muscle, slowing AV nodal conduction and causing vasodilation',
    mechanismOfActionAr: 'يحجب قنوات الكالسيوم من نوع L في عضلة القلب والعضلات الملساء الوعائية، فيبطئ التوصيل في العقدة الأذينية البطينية ويسبب توسعاً وعائياً',
    halfLife: '3.5-9 hours',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب',
      'تخطيط القلب لمراقبة فاصل PR',
      'علامات فشل القلب',
      'وظائف الكبد عند الاستخدام المطول'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'عصير الجريب فروت قد يرفع مستواه الدموي عبر تثبيط CYP3A4 - يُفضل تجنبه بكميات كبيرة'
    ],
    pearls: [
      'الخيار الوريدي الأكثر استخداماً للتحكم السريع بمعدل الرجفان الأذيني في حالات الطوارئ عند عدم وجود فشل قلب',
      'الدمج مع حاصرات بيتا الوريدية خطير جداً - قد يسبب حصاراً قلبياً كاملاً أو توقف قلب جيبي',
      'له تأثير سلبي على الانقباضية أقل من الفيراباميل لكن أكثر من الديهيدروبيريدينات'
    ]
  },
  {
    id: 'verapamil',
    genericName: 'Verapamil',
    genericNameAr: 'فيراباميل',
    brandNames: ['Calan', 'Isoptin', 'إيزوبتين'],
    drugClass: 'Non-Dihydropyridine Calcium Channel Blocker',
    drugClassAr: 'حاصر قنوات الكالسيوم غير ديهيدروبيريديني',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'أقوى تأثير سلبي على الانقباضية بين حاصرات قنوات الكالسيوم - يُمنع في فشل القلب الانقباضي',
      'العلاج الوريدي الفعال لتسرع القلب فوق البطيني الانتيابي (PSVT) بعد فشل الأدينوزين',
      'يرفع مستوى الديجوكسين بشكل كبير عبر تثبيط P-gp - يحتاج تقليل جرعة الديجوكسين عند الدمج'
    ],
    indications: [
      {
        indication: 'Paroxysmal supraventricular tachycardia / Atrial fibrillation rate control / Hypertension / Angina',
        indicationAr: 'تسرع القلب فوق البطيني الانتيابي / التحكم في معدل الرجفان الأذيني / ارتفاع ضغط الدم / الذبحة الصدرية',
        adultDose: 'IV: 5-10 mg over 2-3 min, may repeat 10 mg after 15-30 min; Oral: 80-120 mg three times daily or 180-480 mg ER once daily',
        adultDoseAr: 'وريدي: 5-10 مج خلال 2-3 دقائق، يمكن تكرار 10 مج بعد 15-30 دقيقة؛ فموي: 80-120 مج ثلاث مرات يومياً أو 180-480 مج ممتد المفعول مرة يومياً',
        pediatricDose: 'PSVT (ages 1-15): 0.1-0.3 mg/kg IV (max 5 mg) - use with extreme caution, avoid in infants under 1 year',
        pediatricDoseAr: 'تسرع فوق البطيني (1-15 سنة): 0.1-0.3 مج/كجم وريدياً (حد أقصى 5 مج) - بحذر بالغ، يُتجنب في الرضع دون سنة',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'Reduce dose by 50%; use with caution',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose by 50-75% in significant hepatic impairment due to markedly prolonged half-life',
    contraindications: [
      'فشل القلب الانقباضي الشديد (EF منخفض)',
      'انخفاض الضغط الشديد أو الصدمة القلبية',
      'متلازمة العقدة الجيبية المريضة أو الحصار الأذيني البطيني من الدرجة الثانية أو الثالثة',
      'متلازمة وولف باركنسون وايت مع الرجفان الأذيني',
      'الرضع دون عمر سنة (خطر توقف قلب وعائي)'
    ],
    mechanismOfAction: 'Blocks L-type calcium channels, producing significant negative inotropic, chronotropic, and dromotropic effects with potent AV nodal blockade',
    mechanismOfActionAr: 'يحجب قنوات الكالسيوم من نوع L، منتجاً تأثيرات سلبية ملحوظة على الانقباضية ومعدل القلب والتوصيل مع حصار قوي للعقدة الأذينية البطينية',
    halfLife: '3-7 hours (up to 12 hours with chronic dosing)',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب',
      'تخطيط القلب (فاصل PR)',
      'علامات فشل القلب',
      'مستوى الديجوكسين إذا كان المريض يتناوله',
      'وظائف الكبد'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'عصير الجريب فروت يرفع مستواه الدموي بشكل ملحوظ عبر تثبيط CYP3A4 - يُتجنب'
    ],
    pearls: [
      'يُمنع منعاً باتاً في الرضع دون عمر سنة بسبب خطر توقف قلب وعائي موثق',
      'التأثير السلبي الأقوى على الانقباضية بين حاصرات الكالسيوم يجعله غير مناسب في فشل القلب الانقباضي خلافاً للديلتيازيم والديهيدروبيريدينات',
      'يتفاعل بشكل كبير مع الديجوكسين (يرفع مستواه) والستاتينات المستقلبة بـ CYP3A4 (يرفع خطر اعتلال العضلات)'
    ]
  },
  {
    id: 'pantoprazole',
    genericName: 'Pantoprazole',
    genericNameAr: 'بانتوبرازول',
    brandNames: ['Protonix', 'بروتونيكس'],
    drugClass: 'Proton Pump Inhibitor (PPI)',
    drugClassAr: 'مثبط مضخة البروتون',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'الشكل الوريدي أساسي في بروتوكولات النزيف الهضمي العلوي الحاد (تسريب عالي الجرعة بعد التنظير)',
      'أقل تفاعلاً دوائياً عبر CYP2C19 من الأوميبرازول - أفضل مع الكلوبيدوجريل',
      'الاستخدام المطول (أكثر من سنة) مرتبط بزيادة خطر كسور العظام ونقص المغنيسيوم وفيتامين B12'
    ],
    indications: [
      {
        indication: 'GERD / Peptic ulcer disease / Acute upper GI bleeding (high-dose IV) / Zollinger-Ellison syndrome',
        indicationAr: 'ارتجاع المريء / القرحة الهضمية / النزيف الهضمي العلوي الحاد (وريدي بجرعة عالية) / متلازمة زولينجر إليسون',
        adultDose: 'Oral: 40 mg once daily; GI bleeding: 80 mg IV bolus then 8 mg/hour infusion for 72 hours',
        adultDoseAr: 'فموي: 40 مج مرة يومياً؛ النزيف الهضمي: 80 مج جرعة بلعية وريدية ثم تسريب 8 مج/ساعة لمدة 72 ساعة',
        pediatricDose: '20-40 mg PO once daily depending on weight (ages 5+) for GERD',
        pediatricDoseAr: '20-40 مج فموياً مرة يومياً حسب الوزن (من عمر 5 سنوات) لارتجاع المريء',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Maximum 20 mg/day in severe hepatic impairment (Child-Pugh C)',
    contraindications: [
      'فرط الحساسية للبانتوبرازول أو مثبطات مضخة البروتون الأخرى',
      'الاستخدام المتزامن مع ريلبيفيرين (مضاد فيروسات قهقري)'
    ],
    mechanismOfAction: 'Irreversibly inhibits the H+/K+-ATPase proton pump in gastric parietal cells, suppressing gastric acid secretion',
    mechanismOfActionAr: 'يثبط بشكل لا رجعي مضخة البروتون H+/K+-ATPase في الخلايا الجدارية المعدية، فيثبط إفراز حمض المعدة',
    halfLife: '1 hour',
    monitoringParameters: [
      'المغنيسيوم في الدم عند الاستخدام المطول (أكثر من سنة)',
      'علامات النزيف الهضمي والاستقرار الدموي',
      'فيتامين B12 عند الاستخدام طويل المدى',
      'كثافة العظام في المرضى عاليي الخطورة مع الاستخدام المزمن'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُفضل تناوله قبل الوجبة بـ 30-60 دقيقة لتحقيق أقصى فعالية'
    ],
    pearls: [
      'أقل مثبطات مضخة البروتون تفاعلاً مع الكلوبيدوجريل مقارنة بالأوميبرازول بسبب تأثيره الأضعف على CYP2C19',
      'التسريب الوريدي عالي الجرعة بعد التنظير في النزيف الهضمي العلوي يقلل خطر إعادة النزيف بشكل كبير',
      'الاستخدام طويل المدى يستدعي إعادة تقييم دورية للحاجة المستمرة للعلاج بسبب المخاطر طويلة الأمد'
    ]
  },
  {
    id: 'famotidine',
    genericName: 'Famotidine',
    genericNameAr: 'فاموتيدين',
    brandNames: ['Pepcid', 'بيبسيد'],
    drugClass: 'Histamine H2-Receptor Antagonist',
    drugClassAr: 'مضاد مستقبلات الهيستامين H2',
    category: 'OTC',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'أقل تفاعلاً دوائياً عبر الكبد من السيميتيدين - لا يثبط CYP450 بشكل ملحوظ',
      'يُستخدم كبديل أرخص وأسرع تأثيراً لمثبطات مضخة البروتون في الحالات الخفيفة',
      'يحتاج تقليل جرعة كبير في القصور الكلوي لتراكمه - خطر تخليط ذهني في المسنين عند عدم التعديل'
    ],
    indications: [
      {
        indication: 'GERD / Peptic ulcer disease / Stress ulcer prophylaxis / Heartburn (OTC)',
        indicationAr: 'ارتجاع المريء / القرحة الهضمية / الوقاية من قرحة الإجهاد / حرقة المعدة (بدون وصفة)',
        adultDose: '20-40 mg PO/IV once or twice daily',
        adultDoseAr: '20-40 مج فموياً/وريدياً مرة أو مرتين يومياً',
        pediatricDose: '0.5 mg/kg PO/IV twice daily (max 40 mg/day)',
        pediatricDoseAr: '0.5 مج/كجم فموياً/وريدياً مرتين يومياً (حد أقصى 40 مج/يوم)',
        maxDose: '40 mg twice daily (higher doses for hypersecretory conditions)',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 50% or extend interval to every 24-36 hours',
      crclBelow10: 'Reduce dose by 50% and extend interval to every 36-48 hours',
      hemodialysis: 'Administer dose after dialysis session; dose per renal impairment guidelines'
    },
    hepaticAdjustment: 'No specific adjustment needed; primarily renally eliminated',
    contraindications: [
      'فرط الحساسية للفاموتيدين أو مضادات H2 الأخرى'
    ],
    mechanismOfAction: 'Competitively blocks histamine H2 receptors on gastric parietal cells, reducing basal and stimulated gastric acid secretion',
    mechanismOfActionAr: 'يحجب تنافسياً مستقبلات الهيستامين H2 على الخلايا الجدارية المعدية فيقلل إفراز الحمض المعدي الأساسي والمحفز',
    halfLife: '2.5-3.5 hours (prolonged in renal impairment)',
    monitoringParameters: [
      'وظائف الكلى لتعديل الجرعة',
      'الحالة الذهنية خاصة في المسنين (خطر تخليط ذهني مع الجرعة الزائدة أو القصور الكلوي)',
      'الأعراض الهضمية والاستجابة للعلاج'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة'
    ],
    pearls: [
      'خلافاً للسيميتيدين، لا يثبط إنزيمات الكبد CYP450 بشكل ملحوظ مما يقلل التفاعلات الدوائية',
      'بداية تأثيره أسرع من مثبطات مضخة البروتون لكن فعاليته في قمع الحمض أقل على المدى الطويل',
      'يحتاج تعديل جرعة حذر في المسنين وذوي القصور الكلوي لتجنب التخليط الذهني الناتج عن التراكم'
    ]
  },
  {
    id: 'metoclopramide',
    genericName: 'Metoclopramide',
    genericNameAr: 'ميتوكلوبراميد',
    brandNames: ['Reglan', 'ريجلان'],
    drugClass: 'Dopamine Antagonist (Prokinetic/Antiemetic)',
    drugClassAr: 'مضاد دوبامين (محفز للحركة ومضاد للقيء)',
    category: 'Rx',
    route: ['PO', 'IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'تحذير صندوق أسود لخطر عسر الحركة المتأخر (tardive dyskinesia) غير القابل للعكس مع الاستخدام المطول - يُحدد العلاج بـ 12 أسبوعاً',
      'يُستخدم كمحفز حركي معوي فريد (ليس مجرد مضاد قيء) في شلل المعدة السكري',
      'خطر الأعراض خارج الهرمية الحادة خاصة في الشباب والنساء - يُعالج بالديفينهيدرامين أو بنزتروبين'
    ],
    indications: [
      {
        indication: 'Diabetic gastroparesis / GERD (short-term) / Nausea and vomiting (chemotherapy, postoperative) / Facilitation of small bowel intubation',
        indicationAr: 'شلل المعدة السكري / ارتجاع المريء (قصير المدى) / الغثيان والتقيؤ (العلاج الكيماوي، ما بعد الجراحة) / تسهيل إدخال أنبوب الأمعاء الدقيقة',
        adultDose: '10 mg PO/IV/IM up to four times daily, 30 minutes before meals and at bedtime',
        adultDoseAr: '10 مج فموياً/وريدياً/عضلياً حتى أربع مرات يومياً، قبل الوجبات بـ 30 دقيقة وعند النوم',
        pediatricDose: '0.1-0.15 mg/kg/dose IV/PO (max 10 mg) for antiemetic use',
        pediatricDoseAr: '0.1-0.15 مج/كجم/جرعة وريدياً/فموياً (حد أقصى 10 مج) كمضاد للقيء',
        duration: 'Limit treatment to 12 weeks or less due to tardive dyskinesia risk',
        route: 'PO/IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 50%',
      crclBelow10: 'Reduce dose by 75%',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'Use with caution in hepatic cirrhosis; consider dose reduction',
    contraindications: [
      'انسداد معوي ميكانيكي أو ثقب معوي',
      'نزيف أو انثقاب الجهاز الهضمي',
      'الصرع (قد يزيد تكرار وشدة النوبات)',
      'ورم القواتم',
      'تاريخ عسر الحركة المتأخر أو الأعراض خارج الهرمية مع ميتوكلوبراميد'
    ],
    blackBoxWarning: 'Chronic treatment can cause tardive dyskinesia, which may be irreversible; treatment duration should not exceed 12 weeks except in rare cases',
    blackBoxWarningAr: 'العلاج المزمن قد يسبب عسر الحركة المتأخر الذي قد يكون غير قابل للعكس؛ يجب ألا تتجاوز مدة العلاج 12 أسبوعاً إلا في حالات نادرة',
    mechanismOfAction: 'Antagonizes dopamine D2 receptors in the chemoreceptor trigger zone and enhances acetylcholine release, increasing gastric motility and lower esophageal sphincter tone',
    mechanismOfActionAr: 'يضاد مستقبلات الدوبامين D2 في منطقة المستقبلات الكيميائية المحفزة ويعزز إفراز الأسيتيل كولين، فيزيد حركية المعدة وتوتر العضلة العاصرة السفلى للمريء',
    halfLife: '5-6 hours',
    monitoringParameters: [
      'علامات الأعراض خارج الهرمية والحركات اللاإرادية',
      'مدة العلاج الكلية (يجب ألا تتجاوز 12 أسبوعاً)',
      'الاستجابة السريرية للغثيان أو شلل المعدة',
      'ضغط الدم (نادراً قد يسبب أزمة ارتفاع ضغط في ورم القواتم)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُعطى قبل الوجبات بـ 30 دقيقة لتعزيز تأثيره المحفز للحركة المعدية',
      'يُتجنب الكحول لزيادة التأثير المركزي المهدئ'
    ],
    pearls: [
      'من الأدوية القليلة التي تعالج شلل المعدة السكري عبر آلية تحفيز حركي حقيقي وليس فقط تثبيط الغثيان',
      'خطر عسر الحركة المتأخر يزداد مع الجرعة التراكمية ومدة العلاج - يجب تقييم الحاجة المستمرة بانتظام',
      'الأعراض خارج الهرمية الحادة أكثر شيوعاً في الشباب والنساء وتظهر عادة خلال الأيام الأولى من العلاج'
    ]
  },
  {
    id: 'diphenhydramine',
    genericName: 'Diphenhydramine',
    genericNameAr: 'ديفينهيدرامين',
    brandNames: ['Benadryl', 'بينادريل'],
    drugClass: 'First-Generation Antihistamine (H1 Antagonist)',
    drugClassAr: 'مضاد هيستامين من الجيل الأول (مضاد H1)',
    category: 'OTC',
    route: ['PO', 'IV', 'IM', 'Topical'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy', 'pediatrics'],
    keyHighlights: [
      'جزء أساسي من علاج التأق الحاد (بعد الإبينفرين) والتفاعلات التحسسية والأعراض خارج الهرمية الحادة',
      'تأثير مضاد كوليني قوي - حذر شديد في المسنين (قائمة Beers) لخطر التخليط الذهني والسقوط',
      'يُستخدم على نطاق واسع كمساعد منوم بدون وصفة طبية رغم عدم الموافقة الرسمية لهذا الغرض طويل المدى'
    ],
    indications: [
      {
        indication: 'Allergic reactions / Anaphylaxis (adjunct) / Acute dystonic reactions / Insomnia (short-term, OTC)',
        indicationAr: 'التفاعلات التحسسية / التأق (مساعد) / ردود الفعل التوترية الحادة / الأرق (قصير المدى، بدون وصفة)',
        adultDose: '25-50 mg PO/IV/IM every 4-6 hours as needed',
        adultDoseAr: '25-50 مج فموياً/وريدياً/عضلياً كل 4-6 ساعات عند الحاجة',
        pediatricDose: '1-1.25 mg/kg PO/IV/IM every 6 hours (max 50 mg/dose)',
        pediatricDoseAr: '1-1.25 مج/كجم فموياً/وريدياً/عضلياً كل 6 ساعات (حد أقصى 50 مج/جرعة)',
        maxDose: '300-400 mg/day',
        route: 'PO/IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed; use with caution',
      crclBelow10: 'Use with caution; consider dose reduction',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; may have prolonged sedative effect',
    contraindications: [
      'نوبة الربو الحادة',
      'الزرق الحاد مغلق الزاوية',
      'احتباس البول أو تضخم البروستاتا الشديد',
      'حديثو الولادة والخدج',
      'فرط الحساسية للديفينهيدرامين'
    ],
    mechanismOfAction: 'Competitively antagonizes histamine H1 receptors; also has significant anticholinergic and sedative CNS effects',
    mechanismOfActionAr: 'يضاد تنافسياً مستقبلات الهيستامين H1؛ كما له تأثيرات مضادة للكولين ومهدئة مركزية ملحوظة',
    halfLife: '2.4-9.3 hours (longer in elderly)',
    monitoringParameters: [
      'مستوى الوعي والتخليط الذهني خاصة في المسنين',
      'علامات التفاعل التحسسي (مستمرة أم تتحسن)',
      'احتباس البول',
      'جفاف الفم والإمساك'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُمنع الكحول لزيادة التأثير المهدئ بشكل خطير'
    ],
    pearls: [
      'يُدرج في قائمة Beers كدواء يُتجنب في المسنين بسبب التأثيرات المضادة للكولين وخطر السقوط والتخليط الذهني',
      'يُستخدم بشكل شائع لعلاج الأعراض خارج الهرمية الحادة الناتجة عن مضادات الذهان (مثل الميتوكلوبراميد أو الهالوبيريدول)',
      'التحمل للتأثير المنوم يتطور خلال أيام قليلة من الاستخدام المتكرر مما يحد من فائدته كمنوم طويل المدى'
    ]
  },
  {
    id: 'glipizide',
    genericName: 'Glipizide',
    genericNameAr: 'جليبيزايد',
    brandNames: ['Glucotrol', 'جلوكوترول'],
    drugClass: 'Sulfonylurea',
    drugClassAr: 'سلفونيل يوريا',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يُفضل عن الجليبنكلاميد في المسنين والقصور الكلوي الخفيف لقصر نصف عمره وعدم وجود مستقلبات نشطة',
      'خطر نقص سكر الدم شديد خاصة مع تخطي الوجبات أو الصيام أو مع الكحول',
      'يُؤخذ قبل الإفطار بـ 30 دقيقة لتحقيق أفضل تزامن مع ارتفاع سكر ما بعد الوجبة'
    ],
    indications: [
      {
        indication: 'Type 2 diabetes mellitus',
        indicationAr: 'السكري من النوع الثاني',
        adultDose: 'Start 5 mg PO once daily before breakfast, titrate to 10-20 mg/day divided (immediate-release) or once daily (extended-release)',
        adultDoseAr: 'البدء بـ 5 مج فموياً مرة يومياً قبل الإفطار، يُعدل إلى 10-20 مج/يوم مقسمة (سريع الإطلاق) أو مرة يومياً (ممتد الإطلاق)',
        maxDose: '40 mg/day (immediate-release); 20 mg/day (extended-release)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Use with caution; start with lower dose (2.5 mg)',
      crclBelow10: 'Avoid use if possible due to hypoglycemia risk; use with extreme caution',
      hemodialysis: 'Not significantly dialyzed; avoid use if possible'
    },
    hepaticAdjustment: 'Start with lower dose (2.5 mg) and titrate slowly in hepatic impairment due to increased hypoglycemia risk',
    contraindications: [
      'السكري من النوع الأول',
      'الحماض الكيتوني السكري',
      'فرط الحساسية للسلفونيل يوريا أو السلفوناميدات',
      'القصور الكلوي أو الكبدي الشديد (حذر بالغ)'
    ],
    mechanismOfAction: 'Stimulates insulin release from pancreatic beta cells by blocking ATP-sensitive potassium channels',
    mechanismOfActionAr: 'ينبه إفراز الإنسولين من خلايا بيتا البنكرياسية عبر حجب قنوات البوتاسيوم الحساسة للـ ATP',
    halfLife: '2-4 hours',
    monitoringParameters: [
      'سكر الدم الصائم وHbA1c',
      'علامات نقص سكر الدم',
      'وظائف الكلى والكبد',
      'الوزن (قد يسبب زيادة وزن)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُؤخذ قبل الوجبة بـ 30 دقيقة',
      'الكحول يزيد خطر نقص سكر الدم وتفاعل شبيه بالديسلفيرام'
    ],
    pearls: [
      'يُفضل بوضوح على الجليبنكلاميد (glyburide) في المسنين لأن الأخير له مستقلبات نشطة تتراكم وتزيد خطر نقص سكر دم مطول وخطير',
      'نقص السكر الناتج عن السلفونيل يوريا قد يكون مطولاً ويحتاج مراقبة لساعات بعد التصحيح الأولي',
      'يفقد فعاليته تدريجياً بمرور الوقت بسبب الإرهاق التدريجي لخلايا بيتا (فشل ثانوي للسلفونيل يوريا)'
    ]
  },
  {
    id: 'acyclovir',
    genericName: 'Acyclovir',
    genericNameAr: 'أسيكلوفير',
    brandNames: ['Zovirax', 'زوفيراكس'],
    drugClass: 'Antiviral (Nucleoside Analog)',
    drugClassAr: 'مضاد فيروسات (نظير نيوكليوسيدي)',
    category: 'Rx',
    route: ['PO', 'IV', 'Topical'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'icu_emergency'],
    keyHighlights: [
      'خطر الترسب الكلوي والإصابة الكلوية الحادة مع الحقن الوريدي السريع أو الجفاف - يحتاج إماهة كافية وتسريب بطيء',
      'العلاج الأول لالتهاب الدماغ الهربسي - يُبدأ تجريبياً فوراً عند الاشتباه دون انتظار التأكيد',
      'توافره الحيوي الفموي منخفض (15-30%) - فالانسيكلوفير أو فامسيكلوفير يُفضلان للعلاج الفموي عالي الجرعة'
    ],
    indications: [
      {
        indication: 'Herpes simplex infections / Varicella-zoster (chickenpox/shingles) / Herpes encephalitis',
        indicationAr: 'عدوى الهربس البسيط / جدري الماء/الحلأ النطاقي / التهاب الدماغ الهربسي',
        adultDose: 'Herpes encephalitis: 10 mg/kg IV every 8 hours for 14-21 days; Genital herpes (oral): 400 mg three times daily or 200 mg five times daily',
        adultDoseAr: 'التهاب الدماغ الهربسي: 10 مج/كجم وريدياً كل 8 ساعات لمدة 14-21 يوم؛ الهربس التناسلي (فموي): 400 مج ثلاث مرات يومياً أو 200 مج خمس مرات يومياً',
        pediatricDose: '10-20 mg/kg IV every 8 hours depending on indication and age',
        pediatricDoseAr: '10-20 مج/كجم وريدياً كل 8 ساعات حسب الحالة والعمر',
        route: 'PO/IV/Topical'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Extend dosing interval to every 12-24 hours depending on exact CrCl',
      crclBelow10: 'Reduce dose and extend interval to every 24 hours; reduce dose by 50%',
      hemodialysis: 'Administer dose after dialysis session; significantly dialyzed'
    },
    hepaticAdjustment: 'No specific adjustment needed; primarily renally eliminated',
    contraindications: [
      'فرط الحساسية للأسيكلوفير أو فالاسيكلوفير'
    ],
    mechanismOfAction: 'Converted to acyclovir triphosphate by viral thymidine kinase, which inhibits viral DNA polymerase and terminates DNA chain synthesis',
    mechanismOfActionAr: 'يُحول إلى أسيكلوفير ثلاثي الفوسفات بواسطة إنزيم الثيميدين كيناز الفيروسي، الذي يثبط بوليميريز الحمض النووي الفيروسي وينهي تخليق سلسلة DNA',
    halfLife: '2-3.5 hours (longer in renal impairment)',
    monitoringParameters: [
      'وظائف الكلى (خط الأساس وأثناء العلاج الوريدي)',
      'حالة الإماهة',
      'الأعراض العصبية (تخليط، نعاس) خاصة في القصور الكلوي',
      'موقع الحقن الوريدي (خطر تهيج موضعي)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة'
    ],
    pearls: [
      'يجب إماهة المريض جيداً وتسريبه ببطء (على مدى ساعة على الأقل) لتجنب الترسب البلوري في الأنابيب الكلوية',
      'يُبدأ تجريبياً فوراً في أي اشتباه بالتهاب الدماغ الهربسي حتى قبل تأكيد التشخيص لأن التأخير يزيد الوفيات والعجز العصبي بشكل كبير',
      'فالاسيكلوفير (طليعة دوائية) له توافر حيوي فموي أعلى بكثير ويُفضل عند الحاجة لجرعات فموية عالية الفعالية'
    ]
  },
  {
    id: 'oseltamivir',
    genericName: 'Oseltamivir',
    genericNameAr: 'أوسيلتاميفير',
    brandNames: ['Tamiflu', 'تاميفلو'],
    drugClass: 'Neuraminidase Inhibitor (Antiviral)',
    drugClassAr: 'مثبط النيورامينيداز (مضاد فيروسات)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pediatrics', 'pharmacy'],
    keyHighlights: [
      'الفعالية القصوى تتحقق عند البدء خلال 48 ساعة من ظهور الأعراض - الفائدة تقل بشكل كبير بعد ذلك',
      'يُقصر مدة أعراض الإنفلونزا بحوالي يوم واحد فقط في معظم الدراسات - ليس علاجاً معجزاً',
      'يحتاج تعديل جرعة كبير في القصور الكلوي لأنه يُفرز كلياً بشكل أساسي'
    ],
    indications: [
      {
        indication: 'Influenza A and B treatment / Influenza post-exposure prophylaxis',
        indicationAr: 'علاج الإنفلونزا A وB / الوقاية بعد التعرض للإنفلونزا',
        adultDose: 'Treatment: 75 mg PO twice daily for 5 days; Prophylaxis: 75 mg PO once daily for 10 days',
        adultDoseAr: 'العلاج: 75 مج فموياً مرتين يومياً لمدة 5 أيام؛ الوقاية: 75 مج فموياً مرة يومياً لمدة 10 أيام',
        pediatricDose: 'Weight-based dosing (3-75 mg twice daily depending on weight) for ages 2 weeks and older',
        pediatricDoseAr: 'جرعة حسب الوزن (3-75 مج مرتين يومياً حسب الوزن) من عمر أسبوعين فأكبر',
        duration: '5 days treatment; 10 days prophylaxis',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce to 30 mg (or 30 mg suspension) twice daily for treatment',
      crclBelow10: 'Reduce to 30 mg once daily for treatment (non-dialysis); avoid prophylaxis dosing or extend interval',
      hemodialysis: 'Single 30 mg dose after each dialysis session for treatment'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'فرط الحساسية للأوسيلتاميفير'
    ],
    mechanismOfAction: 'Inhibits influenza virus neuraminidase, preventing release of new virions from infected host cells',
    mechanismOfActionAr: 'يثبط إنزيم النيورامينيداز الفيروسي للإنفلونزا، فيمنع إطلاق الفيروسات الجديدة من الخلايا المصابة',
    halfLife: '6-10 hours (active metabolite)',
    monitoringParameters: [
      'الاستجابة السريرية والأعراض التنفسية',
      'وظائف الكلى لتعديل الجرعة',
      'الأعراض النفسية العصبية النادرة خاصة في الأطفال (تخليط، سلوك غير طبيعي)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُفضل تناوله مع الطعام لتقليل الغثيان والتقيؤ'
    ],
    pearls: [
      'الفائدة السريرية الأكبر تكون عند البدء خلال 48 ساعة الأولى من الأعراض - يجب التوعية بأهمية البدء المبكر',
      'يُستخدم بشكل أساسي في المرضى عاليي الخطورة لمضاعفات الإنفلونزا (المسنون، الحوامل، أمراض مزمنة) وليس بالضرورة لكل حالات الإنفلونزا الموسمية الخفيفة',
      'أحداث نفسية عصبية نادرة (هذيان، سلوك غير طبيعي) تم الإبلاغ عنها خاصة في الأطفال اليابانيين - تستدعي المراقبة'
    ]
  },
  {
    id: 'isoniazid',
    genericName: 'Isoniazid (INH)',
    genericNameAr: 'إيزونيازيد',
    brandNames: ['Nydrazid', 'نيدرازيد'],
    drugClass: 'Antitubercular Agent',
    drugClassAr: 'مضاد لمرض السل',
    category: 'Rx',
    route: ['PO', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'تحذير صندوق أسود للسمية الكبدية الشديدة وأحياناً القاتلة - يحتاج مراقبة وظائف الكبد دورياً',
      'فيتامين B6 (بيريدوكسين) التكميلي ضروري للوقاية من الاعتلال العصبي المحيطي الناتج عنه',
      'ضعاف الأيض البطيء (slow acetylators) معرضون لخطر أعلى للسمية الجهازية والاعتلال العصبي'
    ],
    indications: [
      {
        indication: 'Active tuberculosis (combination therapy) / Latent TB infection prophylaxis',
        indicationAr: 'السل النشط (علاج مركب) / الوقاية من عدوى السل الكامنة',
        adultDose: 'Active TB: 5 mg/kg (max 300 mg) PO/IM once daily as part of combination regimen; Latent TB: 300 mg PO once daily for 6-9 months',
        adultDoseAr: 'السل النشط: 5 مج/كجم (حد أقصى 300 مج) فموياً/عضلياً مرة يومياً كجزء من نظام علاجي مركب؛ السل الكامن: 300 مج فموياً مرة يومياً لمدة 6-9 أشهر',
        pediatricDose: '10-15 mg/kg/day PO (max 300 mg) once daily',
        pediatricDoseAr: '10-15 مج/كجم/يوم فموياً (حد أقصى 300 مج) مرة يومياً',
        maxDose: '300 mg/day (standard regimen)',
        route: 'PO/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'Reduce to 200-300 mg three times weekly (based on hepatic metabolism, mostly unaffected but monitor)',
      hemodialysis: 'Administer dose after dialysis session; minimally dialyzed'
    },
    hepaticAdjustment: 'Use with extreme caution; discontinue if signs of hepatotoxicity develop (AST/ALT > 3-5x ULN with symptoms)',
    contraindications: [
      'مرض الكبد الحاد',
      'تاريخ تفاعل كبدي شديد مع الإيزونيازيد سابقاً',
      'فرط الحساسية للإيزونيازيد'
    ],
    blackBoxWarning: 'Severe and sometimes fatal hepatitis has been associated with isoniazid therapy; risk increases with age and alcohol use; patients should be monitored closely for signs of liver injury',
    blackBoxWarningAr: 'التهاب كبدي شديد وقد يكون قاتلاً ارتبط بالعلاج بالإيزونيازيد؛ يزداد الخطر مع التقدم بالعمر واستهلاك الكحول؛ يجب مراقبة المرضى بدقة لعلامات تلف الكبد',
    mechanismOfAction: 'Inhibits synthesis of mycolic acids, essential components of the mycobacterial cell wall',
    mechanismOfActionAr: 'يثبط تخليق أحماض الميكوليك، المكونات الأساسية لجدار الخلية الفطرية المتفطرة',
    halfLife: '0.5-1.6 hours (fast acetylators), 2-5 hours (slow acetylators)',
    monitoringParameters: [
      'وظائف الكبد شهرياً وعند ظهور أعراض (خط الأساس ودورياً)',
      'علامات الاعتلال العصبي المحيطي (تنميل، وخز)',
      'الالتزام بتناول فيتامين B6 التكميلي',
      'أعراض الاكتئاب أو التغيرات النفسية (نادرة)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُؤخذ على معدة فارغة (قبل الوجبة بساعة أو بعدها بساعتين) لأقصى امتصاص',
      'الكحول يزيد خطر السمية الكبدية بشكل كبير - يُمنع',
      'بعض الأطعمة الغنية بالتيرامين والهستيدين (التونة، الجبن المعتق) قد تسبب تفاعلات شبيهة بالحساسية'
    ],
    pearls: [
      'بيريدوكسين (فيتامين B6) 25-50 مج يومياً يُعطى روتينياً مع الإيزونيازيد للوقاية من الاعتلال العصبي المحيطي، خاصة في المصابين بالسكري أو سوء التغذية أو الحمل',
      'لا يُستخدم أبداً كعلاج وحيد للسل النشط - يجب دائماً جزءاً من نظام مركب متعدد الأدوية لمنع المقاومة',
      'السمية الكبدية تزداد خطورتها مع التقدم بالعمر واستهلاك الكحول والاستخدام المصاحب مع الريفامبين'
    ]
  },
  {
    id: 'rifampin',
    genericName: 'Rifampin (Rifampicin)',
    genericNameAr: 'ريفامبين (ريفامبيسين)',
    brandNames: ['Rifadin', 'ريفادين'],
    drugClass: 'Antitubercular Agent (Rifamycin)',
    drugClassAr: 'مضاد لمرض السل (ريفامايسين)',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'محرض قوي جداً لإنزيمات CYP450 - يقلل فعالية العديد من الأدوية شاملة موانع الحمل الفموية ومضادات التخثر ومثبطات المناعة',
      'يلون السوائل الجسدية (بول، دمع، عرق) بلون أحمر برتقالي - يجب تنبيه المريض لتجنب القلق غير المبرر',
      'لا يُستخدم أبداً كعلاج وحيد للسل - دائماً جزء من نظام علاجي مركب لمنع تطور المقاومة السريعة'
    ],
    indications: [
      {
        indication: 'Active tuberculosis (combination therapy) / Latent TB infection / Meningococcal/H. influenzae prophylaxis',
        indicationAr: 'السل النشط (علاج مركب) / عدوى السل الكامنة / الوقاية من عدوى المكورات السحائية والمستدمية النزلية',
        adultDose: 'Active TB: 10 mg/kg (max 600 mg) PO/IV once daily as part of combination regimen',
        adultDoseAr: 'السل النشط: 10 مج/كجم (حد أقصى 600 مج) فموياً/وريدياً مرة يومياً كجزء من نظام علاجي مركب',
        pediatricDose: '10-20 mg/kg/day PO (max 600 mg) once daily',
        pediatricDoseAr: '10-20 مج/كجم/يوم فموياً (حد أقصى 600 مج) مرة يومياً',
        maxDose: '600 mg/day',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment typically needed; primarily hepatically eliminated',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution; reduce dose or avoid in significant hepatic impairment; monitor liver function closely',
    contraindications: [
      'فرط الحساسية للريفامبين أو الريفامايسينات الأخرى',
      'الاستخدام المتزامن مع مثبطات بروتياز معينة أو بعض مضادات الفيروسات القهقرية (يقلل فعاليتها بشكل خطير)',
      'اليرقان الحالي (حذر بالغ)'
    ],
    mechanismOfAction: 'Inhibits bacterial DNA-dependent RNA polymerase, blocking RNA synthesis in Mycobacterium tuberculosis and other susceptible organisms',
    mechanismOfActionAr: 'يثبط بوليميريز RNA المعتمد على DNA البكتيري، فيمنع تخليق RNA في المتفطرة السلية والكائنات الحساسة الأخرى',
    halfLife: '1.5-5 hours',
    monitoringParameters: [
      'وظائف الكبد (خط الأساس ودورياً)',
      'تعداد الدم الكامل',
      'جميع الأدوية الأخرى للمريض (خطر تفاعلات كبيرة عبر تحريض الإنزيمات)',
      'لون البول والسوائل الجسدية (متوقع، ليس علامة خطر)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُؤخذ على معدة فارغة (قبل الوجبة بساعة أو بعدها بساعتين) لأقصى امتصاص',
      'يقلل فعالية موانع الحمل الفموية بشكل كبير - يجب استخدام وسيلة منع حمل إضافية'
    ],
    pearls: [
      'من أقوى محرضات إنزيمات الكبد المعروفة - يتطلب مراجعة دقيقة لجميع أدوية المريض المصاحبة قبل البدء',
      'تلون السوائل الجسدية (بول، دمع قد يلون العدسات اللاصقة الناعمة بشكل دائم) تأثير جانبي متوقع وغير ضار يجب شرحه للمريض مسبقاً',
      'يُستخدم أيضاً كعلاج وقائي قصير المدى للمخالطين لحالات عدوى المكورات السحائية أو المستدمية النزلية الغازية'
    ]
  },
  {
    id: 'loperamide',
    genericName: 'Loperamide',
    genericNameAr: 'لوبيراميد',
    brandNames: ['Imodium', 'إيموديوم'],
    drugClass: 'Opioid Receptor Agonist (Antidiarrheal, Peripheral)',
    drugClassAr: 'ناهض مستقبلات الأفيون (مضاد إسهال، محيطي التأثير)',
    category: 'OTC',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'internal_medicine'],
    keyHighlights: [
      'لا يعبر الحاجز الدموي الدماغي بشكل ملحوظ بالجرعات العادية - لا يسبب تأثيرات أفيونية مركزية أو إدمان عند الاستخدام الصحيح',
      'إساءة استخدامه بجرعات عالية جداً (عشرات الأضعاف) يسبب إطالة QT واضطراب نظم قاتل - ظاهرة "لوبيراميد الفقراء"',
      'يُمنع في الإسهال الدموي أو المصحوب بحمى عالية (اشتباه عدوى غازية) لخطر تفاقم الحالة أو تطور تضخم القولون السمي'
    ],
    indications: [
      {
        indication: 'Acute nonspecific diarrhea / Chronic diarrhea (e.g., IBS-D) / Traveler\'s diarrhea',
        indicationAr: 'الإسهال الحاد غير النوعي / الإسهال المزمن (مثل متلازمة القولون العصبي الإسهالي) / إسهال المسافرين',
        adultDose: '4 mg PO initially, then 2 mg after each loose stool (max 16 mg/day OTC, up to 8 mg/day without supervision)',
        adultDoseAr: '4 مج فموياً في البداية، ثم 2 مج بعد كل براز رخو (حد أقصى 16 مج/يوم بدون وصفة، حتى 8 مج/يوم بدون إشراف طبي)',
        pediatricDose: 'Not recommended under age 2; weight-based dosing for ages 2+ under medical supervision',
        pediatricDoseAr: 'غير موصى به دون عمر سنتين؛ جرعة حسب الوزن من عمر سنتين فأكبر تحت إشراف طبي',
        maxDose: '16 mg/day (OTC maximum)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; monitor for CNS effects due to reduced first-pass metabolism',
    contraindications: [
      'الإسهال الدموي أو المصحوب بحمى عالية (اشتباه عدوى غازية بالشيجيلا أو السالمونيلا)',
      'التهاب القولون الكاذب الغشائي المرتبط بالمضادات الحيوية',
      'انسداد معوي أو تضخم القولون',
      'الأطفال دون عمر سنتين'
    ],
    blackBoxWarning: 'Cardiac events including QT prolongation, torsades de pointes, and cardiac arrest reported with abuse/misuse at doses far exceeding recommended labeling',
    blackBoxWarningAr: 'أحداث قلبية شملت إطالة QT وتورساد دي بوينت وتوقف القلب تم الإبلاغ عنها مع سوء الاستخدام/الإساءة بجرعات تتجاوز بكثير الجرعة الموصى بها',
    mechanismOfAction: 'Acts on peripheral mu-opioid receptors in the intestinal wall, slowing intestinal motility and increasing transit time without significant CNS penetration at normal doses',
    mechanismOfActionAr: 'يعمل على مستقبلات مو الأفيونية المحيطية في جدار الأمعاء فيبطئ الحركة المعوية ويزيد وقت العبور دون اختراق مركزي ملحوظ بالجرعات العادية',
    halfLife: '9-14 hours',
    monitoringParameters: [
      'عدد مرات التبرز والقوام',
      'علامات الجفاف',
      'الحمى أو الدم في البراز (مؤشر لإيقاف الدواء ومراجعة التشخيص)',
      'تخطيط القلب في حالات الاشتباه بسوء الاستخدام بجرعات عالية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة بالجرعات العادية'
    ],
    pearls: [
      'سوء الاستخدام بجرعات ضخمة (أحياناً أكثر من 100 مج/يوم) أصبح ظاهرة موثقة لتحقيق نشوة أو لتخفيف أعراض انسحاب الأفيونات - يسبب اضطراب نظم قلبي قاتل',
      'يُفضل عدم استخدامه في الإسهال المصحوب بدم أو حمى لأنه قد يؤخر إخراج السموم البكتيرية ويزيد خطر المضاعفات',
      'آمن وفعال للاستخدام قصير المدى في إسهال المسافرين غير المصحوب بعلامات تحذيرية'
    ]
  },
  {
    id: 'labetalol',
    genericName: 'Labetalol',
    genericNameAr: 'لابيتالول',
    brandNames: ['Trandate', 'ترانديت'],
    drugClass: 'Combined Alpha-1/Beta Adrenergic Blocker',
    drugClassAr: 'حاصر مشترك لألفا-1 وبيتا الأدريناليني',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'الخيار الأول لارتفاع ضغط الدم الحاد في الحمل وتسمم الحمل - آمن نسبياً ومدروس جيداً أثناء الحمل',
      'الحقن الوريدي المتكرر أو التسريب يُستخدم على نطاق واسع في أزمات ارتفاع الضغط',
      'تأثيره المشترك على ألفا وبيتا يقلل انخفاض الضغط الانعكاسي المصاحب لحاصرات بيتا وحدها'
    ],
    indications: [
      {
        indication: 'Hypertensive emergency/urgency / Hypertension in pregnancy / Chronic hypertension',
        indicationAr: 'أزمة/طوارئ ارتفاع ضغط الدم / ارتفاع ضغط الدم في الحمل / ارتفاع ضغط الدم المزمن',
        adultDose: 'IV: 20 mg bolus over 2 min, then 20-80 mg every 10 min (max 300 mg) or infusion 0.5-2 mg/min; Oral: 100-400 mg twice daily',
        adultDoseAr: 'وريدي: 20 مج جرعة بلعية خلال دقيقتين، ثم 20-80 مج كل 10 دقائق (حد أقصى 300 مج) أو تسريب 0.5-2 مج/دقيقة؛ فموي: 100-400 مج مرتين يومياً',
        maxDose: '300 mg IV cumulative; 2400 mg/day oral',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution; reduce dose in significant hepatic impairment due to extensive hepatic metabolism',
    contraindications: [
      'الربو الشديد غير المستقر',
      'بطء القلب الجيبي الشديد أو الحصار الأذيني البطيني من الدرجة الثانية أو الثالثة',
      'الصدمة القلبية أو فشل القلب الحاد غير المعاوض',
      'الحساسية المفرطة للابيتالول'
    ],
    mechanismOfAction: 'Blocks beta-1, beta-2, and alpha-1 adrenergic receptors, reducing heart rate, cardiac output, and peripheral vascular resistance',
    mechanismOfActionAr: 'يحجب مستقبلات بيتا-1 وبيتا-2 وألفا-1 الأدرينالية، فيقلل معدل ضربات القلب والنتاج القلبي والمقاومة الوعائية المحيطية',
    halfLife: '5.5-8 hours',
    monitoringParameters: [
      'ضغط الدم المستمر أثناء الإعطاء الوريدي',
      'معدل ضربات القلب',
      'علامات تشنج قصبي في المرضى المعرضين للخطر',
      'وظائف الكبد عند الاستخدام المطول'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة'
    ],
    pearls: [
      'من أكثر الأدوية أماناً وفعالية لعلاج ارتفاع ضغط الدم الحاد في تسمم الحمل والحمل بشكل عام',
      'التحول من الوضع الاستلقاء للوقوف يزيد تأثيره الخافض للضغط بسبب مكون ألفا الحاصر - يُنصح المريض بالحذر عند النهوض',
      'يُستخدم أيضاً كبديل للنيتروبروسيد في أزمات ارتفاع الضغط عندما يكون تجنب انخفاض الضغط الانعكاسي الحاد مرغوباً'
    ]
  },
  {
    id: 'hydralazine',
    genericName: 'Hydralazine',
    genericNameAr: 'هيدرالازين',
    brandNames: ['Apresoline', 'أبريزولين'],
    drugClass: 'Direct Arterial Vasodilator',
    drugClassAr: 'موسع وعائي شرياني مباشر',
    category: 'Rx',
    route: ['PO', 'IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'icu_emergency', 'pharmacy'],
    keyHighlights: [
      'من أقدم وأكثر الأدوية أماناً المستخدمة لعلاج ارتفاع ضغط الدم الحاد في الحمل وتسمم الحمل',
      'يسبب تسرع قلب انعكاسي واحتباس سوائل - غالباً يُدمج مع حاصر بيتا ومدر بول لموازنة هذه التأثيرات',
      'الاستخدام المزمن بجرعات عالية قد يسبب متلازمة شبيهة بالذئبة الحمامية - أكثر شيوعاً في ضعاف الأيض (slow acetylators)'
    ],
    indications: [
      {
        indication: 'Hypertensive emergency (including pregnancy) / Chronic heart failure (with nitrates, adjunct) / Chronic hypertension',
        indicationAr: 'طوارئ ارتفاع ضغط الدم (شاملة الحمل) / فشل القلب المزمن (مع النترات، مساعد) / ارتفاع ضغط الدم المزمن',
        adultDose: 'IV/IM: 5-10 mg every 20-30 min as needed (max 20-30 mg); Oral: start 10 mg four times daily, titrate to 25-100 mg four times daily',
        adultDoseAr: 'وريدي/عضلي: 5-10 مج كل 20-30 دقيقة عند الحاجة (حد أقصى 20-30 مج)؛ فموي: البدء بـ 10 مج أربع مرات يومياً، يُعدل إلى 25-100 مج أربع مرات يومياً',
        maxDose: '300 mg/day (oral)',
        route: 'PO/IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed; monitor for accumulation',
      crclBelow10: 'Reduce dose or extend interval to every 8 hours; monitor closely',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution; reduce dose in significant hepatic impairment',
    contraindications: [
      'مرض القلب الروماتزمي المصيب للصمام التاجي',
      'الذئبة الحمامية الجهازية (نسبي)',
      'فرط الحساسية للهيدرالازين',
      'تمدد الأوعية الدموية الأبهري الانسلاخي'
    ],
    mechanismOfAction: 'Directly relaxes arteriolar smooth muscle, reducing peripheral vascular resistance with minimal effect on veins',
    mechanismOfActionAr: 'يرخي مباشرة العضلات الملساء الشريانية فيقلل المقاومة الوعائية المحيطية مع تأثير ضئيل على الأوردة',
    halfLife: '3-7 hours (varies by acetylator status)',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب',
      'علامات احتباس السوائل أو الوذمة',
      'الأعراض الشبيهة بالذئبة (ألم مفصلي، طفح) عند الاستخدام المزمن',
      'تعداد الدم الكامل عند الاستخدام طويل المدى'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة'
    ],
    pearls: [
      'يُستخدم تاريخياً وحتى اليوم كخط أول أو ثانٍ لعلاج أزمات ارتفاع الضغط في تسمم الحمل جنباً إلى جنب مع لابيتالول',
      'الجمع الروتيني مع حاصر بيتا ومدر بول (ثلاثي كلاسيكي) يوازن التسرع القلبي الانعكاسي واحتباس السوائل الناتجين عنه',
      'متلازمة الذئبة الدوائية خطر معروف مع الجرعات العالية المزمنة (أكثر من 200 مج/يوم) وعادة قابلة للعكس عند الإيقاف'
    ]
  },
  {
    id: 'methyldopa',
    genericName: 'Methyldopa',
    genericNameAr: 'ميثيل دوبا',
    brandNames: ['Aldomet', 'ألدوميت'],
    drugClass: 'Central Alpha-2 Adrenergic Agonist',
    drugClassAr: 'ناهض ألفا-2 أدريناليني مركزي',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'الأكثر توثيقاً عالمياً من حيث الأمان طويل المدى لعلاج ارتفاع ضغط الدم المزمن أثناء الحمل',
      'قد يسبب فقر دم انحلالي إيجابي كومبس واختبار كومبس مباشر إيجابي كاذب دون انحلال فعلي',
      'التأثير المهدئ شائع خاصة عند البدء - يقل عادة مع استمرار العلاج'
    ],
    indications: [
      {
        indication: 'Chronic hypertension in pregnancy / Essential hypertension',
        indicationAr: 'ارتفاع ضغط الدم المزمن في الحمل / ارتفاع ضغط الدم الأساسي',
        adultDose: 'Start 250 mg PO twice or three times daily, titrate to 500-2000 mg/day divided',
        adultDoseAr: 'البدء بـ 250 مج فموياً مرتين أو ثلاث مرات يومياً، يُعدل إلى 500-2000 مج/يوم مقسمة',
        maxDose: '3000 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Extend dosing interval; reduce dose by 25-50%',
      crclBelow10: 'Reduce dose by 50-75%; extend interval to every 12-24 hours',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'Avoid in active liver disease; discontinue if signs of hepatotoxicity develop',
    contraindications: [
      'أمراض الكبد النشطة (التهاب كبد حاد، تشمع نشط)',
      'تاريخ اضطراب كبدي مرتبط بالميثيل دوبا سابقاً',
      'فقر الدم الانحلالي النشط',
      'الاستخدام المتزامن مع مثبطات MAO'
    ],
    mechanismOfAction: 'Converted to alpha-methylnorepinephrine, which stimulates central alpha-2 receptors, reducing sympathetic outflow and peripheral vascular resistance',
    mechanismOfActionAr: 'يُحول إلى ألفا-ميثيل نورإبينفرين الذي ينبه مستقبلات ألفا-2 المركزية فيقلل التدفق الودي والمقاومة الوعائية المحيطية',
    halfLife: '1.7 hours (central effect lasts 12-24 hours)',
    monitoringParameters: [
      'ضغط الدم',
      'وظائف الكبد (خط الأساس وفي أول 6-12 أسبوع)',
      'تعداد الدم الكامل (علامات فقر دم انحلالي)',
      'المزاج والتأثير المهدئ خاصة عند البدء'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُفضل تناوله بانتظام مع أو بدون طعام'
    ],
    pearls: [
      'يُعتبر الخيار الأكثر أماناً وتوثيقاً تاريخياً لعلاج ارتفاع ضغط الدم المزمن طوال فترة الحمل بما في ذلك الثلث الأول',
      'اختبار كومبس المباشر الإيجابي شائع (10-20%) دون أن يعني بالضرورة فقر دم انحلالي فعلي سريرياً',
      'التأثير المهدئ وجفاف الفم من أكثر الآثار الجانبية شيوعاً خاصة في الأسابيع الأولى من العلاج'
    ]
  },
  {
    id: 'nifedipine',
    genericName: 'Nifedipine',
    genericNameAr: 'نيفيديبين',
    brandNames: ['Procardia', 'Adalat', 'أدالات'],
    drugClass: 'Dihydropyridine Calcium Channel Blocker',
    drugClassAr: 'حاصر قنوات الكالسيوم من فئة الديهيدروبيريدين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'الشكل سريع المفعول تحت اللسان ممنوع في أزمات ارتفاع الضغط - خطر انخفاض ضغط حاد ونقص تروية قلبية/دماغية',
      'الشكل ممتد المفعول (ER) يُستخدم بأمان لعلاج ارتفاع ضغط الدم المزمن في الحمل وكموسع رئوي في تسمم الحمل',
      'يُستخدم أيضاً كموقف للمخاض (tocolytic) خارج الاستطباب المعتمد'
    ],
    indications: [
      {
        indication: 'Hypertension (extended-release) / Chronic stable angina / Raynaud phenomenon / Preterm labor tocolysis (off-label)',
        indicationAr: 'ارتفاع ضغط الدم (ممتد المفعول) / الذبحة الصدرية المزمنة المستقرة / ظاهرة رينو / إيقاف المخاض المبكر (خارج الاستطباب)',
        adultDose: 'Extended-release: 30-90 mg PO once daily',
        adultDoseAr: 'ممتد المفعول: 30-90 مج فموياً مرة يومياً',
        maxDose: '120 mg/day (extended-release)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose in significant hepatic impairment; monitor closely due to reduced clearance',
    contraindications: [
      'فرط الحساسية للنيفيديبين',
      'تضيق الأبهر الشديد (حذر نسبي)',
      'الشكل سريع المفعول تحت اللسان يُمنع في أزمات ارتفاع الضغط الحادة'
    ],
    mechanismOfAction: 'Inhibits calcium ion influx into vascular smooth muscle, causing arterial vasodilation with minimal direct cardiac effect',
    mechanismOfActionAr: 'يثبط دخول أيونات الكالسيوم إلى العضلات الملساء الوعائية مسبباً توسعاً شريانياً مع تأثير مباشر ضئيل على القلب',
    halfLife: '2-5 hours (immediate-release); effective duration longer with extended-release',
    monitoringParameters: [
      'ضغط الدم',
      'الوذمة المحيطية',
      'معدل ضربات القلب (قد يسبب تسرعاً انعكاسياً)',
      'وظائف الكبد عند الاستخدام المزمن'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'عصير الجريب فروت يرفع مستواه الدموي بشكل ملحوظ عبر تثبيط CYP3A4 - يُمنع',
      'الشكل ممتد المفعول لا يُكسر أو يُمضغ'
    ],
    pearls: [
      'استخدام الشكل سريع المفعول تحت اللسان لعلاج أزمات ارتفاع الضغط أصبح ممارسة مهجورة تماماً بسبب خطر الانخفاض الحاد وغير المتحكم به في الضغط',
      'بديل فعال وآمن نسبياً للابيتالول أو الميثيل دوبا في علاج ارتفاع ضغط الدم المزمن أثناء الحمل',
      'يُستخدم خارج الاستطباب المعتمد كدواء موقف للمخاض المبكر بفعالية مماثلة للتوكوليتيكس التقليدية'
    ]
  },
  {
    id: 'ticagrelor',
    genericName: 'Ticagrelor',
    genericNameAr: 'تيكاجريلور',
    brandNames: ['Brilinta', 'برلينتا'],
    drugClass: 'P2Y12 Platelet Inhibitor',
    drugClassAr: 'مثبط مستقبلات الصفائح P2Y12',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'يحتاج جرعة أسبرين صيانة منخفضة فقط (75-100 مج/يوم) - الجرعات الأعلى تقلل فعاليته',
      'ضيق التنفس أثر جانبي شائع (حوالي 14%) وعادة خفيف وعابر، ليس بالضرورة علامة تحسسية أو قلبية',
      'تثبيط الصفائح عكسي (خلافاً لكلوبيدوجريل وبراسوجريل) - يستعيد وظيفة الصفائح أسرع بعد الإيقاف'
    ],
    indications: [
      {
        indication: 'Acute coronary syndrome / Secondary prevention of cardiovascular events post-MI',
        indicationAr: 'المتلازمة التاجية الحادة / الوقاية الثانوية من الأحداث القلبية الوعائية بعد احتشاء عضلة القلب',
        adultDose: '180 mg PO loading dose, then 90 mg twice daily (with aspirin 75-100 mg/day)',
        adultDoseAr: '180 مج فموياً جرعة تحميل، ثم 90 مج مرتين يومياً (مع أسبرين 75-100 مج/يوم)',
        maxDose: '90 mg twice daily maintenance',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'Use with caution; limited data in severe renal impairment',
      hemodialysis: 'Not recommended; limited data in dialysis-dependent patients'
    },
    hepaticAdjustment: 'Avoid in severe hepatic impairment; use with caution in moderate impairment',
    contraindications: [
      'نزيف نشط ذو أهمية سريرية',
      'تاريخ نزيف داخل الجمجمة',
      'القصور الكبدي الشديد',
      'الاستخدام المتزامن مع مثبطات قوية لـ CYP3A4 (كيتوكونازول، ريتونافير)'
    ],
    blackBoxWarning: 'Maintenance aspirin dose above 100 mg/day reduces ticagrelor effectiveness and should be avoided',
    blackBoxWarningAr: 'جرعة صيانة الأسبرين فوق 100 مج/يوم تقلل فعالية التيكاجريلور ويجب تجنبها',
    mechanismOfAction: 'Reversibly and directly inhibits the P2Y12 ADP receptor on platelets, preventing platelet activation and aggregation',
    mechanismOfActionAr: 'يثبط بشكل عكسي ومباشر مستقبل ADP من نوع P2Y12 على الصفائح، فيمنع تنشيط الصفائح وتجمعها',
    halfLife: '7 hours (12 hours for active metabolite)',
    monitoringParameters: [
      'علامات النزيف',
      'ضيق التنفس وشدته',
      'جرعة الأسبرين المصاحبة (يجب ألا تتجاوز 100 مج/يوم)',
      'وظائف الكبد',
      'انقطاعات بطينية (bradyarrhythmias) نادرة موثقة'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'عصير الجريب فروت قد يرفع مستواه الدموي عبر تثبيط CYP3A4 - يُفضل تجنبه'
    ],
    pearls: [
      'يحتاج جرعتين يومياً خلافاً لكلوبيدوجريل وبراسوجريل (مرة واحدة يومياً) - قد يؤثر على الالتزام',
      'ضيق التنفس العابر غير المرتبط بأمراض القلب أو الرئة أثر جانبي مميز يجب تمييزه عن تفاقم حقيقي للحالة القلبية',
      'التأثير العكسي على الصفائح يعني استعادة أسرع لوظيفة الصفائح عند الإيقاف مقارنة بكلوبيدوجريل، وهو أمر مهم قبل الجراحة'
    ]
  },
  {
    id: 'azathioprine',
    genericName: 'Azathioprine',
    genericNameAr: 'آزاثيوبرين',
    brandNames: ['Imuran', 'إيموران'],
    drugClass: 'Immunosuppressant (Purine Antagonist)',
    drugClassAr: 'مثبط مناعة (مضاد بيورين)',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'oncology'],
    keyHighlights: [
      'تفاعل خطير وقاتل محتمل مع الألوبيورينول - يتطلب تقليل جرعة الآزاثيوبرين بنسبة 65-75% عند الدمج',
      'فحص نشاط إنزيم TPMT (أو الجينوتايب) قبل البدء يحدد خطر تثبيط نخاع العظم الشديد في ضعاف الأيض',
      'تحذير صندوق أسود لزيادة خطر الأورام الخبيثة (خاصة اللمفوما وسرطان الجلد) مع الاستخدام المزمن'
    ],
    indications: [
      {
        indication: 'Rheumatoid arthritis / Renal transplant rejection prophylaxis / Inflammatory bowel disease (adjunct)',
        indicationAr: 'التهاب المفاصل الروماتويدي / الوقاية من رفض زراعة الكلى / مرض الأمعاء الالتهابي (مساعد)',
        adultDose: 'Rheumatoid arthritis: 1 mg/kg/day PO, may increase to 2.5 mg/kg/day; Transplant: 3-5 mg/kg/day initially, then taper to maintenance',
        adultDoseAr: 'التهاب المفاصل الروماتويدي: 1 مج/كجم/يوم فموياً، يمكن زيادتها إلى 2.5 مج/كجم/يوم؛ زراعة الأعضاء: 3-5 مج/كجم/يوم في البداية، ثم تخفيض لجرعة الصيانة',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 25%',
      crclBelow10: 'Reduce dose by 50%',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'Reduce dose in significant hepatic impairment; monitor liver function closely',
    contraindications: [
      'الحمل في مرضى التهاب المفاصل الروماتويدي (يُقيّم الخطر/الفائدة في زراعة الأعضاء)',
      'الاستخدام المتزامن مع الألوبيورينول دون تعديل جرعة كبير',
      'فرط الحساسية للآزاثيوبرين',
      'نقص نشاط TPMT الشديد (حذر بالغ أو تجنب)'
    ],
    blackBoxWarning: 'Chronic immunosuppression with azathioprine increases risk of malignancy, particularly lymphoma and skin cancer; mutagenic potential in both sexes',
    blackBoxWarningAr: 'تثبيط المناعة المزمن بالآزاثيوبرين يزيد خطر الأورام الخبيثة، خاصة اللمفوما وسرطان الجلد؛ احتمالية طفرية في كلا الجنسين',
    mechanismOfAction: 'Converted to 6-mercaptopurine and then to thioguanine nucleotides, which inhibit purine synthesis and DNA replication in rapidly dividing lymphocytes',
    mechanismOfActionAr: 'يُحول إلى 6-ميركابتوبورين ثم إلى نيوكليوتيدات الثيوجوانين التي تثبط تخليق البيورين وتضاعف الحمض النووي في الخلايا الليمفاوية سريعة الانقسام',
    halfLife: '3-5 hours (active metabolites longer)',
    monitoringParameters: [
      'تعداد الدم الكامل أسبوعياً عند البدء ثم شهرياً',
      'وظائف الكبد',
      'نشاط إنزيم TPMT قبل البدء',
      'علامات العدوى الانتهازية',
      'فحوصات الجلد الدورية للكشف المبكر عن الأورام'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة'
    ],
    pearls: [
      'يجب تقليل جرعة الآزاثيوبرين بنسبة 65-75% عند الدمج الضروري مع الألوبيورينول لتجنب تثبيط نخاع عظم قاتل',
      'فحص TPMT (أو NUDT15 في بعض الأعراق) قبل البدء يساعد على تحديد المرضى عاليي الخطورة لتثبيط نخاع العظم الشديد',
      'الاستخدام طويل المدى يتطلب فحوصات جلدية دورية ووعياً بزيادة خطر الأورام الخبيثة مع مرور السنين'
    ]
  },
  {
    id: 'tacrolimus',
    genericName: 'Tacrolimus',
    genericNameAr: 'تاكروليمس',
    brandNames: ['Prograf', 'بروجراف'],
    drugClass: 'Calcineurin Inhibitor (Immunosuppressant)',
    drugClassAr: 'مثبط الكالسينيورين (مثبط مناعة)',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'oncology'],
    keyHighlights: [
      'نطاق علاجي ضيق جداً يتطلب مراقبة مستوى دموي دقيقة ومستمرة طوال فترة العلاج',
      'سمية كلوية وعصبية جرعة-معتمدة - من أكثر أدوية زراعة الأعضاء تطلباً للمراقبة الدقيقة',
      'تفاعلات دوائية كثيرة عبر CYP3A4 - عصير الجريب فروت ومضادات الفطريات الآزولية ترفع مستواه بشكل خطير'
    ],
    indications: [
      {
        indication: 'Prophylaxis of organ transplant rejection (kidney, liver, heart)',
        indicationAr: 'الوقاية من رفض زراعة الأعضاء (الكلى، الكبد، القلب)',
        adultDose: 'Individualized based on transplant type and trough levels; typically start 0.1-0.2 mg/kg/day PO divided every 12 hours',
        adultDoseAr: 'فردي حسب نوع الزراعة والمستوى الدموي؛ عادة البدء بـ 0.1-0.2 مج/كجم/يوم فموياً مقسمة كل 12 ساعة',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed; dose per trough levels',
      crcl10to50: 'Dose per trough levels; monitor renal function closely (nephrotoxic)',
      crclBelow10: 'Dose per trough levels with extreme caution; high nephrotoxicity risk',
      hemodialysis: 'Not significantly dialyzed; dose per trough levels'
    },
    hepaticAdjustment: 'Reduce dose significantly in hepatic impairment; monitor levels closely due to reduced clearance',
    contraindications: [
      'فرط الحساسية للتاكروليمس',
      'الاستخدام المتزامن مع السيكلوسبورين (كلاهما مثبط كالسينيورين - خطر سمية مضاعفة)'
    ],
    blackBoxWarning: 'Increased susceptibility to infection and development of malignancy (particularly lymphoma and skin cancer) due to immunosuppression; should only be prescribed by physicians experienced in transplant management',
    blackBoxWarningAr: 'زيادة القابلية للعدوى وتطور الأورام الخبيثة (خاصة اللمفوما وسرطان الجلد) بسبب تثبيط المناعة؛ يجب أن يُوصف فقط من قبل أطباء ذوي خبرة في إدارة زراعة الأعضاء',
    mechanismOfAction: 'Binds FK-binding protein, inhibiting calcineurin and blocking T-lymphocyte activation and interleukin-2 production',
    mechanismOfActionAr: 'يرتبط ببروتين FK الرابط، فيثبط الكالسينيورين ويمنع تنشيط الخلايا الليمفاوية التائية وإنتاج الإنترلوكين-2',
    halfLife: '11-19 hours',
    monitoringParameters: [
      'مستوى التاكروليمس الدموي (trough) بانتظام',
      'وظائف الكلى (كرياتينين)',
      'ضغط الدم وسكر الدم',
      'البوتاسيوم والمغنيسيوم في الدم',
      'علامات العدوى الانتهازية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'عصير الجريب فروت يرفع مستواه الدموي بشكل خطير عبر تثبيط CYP3A4 - يُمنع تماماً',
      'الطعام الدسم يقلل امتصاصه - يُؤخذ بشكل ثابت بالنسبة للوجبات'
    ],
    pearls: [
      'يحل محل السيكلوسبورين في معظم بروتوكولات زراعة الأعضاء الحديثة بسبب فعالية أعلى نسبياً رغم ملف سمية مشابه',
      'التحويل بين الأشكال الفورية والممتدة المفعول أو بين الشركات المصنعة المختلفة يتطلب إعادة مراقبة دقيقة للمستوى الدموي',
      'سمية CNS (رعاش، صداع، نوبات نادرة) أكثر شيوعاً من السيكلوسبورين بينما السمية الكلوية متشابهة تقريباً'
    ]
  },
  {
    id: 'hydroxychloroquine',
    genericName: 'Hydroxychloroquine',
    genericNameAr: 'هيدروكسي كلوروكين',
    brandNames: ['Plaquenil', 'بلاكينيل'],
    drugClass: 'Antimalarial / DMARD',
    drugClassAr: 'مضاد ملاريا / دواء مضاد للروماتيزم معدل للمرض',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'infectious_diseases'],
    keyHighlights: [
      'اعتلال الشبكية السام قابل للعكس إذا اكتُشف مبكراً - يحتاج فحص عيون أساسي وسنوي بعد 5 سنوات من الاستخدام',
      'الجرعة القصوى الآمنة طويلة المدى تُحسب حسب وزن الجسم الفعلي (≤5 مج/كجم/يوم) لتقليل خطر السمية الشبكية',
      'من أكثر أدوية الذئبة الحمامية الجهازية استخداماً وأماناً نسبياً أثناء الحمل'
    ],
    indications: [
      {
        indication: 'Rheumatoid arthritis / Systemic lupus erythematosus / Malaria prophylaxis and treatment (chloroquine-sensitive)',
        indicationAr: 'التهاب المفاصل الروماتويدي / الذئبة الحمامية الجهازية / الوقاية والعلاج من الملاريا (الحساسة للكلوروكين)',
        adultDose: 'RA/Lupus: 200-400 mg/day PO divided once or twice daily (max 5 mg/kg/day actual body weight)',
        adultDoseAr: 'التهاب المفاصل/الذئبة: 200-400 مج/يوم فموياً مقسمة مرة أو مرتين يومياً (حد أقصى 5 مج/كجم/يوم وزن فعلي)',
        maxDose: '5 mg/kg/day (actual body weight) for chronic use',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Use with caution; consider dose reduction',
      crclBelow10: 'Reduce dose by 50%; use with caution',
      hemodialysis: 'Not significantly dialyzed; use with caution'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; monitor liver function',
    contraindications: [
      'اعتلال الشبكية الموجود مسبقاً',
      'فرط الحساسية للكلوروكين أو مشتقاته',
      'نقص إنزيم G6PD الشديد (حذر - خطر انحلال دم)'
    ],
    mechanismOfAction: 'Accumulates in lysosomes, interfering with antigen processing and Toll-like receptor signaling, reducing autoimmune inflammatory response',
    mechanismOfActionAr: 'يتراكم في الليزوزومات فيتداخل مع معالجة المستضدات وإشارات المستقبلات الشبيهة بـ Toll، مما يقلل الاستجابة الالتهابية المناعية الذاتية',
    halfLife: '40-50 days',
    monitoringParameters: [
      'فحص قاع العين وشبكية العين (أساسي ثم سنوي بعد 5 سنوات)',
      'تعداد الدم الكامل',
      'وظائف الكبد والكلى',
      'إنزيم G6PD قبل البدء في المرضى المعرضين للخطر',
      'أعراض ضعف العضلات (اعتلال عضلي نادر)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُفضل تناوله مع الطعام لتقليل الاضطراب الهضمي'
    ],
    pearls: [
      'من الأدوية القليلة المضادة للروماتيزم التي تُعتبر آمنة للاستمرار أثناء الحمل، خاصة في مريضات الذئبة',
      'بداية التأثير العلاجي الكامل بطيئة (قد تستغرق 3-6 أشهر) - يجب توعية المريض بعدم توقع نتائج فورية',
      'اعتلال الشبكية السام نادر بالجرعات الموصى بها حديثاً لكنه قد يكون غير قابل للعكس إذا تأخر اكتشافه - الفحص الدوري ضروري'
    ]
  },
  {
    id: 'nystatin',
    genericName: 'Nystatin',
    genericNameAr: 'نيستاتين',
    brandNames: ['Mycostatin', 'ميكوستاتين'],
    drugClass: 'Polyene Antifungal (Topical/Oral, Non-Absorbed)',
    drugClassAr: 'مضاد فطريات من فئة البوليين (موضعي/فموي، غير ممتص)',
    category: 'Rx',
    route: ['PO (Oral Suspension)', 'Topical', 'Vaginal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pediatrics', 'pharmacy', 'nursing'],
    keyHighlights: [
      'غير ممتص من الجهاز الهضمي - يعمل فقط موضعياً على الغشاء المخاطي الفموي أو المعوي، آمن جداً حتى لحديثي الولادة',
      'يُستخدم على نطاق واسع للوقاية والعلاج من داء المبيضات الفموي (القلاع) عند الرضع ومرضى المناعة الضعيفة',
      'يجب أن يبقى بتماس مع الآفة لأطول فترة ممكنة (يُحرك في الفم قبل البلع) لتحقيق أقصى فعالية'
    ],
    indications: [
      {
        indication: 'Oral candidiasis (thrush) / Cutaneous candidiasis / Vaginal candidiasis',
        indicationAr: 'داء المبيضات الفموي (القلاع) / داء المبيضات الجلدي / داء المبيضات المهبلي',
        adultDose: 'Oral suspension: 400,000-600,000 units (4-6 mL) swish and swallow four times daily',
        adultDoseAr: 'معلق فموي: 400,000-600,000 وحدة (4-6 مل) يُحرك في الفم ويُبلع أربع مرات يومياً',
        pediatricDose: 'Infants: 200,000 units (2 mL) four times daily (100,000 units/mL each side of mouth)',
        pediatricDoseAr: 'الرضع: 200,000 وحدة (2 مل) أربع مرات يومياً (100,000 وحدة/مل لكل جانب من الفم)',
        route: 'PO/Topical/Vaginal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed (not systemically absorbed)',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'No adjustment needed; not systemically absorbed'
    },
    hepaticAdjustment: 'No adjustment needed; not systemically absorbed',
    contraindications: [
      'فرط الحساسية للنيستاتين'
    ],
    mechanismOfAction: 'Binds to ergosterol in the fungal cell membrane, creating pores that increase membrane permeability and cause cell death',
    mechanismOfActionAr: 'يرتبط بالإرغوستيرول في غشاء الخلية الفطرية مكوناً مسامات تزيد نفاذية الغشاء وتسبب موت الخلية',
    halfLife: 'N/A (not systemically absorbed)',
    monitoringParameters: [
      'الاستجابة السريرية للآفات الفطرية (تحسن خلال 48-72 ساعة)',
      'استمرار الأعراض بعد 7 أيام (قد يستدعي تقييماً إضافياً)',
      'الالتزام بالجدول الزمني الصحيح للجرعات'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يُفضل عدم الأكل أو الشرب لمدة 30 دقيقة بعد الجرعة الفموية لإطالة وقت التماس مع الآفة'
    ],
    pearls: [
      'من أكثر مضادات الفطريات أماناً على الإطلاق بسبب غياب الامتصاص الجهازي - الخيار الأول للقلاع عند حديثي الولادة والرضع',
      'يجب الاستمرار بالعلاج لمدة 48-72 ساعة بعد زوال الأعراض لضمان القضاء الكامل على العدوى',
      'عقمة الحلمات أثناء الرضاعة قد تحتاج علاجاً متزامناً للأم والطفل لمنع إعادة العدوى المتبادلة'
    ]
  },
  {
    id: 'terbinafine',
    genericName: 'Terbinafine',
    genericNameAr: 'تيربينافين',
    brandNames: ['Lamisil', 'لاميزيل'],
    drugClass: 'Allylamine Antifungal',
    drugClassAr: 'مضاد فطريات من فئة الأليل أمين',
    category: 'Rx',
    route: ['PO', 'Topical'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'العلاج الفموي الأكثر فعالية لعدوى فطريات الأظافر (الفطار الظفري) - كورس طويل (6-12 أسبوع) مطلوب',
      'يحتاج فحص وظائف الكبد قبل البدء ودورياً - سمية كبدية نادرة لكن موثقة وقد تكون شديدة',
      'يتراكم في الأظافر والجلد لأسابيع بعد إيقاف العلاج الفموي مما يسمح بمدة علاج أقصر من المتوقع ظاهرياً'
    ],
    indications: [
      {
        indication: 'Onychomycosis (nail fungal infection) / Tinea corporis/cruris/pedis',
        indicationAr: 'الفطار الظفري (عدوى فطريات الأظافر) / السعفة الجسدية/الأربية/القدم',
        adultDose: 'Onychomycosis: 250 mg PO once daily for 6 weeks (fingernails) or 12 weeks (toenails); Topical: apply once or twice daily for 1-4 weeks',
        adultDoseAr: 'الفطار الظفري: 250 مج فموياً مرة يومياً لمدة 6 أسابيع (أظافر اليد) أو 12 أسبوع (أظافر القدم)؛ موضعي: يُطبق مرة أو مرتين يومياً لمدة 1-4 أسابيع',
        route: 'PO/Topical'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 50% (e.g., 125 mg every other day)',
      crclBelow10: 'Avoid use or reduce dose significantly; limited data',
      hemodialysis: 'Not significantly dialyzed; use with caution'
    },
    hepaticAdjustment: 'Avoid in chronic or active liver disease; discontinue if signs of hepatotoxicity develop',
    contraindications: [
      'أمراض الكبد المزمنة أو النشطة',
      'فرط الحساسية للتيربينافين',
      'القصور الكلوي الشديد (CrCl < 50 بدون تعديل جرعة)'
    ],
    mechanismOfAction: 'Inhibits fungal squalene epoxidase, blocking ergosterol synthesis and causing toxic accumulation of squalene within the fungal cell',
    mechanismOfActionAr: 'يثبط إنزيم سكوالين إيبوكسيديز الفطري، فيمنع تخليق الإرغوستيرول ويسبب تراكماً ساماً للسكوالين داخل الخلية الفطرية',
    halfLife: '36 hours (up to 200-400 hours in tissues)',
    monitoringParameters: [
      'وظائف الكبد (خط الأساس وبعد 4-6 أسابيع)',
      'تعداد الدم الكامل عند الاستخدام المطول',
      'علامات اضطراب التذوق (أثر جانبي معروف وقد يستمر بعد الإيقاف)',
      'الاستجابة السريرية (نمو الظفر الجديد السليم)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُؤخذ مع أو بدون طعام',
      'الكحول يزيد خطر السمية الكبدية - يُنصح بالحذر'
    ],
    pearls: [
      'أكثر فعالية من مضادات الفطريات الآزولية الفموية (مثل الإيتراكونازول) في علاج عدوى الأظافر طويلة المدى',
      'التحسن السريري الكامل قد يستغرق أشهراً بعد انتهاء العلاج بسبب الوقت اللازم لنمو الظفر السليم الجديد بالكامل',
      'اضطراب أو فقدان حاسة التذوق أثر جانبي غير شائع لكنه موثق وقد يستمر لفترة طويلة بعد إيقاف الدواء'
    ]
  },
  {
    id: 'ferrous_sulfate',
    genericName: 'Ferrous Sulfate',
    genericNameAr: 'كبريتات الحديدوز',
    brandNames: ['Feosol', 'فيوسول'],
    drugClass: 'Oral Iron Supplement',
    drugClassAr: 'مكمل حديد فموي',
    category: 'OTC',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'internal_medicine', 'nursing'],
    keyHighlights: [
      'يُسبب تلوناً أسود للبراز (طبيعي وغير ضار) يجب تمييزه عن النزيف الهضمي الحقيقي (براز أسود لامع رائحته كريهة)',
      'فيتامين C يحسن الامتصاص بشكل ملحوظ بينما الشاي والقهوة ومنتجات الألبان تقلله بشكل كبير',
      'الجرعة الزائدة في الأطفال خطيرة جداً وقد تكون قاتلة - من أكثر أسباب التسمم الدوائي العرضي عند الأطفال'
    ],
    indications: [
      {
        indication: 'Iron deficiency anemia / Iron deficiency prophylaxis (pregnancy)',
        indicationAr: 'فقر الدم بنقص الحديد / الوقاية من نقص الحديد (الحمل)',
        adultDose: '325 mg (65 mg elemental iron) PO once to three times daily',
        adultDoseAr: '325 مج (65 مج حديد أولي) فموياً مرة إلى ثلاث مرات يومياً',
        pediatricDose: '3-6 mg/kg/day elemental iron divided for treatment; 1-2 mg/kg/day for prophylaxis',
        pediatricDoseAr: '3-6 مج/كجم/يوم حديد أولي مقسمة للعلاج؛ 1-2 مج/كجم/يوم للوقاية',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; use with caution',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment needed; avoid in hemochromatosis or iron overload conditions',
    contraindications: [
      'داء ترسب الأصبغة الدموية (hemochromatosis) أو فرط حمل الحديد',
      'فقر الدم الانحلالي غير الناتج عن نقص الحديد',
      'القرحة الهضمية النشطة أو التهاب القولون التقرحي (حذر نسبي)'
    ],
    mechanismOfAction: 'Provides elemental iron for incorporation into hemoglobin, myoglobin, and various enzyme systems required for oxygen transport and cellular metabolism',
    mechanismOfActionAr: 'يوفر الحديد الأولي للاندماج في الهيموجلوبين والميوجلوبين وأنظمة إنزيمية متنوعة مطلوبة لنقل الأكسجين والاستقلاب الخلوي',
    halfLife: 'N/A (incorporated into body iron stores)',
    monitoringParameters: [
      'الهيموجلوبين والهيماتوكريت (تحسن متوقع خلال 2-4 أسابيع)',
      'فيريتين الدم ومخزون الحديد',
      'الأعراض الهضمية (إمساك، غثيان)',
      'لون البراز (تلون أسود طبيعي متوقع)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'فيتامين C (عصير البرتقال) يحسن الامتصاص بشكل ملحوظ',
      'الشاي والقهوة ومنتجات الألبان ومضادات الحموضة تقلل الامتصاص بشكل كبير - يفصل بساعتين',
      'يُفضل تناوله على معدة فارغة لأقصى امتصاص، لكن يمكن تناوله مع طعام خفيف لتقليل تهيج المعدة'
    ],
    pearls: [
      'يجب تخزينه بعيداً تماماً عن متناول الأطفال - الجرعة الزائدة من أقراص الحديد من أخطر حالات التسمم الدوائي العرضي في الأطفال',
      'الإمساك والغثيان آثار جانبية شائعة جداً تقلل الالتزام - قد يساعد تبديل الشكل الصيدلاني أو تقسيم الجرعة',
      'الاستجابة العلاجية (ارتفاع الهيموجلوبين) تُقيّم بعد 2-4 أسابيع من العلاج المنتظم قبل الحكم على الفشل العلاجي'
    ]
  },
  {
    id: 'folic_acid',
    genericName: 'Folic Acid (Vitamin B9)',
    genericNameAr: 'حمض الفوليك (فيتامين ب9)',
    brandNames: ['Folvite', 'فولفيت'],
    drugClass: 'Vitamin Supplement',
    drugClassAr: 'مكمل فيتامين',
    category: 'OTC',
    route: ['PO', 'IM', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'internal_medicine', 'pediatrics'],
    keyHighlights: [
      'المكمل الوقائي الأهم قبل وأثناء الحمل المبكر لمنع عيوب الأنبوب العصبي (السنسنة المشقوقة)',
      'قد يُخفي نقص فيتامين B12 بتصحيح فقر الدم الضخم الأرومات مع استمرار تدهور الأعراض العصبية - يجب استبعاد نقص B12 أولاً',
      'ضروري كمكمل مع الميثوتريكسات لتقليل الآثار الجانبية دون التأثير على الفعالية العلاجية'
    ],
    indications: [
      {
        indication: 'Folate deficiency / Pregnancy supplementation (neural tube defect prevention) / Methotrexate adjunct',
        indicationAr: 'نقص الفولات / مكمل الحمل (الوقاية من عيوب الأنبوب العصبي) / مكمل مع الميثوتريكسات',
        adultDose: 'Deficiency: 1 mg PO once daily; Pregnancy prophylaxis: 0.4-0.8 mg once daily (4 mg if high risk)',
        adultDoseAr: 'النقص: 1 مج فموياً مرة يومياً؛ الوقاية في الحمل: 0.4-0.8 مج مرة يومياً (4 مج إذا كانت الخطورة عالية)',
        pediatricDose: '0.1-0.4 mg PO once daily depending on age',
        pediatricDoseAr: '0.1-0.4 مج فموياً مرة يومياً حسب العمر',
        route: 'PO/IM/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Dialyzable; supplemental dose may be needed with regular dialysis'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'فرط الحساسية لحمض الفوليك',
      'لا يُستخدم كعلاج وحيد لفقر الدم الضخم الأرومات غير المشخص قبل استبعاد نقص فيتامين B12'
    ],
    mechanismOfAction: 'Converted to tetrahydrofolate, an essential cofactor for DNA synthesis, amino acid metabolism, and red blood cell formation',
    mechanismOfActionAr: 'يُحول إلى رباعي هيدروفولات، وهو عامل مساعد أساسي لتخليق الحمض النووي واستقلاب الأحماض الأمينية وتكوين خلايا الدم الحمراء',
    halfLife: 'N/A (stored in liver and tissues)',
    monitoringParameters: [
      'مستوى الفولات الدموي',
      'الهيموجلوبين والهيماتوكريت وحجم الكرية الوسطي (MCV)',
      'مستوى فيتامين B12 (يجب استبعاد نقصه قبل العلاج الأحادي بالفوليك)',
      'الالتزام قبل وأثناء الحمل المبكر'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية سريرية كبيرة'
    ],
    pearls: [
      'يُنصح بالبدء قبل الحمل بشهر على الأقل لأن الأنبوب العصبي يتكون في الأسابيع الأولى جداً من الحمل غالباً قبل معرفة المرأة بحملها',
      'إعطاء حمض الفوليك وحده دون تقييم B12 في فقر الدم الضخم الأرومات قد يصحح فقر الدم ظاهرياً بينما يستمر التلف العصبي الناتج عن نقص B12 في التفاقم',
      'جزء أساسي وروتيني من بروتوكول العلاج بالميثوتريكسات لتقليل السمية الهضمية والكبدية دون التأثير على الفعالية المضادة للالتهاب'
    ]
  },
  {
    id: 'trimethoprim_sulfamethoxazole',
    genericName: 'Trimethoprim-Sulfamethoxazole (TMP-SMX)',
    genericNameAr: 'تريميثوبريم-سلفاميثوكسازول',
    brandNames: ['Bactrim', 'Septrin', 'باكتريم'],
    drugClass: 'Sulfonamide/Folate Antagonist Combination',
    drugClassAr: 'مركب سلفوناميد ومضاد حمض الفوليك',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'يرفع مستوى الوارفارين والفينيتوين والسلفونيل يوريا بشكل كبير - من أخطر التفاعلات الدوائية الشائعة',
      'جرعات عالية تُستخدم للوقاية والعلاج من الالتهاب الرئوي بالمتكيسة الرئوية (PJP) في مرضى نقص المناعة',
      'يُمنع في الثلث الأخير من الحمل وحديثي الولادة - خطر اليرقان النووي (kernicterus)'
    ],
    indications: [
      {
        indication: 'Urinary tract infection / Pneumocystis jirovecii pneumonia (treatment and prophylaxis) / MRSA skin infections',
        indicationAr: 'عدوى المسالك البولية / الالتهاب الرئوي بالمتكيسة الرئوية (علاج ووقاية) / عدوى جلدية بالمكورات العنقودية المقاومة',
        adultDose: 'UTI: 1 DS tablet (160/800 mg) PO twice daily; PJP treatment: 15-20 mg/kg/day (TMP component) IV/PO divided every 6-8 hours',
        adultDoseAr: 'عدوى المسالك البولية: قرص واحد مضاعف التركيز (160/800 مج) فموياً مرتين يومياً؛ علاج PJP: 15-20 مج/كجم/يوم (مكون التريميثوبريم) وريدياً/فموياً مقسمة كل 6-8 ساعات',
        pediatricDose: '8-12 mg/kg/day (TMP component) divided every 12 hours (ages 2 months+)',
        pediatricDoseAr: '8-12 مج/كجم/يوم (مكون التريميثوبريم) مقسمة كل 12 ساعة (من عمر شهرين فأكبر)',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Reduce dose by 50%',
      crclBelow10: 'Avoid use if possible; if necessary, reduce dose by 50% and use with extreme caution',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'Avoid in severe hepatic impairment or liver damage',
    contraindications: [
      'الحمل في الثلث الأخير',
      'حديثو الولادة دون عمر شهرين',
      'نقص إنزيم G6PD الشديد (خطر انحلال دم)',
      'فقر الدم الضخم الأرومات الناتج عن نقص الفولات',
      'فرط الحساسية للسلفوناميدات',
      'القصور الكلوي أو الكبدي الشديد'
    ],
    blackBoxWarning: 'Sulfonamides have been associated with severe reactions including Stevens-Johnson syndrome, toxic epidermal necrolysis, fulminant hepatic necrosis, and blood dyscrasias',
    blackBoxWarningAr: 'ارتبطت السلفوناميدات بتفاعلات خطيرة شملت متلازمة ستيفنز جونسون وانحلال البشرة السمي ونخر الكبد الخاطف واضطرابات دموية',
    mechanismOfAction: 'Sequentially blocks two steps in bacterial folate synthesis: sulfamethoxazole inhibits dihydropteroate synthase, trimethoprim inhibits dihydrofolate reductase',
    mechanismOfActionAr: 'يحجب بشكل متتالي خطوتين في تخليق الفولات البكتيري: السلفاميثوكسازول يثبط ديهيدروبتيروات سينثيز، والتريميثوبريم يثبط ديهيدروفولات ريدكتيز',
    halfLife: '8-10 hours (trimethoprim), 10 hours (sulfamethoxazole)',
    monitoringParameters: [
      'وظائف الكلى والبوتاسيوم في الدم',
      'تعداد الدم الكامل عند الاستخدام المطول',
      'علامات الطفح الجلدي أو فرط الحساسية',
      'INR في المرضى على الوارفارين',
      'سكر الدم في مرضى السكري على السلفونيل يوريا'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُنصح بزيادة شرب السوائل لتقليل خطر تبلور السلفوناميد في الكلى',
      'الكحول قد يزيد الآثار الجانبية الهضمية'
    ],
    pearls: [
      'التفاعل مع الوارفارين من أخطر وأكثر التفاعلات الدوائية شيوعاً في الممارسة السريرية - يتطلب مراقبة INR عن كثب عند الدمج',
      'من أكثر الأسباب شيوعاً للطفح الجلدي الدوائي والتفاعلات الجلدية الخطيرة بين المضادات الحيوية',
      'يسبب أحياناً فرط بوتاسيوم الدم خاصة بالجرعات العالية أو في القصور الكلوي - يُراقب البوتاسيوم بانتظام'
    ]
  },
  {
    id: 'nitrofurantoin',
    genericName: 'Nitrofurantoin',
    genericNameAr: 'نيتروفورانتوين',
    brandNames: ['Macrobid', 'Macrodantin', 'ماكروبيد'],
    drugClass: 'Nitrofuran Antibiotic',
    drugClassAr: 'مضاد حيوي من فئة النيتروفوران',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'غير فعال إلا في عدوى المسالك البولية السفلية - يتركز في البول ولا يحقق مستوى علاجي في الدم أو الأنسجة',
      'يُمنع عند CrCl أقل من 30-60 مل/دقيقة (حسب المرجع) لعدم كفاية تركيزه في البول وزيادة السمية الجهازية',
      'آمن وفعال في الحمل باستثناء قرب الولادة (38-42 أسبوع) - خطر فقر دم انحلالي عند حديثي الولادة بنقص G6PD'
    ],
    indications: [
      {
        indication: 'Uncomplicated lower urinary tract infection (cystitis) / UTI prophylaxis',
        indicationAr: 'عدوى المسالك البولية السفلية غير المعقدة (التهاب المثانة) / الوقاية من عدوى المسالك البولية المتكررة',
        adultDose: 'Macrobid (SR): 100 mg PO twice daily for 5-7 days; Prophylaxis: 50-100 mg PO once daily at bedtime',
        adultDoseAr: 'ماكروبيد (ممتد المفعول): 100 مج فموياً مرتين يومياً لمدة 5-7 أيام؛ الوقاية: 50-100 مج فموياً مرة يومياً عند النوم',
        pediatricDose: '5-7 mg/kg/day divided every 6 hours (ages 1 month+)',
        pediatricDoseAr: '5-7 مج/كجم/يوم مقسمة كل 6 ساعات (من عمر شهر فأكبر)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Avoid use if CrCl less than 30-60 mL/min (per reference); insufficient urinary concentration and increased systemic toxicity risk',
      crclBelow10: 'Contraindicated; ineffective and increased toxicity risk',
      hemodialysis: 'Contraindicated; not effective and accumulates toxic metabolites'
    },
    hepaticAdjustment: 'Avoid in significant hepatic impairment; discontinue if signs of hepatotoxicity develop',
    contraindications: [
      'القصور الكلوي (CrCl أقل من 30-60 مل/دقيقة حسب المرجع)',
      'حديثو الولادة دون عمر شهر',
      'الحمل عند الولادة (38-42 أسبوعاً) بسبب خطر فقر دم انحلالي عند الوليد',
      'نقص إنزيم G6PD',
      'انقطاع البول'
    ],
    blackBoxWarning: 'Pulmonary reactions (acute, subacute, and chronic), hepatotoxicity, and peripheral neuropathy have occurred with prolonged therapy; use with caution especially in elderly patients',
    blackBoxWarningAr: 'تفاعلات رئوية (حادة وتحت حادة ومزمنة) وسمية كبدية واعتلال عصبي محيطي حدثت مع العلاج المطول؛ يُستخدم بحذر خاصة في المرضى المسنين',
    mechanismOfAction: 'Reduced by bacterial flavoproteins to reactive intermediates that damage bacterial DNA, ribosomal proteins, and other macromolecules',
    mechanismOfActionAr: 'يُختزل بواسطة الفلافوبروتينات البكتيرية إلى وسائط تفاعلية تتلف الحمض النووي البكتيري والبروتينات الريبوسومية وجزيئات كبيرة أخرى',
    halfLife: '20-60 minutes',
    monitoringParameters: [
      'وظائف الكلى قبل البدء وأثناء العلاج المطول',
      'وظائف الرئة والأعراض التنفسية خاصة مع الاستخدام الوقائي المزمن',
      'وظائف الكبد عند الاستخدام المطول',
      'علامات الاعتلال العصبي المحيطي'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله مع الطعام لتحسين الامتصاص وتقليل الاضطراب الهضمي',
      'يلون البول بلون بني داكن (طبيعي وغير ضار)'
    ],
    pearls: [
      'الاستخدام الوقائي المزمن (لأشهر أو سنوات) يحمل خطراً تراكمياً للتليف الرئوي والاعتلال العصبي المحيطي - يحتاج إعادة تقييم دورية',
      'لا يُستخدم أبداً لعلاج التهاب الحويضة والكلية أو أي عدوى مسالك بولية علوية لعدم وصوله لمستوى علاجي في أنسجة الكلى',
      'خيار ممتاز وآمن نسبياً لعلاج التهاب المثانة البسيط أثناء الحمل باستثناء الفترة القريبة من الولادة'
    ]
  },
  {
    id: 'ketamine',
    genericName: 'Ketamine',
    genericNameAr: 'كيتامين',
    brandNames: ['Ketalar', 'كيتالار'],
    drugClass: 'Dissociative Anesthetic/NMDA Receptor Antagonist',
    drugClassAr: 'مخدر تفارقي / مضاد مستقبلات NMDA',
    category: 'Controlled',
    route: ['IV', 'IM', 'Intranasal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'من المخدرات القليلة التي تحافظ على استقرار التنفس والدورة الدموية - مفيد جداً في المرضى غير المستقرين ديموغرافياً',
      'يُستخدم بجرعات تحت التخديرية كمسكن قوي بديل للأفيونات ولعلاج الاكتئاب المقاوم (إسكيتامين)',
      'تفاعلات الاستيقاظ (هلوسات، كوابيس) شائعة - البنزوديازيبينات المرافقة تقللها'
    ],
    indications: [
      {
        indication: 'Procedural sedation / Induction of anesthesia / Analgesia (sub-dissociative dose) / Status epilepticus (refractory, adjunct)',
        indicationAr: 'التخدير الإجرائي / بدء التخدير العام / التسكين (جرعة تحت التفارقية) / الحالة الصرعية المقاومة (مساعد)',
        adultDose: 'Procedural sedation: 1-2 mg/kg IV or 4-5 mg/kg IM; Analgesia: 0.1-0.3 mg/kg IV',
        adultDoseAr: 'التخدير الإجرائي: 1-2 مج/كجم وريدياً أو 4-5 مج/كجم عضلياً؛ التسكين: 0.1-0.3 مج/كجم وريدياً',
        pediatricDose: '1-2 mg/kg IV or 4-5 mg/kg IM for procedural sedation',
        pediatricDoseAr: '1-2 مج/كجم وريدياً أو 4-5 مج/كجم عضلياً للتخدير الإجرائي',
        route: 'IV/IM/Intranasal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed; titrate to effect',
      hemodialysis: 'Not significantly dialyzed; titrate to clinical effect'
    },
    hepaticAdjustment: 'Use with caution; reduce dose in significant hepatic impairment',
    contraindications: [
      'ارتفاع ضغط الدم الشديد غير المتحكم به',
      'تمدد الأوعية الدموية أو تاريخ سكتة دماغية حديثة (حذر نسبي)',
      'الذهان النشط غير المستقر (حذر)',
      'زيادة الضغط داخل الجمجمة الشديدة (حذر، أقل إطلاقاً مما كان يُعتقد سابقاً)'
    ],
    mechanismOfAction: 'Non-competitively antagonizes NMDA glutamate receptors, producing dissociative anesthesia, analgesia, and amnesia while preserving airway reflexes and hemodynamic stability',
    mechanismOfActionAr: 'يضاد بشكل غير تنافسي مستقبلات NMDA للجلوتامات، منتجاً تخديراً تفارقياً وتسكيناً وفقدان ذاكرة مع الحفاظ على منعكسات مجرى الهواء واستقرار الدورة الدموية',
    halfLife: '2.5-3 hours',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب (قد يزيدان)',
      'معدل التنفس وتشبع الأكسجين',
      'علامات الهلوسة أو تفاعلات الاستيقاظ غير السارة',
      'إفراز اللعاب الزائد (قد يحتاج مضاد كولين مساعد)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'لا توجد تفاعلات غذائية ذات أهمية (يُعطى حقناً في بيئة طبية مراقبة)'
    ],
    pearls: [
      'أصبح خياراً مفضلاً متزايداً في طوارئ الصدمة وإصابات متعددة بسبب الحفاظ على استقرار الدورة الدموية خلافاً لمعظم المخدرات الأخرى',
      'الجرعات المنخفضة جداً تحت التفارقية أصبحت أداة قيمة لتسكين الألم الحاد وتقليل استخدام الأفيونات',
      'إسكيتامين (الشكل النقي أحادي الإينانتيومر) معتمد الآن لعلاج الاكتئاب المقاوم للعلاج تحت إشراف طبي صارم'
    ]
  },
  {
    id: 'n_acetylcysteine',
    genericName: 'N-Acetylcysteine (NAC)',
    genericNameAr: 'ن-أسيتيل سيستئين',
    brandNames: ['Acetadote', 'Mucomyst', 'أسيتادوت'],
    drugClass: 'Antidote (Glutathione Precursor) / Mucolytic',
    drugClassAr: 'ترياق (سلائف الجلوتاثيون) / مذيب للبلغم',
    category: 'Rx',
    route: ['PO', 'IV', 'Inhalation'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'الترياق النوعي الوحيد الفعال للتسمم بالأسيتامينوفين - فعاليته القصوى عند الإعطاء خلال 8-10 ساعات من التناول',
      'مخطط Rumack-Matthew يحدد الحاجة للعلاج بناءً على مستوى الأسيتامينوفين الدموي والوقت منذ التناول',
      'التسريب الوريدي السريع للجرعة الأولى قد يسبب تفاعلاً تأقياني كاذب (احمرار، طفح، تشنج قصبي) - يتطلب تسريباً أبطأ عند حدوثه'
    ],
    indications: [
      {
        indication: 'Acetaminophen (paracetamol) overdose / Prevention of contrast-induced nephropathy (controversial) / Mucolytic (inhaled)',
        indicationAr: 'جرعة زائدة من الأسيتامينوفين (باراسيتامول) / الوقاية من اعتلال الكلى الناتج عن الصبغة (مثير للجدل) / مذيب للبلغم (استنشاق)',
        adultDose: 'IV protocol: 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours; Oral: 140 mg/kg loading then 70 mg/kg every 4 hours x17 doses',
        adultDoseAr: 'بروتوكول وريدي: 150 مج/كجم خلال ساعة، ثم 50 مج/كجم خلال 4 ساعات، ثم 100 مج/كجم خلال 16 ساعة؛ فموي: 140 مج/كجم جرعة تحميل ثم 70 مج/كجم كل 4 ساعات لـ17 جرعة',
        pediatricDose: 'Same weight-based protocol as adults, adjusted for pediatric weight',
        pediatricDoseAr: 'نفس البروتوكول حسب الوزن كالبالغين، معدل حسب وزن الطفل',
        route: 'PO/IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not significantly affected; continue standard protocol'
    },
    hepaticAdjustment: 'No adjustment needed; used specifically to treat hepatotoxicity',
    contraindications: [
      'لا يوجد مضاد استطباب حقيقي في علاج التسمم المهدد للحياة بالأسيتامينوفين',
      'حذر نسبي في تاريخ الربو الشديد (الشكل الاستنشاقي قد يسبب تشنجاً قصبياً)'
    ],
    mechanismOfAction: 'Replenishes hepatic glutathione stores, which conjugate and neutralize the toxic acetaminophen metabolite NAPQI, preventing hepatocellular damage',
    mechanismOfActionAr: 'يجدد مخزون الجلوتاثيون الكبدي الذي يقترن بالمستقلب السام NAPQI الناتج عن الأسيتامينوفين ويحيّده، فيمنع تلف الخلايا الكبدية',
    halfLife: '5.6 hours',
    monitoringParameters: [
      'مستوى الأسيتامينوفين الدموي (على مخطط Rumack-Matthew)',
      'وظائف الكبد (AST, ALT, INR) كل 12-24 ساعة',
      'علامات التفاعل التأقياني الكاذب أثناء التسريب الوريدي',
      'وظائف الكلى'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'الشكل الفموي له رائحة وطعم كبريتي كريه قوي - يُفضل تخفيفه بمشروب غازي أو عصير بارد لتحسين القبول'
    ],
    pearls: [
      'الفعالية الوقائية للكبد شبه كاملة عند البدء خلال 8 ساعات من التناول، وتتناقص بشكل كبير بعد ذلك لكن يبقى العلاج مفيداً حتى بعد 24 ساعة',
      'التفاعل التأقياني الكاذب أثناء جرعة التحميل الوريدية السريعة شائع نسبياً ويُدار بإبطاء معدل التسريب وليس بالضرورة إيقاف العلاج',
      'يُبدأ العلاج فوراً في حالات الاشتباه القوي بجرعة زائدة خطيرة دون انتظار نتيجة المستوى الدموي إذا كان التأخير سيتجاوز 8 ساعات من التناول'
    ]
  },
  {
    id: 'activated_charcoal',
    genericName: 'Activated Charcoal',
    genericNameAr: 'الفحم المنشط',
    brandNames: ['Actidose', 'أكتيدوز'],
    drugClass: 'Adsorbent (Gastrointestinal Decontamination)',
    drugClassAr: 'ماص (إزالة تلوث الجهاز الهضمي)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'الفعالية القصوى عند الإعطاء خلال ساعة واحدة من تناول السم - الفائدة تتناقص بشكل كبير بعد ذلك',
      'غير فعال ضد المعادن الثقيلة والكحوليات والحديد والليثيوم والأحماض/القلويات القوية',
      'يُمنع في حالة تدني مستوى الوعي دون حماية مجرى الهواء - خطر الاستنشاق الرئوي القاتل'
    ],
    indications: [
      {
        indication: 'Acute oral poisoning/overdose (gastrointestinal decontamination within 1 hour)',
        indicationAr: 'التسمم الفموي الحاد/الجرعة الزائدة (إزالة تلوث الجهاز الهضمي خلال ساعة)',
        adultDose: '25-100 g PO/NG single dose (1 g/kg); multi-dose protocol (25-50 g every 2-4 hours) for specific toxins',
        adultDoseAr: '25-100 جرام فموياً/أنبوب أنفي معدي جرعة واحدة (1 جم/كجم)؛ بروتوكول متعدد الجرعات (25-50 جم كل 2-4 ساعات) لسموم محددة',
        pediatricDose: '1 g/kg PO/NG (max 50 g) single dose',
        pediatricDoseAr: '1 جم/كجم فموياً/أنبوب أنفي معدي (حد أقصى 50 جم) جرعة واحدة',
        route: 'PO/NG'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'No adjustment needed',
      hemodialysis: 'Not applicable; not systemically absorbed'
    },
    hepaticAdjustment: 'No adjustment needed; not systemically absorbed',
    contraindications: [
      'انخفاض مستوى الوعي دون حماية مجرى الهواء (خطر استنشاق)',
      'انسداد معوي أو ثقب الجهاز الهضمي',
      'ابتلاع مواد أكالة (أحماض/قلويات قوية)',
      'ابتلاع هيدروكربونات مع خطر استنشاق عالٍ',
      'نزيف هضمي نشط أو جراحة هضمية حديثة'
    ],
    mechanismOfAction: 'Adsorbs toxins and drugs onto its large surface area within the gastrointestinal tract, preventing systemic absorption',
    mechanismOfActionAr: 'يمتص السموم والأدوية على سطحه الكبير المساحة داخل الجهاز الهضمي، فيمنع الامتصاص الجهازي',
    halfLife: 'N/A (not systemically absorbed)',
    monitoringParameters: [
      'مستوى الوعي ومجرى الهواء قبل وأثناء الإعطاء',
      'أصوات الأمعاء وحركتها (خطر الانسداد مع الجرعات المتكررة)',
      'علامات الاستنشاق الرئوي',
      'الاستجابة السريرية للتسمم'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يمتص أيضاً العديد من الأدوية الفموية الأخرى المعطاة بالتزامن - يفصل بساعتين عن أي دواء فموي ضروري آخر'
    ],
    pearls: [
      'حماية مجرى الهواء (أحياناً عبر التنبيب) ضرورية قبل الإعطاء في أي مريض ذي وعي متدنٍ أو غير قادر على حماية مجراه الهوائي',
      'غير فعال إطلاقاً ضد الكحولات (الإيثانول، الميثانول، الإيثيلين جليكول) والمعادن الثقيلة والحديد والليثيوم - "لا PHAILS" اختصار شائع للسموم غير المستجيبة',
      'الجرعات المتعددة (multi-dose activated charcoal) تُستخدم لزيادة إخراج بعض السموم ذات الدورة المعوية الكبدية مثل الكاربامازيبين والفينوباربيتال'
    ]
  },
  {
    id: 'naproxen',
    genericName: 'Naproxen',
    genericNameAr: 'نابروكسين',
    brandNames: ['Aleve', 'Naprosyn', 'نابروسين'],
    drugClass: 'Nonsteroidal Anti-Inflammatory Drug (NSAID)',
    drugClassAr: 'مضاد التهاب غير ستيرويدي',
    category: 'OTC',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'internal_medicine', 'cardiology'],
    keyHighlights: [
      'نصف عمر طويل نسبياً (12-17 ساعة) يسمح بجرعتين يومياً فقط خلافاً لمعظم NSAIDs الأخرى',
      'قد يكون أقل خطورة قلبية وعائية من بعض NSAIDs الانتقائية لـ COX-2 حسب بعض الدراسات، لكن الخطر يبقى موجوداً',
      'تحذير صندوق أسود مشترك لجميع NSAIDs لخطر القلب والأوعية والنزيف الهضمي'
    ],
    indications: [
      {
        indication: 'Osteoarthritis / Rheumatoid arthritis / Acute pain / Dysmenorrhea / Fever',
        indicationAr: 'الفصال العظمي / التهاب المفاصل الروماتويدي / الألم الحاد / عسر الطمث / الحمى',
        adultDose: '250-500 mg PO twice daily (OTC: 220 mg every 8-12 hours, max 660 mg/day)',
        adultDoseAr: '250-500 مج فموياً مرتين يومياً (بدون وصفة: 220 مج كل 8-12 ساعة، حد أقصى 660 مج/يوم)',
        pediatricDose: '5-7 mg/kg PO twice daily (ages 2+) for juvenile idiopathic arthritis',
        pediatricDoseAr: '5-7 مج/كجم فموياً مرتين يومياً (من عمر سنتين) لالتهاب المفاصل الروماتويدي اليفعي',
        maxDose: '1500 mg/day (prescription)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Use with caution; avoid if possible',
      crclBelow10: 'Avoid use; significant risk of worsening renal function',
      hemodialysis: 'Avoid use; not recommended in dialysis-dependent patients'
    },
    hepaticAdjustment: 'Use with caution; avoid in severe hepatic impairment',
    contraindications: [
      'تاريخ النزيف الهضمي أو القرحة النشطة المرتبطة بـ NSAIDs',
      'جراحة مجازة الشريان التاجي (فترة حول الجراحة)',
      'القصور الكلوي المتقدم',
      'فشل القلب الشديد',
      'الثلث الثالث من الحمل',
      'الربو المحرض بالأسبرين أو NSAIDs'
    ],
    blackBoxWarning: 'Increased risk of serious cardiovascular thrombotic events, myocardial infarction, and stroke; increased risk of serious gastrointestinal bleeding, ulceration, and perforation',
    blackBoxWarningAr: 'زيادة خطر الأحداث الخثارية القلبية الوعائية الخطيرة واحتشاء عضلة القلب والسكتة الدماغية؛ زيادة خطر النزيف الهضمي والتقرح والانثقاب الخطير',
    mechanismOfAction: 'Non-selectively inhibits cyclooxygenase (COX-1 and COX-2), reducing prostaglandin synthesis and inflammation',
    mechanismOfActionAr: 'يثبط بشكل غير انتقائي إنزيم الأكسدة الحلقية (COX-1 وCOX-2) فيقلل تخليق البروستاجلاندين والالتهاب',
    halfLife: '12-17 hours',
    monitoringParameters: [
      'وظائف الكلى',
      'علامات النزيف الهضمي',
      'ضغط الدم',
      'علامات احتباس السوائل أو تفاقم فشل القلب'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله مع الطعام أو الحليب لتقليل تهيج المعدة',
      'الكحول يزيد خطر النزيف الهضمي'
    ],
    pearls: [
      'الجرعتان اليوميتان فقط (بدلاً من 3-4 مرات مع معظم NSAIDs الأخرى) تجعله خياراً مريحاً للالتزام في الحالات المزمنة',
      'يُمنع بعد الأسبوع 30 من الحمل بسبب خطر الإغلاق المبكر للقناة الشريانية الجنينية',
      'يُستخدم بحذر بالجرعات الدنيا الفعالة ولأقصر مدة ممكنة بسبب المخاطر القلبية والهضمية المشتركة لجميع NSAIDs'
    ]
  },
  {
    id: 'celecoxib',
    genericName: 'Celecoxib',
    genericNameAr: 'سيليكوكسيب',
    brandNames: ['Celebrex', 'سيليبريكس'],
    drugClass: 'Selective COX-2 Inhibitor (NSAID)',
    drugClassAr: 'مثبط انتقائي لـ COX-2 (مضاد التهاب غير ستيرويدي)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pharmacy', 'internal_medicine', 'cardiology'],
    keyHighlights: [
      'خطر نزيف هضمي أقل من NSAIDs التقليدية بفضل الانتقائية لـ COX-2 لكن الخطر القلبي الوعائي موجود وربما أعلى',
      'يحتوي على مجموعة سلفوناميد - يُمنع في فرط الحساسية للسلفا',
      'بديل مفيد للمرضى ذوي الخطورة العالية للنزيف الهضمي لكن يحتاجون مسكناً مضاداً للالتهاب'
    ],
    indications: [
      {
        indication: 'Osteoarthritis / Rheumatoid arthritis / Acute pain / Ankylosing spondylitis',
        indicationAr: 'الفصال العظمي / التهاب المفاصل الروماتويدي / الألم الحاد / التهاب الفقار اللاصق',
        adultDose: '100-200 mg PO once or twice daily',
        adultDoseAr: '100-200 مج فموياً مرة أو مرتين يومياً',
        pediatricDose: '50-100 mg PO twice daily based on weight (ages 2+) for juvenile idiopathic arthritis',
        pediatricDoseAr: '50-100 مج فموياً مرتين يومياً حسب الوزن (من عمر سنتين) لالتهاب المفاصل الروماتويدي اليفعي',
        maxDose: '400 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'Use with caution; avoid if possible',
      crclBelow10: 'Avoid use; significant risk of worsening renal function',
      hemodialysis: 'Avoid use; not recommended'
    },
    hepaticAdjustment: 'Reduce dose by 50% in moderate hepatic impairment; avoid in severe impairment',
    contraindications: [
      'فرط الحساسية للسلفوناميدات',
      'تاريخ تفاعل حساسية مفرطة تجاه الأسبرين أو NSAIDs أخرى (ربو، شرى، تفاعل تأقي)',
      'جراحة مجازة الشريان التاجي (فترة حول الجراحة)',
      'فشل القلب الشديد',
      'الثلث الثالث من الحمل'
    ],
    blackBoxWarning: 'Increased risk of serious cardiovascular thrombotic events, myocardial infarction, and stroke; increased risk of serious gastrointestinal bleeding, ulceration, and perforation',
    blackBoxWarningAr: 'زيادة خطر الأحداث الخثارية القلبية الوعائية الخطيرة واحتشاء عضلة القلب والسكتة الدماغية؛ زيادة خطر النزيف الهضمي والتقرح والانثقاب الخطير',
    mechanismOfAction: 'Selectively inhibits cyclooxygenase-2 (COX-2), reducing inflammatory prostaglandin synthesis while sparing COX-1-mediated gastric protection',
    mechanismOfActionAr: 'يثبط انتقائياً إنزيم الأكسدة الحلقية-2 (COX-2) فيقلل تخليق البروستاجلاندين الالتهابي مع الحفاظ النسبي على الحماية المعدية الوسيطة بـ COX-1',
    halfLife: '11 hours',
    monitoringParameters: [
      'وظائف الكلى',
      'ضغط الدم',
      'علامات الأحداث القلبية الوعائية',
      'علامات النزيف الهضمي (أقل شيوعاً لكن ممكنة)',
      'وظائف الكبد'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام',
      'الكحول يزيد خطر النزيف الهضمي والسمية الكبدية'
    ],
    pearls: [
      'الخيار المفضل بين NSAIDs للمرضى ذوي الخطورة العالية للنزيف الهضمي الذين يحتاجون مسكناً مضاداً للالتهاب',
      'لا يؤثر على وظيفة الصفائح (خلافاً لـ NSAIDs غير الانتقائية) لذا لا يحتاج إيقافاً قبل الجراحة لهذا السبب تحديداً',
      'يجب تجنبه تماماً في المرضى ذوي الحساسية المعروفة للسلفا بسبب احتوائه على مجموعة سلفوناميد كيميائية'
    ]
  },
  {
    id: 'amoxicillin',
    genericName: 'Amoxicillin',
    genericNameAr: 'أموكسيسيلين',
    brandNames: ['Amoxil', 'أموكسيل'],
    drugClass: 'Aminopenicillin',
    drugClassAr: 'أمينوبنسلين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['pediatrics', 'infectious_diseases', 'pharmacy'],
    keyHighlights: [
      'من أكثر المضادات الحيوية وصفاً عند الأطفال بسبب الطعم المقبول والأمان العالي والفعالية ضد العقديات الشائعة',
      'طفح جلدي غير تحسسي شائع جداً عند الإصابة بعدوى فيروس إبشتاين بار (عدد وحيدات النوى) - يجب تمييزه عن حساسية حقيقية للبنسلين',
      'لا يغطي البكتيريا المنتجة للبيتالاكتاماز - يُستبدل بالأوجمنتين (مع كلافولانيك أسيد) عند الاشتباه بمقاومة'
    ],
    indications: [
      {
        indication: 'Acute otitis media / Streptococcal pharyngitis / Community-acquired pneumonia (non-severe) / Sinusitis',
        indicationAr: 'التهاب الأذن الوسطى الحاد / التهاب البلعوم العقدي / الالتهاب الرئوي المكتسب من المجتمع (غير شديد) / التهاب الجيوب الأنفية',
        adultDose: '500-875 mg PO every 8-12 hours',
        adultDoseAr: '500-875 مج فموياً كل 8-12 ساعة',
        pediatricDose: '80-90 mg/kg/day divided every 12 hours (high-dose for otitis media)',
        pediatricDoseAr: '80-90 مج/كجم/يوم مقسمة كل 12 ساعة (جرعة عالية لالتهاب الأذن الوسطى)',
        maxDose: '4000 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed (CrCl 10-30: extend interval to every 12 hours)',
      crclBelow10: 'Reduce dose and extend interval to every 24 hours',
      hemodialysis: 'Dialyzable; administer supplemental dose after dialysis session'
    },
    hepaticAdjustment: 'No specific adjustment needed',
    contraindications: [
      'فرط الحساسية للبنسلينات',
      'تاريخ تفاعل حساسية شديد تجاه أي بيتالاكتام'
    ],
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding to penicillin-binding proteins, causing cell lysis',
    mechanismOfActionAr: 'يثبط تخليق جدار الخلية البكتيرية عن طريق الارتباط ببروتينات ربط البنسلين مسبباً تحلل الخلية',
    halfLife: '1-1.5 hours',
    monitoringParameters: [
      'علامات الحساسية المفرطة',
      'الاستجابة السريرية للعدوى',
      'الطفح الجلدي (تمييز الحساسية الحقيقية عن الطفح المرتبط بعدوى EBV)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام'
    ],
    pearls: [
      'الطفح الجلدي الذي يظهر عند إعطائه لمريض مصاب بعدوى وحيدات النوى العدوائية (EBV) شائع جداً (تصل نسبته لأكثر من 90%) وليس بالضرورة حساسية حقيقية للبنسلين',
      'الجرعة العالية (80-90 مج/كجم/يوم) أصبحت المعيار لعلاج التهاب الأذن الوسطى لتغطية المكورات الرئوية ذات الحساسية المتوسطة للبنسلين',
      'من أكثر المضادات الحيوية أماناً خلال الحمل ولجميع الأعمار شاملة حديثي الولادة'
    ]
  },
  {
    id: 'bisoprolol',
    genericName: 'Bisoprolol',
    genericNameAr: 'بيسوبرولول',
    brandNames: ['Zebeta', 'Concor', 'كونكور'],
    drugClass: 'Beta-1 Selective Blocker',
    drugClassAr: 'حاصر بيتا-1 انتقائي',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'من حاصرات بيتا الثلاثة الموثقة بتحسين البقيا في فشل القلب مع انخفاض الكسر القذفي (مع ميتوبرولول سكسينات وكارفيديلول)',
      'انتقائية عالية جداً لبيتا-1 عند الجرعات المنخفضة إلى المتوسطة - أقل تأثيراً على القصبات الهوائية',
      'نصف عمر طويل (10-12 ساعة) يسمح بجرعة واحدة يومية ثابتة'
    ],
    indications: [
      {
        indication: 'Heart failure with reduced ejection fraction / Hypertension / Chronic stable angina',
        indicationAr: 'فشل القلب مع انخفاض الكسر القذفي / ارتفاع ضغط الدم / الذبحة الصدرية المزمنة المستقرة',
        adultDose: 'Heart failure: start 1.25 mg PO once daily, titrate slowly to target 10 mg once daily; Hypertension: 2.5-10 mg once daily',
        adultDoseAr: 'فشل القلب: البدء بـ 1.25 مج فموياً مرة يومياً، يُعدل تدريجياً ببطء للوصول لهدف 10 مج مرة يومياً؛ ارتفاع ضغط الدم: 2.5-10 مج مرة يومياً',
        maxDose: '20 mg/day (hypertension); 10 mg/day (heart failure)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed; start with lower dose',
      crclBelow10: 'Maximum 10 mg/day; start with lower dose and titrate slowly',
      hemodialysis: 'Not significantly dialyzed; dose per clinical response'
    },
    hepaticAdjustment: 'Maximum 10 mg/day in significant hepatic impairment',
    contraindications: [
      'بطء القلب الجيبي الشديد',
      'الحصار الأذيني البطيني من الدرجة الثانية أو الثالثة',
      'الصدمة القلبية',
      'فشل القلب الحاد غير المعاوض',
      'الربو الشديد غير المستقر (حذر نسبي)'
    ],
    mechanismOfAction: 'Selectively blocks beta-1 adrenergic receptors, reducing heart rate, myocardial contractility, and renin release',
    mechanismOfActionAr: 'يحجب انتقائياً مستقبلات بيتا-1 الأدرينالية فيقلل معدل ضربات القلب وانقباضية عضلة القلب وإفراز الرينين',
    halfLife: '10-12 hours',
    monitoringParameters: [
      'معدل ضربات القلب وضغط الدم',
      'علامات تفاقم فشل القلب عند بدء العلاج أو زيادة الجرعة',
      'سكر الدم في مرضى السكري (قد يخفي أعراض نقص السكر)',
      'وظائف الكلى والكبد لتعديل الجرعة'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام',
      'يُتجنب الكحول لزيادة خطر انخفاض الضغط'
    ],
    pearls: [
      'في فشل القلب، يُبدأ بجرعات منخفضة جداً (1.25 مج) ويُعدل تدريجياً على مدى أسابيع لتجنب تفاقم الأعراض الحاد',
      'التدريج البطيء والإيقاف التدريجي (وليس المفاجئ) ضروريان في كل من البدء والإيقاف لتجنب الارتداد أو تفاقم فشل القلب',
      'الانتقائية العالية لبيتا-1 تجعله خياراً أفضل نسبياً من حاصرات بيتا غير الانتقائية في مرضى الانسداد الرئوي المزمن الخفيف إلى المتوسط'
    ]
  },
  {
    id: 'fluoxetine',
    genericName: 'Fluoxetine',
    genericNameAr: 'فلوكستين',
    brandNames: ['Prozac', 'بروزاك'],
    drugClass: 'Selective Serotonin Reuptake Inhibitor (SSRI)',
    drugClassAr: 'مثبط انتقائي لإعادة امتصاص السيروتونين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'نصف عمر طويل جداً (4-6 أيام، مستقلب نشط حتى 16 يوماً) - أقل أعراض انسحاب عند نسيان جرعة أو الإيقاف',
      'مثبط قوي لـ CYP2D6 وCYP3A4 - تفاعلات دوائية كثيرة تستمر لأسابيع حتى بعد الإيقاف بسبب نصف العمر الطويل',
      'الخيار الوحيد المعتمد لعلاج الاكتئاب عند الأطفال (من عمر 8 سنوات)'
    ],
    indications: [
      {
        indication: 'Major depressive disorder / OCD / Bulimia nervosa / Panic disorder',
        indicationAr: 'الاكتئاب الجسيم / الوسواس القهري / الشره العصبي / اضطراب الهلع',
        adultDose: 'Start 20 mg PO once daily (morning), titrate to 20-80 mg/day',
        adultDoseAr: 'البدء بـ 20 مج فموياً مرة يومياً (صباحاً)، يُعدل إلى 20-80 مج/يوم',
        pediatricDose: '10-20 mg PO once daily for ages 8-17 (depression); may titrate based on response',
        pediatricDoseAr: '10-20 مج فموياً مرة يومياً للأعمار 8-17 (الاكتئاب)؛ يمكن التعديل حسب الاستجابة',
        maxDose: '80 mg/day',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed',
      crclBelow10: 'Use with caution; consider lower dose or less frequent dosing',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose or use lower frequency (e.g., every other day) in hepatic impairment due to prolonged half-life',
    contraindications: [
      'الاستخدام المتزامن أو خلال 14 يوماً من مثبطات MAO (يجب الانتظار 5 أسابيع بعد إيقاف الفلوكستين قبل بدء MAOI بسبب نصف العمر الطويل)',
      'الاستخدام المتزامن مع بيموزايد أو ثيوريدازين',
      'فرط الحساسية للفلوكستين'
    ],
    blackBoxWarning: 'Increased risk of suicidal thinking and behavior in children, adolescents, and young adults up to age 24, particularly during initial treatment and dose changes',
    blackBoxWarningAr: 'زيادة خطر الأفكار والسلوكيات الانتحارية لدى الأطفال والمراهقين والشباب حتى سن 24، خاصة في بداية العلاج وتغيير الجرعة',
    mechanismOfAction: 'Selectively inhibits presynaptic serotonin reuptake, increasing serotonergic neurotransmission',
    mechanismOfActionAr: 'يثبط انتقائياً إعادة امتصاص السيروتونين قبل المشبكي فيزيد النقل العصبي السيروتونيني',
    halfLife: '4-6 days (norfluoxetine active metabolite: 4-16 days)',
    monitoringParameters: [
      'المزاج والأفكار الانتحارية (خاصة في أول شهرين)',
      'علامات متلازمة السيروتونين',
      'الوزن (قد يسبب فقدان وزن خفيف خلافاً لبعض SSRIs الأخرى)',
      'التفاعلات الدوائية نظراً لتثبيطه القوي لإنزيمات الكبد'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام',
      'يُتجنب الكحول لزيادة التأثير المركزي'
    ],
    pearls: [
      'نصف العمر الطويل جداً يجعله الخيار المفضل للمرضى ذوي الالتزام الضعيف بالجرعات المنتظمة، لكنه يعني أيضاً استمرار التفاعلات الدوائية لأسابيع بعد الإيقاف',
      'يجب الانتظار 5 أسابيع على الأقل بعد إيقاف الفلوكستين قبل بدء أي مثبط MAO بسبب طول نصف عمره ومستقلبه النشط',
      'الخيار الأول المعتمد للاكتئاب عند الأطفال والمراهقين بفضل أكبر قاعدة بيانات أمان وفعالية في هذه الفئة العمرية'
    ]
  },
  {
    id: 'promethazine',
    genericName: 'Promethazine',
    genericNameAr: 'بروميثازين',
    brandNames: ['Phenergan', 'فينيرجان'],
    drugClass: 'Phenothiazine Antihistamine/Antiemetic',
    drugClassAr: 'مضاد هيستامين ومضاد قيء من فئة الفينوثيازين',
    category: 'Rx',
    route: ['PO', 'IV', 'IM', 'PR'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تحذير صندوق أسود للنخر النسيجي الشديد عند التسرب خارج الوعاء أو الحقن داخل الشريان عن طريق الخطأ - يُفضل الحقن العضلي العميق',
      'يُمنع تماماً في الأطفال دون عمر سنتين - خطر تثبيط تنفسي قاتل',
      'تأثير مهدئ قوي ومضاد كوليني - حذر في المسنين (قائمة Beers)'
    ],
    indications: [
      {
        indication: 'Nausea and vomiting / Motion sickness / Allergic reactions / Preoperative sedation',
        indicationAr: 'الغثيان والتقيؤ / دوار الحركة / التفاعلات التحسسية / التسكين قبل الجراحة',
        adultDose: '12.5-25 mg PO/IV/IM/PR every 4-6 hours as needed',
        adultDoseAr: '12.5-25 مج فموياً/وريدياً/عضلياً/شرجياً كل 4-6 ساعات عند الحاجة',
        pediatricDose: '0.25-0.5 mg/kg PO/PR every 4-6 hours (ages 2+ only)',
        pediatricDoseAr: '0.25-0.5 مج/كجم فموياً/شرجياً كل 4-6 ساعات (من عمر سنتين فأكبر فقط)',
        maxDose: '25 mg per IV dose (diluted and given slowly into a running IV line)',
        route: 'PO/IV/IM/PR'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment needed',
      crcl10to50: 'No adjustment needed; use with caution',
      crclBelow10: 'Use with caution; consider dose reduction',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution; avoid or reduce dose in significant hepatic impairment',
    contraindications: [
      'الأطفال دون عمر سنتين',
      'الغيبوبة أو تثبيط الجهاز العصبي المركزي الشديد',
      'فرط الحساسية للفينوثيازينات',
      'الحقن داخل الشريان أو تحت الجلد (يُمنع تماماً)'
    ],
    blackBoxWarning: 'Severe tissue injury including gangrene can result from inadvertent intra-arterial injection or extravasation; contraindicated in children under 2 years due to risk of fatal respiratory depression',
    blackBoxWarningAr: 'إصابة نسيجية شديدة شملت الغرغرينا قد تنتج عن الحقن داخل الشريان عن طريق الخطأ أو التسرب خارج الوعاء؛ ممنوع في الأطفال دون عمر سنتين لخطر التثبيط التنفسي القاتل',
    mechanismOfAction: 'Antagonizes histamine H1 receptors and dopamine D2 receptors in the chemoreceptor trigger zone; also has significant anticholinergic and alpha-adrenergic blocking effects',
    mechanismOfActionAr: 'يضاد مستقبلات الهيستامين H1 ومستقبلات الدوبامين D2 في منطقة المستقبلات الكيميائية المحفزة؛ كما له تأثيرات مضادة للكولين وحاصرة لألفا الأدرينالي ملحوظة',
    halfLife: '9-16 hours',
    monitoringParameters: [
      'مستوى الوعي ومعدل التنفس',
      'موقع الحقن الوريدي (علامات تسرب أو حقن داخل شرياني)',
      'علامات الأعراض خارج الهرمية',
      'ضغط الدم (خطر انخفاض ضغط انتصابي)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُمنع الكحول لزيادة التأثير المهدئ بشكل خطير'
    ],
    pearls: [
      'يُفضل الحقن العضلي العميق على الوريدي قدر الإمكان لتقليل خطر النخر النسيجي الشديد المرتبط بهذا الدواء تحديداً',
      'عند الإعطاء الوريدي الضروري، يجب التخفيف الجيد والحقن ببطء شديد في خط وريدي يعمل بتدفق جيد مع مراقبة علامات الألم أو الحرقان فوراً',
      'يُستخدم أحياناً كمساعد مع الأفيونات في تسكين الألم رغم عدم وجود دليل قوي على تحسين التسكين وزيادة خطر التثبيط التنفسي المضاعف'
    ]
  },
  {
    id: 'vasopressin',
    genericName: 'Vasopressin (Antidiuretic Hormone)',
    genericNameAr: 'فازوبريسين (الهرمون المضاد لإدرار البول)',
    brandNames: ['Pitressin', 'Vasostrict', 'فازوستريكت'],
    drugClass: 'Antidiuretic Hormone / Vasopressor (V1/V2 Receptor Agonist)',
    drugClassAr: 'هرمون مضاد لإدرار البول / رافع لضغط الدم',
    category: 'Rx',
    route: ['IV infusion'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology'],
    keyHighlights: [
      'Catecholamine-sparing second-line vasopressor in septic shock',
      'No direct inotropic or chronotropic effect — minimal arrhythmogenicity',
      'Also used for vasodilatory shock refractory to norepinephrine and for diabetes insipidus'
    ],
    indications: [
      {
        indication: 'Septic shock (adjunct to norepinephrine)',
        indicationAr: 'الصدمة الإنتانية (مساعد للنورإبينفرين)',
        adultDose: '0.01–0.04 units/min fixed-dose continuous IV infusion',
        adultDoseAr: '0.01-0.04 وحدة/دقيقة تسريب وريدي مستمر بجرعة ثابتة',
        pediatricDose: 'Not routinely established; specialist use only',
        pediatricDoseAr: 'غير مستقر بشكل روتيني؛ للاستخدام المتخصص فقط',
        maxDose: '0.04 units/min (higher doses increase ischemic risk without added benefit)',
        duration: 'Continuous infusion, titrate off before norepinephrine',
        route: 'IV infusion'
      },
      {
        indication: 'GI hemorrhage (variceal bleeding) — historical/adjunct use',
        indicationAr: 'نزيف الجهاز الهضمي (دوالي المريء) - استخدام تاريخي/مساعد',
        adultDose: '0.2–0.4 units/min IV infusion, titrate to response',
        adultDoseAr: '0.2-0.4 وحدة/دقيقة تسريب وريدي، يُعدّل حسب الاستجابة',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '0.9 units/min',
        duration: 'Until bleeding controlled, then taper',
        route: 'IV infusion'
      },
      {
        indication: 'Central diabetes insipidus',
        indicationAr: 'البوال التفهي المركزي',
        adultDose: '5–10 units IM/SC 2–4 times daily as aqueous vasopressin',
        adultDoseAr: '5-10 وحدة عضلي/تحت الجلد 2-4 مرات يوميًا',
        pediatricDose: 'Specialist-guided weight-based dosing',
        pediatricDoseAr: 'جرعة حسب الوزن بإشراف متخصص',
        maxDose: 'Individualized',
        duration: 'Chronic — desmopressin generally preferred',
        route: 'IM/SC'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required; monitor fluid status',
      crclBelow10: 'Use with caution; monitor for fluid overload and hyponatremia',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment; use with caution in severe hepatic disease due to risk of fluid retention',
    contraindications: [
      'Known hypersensitivity to vasopressin',
      'Chronic nephritis with nitrogen retention (relative)',
      'Caution in coronary artery disease — can cause coronary vasoconstriction'
    ],
    mechanismOfAction: 'Activates V1 receptors on vascular smooth muscle causing vasoconstriction, and V2 receptors in renal collecting ducts causing water reabsorption; unlike catecholamines does not act on adrenergic receptors',
    mechanismOfActionAr: 'ينشط مستقبلات V1 في العضلات الملساء الوعائية مسببًا تضيق الأوعية، ومستقبلات V2 في الكلى مسببًا إعادة امتصاص الماء؛ لا يعمل على المستقبلات الأدرينالية',
    halfLife: '10–35 minutes',
    monitoringParameters: [
      'Blood pressure and perfusion (continuous)',
      'Serum sodium (hyponatremia risk)',
      'Signs of peripheral/mesenteric/digital ischemia',
      'Urine output',
      'Cardiac rhythm in coronary disease'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Fixed low-dose infusion (0.03 units/min) is typical — it is NOT titrated like catecholamines',
      'Added to norepinephrine in septic shock to reduce catecholamine dose and may reduce atrial fibrillation incidence',
      'Monitor extremities and digits closely — can cause severe peripheral ischemia at higher doses',
      'Desmopressin (DDAVP) is preferred for chronic diabetes insipidus due to V2 selectivity and longer duration'
    ]
  },
  {
    id: 'atropine',
    genericName: 'Atropine',
    genericNameAr: 'أتروبين',
    brandNames: ['Atropen', 'أتروبين'],
    drugClass: 'Anticholinergic (Muscarinic Antagonist)',
    drugClassAr: 'مضاد كوليني (مضاد للمستقبلات المسكارينية)',
    category: 'Rx',
    route: ['IV', 'IM', 'ophthalmic'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology'],
    keyHighlights: [
      'First-line for symptomatic bradycardia and organophosphate/nerve agent poisoning',
      'Blocks vagal effects on the heart via muscarinic receptor antagonism',
      'ACLS bradycardia dose differs dramatically from toxicology (poisoning) dosing'
    ],
    indications: [
      {
        indication: 'Symptomatic bradycardia (ACLS)',
        indicationAr: 'بطء القلب العرضي (دعم القلب المتقدم)',
        adultDose: '1 mg IV push every 3–5 minutes, max 3 mg total',
        adultDoseAr: '1 ملجم دفعة وريدية كل 3-5 دقائق، بحد أقصى 3 ملجم',
        pediatricDose: '0.02 mg/kg IV (min 0.1 mg, max single dose 0.5 mg child / 1 mg adolescent)',
        pediatricDoseAr: '0.02 ملجم/كجم وريدي (أدنى جرعة 0.1 ملجم)',
        maxDose: '3 mg total (adult)',
        duration: 'Single/repeated boluses as needed',
        route: 'IV'
      },
      {
        indication: 'Organophosphate/nerve agent poisoning',
        indicationAr: 'التسمم بالفوسفات العضوي/غازات الأعصاب',
        adultDose: '2–5 mg IV/IM every 5–10 minutes until secretions clear (may require 10s of mg)',
        adultDoseAr: '2-5 ملجم وريدي/عضلي كل 5-10 دقائق حتى تتحسن الإفرازات (قد تحتاج عشرات الملجم)',
        pediatricDose: '0.05 mg/kg IV/IM, repeat every 5–10 min as needed',
        pediatricDoseAr: '0.05 ملجم/كجم وريدي/عضلي، تكرر كل 5-10 دقائق',
        maxDose: 'Titrate to drying of secretions — no fixed ceiling in severe poisoning',
        duration: 'Until muscarinic toxicity resolves, pair with pralidoxime',
        route: 'IV/IM'
      },
      {
        indication: 'Preoperative antisialagogue / bradyarrhythmia prevention',
        indicationAr: 'مضاد للسيلان قبل الجراحة / منع بطء القلب',
        adultDose: '0.4–0.6 mg IM/IV preoperatively',
        adultDoseAr: '0.4-0.6 ملجم عضلي/وريدي قبل الجراحة',
        pediatricDose: '0.01–0.02 mg/kg IV/IM (min 0.1 mg)',
        pediatricDoseAr: '0.01-0.02 ملجم/كجم وريدي/عضلي',
        maxDose: '0.6 mg single preop dose',
        duration: 'Single preoperative dose',
        route: 'IV/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'Use with caution; prolonged effect possible',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Narrow-angle glaucoma',
      'Tachycardia from thyrotoxicosis or cardiac causes unrelated to bradycardia',
      'Obstructive uropathy / paralytic ileus',
      'Myasthenia gravis (relative — antagonizes cholinergic therapy)'
    ],
    mechanismOfAction: 'Competitively blocks acetylcholine at muscarinic receptors, reducing vagal tone on the SA/AV node and inhibiting exocrine secretions',
    mechanismOfActionAr: 'يحجب الأسيتيل كولين تنافسيًا على المستقبلات المسكارينية، مما يقلل التأثير المبهمي على القلب ويثبط الإفرازات الغدية',
    halfLife: '2–3 hours',
    monitoringParameters: [
      'Heart rate and rhythm (ECG)',
      'Pupil size / secretions in poisoning management',
      'Mental status (anticholinergic toxicity)',
      'Urinary retention'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'In ACLS, doses below 0.5 mg can paradoxically worsen bradycardia via central vagal stimulation',
      'Ineffective for high-grade (Mobitz II/third-degree) AV block below the AV node — go straight to pacing',
      'In nerve agent/organophosphate poisoning, give alongside pralidoxime and benzodiazepines; doses needed can be massive and are titrated to drying of secretions, not heart rate',
      'Classic anticholinergic toxidrome: "hot as a hare, blind as a bat, dry as a bone, red as a beet, mad as a hatter"'
    ]
  },
  {
    id: 'rocuronium',
    genericName: 'Rocuronium',
    genericNameAr: 'روكورونيوم',
    brandNames: ['Zemuron', 'زيمورون'],
    drugClass: 'Non-Depolarizing Neuromuscular Blocker (Aminosteroid)',
    drugClassAr: 'مرخي عضلي غير مزيل للاستقطاب',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency'],
    keyHighlights: [
      'Fastest-onset non-depolarizing NMB — used for rapid sequence intubation when succinylcholine is contraindicated',
      'Reversed by sugammadex (direct binding) or neostigmine (acetylcholinesterase inhibitor)',
      'Patient must be sedated — rocuronium provides NO analgesia or sedation'
    ],
    indications: [
      {
        indication: 'Rapid sequence intubation',
        indicationAr: 'التنبيب السريع المتسلسل',
        adultDose: '1–1.2 mg/kg IV push for RSI (0.6 mg/kg for routine intubation)',
        adultDoseAr: '1-1.2 ملجم/كجم دفعة وريدية للتنبيب السريع (0.6 ملجم/كجم للتنبيب الروتيني)',
        pediatricDose: '0.6–1.2 mg/kg IV, similar weight-based dosing',
        pediatricDoseAr: '0.6-1.2 ملجم/كجم وريدي',
        maxDose: 'Weight-based; no fixed max',
        duration: 'Onset 45–60 sec, duration 30–60 min',
        route: 'IV'
      },
      {
        indication: 'Ongoing neuromuscular blockade in mechanically ventilated patients',
        indicationAr: 'استمرار الحصار العصبي العضلي في المرضى على التنفس الصناعي',
        adultDose: 'Maintenance infusion 10–12 mcg/kg/min, titrate to train-of-four',
        adultDoseAr: 'تسريب صيانة 10-12 ميكروجرام/كجم/دقيقة، يُعدّل حسب مراقبة التحريض الرباعي',
        pediatricDose: 'Specialist/ICU-guided weight-based infusion',
        pediatricDoseAr: 'تسريب حسب الوزن بإشراف العناية المركزة',
        maxDose: 'Titrate to clinical effect and train-of-four monitoring',
        duration: 'Continuous infusion with periodic holidays for neuro assessment',
        route: 'IV infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required; monitor duration of effect',
      crclBelow10: 'Minimal renal clearance (mainly hepatobiliary) — generally safe but monitor for prolonged effect',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Prolonged duration of action in hepatic impairment — reduce dose and monitor train-of-four closely',
    contraindications: [
      'Known hypersensitivity to rocuronium or bromide',
      'Inability to secure airway or provide mechanical ventilation',
      'Use without adequate sedation/analgesia'
    ],
    blackBoxWarning: 'Must only be administered by personnel trained in airway management and mechanical ventilation; causes complete paralysis including respiratory muscles',
    blackBoxWarningAr: 'يجب أن يُعطى فقط من قبل أطقم مدربة على إدارة مجرى الهواء والتنفس الصناعي؛ يسبب شلل تام يشمل عضلات التنفس',
    mechanismOfAction: 'Competitively blocks acetylcholine at nicotinic receptors on the postsynaptic motor end plate, preventing depolarization and muscle contraction',
    mechanismOfActionAr: 'يحجب الأسيتيل كولين تنافسيًا على المستقبلات النيكوتينية في الصفيحة الحركية، مما يمنع الاستقطاب وتقلص العضلات',
    halfLife: '1–2 hours',
    monitoringParameters: [
      'Train-of-four neuromuscular monitoring',
      'Adequate sedation/analgesia (must be co-administered)',
      'Ventilator parameters',
      'Hepatic and renal function'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'NEVER give without ensuring adequate sedation first — awareness under paralysis is a devastating complication',
      'Onset is dose-dependent: 1.2 mg/kg achieves intubating conditions almost as fast as succinylcholine (~45–60 sec)',
      'Sugammadex can reverse even deep rocuronium blockade within minutes — critical for "can\'t intubate, can\'t ventilate" rescue',
      'Preferred over succinylcholine in hyperkalemia, malignant hyperthermia history, and neuromuscular disease'
    ]
  },
  {
    id: 'phytonadione',
    genericName: 'Phytonadione (Vitamin K1)',
    genericNameAr: 'فيتامين ك1 (فيتونادايون)',
    brandNames: ['Mephyton', 'Vitamin K', 'فيتامين ك'],
    drugClass: 'Fat-Soluble Vitamin / Coagulation Factor Synthesis Cofactor',
    drugClassAr: 'فيتامين قابل للذوبان في الدهون / عامل تخثر',
    category: 'Rx',
    route: ['PO', 'IV', 'SC'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology', 'internal_medicine'],
    keyHighlights: [
      'Specific reversal agent for warfarin-induced coagulopathy',
      'IV route carries small anaphylactoid reaction risk — give slowly, diluted',
      'Onset of INR correction: 6–12 hours (PO) vs faster but still delayed with IV — not for immediate bleeding (use with FFP/PCC)'
    ],
    indications: [
      {
        indication: 'Warfarin reversal — major bleeding or INR very elevated',
        indicationAr: 'إبطال تأثير الوارفارين - نزيف كبير أو INR مرتفع جدًا',
        adultDose: '10 mg slow IV infusion (with 4-factor PCC for major bleeding)',
        adultDoseAr: '10 ملجم تسريب وريدي بطيء (مع مركز عامل التخثر الرباعي في النزيف الكبير)',
        pediatricDose: '0.5–2 mg (infants) to 5–10 mg (adolescents) IV/PO based on severity',
        pediatricDoseAr: '0.5-2 ملجم (رضع) إلى 5-10 ملجم (مراهقون) وريدي/فموي',
        maxDose: '10 mg per dose; may repeat every 12 hours',
        duration: 'Repeat per INR response',
        route: 'IV'
      },
      {
        indication: 'Warfarin reversal — elevated INR without bleeding',
        indicationAr: 'إبطال الوارفارين - INR مرتفع بدون نزيف',
        adultDose: '1–2.5 mg PO (INR 4.5–10) or hold dose and monitor',
        adultDoseAr: '1-2.5 ملجم فموي (INR من 4.5 إلى 10) أو إيقاف الجرعة والمراقبة',
        pediatricDose: 'Specialist-guided, weight-based',
        pediatricDoseAr: 'بإشراف متخصص حسب الوزن',
        maxDose: '5 mg PO for very high INR without bleeding',
        duration: 'Single dose, recheck INR in 24 hours',
        route: 'PO'
      },
      {
        indication: 'Hemorrhagic disease of the newborn (prophylaxis)',
        indicationAr: 'المرض النزفي عند الوليد (وقاية)',
        adultDose: 'Not applicable',
        adultDoseAr: 'غير قابل للتطبيق',
        pediatricDose: '0.5–1 mg IM single dose within 1 hour of birth',
        pediatricDoseAr: '0.5-1 ملجم عضلي جرعة واحدة خلال ساعة من الولادة',
        maxDose: '1 mg',
        duration: 'Single dose at birth',
        route: 'IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduced efficacy in severe hepatic synthetic dysfunction since clotting factors cannot be synthesized regardless of vitamin K availability',
    contraindications: [
      'Known hypersensitivity to phytonadione or its vehicle',
      'IV route in patients with severe allergic reaction history to the formulation (use SC/PO instead)'
    ],
    mechanismOfAction: 'Essential cofactor for hepatic gamma-glutamyl carboxylase, enabling activation of clotting factors II, VII, IX, and X; directly counteracts warfarin\'s inhibition of vitamin K epoxide reductase',
    mechanismOfActionAr: 'عامل مساعد أساسي لإنزيم الكربوكسيلاز الكبدي، يُنشّط عوامل التخثر II وVII وIX وX؛ يعاكس تثبيط الوارفارين لإنزيم إعادة تدوير فيتامين ك',
    halfLife: '1.5–3 hours (effect on INR delayed 6–12+ hours)',
    monitoringParameters: [
      'INR/PT (serially)',
      'Signs of anaphylactoid reaction during IV infusion (rare but serious)',
      'Bleeding signs/hemoglobin'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Safe',
    foodInteractions: [
      'Dietary vitamin K (leafy greens) does not interact with supplemental dosing but affects baseline warfarin requirements'
    ],
    pearls: [
      'For life-threatening bleeding, vitamin K ALONE is too slow — must combine with 4-factor prothrombin complex concentrate (PCC) or FFP for immediate factor replacement',
      'IV must be given slowly (over at least 20–30 minutes) diluted in compatible fluid to minimize anaphylactoid reaction risk',
      'Oral route has similar efficacy to IV for non-urgent reversal with a better safety profile',
      'Does not reverse direct oral anticoagulants (DOACs) — only effective for vitamin K antagonists like warfarin'
    ]
  },
  {
    id: 'protamine',
    genericName: 'Protamine Sulfate',
    genericNameAr: 'كبريتات البروتامين',
    brandNames: ['Protamine', 'بروتامين'],
    drugClass: 'Heparin Antagonist (Basic Protein)',
    drugClassAr: 'مضاد للهيبارين',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology'],
    keyHighlights: [
      'Specific antidote for unfractionated heparin overdose/reversal',
      'Only partially reverses low molecular weight heparin (enoxaparin) — roughly 60%',
      'Rapid IV push can cause severe hypotension and anaphylaxis — give slowly'
    ],
    indications: [
      {
        indication: 'Unfractionated heparin reversal',
        indicationAr: 'إبطال الهيبارين غير المجزأ',
        adultDose: '1 mg protamine per 100 units heparin received in last 2–3 hours, slow IV over 10 min',
        adultDoseAr: '1 ملجم بروتامين لكل 100 وحدة هيبارين تم إعطاؤها خلال آخر 2-3 ساعات، وريدي بطيء خلال 10 دقائق',
        pediatricDose: 'Same ratio (1 mg per 100 units), weight-based total dose',
        pediatricDoseAr: 'نفس النسبة (1 ملجم لكل 100 وحدة)، حسب الوزن',
        maxDose: '50 mg per single dose',
        duration: 'Single dose, may repeat based on aPTT/ACT',
        route: 'IV'
      },
      {
        indication: 'Enoxaparin (LMWH) partial reversal',
        indicationAr: 'إبطال جزئي للإينوكسابارين',
        adultDose: '1 mg protamine per 1 mg enoxaparin given in last 8 hours (max ~60% reversal)',
        adultDoseAr: '1 ملجم بروتامين لكل 1 ملجم إينوكسابارين تم إعطاؤه خلال آخر 8 ساعات (إبطال جزئي بحد أقصى 60%)',
        pediatricDose: 'Same ratio, weight-based',
        pediatricDoseAr: 'نفس النسبة حسب الوزن',
        maxDose: '50 mg per dose',
        duration: 'Single dose',
        route: 'IV'
      },
      {
        indication: 'Post-cardiopulmonary bypass heparin reversal',
        indicationAr: 'إبطال الهيبارين بعد جراحة القلب المفتوح',
        adultDose: 'Dose calculated from total intraoperative heparin dose, typically 1–1.5 mg per 100 units',
        adultDoseAr: 'الجرعة تُحسب من إجمالي جرعة الهيبارين أثناء العملية، عادة 1-1.5 ملجم لكل 100 وحدة',
        pediatricDose: 'Weight and bypass-protocol based, cardiac anesthesia team guided',
        pediatricDoseAr: 'حسب الوزن وبروتوكول المجازة بإشراف فريق تخدير القلب',
        maxDose: 'Per institutional protocol',
        duration: 'Single dose at end of bypass',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to protamine',
      'Use with caution in fish allergy (derived from fish sperm)',
      'Prior protamine exposure or NPH insulin use (higher anaphylaxis risk, use caution)'
    ],
    blackBoxWarning: 'Can cause severe hypotension, bradycardia, and anaphylactoid/anaphylactic reactions, especially with rapid administration; risk is higher in fish allergy, vasectomy, or prior protamine/NPH insulin exposure',
    blackBoxWarningAr: 'قد يسبب انخفاض ضغط حاد وبطء قلب وتفاعلات تحسسية شديدة، خاصة مع الإعطاء السريع؛ الخطر أعلى في حساسية السمك أو قطع القناة الدافقة أو التعرض السابق للبروتامين أو أنسولين NPH',
    mechanismOfAction: 'Strongly basic (cationic) protein that binds to acidic (anionic) heparin, forming an inactive stable salt complex that neutralizes anticoagulant activity',
    mechanismOfActionAr: 'بروتين قاعدي قوي يرتبط بالهيبارين الحمضي مكونًا معقدًا مستقرًا غير فعال يُحيّد التأثير المضاد للتخثر',
    halfLife: '~7 minutes',
    monitoringParameters: [
      'aPTT or ACT (activated clotting time)',
      'Blood pressure and heart rate during/after administration',
      'Signs of anaphylaxis/anaphylactoid reaction',
      'Pulmonary artery pressure in cardiac surgery (risk of pulmonary vasoconstriction)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'Patients with fish allergy have increased risk of hypersensitivity reaction (protamine is derived from fish sperm)'
    ],
    pearls: [
      'Overdosing protamine can itself cause an anticoagulant/bleeding effect — always calculate dose from actual heparin received, not empirically',
      'Patients on NPH insulin, with prior vasectomy, or fish allergy have higher anaphylaxis risk — consider premedication or slower infusion',
      'Give slowly over at least 10 minutes — rapid push is a major cause of severe hypotension',
      'Only partially reverses LMWH anti-Xa activity; andexanet alfa is the specific reversal for factor Xa inhibitors, not protamine'
    ]
  },
  {
    id: 'tranexamic_acid',
    genericName: 'Tranexamic Acid',
    genericNameAr: 'حمض الترانيكساميك',
    brandNames: ['Cyklokapron', 'TXA', 'سايكلوكابرون'],
    drugClass: 'Antifibrinolytic (Lysine Analog)',
    drugClassAr: 'مضاد لانحلال الفيبرين',
    category: 'Rx',
    route: ['IV', 'PO', 'topical'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine'],
    keyHighlights: [
      'Reduces mortality in trauma hemorrhage when given within 3 hours of injury (CRASH-2 trial)',
      'First-line for postpartum hemorrhage and heavy menstrual bleeding',
      'Avoid in active thromboembolic disease and in hematuria from upper urinary tract (risk of clot retention/obstruction)'
    ],
    indications: [
      {
        indication: 'Major trauma hemorrhage',
        indicationAr: 'نزيف الصدمات الكبير',
        adultDose: '1 g IV over 10 min, then 1 g IV over 8 hours, started within 3 hours of injury',
        adultDoseAr: '1 جرام وريدي خلال 10 دقائق، ثم 1 جرام وريدي خلال 8 ساعات، يُبدأ خلال 3 ساعات من الإصابة',
        pediatricDose: '15 mg/kg (max 1 g) IV bolus, then 2 mg/kg/hr infusion',
        pediatricDoseAr: '15 ملجم/كجم (بحد أقصى 1 جرام) دفعة وريدية، ثم تسريب 2 ملجم/كجم/ساعة',
        maxDose: '2 g total in first 24 hours (trauma protocol)',
        duration: '8–24 hours depending on protocol',
        route: 'IV'
      },
      {
        indication: 'Postpartum hemorrhage',
        indicationAr: 'نزيف ما بعد الولادة',
        adultDose: '1 g IV over 10 min, repeat once after 30 min if bleeding continues',
        adultDoseAr: '1 جرام وريدي خلال 10 دقائق، تُكرر مرة بعد 30 دقيقة إذا استمر النزيف',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '2 g total',
        duration: 'Within 3 hours of delivery for maximal benefit',
        route: 'IV'
      },
      {
        indication: 'Heavy menstrual bleeding',
        indicationAr: 'النزيف الطمثي الغزير',
        adultDose: '1300 mg (or 1 g) PO three times daily during menses, max 5 days',
        adultDoseAr: '1300 ملجم (أو 1 جرام) فموي 3 مرات يوميًا أثناء الدورة، بحد أقصى 5 أيام',
        pediatricDose: 'Not routinely established',
        pediatricDoseAr: 'غير مستقر بشكل روتيني',
        maxDose: '4 g/day',
        duration: 'During menstrual flow only',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Reduce dose by 50%',
      crclBelow10: 'Reduce dose by 75%; use with caution',
      hemodialysis: 'Dose after dialysis; dialyzable to some degree'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Active thromboembolic disease (DVT, PE, stroke)',
      'Subarachnoid hemorrhage (relative — risk of cerebral ischemia)',
      'Acquired defective color vision (unable to monitor for ocular toxicity with long-term use)',
      'Known hypersensitivity'
    ],
    mechanismOfAction: 'Competitively inhibits plasminogen activation to plasmin by binding lysine-binding sites, preventing fibrin degradation and stabilizing clot formation',
    mechanismOfActionAr: 'يثبط تنافسيًا تنشيط البلازمينوجين إلى بلازمين عبر الارتباط بمواقع الليسين، مما يمنع تحلل الفيبرين ويثبت الجلطة',
    halfLife: '2–3 hours',
    monitoringParameters: [
      'Signs of ongoing bleeding/hemoglobin',
      'Signs of thromboembolism (DVT/PE)',
      'Renal function (dose adjustment)',
      'Visual symptoms with prolonged use'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Must be given within 3 hours of trauma/injury — benefit diminishes and may reverse (increased mortality) if given later',
      'Does not increase thromboembolic events in most major trials (CRASH-2, WOMAN) despite being an antifibrinolytic',
      'Cheap, stable at room temperature, and increasingly used in prehospital/military trauma care',
      'Avoid in hematuria of upper tract origin — can cause ureteral clot obstruction'
    ]
  },
  {
    id: 'diazepam',
    genericName: 'Diazepam',
    genericNameAr: 'ديازيبام',
    brandNames: ['Valium', 'فاليوم'],
    drugClass: 'Benzodiazepine (Long-Acting)',
    drugClassAr: 'بنزوديازيبين طويل المفعول',
    category: 'Controlled',
    route: ['PO', 'IV', 'IM', 'rectal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'internal_medicine', 'pediatrics'],
    keyHighlights: [
      'First-line benzodiazepine for status epilepticus and alcohol withdrawal protocols',
      'Long half-life with active metabolites leads to prolonged sedation, especially in elderly/hepatic impairment',
      'Rectal gel formulation used for pediatric seizure rescue therapy'
    ],
    indications: [
      {
        indication: 'Status epilepticus / acute seizure',
        indicationAr: 'الحالة الصرعية / النوبة الحادة',
        adultDose: '5–10 mg IV, repeat every 10–15 min as needed (max 30 mg)',
        adultDoseAr: '5-10 ملجم وريدي، تُكرر كل 10-15 دقيقة حسب الحاجة (بحد أقصى 30 ملجم)',
        pediatricDose: '0.2–0.5 mg/kg IV or 0.5 mg/kg rectal gel (max 20 mg)',
        pediatricDoseAr: '0.2-0.5 ملجم/كجم وريدي أو 0.5 ملجم/كجم هلام شرجي (بحد أقصى 20 ملجم)',
        maxDose: '30 mg in an 8-hour period (adult)',
        duration: 'Acute treatment, repeat as needed',
        route: 'IV/rectal'
      },
      {
        indication: 'Alcohol withdrawal (symptom-triggered or fixed-schedule)',
        indicationAr: 'انسحاب الكحول (موجه بالأعراض أو بجدول ثابت)',
        adultDose: '10–20 mg PO/IV every 1–4 hours per CIWA-Ar protocol',
        adultDoseAr: '10-20 ملجم فموي/وريدي كل 1-4 ساعات وفق بروتوكول تقييم الانسحاب',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: 'Per institutional withdrawal protocol, can require very high cumulative doses',
        duration: '3–7 days typically, tapering',
        route: 'PO/IV'
      },
      {
        indication: 'Muscle spasm / spasticity',
        indicationAr: 'تشنج العضلات / التشنج اللاإرادي',
        adultDose: '2–10 mg PO 3–4 times daily',
        adultDoseAr: '2-10 ملجم فموي 3-4 مرات يوميًا',
        pediatricDose: '0.12–0.8 mg/kg/day PO divided doses (per specific indication)',
        pediatricDoseAr: '0.12-0.8 ملجم/كجم/يوم فموي مقسمة',
        maxDose: '40 mg/day',
        duration: 'Short-term, taper after extended use',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'Use with caution — active metabolites may accumulate',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose substantially in hepatic impairment — markedly prolonged half-life due to active metabolites (desmethyldiazepam); consider lorazepam or oxazepam instead (no active hepatic metabolites)',
    contraindications: [
      'Narrow-angle glaucoma',
      'Severe respiratory insufficiency',
      'Sleep apnea syndrome',
      'Severe hepatic impairment',
      'Myasthenia gravis',
      'Known hypersensitivity to benzodiazepines'
    ],
    blackBoxWarning: 'Concomitant use with opioids may result in profound sedation, respiratory depression, coma, and death',
    blackBoxWarningAr: 'الاستخدام المصاحب مع الأفيونيات قد يؤدي إلى تخدير شديد وتثبيط تنفسي وغيبوبة ووفاة',
    mechanismOfAction: 'Enhances GABA-A receptor-mediated chloride influx by binding the benzodiazepine site, increasing frequency of channel opening and producing CNS depression',
    mechanismOfActionAr: 'يعزز تدفق الكلوريد عبر مستقبلات GABA-A بالارتباط بموقع البنزوديازيبين، مما يزيد تكرار فتح القناة ويُحدث تثبيطًا للجهاز العصبي المركزي',
    halfLife: '20–100 hours (parent drug); active metabolite desmethyldiazepam up to 200 hours',
    monitoringParameters: [
      'Level of sedation / respiratory status',
      'Seizure frequency/control',
      'CIWA-Ar score in withdrawal management',
      'Signs of accumulation in elderly/hepatic impairment (excessive sedation)'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'Avoid alcohol (additive CNS/respiratory depression)',
      'Grapefruit juice may increase diazepam levels via CYP3A4 inhibition'
    ],
    pearls: [
      'Long half-life with active metabolites means significant accumulation risk with repeated dosing, especially in elderly and hepatic impairment',
      'Rectal gel (Diastat) is a key pediatric/home rescue therapy for prolonged seizures outside the hospital',
      'Lorazepam is often preferred over diazepam for status epilepticus in current guidelines due to a more favorable CNS distribution profile with comparable efficacy',
      'Flumazenil can reverse benzodiazepine effect but risks precipitating seizures in chronic users — use cautiously'
    ]
  },
  {
    id: 'bupropion',
    genericName: 'Bupropion',
    genericNameAr: 'بوبروبيون',
    brandNames: ['Wellbutrin', 'Zyban', 'ويلبوترين'],
    drugClass: 'Atypical Antidepressant (NDRI — Norepinephrine-Dopamine Reuptake Inhibitor)',
    drugClassAr: 'مضاد اكتئاب غير نمطي (مثبط إعادة امتصاص النورإبينفرين والدوبامين)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Lacks sexual dysfunction and weight gain common with SSRIs — favored for depression with fatigue/low libido',
      'FDA-approved for smoking cessation (Zyban) in addition to depression and seasonal affective disorder',
      'Lowers seizure threshold — contraindicated in seizure disorders and eating disorders'
    ],
    indications: [
      {
        indication: 'Major depressive disorder',
        indicationAr: 'اضطراب الاكتئاب الشديد',
        adultDose: 'IR: 100 mg BID–TID; SR: 150 mg BID; XL: 150 mg once daily, titrate to 300–450 mg/day',
        adultDoseAr: 'سريع المفعول: 100 ملجم مرتين-3 مرات يوميًا؛ XL: 150 ملجم مرة يوميًا، يُزاد إلى 300-450 ملجم/يوم',
        pediatricDose: 'Not established for depression in children; limited adolescent data',
        pediatricDoseAr: 'غير مستقر للاكتئاب عند الأطفال؛ بيانات محدودة للمراهقين',
        maxDose: '450 mg/day (XL); 400 mg/day (SR); 450 mg/day IR divided',
        duration: 'Chronic, reassess at 4–6 weeks',
        route: 'PO'
      },
      {
        indication: 'Smoking cessation',
        indicationAr: 'الإقلاع عن التدخين',
        adultDose: '150 mg SR once daily for 3 days, then 150 mg BID, start 1–2 weeks before quit date',
        adultDoseAr: '150 ملجم SR مرة يوميًا لـ 3 أيام، ثم 150 ملجم مرتين يوميًا، يُبدأ 1-2 أسبوع قبل تاريخ الإقلاع',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '300 mg/day',
        duration: '7–12 weeks typical course',
        route: 'PO'
      },
      {
        indication: 'Seasonal affective disorder (prevention)',
        indicationAr: 'الاضطراب الوجداني الفصلي (وقاية)',
        adultDose: 'XL 150 mg once daily, started in autumn, titrate to 300 mg if needed',
        adultDoseAr: 'XL 150 ملجم مرة يوميًا، يُبدأ في الخريف، يُزاد إلى 300 ملجم حسب الحاجة',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '300 mg/day',
        duration: 'Through winter season, taper in early spring',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Consider reduced dose/frequency; metabolites accumulate',
      crclBelow10: 'Reduce dose and/or frequency significantly (e.g., 100 mg once daily or 150 mg every other day)',
      hemodialysis: 'Not well dialyzed; dose as per severe renal impairment, monitor closely'
    },
    hepaticAdjustment: 'Severe cirrhosis: maximum 100 mg every other day (IR) or 150 mg every other day (SR); avoid XL formulation in severe hepatic impairment',
    contraindications: [
      'Seizure disorder (current or past)',
      'Current or prior diagnosis of bulimia or anorexia nervosa',
      'Abrupt discontinuation of alcohol, benzodiazepines, or sedatives',
      'Use of MAO inhibitors within 14 days',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Increased risk of suicidal thinking and behavior in children, adolescents, and young adults; monitor closely for clinical worsening',
    blackBoxWarningAr: 'خطر متزايد للتفكير والسلوك الانتحاري عند الأطفال والمراهقين والشباب؛ يجب المراقبة الدقيقة لأي تدهور سريري',
    mechanismOfAction: 'Inhibits neuronal reuptake of norepinephrine and dopamine with minimal effect on serotonin; exact antidepressant mechanism not fully established',
    mechanismOfActionAr: 'يثبط إعادة امتصاص النورإبينفرين والدوبامين العصبي مع تأثير ضئيل على السيروتونين',
    halfLife: '21 hours (parent); active metabolites have longer half-lives',
    monitoringParameters: [
      'Mood and suicidality, especially early in treatment',
      'Blood pressure (can cause hypertension)',
      'Seizure history/risk factors',
      'Weight (typically neutral or mild loss, unlike SSRIs)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Avoid alcohol (lowers seizure threshold further)'
    ],
    pearls: [
      'A favored choice when sexual side effects or weight gain from SSRIs are problematic, or when fatigue/hypersomnia predominate',
      'Dose-dependent seizure risk — never exceed max daily dose and avoid in patients with seizure history or eating disorders',
      'Can be combined with SSRIs for augmentation in partial responders (watch for additive stimulant-like effects)',
      'Immediate-release formulation has highest seizure risk; XL (extended-release) once-daily dosing has the best tolerability and adherence'
    ]
  },
  {
    id: 'cisplatin',
    genericName: 'Cisplatin',
    genericNameAr: 'سيسبلاتين',
    brandNames: ['Platinol', 'بلاتينول'],
    drugClass: 'Platinum-Based Alkylating-Like Chemotherapy Agent',
    drugClassAr: 'عامل علاج كيميائي يحتوي على البلاتين',
    category: 'Rx',
    route: ['IV infusion'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['oncology'],
    keyHighlights: [
      'Highly emetogenic — mandates aggressive triple antiemetic prophylaxis (5-HT3 antagonist + NK1 antagonist + dexamethasone)',
      'Dose-limiting nephrotoxicity requires aggressive IV hydration before and after infusion',
      'Cumulative peripheral neuropathy and ototoxicity are irreversible dose-limiting toxicities'
    ],
    indications: [
      {
        indication: 'Testicular cancer (combination chemotherapy, e.g., BEP)',
        indicationAr: 'سرطان الخصية (علاج كيميائي مركب)',
        adultDose: '20 mg/m² IV daily for 5 days every 3 weeks, or per regimen protocol',
        adultDoseAr: '20 ملجم/م² وريدي يوميًا لـ 5 أيام كل 3 أسابيع، أو حسب بروتوكول البرنامج',
        pediatricDose: 'Protocol-specific, specialist oncology dosing only',
        pediatricDoseAr: 'حسب البروتوكول، بإشراف أخصائي أورام فقط',
        maxDose: 'Per cycle protocol; cumulative lifetime dose limited by nephro/neuro/ototoxicity',
        duration: 'Multiple cycles per oncology protocol',
        route: 'IV infusion'
      },
      {
        indication: 'Ovarian cancer / NSCLC / head and neck cancer / bladder cancer',
        indicationAr: 'سرطان المبيض / سرطان الرئة غير صغير الخلايا / سرطان الرأس والرقبة / سرطان المثانة',
        adultDose: '75–100 mg/m² IV every 3–4 weeks, often combined with other agents',
        adultDoseAr: '75-100 ملجم/م² وريدي كل 3-4 أسابيع، غالبًا مع عوامل أخرى',
        pediatricDose: 'Protocol-specific',
        pediatricDoseAr: 'حسب البروتوكول',
        maxDose: 'Per cycle protocol',
        duration: 'Multiple cycles, typically 4–6',
        route: 'IV infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'Standard dose with adequate pre/post hydration',
      crcl10to50: 'Reduce dose by 25–50%; consider carboplatin substitution',
      crclBelow10: 'Generally avoided — consider carboplatin as a less nephrotoxic alternative',
      hemodialysis: 'Avoid if possible; specialist oncology/nephrology co-management required'
    },
    hepaticAdjustment: 'No formal dose adjustment established; use with caution in severe hepatic impairment',
    contraindications: [
      'Pre-existing significant renal impairment (relative, requires dose reduction/alternative)',
      'Pre-existing significant hearing impairment (relative)',
      'Myelosuppression (active severe)',
      'Known hypersensitivity to platinum compounds'
    ],
    blackBoxWarning: 'Causes cumulative dose-dependent nephrotoxicity, ototoxicity, and peripheral neuropathy; severe nausea/vomiting; myelosuppression; anaphylactic-like reactions possible',
    blackBoxWarningAr: 'يسبب سمية كلوية وسمعية واعتلال عصبي محيطي تراكمي مرتبط بالجرعة؛ غثيان وقيء شديدين؛ تثبيط نقي العظام؛ تفاعلات تحسسية شديدة محتملة',
    mechanismOfAction: 'Forms intrastrand and interstrand DNA crosslinks, disrupting DNA replication and transcription, triggering apoptosis in rapidly dividing cells',
    mechanismOfActionAr: 'يشكل روابط متصالبة داخل وبين خيوط الحمض النووي، معطلاً النسخ والتضاعف، مما يحفز موت الخلايا المبرمج',
    halfLife: '58–73 hours (terminal, due to protein binding)',
    monitoringParameters: [
      'Renal function (creatinine, magnesium, electrolytes) before each cycle',
      'Audiometry for ototoxicity',
      'CBC with differential (myelosuppression)',
      'Peripheral neuropathy assessment',
      'Electrolytes — especially magnesium and potassium wasting'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'No significant food interactions; avoid nephrotoxic supplements/herbs'
    ],
    pearls: [
      'Vigorous IV hydration (normal saline) before and after infusion is essential to reduce nephrotoxicity — mannitol/furosemide may be added for forced diuresis',
      'Magnesium and potassium wasting is common due to renal tubular damage — supplement proactively',
      'Carboplatin is often substituted when renal function, neuropathy, or ototoxicity risk is a concern, with a different (myelosuppressive) toxicity profile',
      'Amifostine can be used as a nephroprotectant in select high-risk regimens'
    ]
  },
  {
    id: 'tamoxifen',
    genericName: 'Tamoxifen',
    genericNameAr: 'تاموكسيفين',
    brandNames: ['Nolvadex', 'نولفاديكس'],
    drugClass: 'Selective Estrogen Receptor Modulator (SERM)',
    drugClassAr: 'معدّل انتقائي لمستقبلات الإستروجين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['oncology'],
    keyHighlights: [
      'Standard adjuvant endocrine therapy for hormone receptor-positive breast cancer, used in both pre- and postmenopausal women',
      'Acts as estrogen antagonist in breast tissue but agonist in endometrium — increases endometrial cancer and VTE risk',
      'Requires functional CYP2D6 for conversion to active metabolite endoxifen — efficacy may be reduced with potent CYP2D6 inhibitors (e.g., paroxetine, fluoxetine)'
    ],
    indications: [
      {
        indication: 'Adjuvant therapy, hormone receptor-positive breast cancer',
        indicationAr: 'علاج مساعد لسرطان الثدي الإيجابي لمستقبلات الهرمون',
        adultDose: '20 mg PO once daily for 5–10 years',
        adultDoseAr: '20 ملجم فموي مرة يوميًا لمدة 5-10 سنوات',
        pediatricDose: 'Not applicable (adult oncology indication)',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '20 mg/day (standard; higher doses not more effective)',
        duration: '5–10 years per oncology guidance',
        route: 'PO'
      },
      {
        indication: 'Metastatic breast cancer',
        indicationAr: 'سرطان الثدي النقيلي',
        adultDose: '20–40 mg/day PO (40 mg given in divided doses)',
        adultDoseAr: '20-40 ملجم/يوم فموي (40 ملجم تُعطى بجرعات مقسمة)',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '40 mg/day',
        duration: 'Until disease progression or unacceptable toxicity',
        route: 'PO'
      },
      {
        indication: 'Breast cancer risk reduction (high-risk women)',
        indicationAr: 'تقليل خطر سرطان الثدي (النساء عاليات الخطورة)',
        adultDose: '20 mg PO once daily for 5 years',
        adultDoseAr: '20 ملجم فموي مرة يوميًا لمدة 5 سنوات',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '20 mg/day',
        duration: '5 years',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; limited data, use with caution',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; no formal dose adjustment established, monitor liver function',
    contraindications: [
      'Concurrent warfarin therapy requiring close monitoring (increased bleeding risk)',
      'History of DVT/PE (relative — risk reduction use contraindicated)',
      'Pregnancy',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Increases risk of endometrial cancer, uterine sarcoma, and venous thromboembolism (DVT/PE); for risk-reduction use, benefits must be weighed carefully against these serious risks',
    blackBoxWarningAr: 'يزيد خطر سرطان بطانة الرحم والساركوما الرحمية والانسداد الوريدي الخثاري؛ عند استخدامه لتقليل الخطر يجب موازنة الفوائد بعناية مقابل هذه المخاطر الجسيمة',
    mechanismOfAction: 'Competitively binds estrogen receptors; antagonist activity in breast tissue inhibits estrogen-driven tumor growth, while partial agonist activity in endometrium and bone has tissue-specific effects',
    mechanismOfActionAr: 'يرتبط تنافسيًا بمستقبلات الإستروجين؛ تأثير مضاد في نسيج الثدي يثبط نمو الورم المعتمد على الإستروجين، بينما له تأثير جزئي منشط في بطانة الرحم والعظام',
    halfLife: '5–7 days (parent); active metabolites up to 14 days',
    monitoringParameters: [
      'Annual gynecologic exam — abnormal vaginal bleeding warrants prompt endometrial evaluation',
      'Signs/symptoms of DVT/PE',
      'Visual symptoms (rare retinopathy/cataracts with long-term use)',
      'Liver function tests',
      'Bone density (beneficial effect in postmenopausal women)'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Avoid concurrent strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion) which reduce conversion to the active metabolite endoxifen and may reduce efficacy — prefer venlafaxine or escitalopram for hot flashes/depression if an antidepressant is needed',
      'Beneficial estrogen-agonist effect on bone density and lipids in postmenopausal women, unlike aromatase inhibitors',
      'Unexplained vaginal bleeding in a patient on tamoxifen must be promptly evaluated for endometrial pathology',
      'Can be used in premenopausal women (unlike aromatase inhibitors, which require ovarian suppression)'
    ]
  },
  {
    id: 'cyclophosphamide',
    genericName: 'Cyclophosphamide',
    genericNameAr: 'سيكلوفوسفاميد',
    brandNames: ['Cytoxan', 'سايتوكسان'],
    drugClass: 'Alkylating Agent (Nitrogen Mustard Derivative)',
    drugClassAr: 'عامل مؤلكل (من مشتقات خردل النيتروجين)',
    category: 'Rx',
    route: ['IV infusion', 'PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['oncology'],
    keyHighlights: [
      'Broad use spanning oncology (lymphoma, breast cancer, sarcomas) and rheumatology/nephrology (lupus nephritis, vasculitis)',
      'Hemorrhagic cystitis risk requires mesna co-administration and aggressive hydration at high doses',
      'Significant gonadotoxicity — fertility preservation counseling essential before treatment'
    ],
    indications: [
      {
        indication: 'Non-Hodgkin lymphoma (e.g., CHOP regimen)',
        indicationAr: 'ليمفوما غير هودجكين (مثل نظام CHOP)',
        adultDose: '750 mg/m² IV on day 1 of each 21-day cycle, combined with other agents',
        adultDoseAr: '750 ملجم/م² وريدي في اليوم 1 من كل دورة 21 يومًا، مع عوامل أخرى',
        pediatricDose: 'Protocol-specific, specialist oncology dosing only',
        pediatricDoseAr: 'حسب البروتوكول، بإشراف أخصائي أورام فقط',
        maxDose: 'Per cycle protocol',
        duration: 'Multiple cycles per protocol (typically 6–8)',
        route: 'IV infusion'
      },
      {
        indication: 'Lupus nephritis / severe vasculitis (immunosuppression)',
        indicationAr: 'التهاب الكلى الذئبي / التهاب الأوعية الشديد (تثبيط مناعي)',
        adultDose: '0.5–1 g/m² IV monthly (NIH protocol) or 500 mg IV every 2 weeks x 6 (Euro-Lupus)',
        adultDoseAr: '0.5-1 جرام/م² وريدي شهريًا أو 500 ملجم وريدي كل أسبوعين لـ6 جرعات',
        pediatricDose: 'Specialist rheumatology/nephrology weight-based protocol',
        pediatricDoseAr: 'بروتوكول حسب الوزن بإشراف أخصائي روماتيزم/كلى',
        maxDose: 'Per protocol; cumulative lifetime dose tracked for gonadal/bladder toxicity',
        duration: '3–6 months induction, then maintenance with alternative agent',
        route: 'IV infusion'
      },
      {
        indication: 'Breast cancer (adjuvant combination, e.g., AC/TC regimen)',
        indicationAr: 'سرطان الثدي (علاج مساعد مركب)',
        adultDose: '600 mg/m² IV every 2–3 weeks per regimen',
        adultDoseAr: '600 ملجم/م² وريدي كل 2-3 أسابيع حسب البرنامج',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: 'Per cycle protocol',
        duration: '4–6 cycles typical',
        route: 'IV infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Reduce dose by 25%',
      crclBelow10: 'Reduce dose by 50%; monitor closely',
      hemodialysis: 'Dose after dialysis; significantly dialyzed, supplemental dose may be needed'
    },
    hepaticAdjustment: 'Reduce dose in significant hepatic impairment (bilirubin >3 mg/dL) — reduced activation of prodrug and risk of accumulation of other metabolites',
    contraindications: [
      'Severe myelosuppression (active)',
      'Active urinary tract infection or bladder outlet obstruction (relative — worsens hemorrhagic cystitis risk)',
      'Pregnancy',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Causes myelosuppression, hemorrhagic cystitis, and secondary malignancy (bladder cancer, myelodysplasia/AML) risk; cardiotoxicity at high doses',
    blackBoxWarningAr: 'يسبب تثبيط نقي العظام والتهاب المثانة النزفي وخطر الإصابة بسرطان ثانوي (سرطان المثانة، متلازمة خلل التنسج النقوي/اللوكيميا)؛ سمية قلبية بالجرعات العالية',
    mechanismOfAction: 'Prodrug activated hepatically to phosphoramide mustard, which alkylates DNA causing crosslinks that block replication and transcription, triggering apoptosis in proliferating cells',
    mechanismOfActionAr: 'عقار سلفي يُنشّط كبديًا إلى فوسفوراميد الخردل الذي يُؤلكل الحمض النووي مكونًا روابط متصالبة تمنع التضاعف والنسخ وتحفز موت الخلايا',
    halfLife: '3–12 hours (parent); metabolites vary',
    monitoringParameters: [
      'CBC with differential (myelosuppression nadir ~10–14 days)',
      'Urinalysis for hematuria (hemorrhagic cystitis)',
      'Renal and hepatic function',
      'Signs of cardiotoxicity at high cumulative doses',
      'Fertility counseling and gonadal function'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Mesna is co-administered with higher IV doses specifically to bind the urotoxic metabolite acrolein and prevent hemorrhagic cystitis — along with vigorous hydration and frequent voiding',
      'Fertility preservation (sperm/oocyte banking) should be discussed before starting therapy given significant gonadotoxicity',
      'Dose reduction or interruption is standard practice for severe myelosuppression — nadir typically occurs 10–14 days post-dose',
      'Used at much lower doses in autoimmune disease (lupus nephritis, vasculitis) than in oncology, with different toxicity-benefit considerations'
    ]
  },
  {
    id: 'sevelamer',
    genericName: 'Sevelamer',
    genericNameAr: 'سيفيلامر',
    brandNames: ['Renagel', 'Renvela', 'رينفيلا'],
    drugClass: 'Non-Calcium Phosphate Binder',
    drugClassAr: 'رابط للفوسفات لا يحتوي على الكالسيوم',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Preferred phosphate binder when avoiding calcium load (vascular calcification risk) in CKD/dialysis patients',
      'Must be taken WITH meals — ineffective if taken on empty stomach since it binds dietary phosphate in the gut',
      'Also modestly lowers LDL cholesterol as a secondary benefit'
    ],
    indications: [
      {
        indication: 'Hyperphosphatemia in chronic kidney disease (dialysis-dependent)',
        indicationAr: 'ارتفاع الفوسفات في مرض الكلى المزمن (المعتمد على الديال)',
        adultDose: '800–1600 mg PO three times daily with meals, titrate based on serum phosphate',
        adultDoseAr: '800-1600 ملجم فموي 3 مرات يوميًا مع الوجبات، تُعدّل حسب مستوى الفوسفات',
        pediatricDose: 'Weight-based dosing per nephrology protocol, not well established under age 6',
        pediatricDoseAr: 'جرعة حسب الوزن وفق بروتوكول أمراض الكلى، غير مستقرة جيدًا تحت عمر 6 سنوات',
        maxDose: 'Titrate to serum phosphate goal; no fixed ceiling, typically up to 13 g/day divided',
        duration: 'Chronic, ongoing with dialysis',
        route: 'PO'
      },
      {
        indication: 'Hyperphosphatemia in CKD not yet on dialysis (stage 3–5)',
        indicationAr: 'ارتفاع الفوسفات في مرض الكلى المزمن قبل الديال (المرحلة 3-5)',
        adultDose: '400–800 mg PO three times daily with meals',
        adultDoseAr: '400-800 ملجم فموي 3 مرات يوميًا مع الوجبات',
        pediatricDose: 'Not well established',
        pediatricDoseAr: 'غير مستقرة جيدًا',
        maxDose: 'Titrate to serum phosphate goal',
        duration: 'Chronic',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'Not applicable — used specifically in renal impairment, no adjustment needed for this indication',
      crcl10to50: 'No adjustment required; dosed per serum phosphate',
      crclBelow10: 'No adjustment required; dosed per serum phosphate',
      hemodialysis: 'Not dialyzed (not systemically absorbed); dose with each meal/dialysis session as prescribed'
    },
    hepaticAdjustment: 'No adjustment required — minimal systemic absorption',
    contraindications: [
      'Bowel obstruction',
      'Known hypersensitivity to sevelamer',
      'Hypophosphatemia'
    ],
    mechanismOfAction: 'Non-absorbed polymer that binds dietary phosphate in the gastrointestinal tract through ion exchange, reducing intestinal phosphate absorption and excreting it in stool',
    mechanismOfActionAr: 'بوليمر غير مُمتَص يرتبط بالفوسفات الغذائي في الجهاز الهضمي عبر تبادل أيوني، مما يقلل امتصاص الفوسفات المعوي ويطرحه في البراز',
    halfLife: 'Not systemically absorbed — not applicable',
    monitoringParameters: [
      'Serum phosphate (monthly initially)',
      'Serum calcium and PTH (bone-mineral disorder monitoring)',
      'Bicarbonate (sevelamer hydrochloride can cause acidosis; carbonate form preferred)',
      'Lipid panel (secondary LDL-lowering benefit)',
      'GI tolerance'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'Must be taken WITH food/meals — ineffective and poorly tolerated if taken without food',
      'May reduce absorption of some oral medications (ciprofloxacin, mycophenolate) — separate dosing by 1–2 hours'
    ],
    pearls: [
      'Sevelamer carbonate (Renvela) replaced sevelamer hydrochloride (Renagel) largely because it does not contribute to metabolic acidosis',
      'A non-calcium alternative to calcium acetate/carbonate binders, preferred in patients with vascular calcification, hypercalcemia, or adynamic bone disease',
      'Timing with meals is essential for efficacy — counsel patients explicitly, as nonadherence to meal-timing is a common cause of "treatment failure"',
      'Large pill burden (multiple large tablets per meal) is a major adherence challenge — powder formulation available as an alternative'
    ]
  },
  {
    id: 'vincristine',
    genericName: 'Vincristine',
    genericNameAr: 'فينكريستين',
    brandNames: ['Oncovin', 'Vincasar', 'أونكوفين'],
    drugClass: 'Vinca Alkaloid Chemotherapy Agent',
    drugClassAr: 'عامل علاج كيميائي من قلويدات الفينكا',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['oncology'],
    keyHighlights: [
      'FATAL if given intrathecally — must be clearly labeled "FOR IV USE ONLY, FATAL IF GIVEN INTRATHECALLY"',
      'Dose-limiting toxicity is peripheral neuropathy, not myelosuppression (minimal bone marrow suppression)',
      'Core component of CHOP/R-CHOP (lymphoma), ABVD-adjacent regimens, and pediatric ALL protocols'
    ],
    indications: [
      {
        indication: 'Non-Hodgkin lymphoma (CHOP/R-CHOP regimen)',
        indicationAr: 'ليمفوما غير هودجكين (نظام CHOP/R-CHOP)',
        adultDose: '1.4 mg/m² IV (capped at 2 mg absolute) on day 1 of each 21-day cycle',
        adultDoseAr: '1.4 ملجم/م² وريدي (بحد أقصى 2 ملجم مطلق) في اليوم 1 من كل دورة 21 يومًا',
        pediatricDose: 'Protocol-specific, specialist pediatric oncology dosing only',
        pediatricDoseAr: 'حسب البروتوكول، بإشراف أخصائي أورام أطفال فقط',
        maxDose: '2 mg absolute per dose (capped regardless of BSA in adults)',
        duration: 'Multiple cycles per protocol',
        route: 'IV'
      },
      {
        indication: 'Acute lymphoblastic leukemia (induction/maintenance)',
        indicationAr: 'سرطان الدم الليمفاوي الحاد (الحث/الصيانة)',
        adultDose: '1.4–2 mg/m² IV weekly per protocol',
        adultDoseAr: '1.4-2 ملجم/م² وريدي أسبوعيًا حسب البروتوكول',
        pediatricDose: '1.5 mg/m² IV weekly (max 2 mg) per protocol',
        pediatricDoseAr: '1.5 ملجم/م² وريدي أسبوعيًا (بحد أقصى 2 ملجم) حسب البروتوكول',
        maxDose: '2 mg per dose',
        duration: 'Per induction/maintenance protocol, months to years',
        route: 'IV'
      },
      {
        indication: 'Wilms tumor / rhabdomyosarcoma (pediatric solid tumors)',
        indicationAr: 'ورم ويلمز / الساركوما العضلية المخططة (أورام الأطفال الصلبة)',
        adultDose: 'Not typically applicable',
        adultDoseAr: 'غير مطبق عادة',
        pediatricDose: '1.5 mg/m² IV weekly (max 2 mg), per sarcoma/Wilms protocol',
        pediatricDoseAr: '1.5 ملجم/م² وريدي أسبوعيًا (بحد أقصى 2 ملجم) حسب بروتوكول الساركوما/ويلمز',
        maxDose: '2 mg per dose',
        duration: 'Per protocol',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; minimal renal excretion',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose by 50% if bilirubin 1.5–3 mg/dL; reduce by 75% or omit if bilirubin >3 mg/dL — primarily hepatobiliary elimination',
    contraindications: [
      'Demyelinating form of Charcot-Marie-Tooth syndrome',
      'Intrathecal administration (absolute — fatal)',
      'Significant pre-existing peripheral neuropathy (relative)',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'For intravenous use only — fatal if administered intrathecally. Must be prepared and dispensed in a manner that minimizes risk of inadvertent intrathecal administration (e.g., dispensed in a minibag, never a syringe that could be mistaken for intrathecal chemotherapy)',
    blackBoxWarningAr: 'للاستخدام الوريدي فقط - قاتل إذا أُعطي داخل القناة الشوكية. يجب تحضيره وتوزيعه بطريقة تقلل خطر الإعطاء الشوكي العرضي',
    mechanismOfAction: 'Binds tubulin and inhibits microtubule assembly, arresting cell division in metaphase; also disrupts axonal microtubule transport contributing to neurotoxicity',
    mechanismOfActionAr: 'يرتبط بالتوبيولين ويثبط تجميع الأنيبيبات الدقيقة، موقفًا انقسام الخلايا في الطور الاستوائي؛ كما يعطل النقل المحوري مسببًا السمية العصبية',
    halfLife: '85 hours (terminal)',
    monitoringParameters: [
      'Peripheral neuropathy (sensory loss, foot drop, paresthesias) — dose-limiting',
      'Bowel function (autonomic neuropathy causing constipation/ileus)',
      'Liver function tests',
      'CBC (less myelosuppressive than other agents but still monitored)',
      'Jaw pain (acute, self-limited)'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'ALWAYS verify route before administration — intrathecal vincristine is uniformly fatal and remains a documented, preventable medical error',
      'Prophylactic bowel regimen (stool softener/laxative) is routinely co-prescribed due to high incidence of constipation from autonomic neuropathy',
      'Unlike most chemotherapy, causes minimal myelosuppression — neurotoxicity, not blood counts, is the dose-limiting factor',
      'Dose is capped at 2 mg absolute in adults regardless of body surface area, unlike most chemotherapy dosed purely by BSA'
    ]
  },
  {
    id: 'doxorubicin',
    genericName: 'Doxorubicin',
    genericNameAr: 'دوكسوروبيسين',
    brandNames: ['Adriamycin', 'Doxil (liposomal)', 'أدريامايسين'],
    drugClass: 'Anthracycline Chemotherapy Agent',
    drugClassAr: 'عامل علاج كيميائي من الأنثراسيكلين',
    category: 'Rx',
    route: ['IV infusion'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['oncology'],
    keyHighlights: [
      'Cumulative, irreversible dose-dependent cardiotoxicity (dilated cardiomyopathy) — lifetime cumulative dose must be tracked',
      'Potent vesicant — extravasation causes severe tissue necrosis; dexrazoxane is the specific extravasation antidote',
      'Liposomal formulation (Doxil) reduces cardiotoxicity but causes hand-foot syndrome and mucositis'
    ],
    indications: [
      {
        indication: 'Non-Hodgkin lymphoma / Hodgkin lymphoma (CHOP/ABVD)',
        indicationAr: 'ليمفوما غير هودجكين / ليمفوما هودجكين (CHOP/ABVD)',
        adultDose: '50–60 mg/m² IV every 21 days, or per specific regimen',
        adultDoseAr: '50-60 ملجم/م² وريدي كل 21 يومًا، أو حسب البرنامج المحدد',
        pediatricDose: 'Protocol-specific, specialist pediatric oncology dosing only',
        pediatricDoseAr: 'حسب البروتوكول، بإشراف أخصائي أورام أطفال فقط',
        maxDose: 'Cumulative lifetime dose generally capped at 450–550 mg/m²',
        duration: 'Multiple cycles per protocol',
        route: 'IV infusion'
      },
      {
        indication: 'Breast cancer (adjuvant, e.g., AC regimen)',
        indicationAr: 'سرطان الثدي (علاج مساعد، نظام AC)',
        adultDose: '60 mg/m² IV every 2–3 weeks combined with cyclophosphamide',
        adultDoseAr: '60 ملجم/م² وريدي كل 2-3 أسابيع مع سيكلوفوسفاميد',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: 'Cumulative lifetime dose capped at 450–550 mg/m²',
        duration: '4 cycles typical',
        route: 'IV infusion'
      },
      {
        indication: 'Sarcoma (osteosarcoma, soft tissue sarcoma)',
        indicationAr: 'الساركوما (ساركوما العظام، ساركوما النسيج الرخو)',
        adultDose: '60–75 mg/m² IV every 21 days, per protocol',
        adultDoseAr: '60-75 ملجم/م² وريدي كل 21 يومًا، حسب البروتوكول',
        pediatricDose: 'Protocol-specific',
        pediatricDoseAr: 'حسب البروتوكول',
        maxDose: 'Cumulative lifetime dose capped at 450–550 mg/m²',
        duration: 'Multiple cycles per protocol',
        route: 'IV infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required; primarily hepatic elimination',
      crclBelow10: 'No adjustment required; use with caution',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose by 50% if bilirubin 1.2–3 mg/dL; reduce by 75% if bilirubin >3 mg/dL',
    contraindications: [
      'Severe pre-existing cardiac impairment or recent myocardial infarction',
      'Severe persistent myelosuppression',
      'Prior cumulative anthracycline dose near lifetime maximum',
      'Severe hepatic impairment (relative)',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Causes cumulative, dose-related, potentially fatal cardiomyopathy; severe myelosuppression; must not be given by intramuscular or subcutaneous route; is a potent vesicant causing tissue necrosis with extravasation; secondary leukemia risk',
    blackBoxWarningAr: 'يسبب اعتلالًا تراكميًا مرتبطًا بالجرعة في عضلة القلب قد يكون قاتلًا؛ تثبيط شديد لنقي العظام؛ يجب عدم إعطائه عضليًا أو تحت الجلد؛ مادة مهيجة قوية تسبب نخر النسيج عند التسرب؛ خطر سرطان الدم الثانوي',
    mechanismOfAction: 'Intercalates into DNA, inhibits topoisomerase II, and generates free radicals, causing DNA strand breaks and apoptosis; free radical generation in cardiac myocytes underlies the cardiotoxicity',
    mechanismOfActionAr: 'يتداخل مع الحمض النووي، يثبط التوبويزوميراز II، ويولد شوارد حرة تسبب كسور في خيوط الحمض النووي وموت الخلايا؛ توليد الشوارد الحرة في خلايا القلب يسبب السمية القلبية',
    halfLife: '20–48 hours (terminal)',
    monitoringParameters: [
      'Left ventricular ejection fraction (echocardiogram) at baseline and periodically — cumulative dose tracking',
      'CBC with differential (nadir 10–14 days)',
      'Liver function tests',
      'Signs of extravasation at infusion site',
      'Signs of heart failure (dyspnea, edema, fatigue)'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Cardiotoxicity risk rises sharply above a cumulative lifetime dose of ~450–550 mg/m² — lifetime dose must be tracked across all treatment courses, even years apart',
      'Causes reddish discoloration of urine for 1–2 days after administration — a benign, expected finding to counsel patients about in advance',
      'Dexrazoxane can be used both as a cardioprotectant (at high cumulative doses) and as a specific antidote for extravasation injury',
      'Liposomal doxorubicin (Doxil) has substantially reduced cardiotoxicity but introduces distinct toxicities (hand-foot syndrome, mucositis, infusion reactions)'
    ]
  },
  {
    id: 'filgrastim',
    genericName: 'Filgrastim',
    genericNameAr: 'فيلجراستيم',
    brandNames: ['Neupogen', 'Zarxio', 'نيوبوجين'],
    drugClass: 'Granulocyte Colony-Stimulating Factor (G-CSF)',
    drugClassAr: 'عامل منشط لمستعمرات الخلايا المحببة',
    category: 'Rx',
    route: ['SC', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['oncology'],
    keyHighlights: [
      'Reduces duration and severity of chemotherapy-induced neutropenia, lowering febrile neutropenia risk',
      'Must not be given 24 hours before through 24 hours after cytotoxic chemotherapy — can worsen myelosuppression if mistimed',
      'Also used to mobilize peripheral blood stem cells before autologous/allogeneic transplant'
    ],
    indications: [
      {
        indication: 'Chemotherapy-induced febrile neutropenia prevention',
        indicationAr: 'الوقاية من قلة العدلات الحموية الناتجة عن العلاج الكيميائي',
        adultDose: '5 mcg/kg SC once daily, starting 24 hours after chemotherapy, until neutrophil recovery',
        adultDoseAr: '5 ميكروجرام/كجم تحت الجلد مرة يوميًا، تبدأ بعد 24 ساعة من العلاج الكيميائي، حتى استعادة العدلات',
        pediatricDose: '5 mcg/kg SC once daily, same timing principles',
        pediatricDoseAr: '5 ميكروجرام/كجم تحت الجلد مرة يوميًا، بنفس مبادئ التوقيت',
        maxDose: 'Weight-based; continue until ANC recovery (typically >10,000/mm³ after nadir)',
        duration: 'Until neutrophil recovery, typically up to 14 days',
        route: 'SC'
      },
      {
        indication: 'Severe chronic neutropenia',
        indicationAr: 'قلة العدلات المزمنة الشديدة',
        adultDose: '5–6 mcg/kg/day SC, titrate to maintain ANC >1000–1500/mm³',
        adultDoseAr: '5-6 ميكروجرام/كجم/يوم تحت الجلد، تُعدّل للحفاظ على عدد مطلق للعدلات أكبر من 1000-1500',
        pediatricDose: 'Same weight-based dosing, specialist-guided',
        pediatricDoseAr: 'نفس الجرعة حسب الوزن، بإشراف متخصص',
        maxDose: 'Individualized to maintain target ANC',
        duration: 'Chronic, ongoing',
        route: 'SC'
      },
      {
        indication: 'Peripheral blood stem cell mobilization (pre-transplant)',
        indicationAr: 'تحشيد الخلايا الجذعية من الدم المحيطي (قبل الزرع)',
        adultDose: '10 mcg/kg/day SC for 4–7 days before apheresis',
        adultDoseAr: '10 ميكروجرام/كجم/يوم تحت الجلد لـ 4-7 أيام قبل الفصادة',
        pediatricDose: 'Transplant-protocol specific',
        pediatricDoseAr: 'حسب بروتوكول الزرع',
        maxDose: 'Per transplant center protocol',
        duration: '4–7 days pre-apheresis, may continue through collection',
        route: 'SC'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; limited data',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to filgrastim or E. coli-derived proteins',
      'Concurrent use with chemotherapy or radiation (within 24 hours before/after) due to risk of increased sensitivity of rapidly dividing myeloid cells',
      'Sickle cell disease (caution — risk of sickle cell crisis)'
    ],
    mechanismOfAction: 'Recombinant human G-CSF that stimulates proliferation, differentiation, and functional activation of neutrophil precursors and mature neutrophils in the bone marrow',
    mechanismOfActionAr: 'عامل منشط لمستعمرات الخلايا المحببة مُعاد التركيب يحفز تكاثر وتمايز وتنشيط سلائف وخلايا العدلات الناضجة في نقي العظام',
    halfLife: '3.5 hours',
    monitoringParameters: [
      'CBC with differential (ANC trending)',
      'Bone pain (common, manageable with analgesics)',
      'Spleen size/left upper quadrant pain (rare splenic rupture risk)',
      'Signs of acute respiratory distress syndrome (rare)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Bone pain is the most common side effect — typically managed with non-opioid analgesics and resolves after discontinuation',
      'Timing is critical: starting too early (within 24 hours of chemo) can increase toxicity to the dividing progenitor cells chemotherapy is meant to kill',
      'Pegfilgrastim (long-acting) requires only a single dose per chemotherapy cycle instead of daily injections, improving convenience',
      'Not indicated for the neutropenia of acute myeloid leukemia during induction chemotherapy without careful oncology input, given theoretical concern for stimulating leukemic blasts'
    ]
  },
  {
    id: 'amphotericin_b',
    genericName: 'Amphotericin B (Liposomal)',
    genericNameAr: 'أمفوتيريسين ب (الشكل الشحمي)',
    brandNames: ['AmBisome', 'أمبيسوم'],
    drugClass: 'Polyene Antifungal',
    drugClassAr: 'مضاد فطري من مجموعة البوليين',
    category: 'Rx',
    route: ['IV infusion'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'icu_emergency'],
    keyHighlights: [
      '"Ampho-terrible" reputation from nephrotoxicity and infusion reactions — liposomal formulation substantially reduces both vs. conventional deoxycholate form',
      'Broad-spectrum fungicidal activity — gold standard for invasive aspergillosis, mucormycosis, and severe disseminated fungal infections',
      'Premedication (antipyretics, antihistamines, sometimes hydrocortisone) reduces infusion-related reactions'
    ],
    indications: [
      {
        indication: 'Invasive aspergillosis / mucormycosis',
        indicationAr: 'داء الرشاشيات الغازي / داء الفطار الغشائي',
        adultDose: '3–5 mg/kg IV once daily (liposomal); up to 10 mg/kg/day for mucormycosis',
        adultDoseAr: '3-5 ملجم/كجم وريدي مرة يوميًا (شحمي)؛ حتى 10 ملجم/كجم/يوم لداء الفطار الغشائي',
        pediatricDose: '3–5 mg/kg IV once daily, same weight-based principle',
        pediatricDoseAr: '3-5 ملجم/كجم وريدي مرة يوميًا، نفس المبدأ حسب الوزن',
        maxDose: 'Up to 10 mg/kg/day in severe mucormycosis per specialist guidance',
        duration: 'Weeks to months depending on response and immune status',
        route: 'IV infusion'
      },
      {
        indication: 'Cryptococcal meningitis (induction therapy)',
        indicationAr: 'التهاب السحايا الكريبتوكوكي (علاج الحث)',
        adultDose: '3–4 mg/kg IV once daily, combined with flucytosine, for 2 weeks induction',
        adultDoseAr: '3-4 ملجم/كجم وريدي مرة يوميًا، مع فلوسيتوزين، لمدة 2 أسبوع كعلاج حث',
        pediatricDose: 'Same weight-based dosing, specialist-guided',
        pediatricDoseAr: 'نفس الجرعة حسب الوزن، بإشراف متخصص',
        maxDose: '4–6 mg/kg/day depending on protocol',
        duration: '2 weeks induction, then fluconazole consolidation/maintenance',
        route: 'IV infusion'
      },
      {
        indication: 'Empiric therapy, febrile neutropenia with suspected invasive fungal infection',
        indicationAr: 'علاج تجريبي، قلة العدلات الحموية مع اشتباه عدوى فطرية غازية',
        adultDose: '3 mg/kg IV once daily',
        adultDoseAr: '3 ملجم/كجم وريدي مرة يوميًا',
        pediatricDose: '3 mg/kg IV once daily',
        pediatricDoseAr: '3 ملجم/كجم وريدي مرة يوميًا',
        maxDose: '5 mg/kg/day',
        duration: 'Until defervescence/culture results guide definitive therapy',
        route: 'IV infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required; monitor renal function closely',
      crcl10to50: 'No formal dose adjustment but monitor closely; consider dose reduction if significant nephrotoxicity develops',
      crclBelow10: 'Use liposomal form preferentially (less nephrotoxic); monitor very closely, consider alternative antifungal if feasible',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed, dose timing independent of dialysis'
    },
    hepaticAdjustment: 'No formal dose adjustment established; use with caution in severe hepatic impairment',
    contraindications: [
      'Known hypersensitivity to amphotericin B or liposomal components (unless no alternative exists for life-threatening infection)'
    ],
    blackBoxWarning: 'Conventional (non-liposomal) amphotericin B deoxycholate carries significant risk of nephrotoxicity and severe infusion reactions; different lipid formulations are NOT interchangeable — dosing errors from formulation confusion have caused fatalities',
    blackBoxWarningAr: 'الشكل التقليدي من الأمفوتيريسين ب يحمل خطرًا كبيرًا للسمية الكلوية وتفاعلات التسريب الشديدة؛ الأشكال الشحمية المختلفة غير قابلة للتبديل - أخطاء الجرعات بسبب الخلط بين الأشكال تسببت في وفيات',
    mechanismOfAction: 'Binds ergosterol in the fungal cell membrane, forming pores that increase membrane permeability, causing leakage of intracellular contents and fungal cell death',
    mechanismOfActionAr: 'يرتبط بالإرغوستيرول في الغشاء الخلوي الفطري، مكونًا ثقوبًا تزيد نفاذية الغشاء، مما يسبب تسرب المحتويات الخلوية وموت الخلية الفطرية',
    halfLife: '~100–150 hours (liposomal, terminal)',
    monitoringParameters: [
      'Renal function (BUN/creatinine) frequently, especially early in therapy',
      'Serum electrolytes (potassium, magnesium — renal wasting common)',
      'Infusion-related reactions (fever, chills, rigors) during/after infusion',
      'CBC (anemia can occur with prolonged use)',
      'Liver function tests'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Liposomal (AmBisome) and lipid-complex formulations are dramatically less nephrotoxic than conventional deoxycholate amphotericin B — but are NOT dosed the same, and switching formulations without recalculating dose is a known source of serious medication errors',
      'Premedicate with acetaminophen/diphenhydramine (± hydrocortisone) before early infusions to reduce rigors and fever ("shake and bake" reaction)',
      'Aggressive IV saline loading before each dose can reduce nephrotoxicity',
      'Remains first-line for mucormycosis and many invasive molds where azole resistance or spectrum gaps exist'
    ]
  },
  {
    id: 'voriconazole',
    genericName: 'Voriconazole',
    genericNameAr: 'فوريكونازول',
    brandNames: ['Vfend', 'فيفند'],
    drugClass: 'Triazole Antifungal',
    drugClassAr: 'مضاد فطري من مجموعة التريازول',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases'],
    keyHighlights: [
      'First-line therapy for invasive aspergillosis, with superior outcomes vs. amphotericin B in landmark trials',
      'Causes dose-dependent, reversible visual disturbances (photopsia) in a majority of patients — a near-pathognomonic early side effect',
      'Extensive CYP2C19/CYP3A4-mediated drug interactions; nonlinear pharmacokinetics with major genetic (CYP2C19 polymorphism) variability'
    ],
    indications: [
      {
        indication: 'Invasive aspergillosis',
        indicationAr: 'داء الرشاشيات الغازي',
        adultDose: 'Loading: 6 mg/kg IV every 12 hours x 2 doses; maintenance: 4 mg/kg IV every 12 hours, or 200 mg PO every 12 hours',
        adultDoseAr: 'جرعة تحميل: 6 ملجم/كجم وريدي كل 12 ساعة لجرعتين؛ جرعة صيانة: 4 ملجم/كجم وريدي كل 12 ساعة، أو 200 ملجم فموي كل 12 ساعة',
        pediatricDose: '9 mg/kg IV every 12 hours (loading day 1), then 8 mg/kg every 12 hours; weight-based per specialist protocol',
        pediatricDoseAr: '9 ملجم/كجم وريدي كل 12 ساعة (يوم التحميل)، ثم 8 ملجم/كجم كل 12 ساعة حسب البروتوكول',
        maxDose: 'Individualized with therapeutic drug monitoring; trough target 1–5.5 mcg/mL',
        duration: 'Minimum 6–12 weeks, often longer depending on immune status and response',
        route: 'IV/PO'
      },
      {
        indication: 'Candidemia / invasive candidiasis (fluconazole-resistant or step-down)',
        indicationAr: 'داء المبيضات في الدم / داء المبيضات الغازي (مقاوم للفلوكونازول)',
        adultDose: 'Loading: 6 mg/kg IV every 12 hours x 2 doses; maintenance: 3–4 mg/kg IV every 12 hours or 200 mg PO every 12 hours',
        adultDoseAr: 'جرعة تحميل: 6 ملجم/كجم وريدي كل 12 ساعة لجرعتين؛ صيانة: 3-4 ملجم/كجم وريدي كل 12 ساعة',
        pediatricDose: 'Weight-based per specialist protocol',
        pediatricDoseAr: 'حسب الوزن وبإشراف متخصص',
        maxDose: 'Per therapeutic drug monitoring',
        duration: '2 weeks after first negative blood culture (typical for candidemia)',
        route: 'IV/PO'
      },
      {
        indication: 'Esophageal candidiasis (fluconazole-refractory)',
        indicationAr: 'داء المبيضات المريئي (المقاوم للفلوكونازول)',
        adultDose: '200 mg PO every 12 hours',
        adultDoseAr: '200 ملجم فموي كل 12 ساعة',
        pediatricDose: 'Weight-based per specialist protocol',
        pediatricDoseAr: 'حسب الوزن وبإشراف متخصص',
        maxDose: '200 mg every 12 hours',
        duration: '14–21 days typically',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required for oral dosing',
      crcl10to50: 'Oral: no adjustment. IV: avoid if CrCl <50 mL/min due to accumulation of the IV vehicle (cyclodextrin) — use oral route instead',
      crclBelow10: 'Avoid IV formulation (cyclodextrin accumulation); oral dosing does not require adjustment',
      hemodialysis: 'Not significantly dialyzed; oral dosing preferred, dose timing independent of dialysis'
    },
    hepaticAdjustment: 'Mild-moderate impairment (Child-Pugh A/B): use standard loading dose, halve maintenance dose. Severe impairment: use only if benefit outweighs risk, with close monitoring',
    contraindications: [
      'Concurrent use with CYP3A4 substrates with narrow therapeutic index (e.g., sirolimus, certain ergot alkaloids, quinidine)',
      'Concurrent rifampin, rifabutin, carbamazepine, long-acting barbiturates, ritonavir (high dose), St. John\'s Wort',
      'Known hypersensitivity to voriconazole or other azoles (cross-reactivity possible)',
      'QT prolongation with other QT-prolonging drugs (relative)'
    ],
    blackBoxWarning: 'Can cause QT prolongation and torsades de pointes; hepatotoxicity including hepatic failure has been reported; visual disturbances are common',
    blackBoxWarningAr: 'قد يسبب تطاول فترة QT وعدم انتظام ضربات القلب الخطير (torsades de pointes)؛ تم الإبلاغ عن سمية كبدية تشمل فشل الكبد؛ اضطرابات بصرية شائعة',
    mechanismOfAction: 'Inhibits fungal cytochrome P450-dependent 14-alpha-demethylase, blocking conversion of lanosterol to ergosterol, disrupting fungal cell membrane synthesis and integrity',
    mechanismOfActionAr: 'يثبط إنزيم 14-ألفا-ديميثيليز الفطري المعتمد على السيتوكروم P450، مما يمنع تحويل اللانوستيرول إلى إرغوستيرول ويعطل تكوين الغشاء الخلوي الفطري',
    halfLife: 'Nonlinear/dose-dependent (variable due to CYP2C19 polymorphism)',
    monitoringParameters: [
      'Liver function tests (baseline and periodically)',
      'Therapeutic drug monitoring (trough levels) — critical due to nonlinear kinetics and high interpatient variability',
      'ECG/QTc interval',
      'Visual symptoms (photopsia, blurred vision)',
      'Renal function (if IV formulation used)'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'Take oral tablets 1 hour before or after meals (high-fat meals reduce absorption)',
      'Avoid alcohol'
    ],
    pearls: [
      'Visual disturbances (photopsia — flashing lights, blurred vision, color changes) occur in up to 30% of patients, usually within 30 minutes of a dose, are dose-related, and resolve with continued use or discontinuation',
      'Therapeutic drug monitoring is essential — nonlinear pharmacokinetics and wide interpatient variability (partly from CYP2C19 polymorphisms) mean fixed dosing can produce subtherapeutic or toxic levels',
      'Extensive drug interaction potential via CYP3A4/CYP2C19 — always review the full medication list before initiating',
      'Switch IV to oral once clinically stable since oral bioavailability is excellent (~96%) and avoids cyclodextrin vehicle accumulation in renal impairment'
    ]
  },
  {
    id: 'clarithromycin',
    genericName: 'Clarithromycin',
    genericNameAr: 'كلاريثروميسين',
    brandNames: ['Biaxin', 'بياكسين'],
    drugClass: 'Macrolide Antibiotic',
    drugClassAr: 'مضاد حيوي من المجموعة الماكروليدية',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'internal_medicine'],
    keyHighlights: [
      'Key component of H. pylori eradication triple/quadruple therapy',
      'Significant CYP3A4 inhibitor — extensive drug interaction potential (statins, warfarin, colchicine)',
      'Associated with increased long-term cardiovascular mortality in some studies — use shortest effective course'
    ],
    indications: [
      {
        indication: 'H. pylori eradication (triple therapy)',
        indicationAr: 'استئصال جرثومة المعدة (العلاج الثلاثي)',
        adultDose: '500 mg PO twice daily with amoxicillin and a PPI for 10–14 days',
        adultDoseAr: '500 ملجم فموي مرتين يوميًا مع أموكسيسيلين ومثبط مضخة البروتون لمدة 10-14 يومًا',
        pediatricDose: '15 mg/kg/day divided twice daily (specialist-guided)',
        pediatricDoseAr: '15 ملجم/كجم/يوم مقسمة مرتين يوميًا (بإشراف متخصص)',
        maxDose: '1000 mg/day',
        duration: '10–14 days',
        route: 'PO'
      },
      {
        indication: 'Community-acquired pneumonia / acute bacterial sinusitis / pharyngitis',
        indicationAr: 'ذات الرئة المكتسبة من المجتمع / التهاب الجيوب الحاد / التهاب البلعوم',
        adultDose: '250–500 mg PO twice daily, or 1000 mg extended-release once daily',
        adultDoseAr: '250-500 ملجم فموي مرتين يوميًا، أو 1000 ملجم طويل المفعول مرة يوميًا',
        pediatricDose: '15 mg/kg/day PO divided every 12 hours',
        pediatricDoseAr: '15 ملجم/كجم/يوم فموي مقسمة كل 12 ساعة',
        maxDose: '1000 mg/day',
        duration: '7–14 days depending on indication',
        route: 'PO'
      },
      {
        indication: 'Mycobacterium avium complex (MAC) prophylaxis/treatment',
        indicationAr: 'الوقاية/علاج عدوى المتفطرة الطيرية المعقدة',
        adultDose: '500 mg PO twice daily, combined with ethambutol ± rifabutin',
        adultDoseAr: '500 ملجم فموي مرتين يوميًا، مع إيثامبوتول مع أو بدون ريفابوتين',
        pediatricDose: '7.5 mg/kg PO twice daily (max 500 mg/dose)',
        pediatricDoseAr: '7.5 ملجم/كجم فموي مرتين يوميًا (بحد أقصى 500 ملجم/جرعة)',
        maxDose: '1000 mg/day',
        duration: 'Prolonged (months), per HIV/immunosuppression protocol',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Reduce dose by 50% or extend interval',
      crclBelow10: 'Reduce dose by 50% and extend interval; avoid extended-release formulation',
      hemodialysis: 'Dose after dialysis session'
    },
    hepaticAdjustment: 'Use with caution in severe hepatic impairment with concomitant renal impairment; otherwise no specific adjustment needed with normal renal function',
    contraindications: [
      'Concurrent use with colchicine in patients with renal/hepatic impairment (risk of fatal colchicine toxicity)',
      'Concurrent use with certain statins (simvastatin, lovastatin — rhabdomyolysis risk)',
      'History of QT prolongation or cholestatic jaundice/hepatic dysfunction with prior clarithromycin use',
      'Concurrent ergotamine/dihydroergotamine, pimozide, or other CYP3A4 substrates with narrow therapeutic index',
      'Known hypersensitivity to macrolides'
    ],
    mechanismOfAction: 'Binds the 50S ribosomal subunit, inhibiting bacterial protein synthesis (bacteriostatic, bactericidal at high concentrations against some organisms)',
    mechanismOfActionAr: 'يرتبط بالوحدة الريبوسومية 50S، مثبطًا تخليق البروتين البكتيري',
    halfLife: '3–7 hours (dose-dependent)',
    monitoringParameters: [
      'ECG/QTc in high-risk patients',
      'Liver function tests with prolonged use',
      'Renal function (dose adjustment)',
      'Signs of C. difficile-associated diarrhea',
      'Concurrent statin/colchicine interaction review'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'May be taken with or without food (extended-release should be taken with food)'
    ],
    pearls: [
      'Strong CYP3A4 inhibitor — always cross-check for interacting statins (switch to pravastatin/rosuvastatin), colchicine dose reduction, or warfarin INR monitoring before prescribing',
      'A 2012 cohort study (and subsequent data) raised concern for increased cardiovascular mortality with clarithromycin, particularly in patients with coronary artery disease — many clinicians now favor amoxicillin or azithromycin when either is suitable',
      'Azithromycin has largely replaced clarithromycin for many respiratory indications due to simpler dosing and fewer interactions, but clarithromycin remains preferred in H. pylori regimens',
      'Metallic/bitter taste disturbance is a common, distinctive side effect'
    ]
  },
  {
    id: 'vancomycin_oral',
    genericName: 'Vancomycin (Oral)',
    genericNameAr: 'فانكومايسين (فموي)',
    brandNames: ['Vancocin', 'فانكوسين'],
    drugClass: 'Glycopeptide Antibiotic (Oral, Non-Absorbed)',
    drugClassAr: 'مضاد حيوي من مجموعة الجليكوببتيد (فموي، غير ممتص)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['infectious_diseases', 'internal_medicine'],
    keyHighlights: [
      'First-line therapy for Clostridioides difficile infection — oral vancomycin stays in the gut lumen with minimal systemic absorption',
      'IV vancomycin is INEFFECTIVE for C. difficile colitis since it does not reach the gut lumen in adequate concentration',
      'Not useful for any systemic/bloodstream infection when given orally due to negligible absorption'
    ],
    indications: [
      {
        indication: 'Clostridioides difficile infection, initial episode (non-severe or severe)',
        indicationAr: 'عدوى المطثية العسيرة، النوبة الأولى (غير شديدة أو شديدة)',
        adultDose: '125 mg PO four times daily for 10 days',
        adultDoseAr: '125 ملجم فموي 4 مرات يوميًا لمدة 10 أيام',
        pediatricDose: '10 mg/kg/dose (max 125 mg/dose) PO four times daily for 10 days',
        pediatricDoseAr: '10 ملجم/كجم/جرعة (بحد أقصى 125 ملجم/جرعة) فموي 4 مرات يوميًا لمدة 10 أيام',
        maxDose: '500 mg/day (125 mg x 4) for standard dosing',
        duration: '10 days standard course',
        route: 'PO'
      },
      {
        indication: 'Fulminant C. difficile colitis (with ileus or toxic megacolon)',
        indicationAr: 'التهاب القولون الخاطف بالمطثية العسيرة (مع انسداد أو تضخم القولون السمي)',
        adultDose: '500 mg PO/NG four times daily, PLUS IV metronidazole; consider rectal instillation if ileus present',
        adultDoseAr: '500 ملجم فموي/أنبوب أنف معدي 4 مرات يوميًا، مع ميترونيدازول وريدي؛ يُنظر في التنقيط الشرجي إذا وُجد انسداد',
        pediatricDose: 'Specialist-guided, weight-based',
        pediatricDoseAr: 'بإشراف متخصص حسب الوزن',
        maxDose: '2000 mg/day (500 mg x 4)',
        duration: 'Until clinical improvement, then taper per specialist guidance',
        route: 'PO/NG'
      },
      {
        indication: 'Recurrent C. difficile infection (tapered/pulsed regimen)',
        indicationAr: 'عدوى المطثية العسيرة المتكررة (نظام متدرج/نابض)',
        adultDose: 'Tapered and pulsed regimen per IDSA guidelines (e.g., 125 mg QID, then taper over weeks)',
        adultDoseAr: 'نظام متدرج ونابض وفق إرشادات جمعية الأمراض المعدية (مثل 125 ملجم 4 مرات يوميًا ثم تدريج على أسابيع)',
        pediatricDose: 'Specialist-guided per recurrence pattern',
        pediatricDoseAr: 'بإشراف متخصص حسب نمط التكرار',
        maxDose: 'Per tapering protocol',
        duration: 'Several weeks (tapering protocol)',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required (minimal systemic absorption)',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; however, systemic accumulation theoretically possible with prolonged use and impaired gut barrier — monitor in high-risk patients',
      hemodialysis: 'Not applicable; minimal systemic absorption regardless of dialysis status'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to vancomycin'
    ],
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding to the D-Ala-D-Ala terminus of peptidoglycan precursors, preventing cross-linking; given orally it acts locally within the gut lumen with negligible systemic absorption',
    mechanismOfActionAr: 'يثبط تخليق جدار الخلية البكتيري بالارتباط بنهاية الببتيدوغليكان، ويعمل محليًا داخل تجويف الأمعاء مع امتصاص جهازي ضئيل عند إعطائه فمويًا',
    halfLife: 'Not systemically absorbed — not clinically relevant orally',
    monitoringParameters: [
      'Clinical response (stool frequency/consistency, abdominal pain, fever)',
      'Signs of recurrence after completion of therapy',
      'Renal function if colitis is severe with impaired gut barrier (theoretical systemic absorption risk)',
      'Signs of ileus/toxic megacolon in severe disease'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'A critical distinction: oral vancomycin treats C. difficile colitis; IV vancomycin does NOT (it does not reach adequate gut lumen concentrations) — never substitute one route for the other',
      'Oral vancomycin is essentially non-absorbed in a healthy gut, so there is no need for serum level monitoring unlike IV vancomycin',
      'Fidaxomicin is an alternative first-line agent with a narrower spectrum (less disruption of normal flora) and lower recurrence rates, though at higher cost',
      'Fecal microbiota transplantation is considered for multiply recurrent C. difficile infection after failure of appropriate antibiotic courses'
    ]
  },
  {
    id: 'adenosine',
    genericName: 'Adenosine',
    genericNameAr: 'أدينوزين',
    brandNames: ['Adenocard', 'أدينوكارد'],
    drugClass: 'Endogenous Nucleoside / Antiarrhythmic',
    drugClassAr: 'نيوكليوسيد داخلي / مضاد لاضطراب نظم القلب',
    category: 'Rx',
    route: ['IV rapid push'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology'],
    keyHighlights: [
      'First-line agent for terminating stable SVT (AVNRT/AVRT) — both diagnostic and therapeutic',
      'Ultra-short half-life (<10 seconds) requires rapid IV push followed immediately by saline flush via the most proximal, largest IV line possible',
      'Causes a brief but often alarming sensation of impending doom, chest pressure, and flushing that resolves within seconds'
    ],
    indications: [
      {
        indication: 'Paroxysmal supraventricular tachycardia (SVT)',
        indicationAr: 'تسرع القلب فوق البطيني الانتيابي',
        adultDose: '6 mg rapid IV push, followed by 12 mg if no response after 1–2 min, may repeat 12 mg once more',
        adultDoseAr: '6 ملجم دفعة وريدية سريعة، تليها 12 ملجم إذا لم تكن هناك استجابة بعد 1-2 دقيقة، يمكن تكرار 12 ملجم مرة أخرى',
        pediatricDose: '0.1 mg/kg IV rapid push (max 6 mg first dose), then 0.2 mg/kg (max 12 mg) if needed',
        pediatricDoseAr: '0.1 ملجم/كجم دفعة وريدية سريعة (بحد أقصى 6 ملجم أول جرعة)، ثم 0.2 ملجم/كجم (بحد أقصى 12 ملجم) إذا لزم',
        maxDose: '12 mg per single dose; total of 30 mg per episode typically',
        duration: 'Single rapid pushes, repeated as needed per protocol',
        route: 'IV rapid push'
      },
      {
        indication: 'Diagnostic aid — differentiating wide-complex or unclear SVT rhythms',
        indicationAr: 'مساعد تشخيصي - تمييز أنماط تسرع القلب غير الواضحة أو المعقدة العريضة',
        adultDose: '6 mg rapid IV push with continuous ECG recording',
        adultDoseAr: '6 ملجم دفعة وريدية سريعة مع تسجيل مستمر لتخطيط القلب',
        pediatricDose: '0.1 mg/kg IV rapid push, weight-based',
        pediatricDoseAr: '0.1 ملجم/كجم دفعة وريدية سريعة حسب الوزن',
        maxDose: '6 mg initial diagnostic dose',
        duration: 'Single dose for diagnostic purposes',
        route: 'IV rapid push'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; metabolized by cellular uptake and deamination, not renally cleared',
      hemodialysis: 'Not dialyzed (ultra-short half-life); no supplemental dose needed'
    },
    hepaticAdjustment: 'No adjustment required',
    contraindications: [
      'Second- or third-degree AV block or sick sinus syndrome without a functioning pacemaker',
      'Known hypersensitivity to adenosine',
      'Decompensated asthma/severe bronchospastic lung disease (relative — risk of bronchospasm)',
      'Use extreme caution with pre-excited atrial fibrillation (e.g., WPW with AF) — can precipitate ventricular fibrillation'
    ],
    mechanismOfAction: 'Activates A1 adenosine receptors in the AV node, transiently slowing AV nodal conduction and interrupting reentrant circuits dependent on the AV node',
    mechanismOfActionAr: 'ينشط مستقبلات الأدينوزين A1 في العقدة الأذينية البطينية، مسببًا تباطؤًا مؤقتًا في التوصيل عبر العقدة ويقطع الدوائر الانتكاسية المعتمدة عليها',
    halfLife: '<10 seconds',
    monitoringParameters: [
      'Continuous ECG monitoring during and after administration',
      'Blood pressure',
      'Respiratory status (bronchospasm risk)',
      'Resuscitation equipment/defibrillator immediately available'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'Caffeine and theophylline (adenosine receptor antagonists) reduce efficacy — higher doses may be needed',
      'Dipyridamole potentiates effect — reduce adenosine dose if co-administered'
    ],
    pearls: [
      'Must be given as a RAPID IV push (over 1–2 seconds) immediately followed by a rapid saline flush, ideally via the most proximal large-bore IV (e.g., antecubital) — a slow push will be metabolized before reaching the heart and will not work',
      'Warn the patient beforehand about the transient but intense "flushing, chest pressure, sense of impending doom" sensation that resolves within seconds — this is expected and self-limited',
      'Will NOT terminate atrial fibrillation/flutter or ventricular tachycardia (the arrhythmia does not depend on the AV node) — only transiently slows the ventricular rate, which can actually help with diagnosis',
      'Caffeine/theophylline antagonize its effect (may need higher doses); dipyridamole potentiates it (may need lower doses)'
    ]
  },
  {
    id: 'isosorbide_dinitrate',
    genericName: 'Isosorbide Dinitrate',
    genericNameAr: 'ثنائي نترات الأيزوسوربيد',
    brandNames: ['Isordil', 'BiDil (with hydralazine)', 'إيزورديل'],
    drugClass: 'Organic Nitrate / Vasodilator',
    drugClassAr: 'نيترات عضوية / موسع للأوعية',
    category: 'Rx',
    route: ['PO', 'sublingual'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology'],
    keyHighlights: [
      'Combined with hydralazine (BiDil) shows mortality benefit specifically in self-identified Black patients with heart failure with reduced ejection fraction',
      'Requires a nitrate-free interval each day to prevent tolerance (tachyphylaxis)',
      'Absolute contraindication with PDE5 inhibitors (sildenafil, tadalafil) — risk of profound, life-threatening hypotension'
    ],
    indications: [
      {
        indication: 'Angina pectoris (prevention)',
        indicationAr: 'الذبحة الصدرية (الوقاية)',
        adultDose: '5–40 mg PO 2–3 times daily (asymmetric schedule, e.g., 8am/1pm/6pm to allow nitrate-free interval)',
        adultDoseAr: '5-40 ملجم فموي 2-3 مرات يوميًا (جدول غير متماثل يسمح بفترة خالية من النترات)',
        pediatricDose: 'Not established for pediatric use',
        pediatricDoseAr: 'غير مستقر للاستخدام عند الأطفال',
        maxDose: '160 mg/day in divided doses',
        duration: 'Chronic, scheduled dosing with nitrate-free interval',
        route: 'PO'
      },
      {
        indication: 'Acute angina attack',
        indicationAr: 'نوبة الذبحة الصدرية الحادة',
        adultDose: '2.5–10 mg sublingual, may repeat every 5–10 min (max 3 doses in 15–30 min)',
        adultDoseAr: '2.5-10 ملجم تحت اللسان، قد تُكرر كل 5-10 دقائق (بحد أقصى 3 جرعات في 15-30 دقيقة)',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '3 doses within 15–30 minutes; seek emergency care if unrelieved',
        duration: 'As needed for acute symptoms',
        route: 'Sublingual'
      },
      {
        indication: 'Heart failure with reduced ejection fraction (combined with hydralazine, self-identified Black patients)',
        indicationAr: 'قصور القلب بانخفاض الكسر القذفي (مع هيدرالازين، للمرضى من ذوي البشرة السوداء)',
        adultDose: '20 mg isosorbide dinitrate / 37.5 mg hydralazine PO three times daily, titrate to 40 mg/75 mg three times daily',
        adultDoseAr: '20 ملجم إيزوسوربيد / 37.5 ملجم هيدرالازين فموي 3 مرات يوميًا، تُزاد إلى 40/75 ملجم 3 مرات يوميًا',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '40 mg isosorbide dinitrate / 75 mg hydralazine three times daily',
        duration: 'Chronic, added to standard heart failure therapy',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in severe hepatic impairment; no formal dose adjustment established',
    contraindications: [
      'Concurrent use with PDE5 inhibitors (sildenafil, tadalafil, vardenafil) — risk of severe, life-threatening hypotension',
      'Severe hypotension or uncorrected hypovolemia',
      'Severe anemia',
      'Increased intracranial pressure',
      'Right ventricular infarction with hypotension'
    ],
    mechanismOfAction: 'Metabolized to nitric oxide, which activates guanylate cyclase, increasing cGMP and causing smooth muscle relaxation; predominantly venodilation at lower doses, reducing preload and myocardial oxygen demand',
    mechanismOfActionAr: 'يتحول إلى أكسيد النيتريك الذي ينشط إنزيم غوانيلات السيكلاز، مما يرفع cGMP ويسبب ارتخاء العضلات الملساء؛ بشكل غالب يوسع الأوردة بالجرعات المنخفضة مما يقلل الحمل القبلي والطلب على الأكسجين',
    halfLife: '1–4 hours (parent); active metabolite isosorbide mononitrate has longer half-life',
    monitoringParameters: [
      'Blood pressure (orthostatic hypotension)',
      'Heart rate',
      'Headache (common, dose-related)',
      'Signs of nitrate tolerance (reduced efficacy with chronic continuous use)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'Avoid alcohol (additive hypotension)'
    ],
    pearls: [
      'ALWAYS ask about recent PDE5 inhibitor use (sildenafil/tadalafil/vardenafil) before administering any nitrate — concurrent use can cause severe, refractory hypotension',
      'A nitrate-free interval of at least 8–12 hours daily (typically overnight) is essential to prevent tolerance — asymmetric dosing schedules (e.g., 7am, 1pm, not evening) achieve this',
      'Headache is extremely common and usually improves with continued use or can be managed with acetaminophen rather than discontinuing therapy',
      'The hydralazine-isosorbide dinitrate combination (BiDil) is specifically indicated as add-on therapy in self-identified Black patients with HFrEF based on the A-HeFT trial showing mortality benefit in this population'
    ]
  },
  {
    id: 'carvedilol',
    genericName: 'Carvedilol',
    genericNameAr: 'كارفيديلول',
    brandNames: ['Coreg', 'كوريج'],
    drugClass: 'Non-Selective Beta-Blocker with Alpha-1 Blocking Activity',
    drugClassAr: 'حاصر بيتا غير انتقائي مع نشاط حاصر ألفا-1',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['cardiology'],
    keyHighlights: [
      'One of only three beta-blockers (with bisoprolol and metoprolol succinate) proven to reduce mortality in heart failure with reduced ejection fraction',
      'Combined alpha-1 and non-selective beta blockade provides additional vasodilation but higher orthostatic hypotension risk than selective beta-blockers',
      'Must be taken with food to slow absorption and reduce peak-related orthostatic hypotension'
    ],
    indications: [
      {
        indication: 'Heart failure with reduced ejection fraction',
        indicationAr: 'قصور القلب بانخفاض الكسر القذفي',
        adultDose: '3.125 mg PO twice daily, double every 2 weeks as tolerated up to 25–50 mg twice daily',
        adultDoseAr: '3.125 ملجم فموي مرتين يوميًا، تُضاعف كل أسبوعين حسب التحمل حتى 25-50 ملجم مرتين يوميًا',
        pediatricDose: 'Not established for heart failure in children',
        pediatricDoseAr: 'غير مستقر لقصور القلب عند الأطفال',
        maxDose: '50 mg twice daily (>85 kg); 25 mg twice daily (≤85 kg)',
        duration: 'Chronic, lifelong in HFrEF',
        route: 'PO'
      },
      {
        indication: 'Hypertension',
        indicationAr: 'ارتفاع ضغط الدم',
        adultDose: '6.25 mg PO twice daily, titrate up to 25 mg twice daily based on response',
        adultDoseAr: '6.25 ملجم فموي مرتين يوميًا، تُزاد حتى 25 ملجم مرتين يوميًا حسب الاستجابة',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '50 mg/day',
        duration: 'Chronic',
        route: 'PO'
      },
      {
        indication: 'Post-myocardial infarction left ventricular dysfunction',
        indicationAr: 'خلل البطين الأيسر بعد احتشاء عضلة القلب',
        adultDose: '6.25 mg PO twice daily, titrate up to 25 mg twice daily as tolerated',
        adultDoseAr: '6.25 ملجم فموي مرتين يوميًا، تُزاد حتى 25 ملجم مرتين يوميًا حسب التحمل',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '25 mg twice daily',
        duration: 'Chronic, lifelong',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; primarily hepatic metabolism',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Contraindicated in severe hepatic impairment (clinically manifest liver disease) — extensively hepatically metabolized',
    contraindications: [
      'Decompensated (acute) heart failure requiring IV inotropic therapy',
      'Severe bradycardia, second- or third-degree AV block (without pacemaker), sick sinus syndrome',
      'Severe hepatic impairment',
      'Severe bronchospastic disease (e.g., asthma requiring bronchodilator therapy) — relative, non-selective beta blockade',
      'Cardiogenic shock',
      'Severe bradycardia (<50 bpm)'
    ],
    mechanismOfAction: 'Non-selective competitive antagonist at beta-1 and beta-2 adrenergic receptors, plus alpha-1 adrenergic receptor blockade, producing combined negative chronotropic/inotropic effect and peripheral vasodilation',
    mechanismOfActionAr: 'مضاد تنافسي غير انتقائي لمستقبلات بيتا-1 وبيتا-2 الأدرينالية، بالإضافة لحصر مستقبلات ألفا-1، مما يُحدث تأثيرًا سلبيًا على معدل ضربات القلب وقوة التقلص وتوسعًا وعائيًا محيطيًا',
    halfLife: '7–10 hours',
    monitoringParameters: [
      'Heart rate and blood pressure, including orthostatic measurements',
      'Signs of worsening heart failure during up-titration',
      'Weight (fluid retention)',
      'Blood glucose in diabetics (can mask hypoglycemia symptoms)',
      'Hepatic function'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Take with food to slow absorption rate and reduce risk of orthostatic hypotension'
    ],
    pearls: [
      'Never initiate in acutely decompensated heart failure — start only once the patient is euvolemic and hemodynamically stable, and uptitrate slowly over weeks',
      'Combined alpha/beta blockade causes more orthostatic hypotension than pure beta-blockers — counsel patients to rise slowly, especially after the first few doses',
      'Along with bisoprolol and metoprolol succinate, one of the three evidence-based beta-blockers for HFrEF mortality reduction — other beta-blockers lack this specific evidence base',
      'Abrupt discontinuation can precipitate rebound angina, hypertension, or arrhythmia — must be tapered when stopping'
    ]
  },
  {
    id: 'succinylcholine',
    genericName: 'Succinylcholine',
    genericNameAr: 'سكسينيل كولين',
    brandNames: ['Anectine', 'Quelicin', 'أنكتين'],
    drugClass: 'Depolarizing Neuromuscular Blocker',
    drugClassAr: 'مرخي عضلي مزيل للاستقطاب',
    category: 'Rx',
    route: ['IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency'],
    keyHighlights: [
      'Fastest onset (~45 seconds) and shortest duration (~5–10 min) of any neuromuscular blocker — ideal for rapid sequence intubation with anticipated difficult airway',
      'Causes transient hyperkalemia — contraindicated in hyperkalemia-prone conditions (burns, crush injury, neuromuscular disease, prolonged immobilization)',
      'Triggers malignant hyperthermia in genetically susceptible patients — a life-threatening hypermetabolic crisis requiring immediate dantrolene'
    ],
    indications: [
      {
        indication: 'Rapid sequence intubation',
        indicationAr: 'التنبيب السريع المتسلسل',
        adultDose: '1–1.5 mg/kg IV push',
        adultDoseAr: '1-1.5 ملجم/كجم دفعة وريدية',
        pediatricDose: '1–2 mg/kg IV (higher mg/kg needed in infants/young children due to larger volume of distribution); 3–4 mg/kg IM if IV access unavailable',
        pediatricDoseAr: '1-2 ملجم/كجم وريدي (جرعة أعلى بالكجم عند الرضع/الأطفال الصغار)؛ 3-4 ملجم/كجم عضلي إذا تعذر الوصول الوريدي',
        maxDose: 'Weight-based; no fixed max for single intubating dose',
        duration: 'Onset ~45 sec, duration 5–10 min',
        route: 'IV'
      },
      {
        indication: 'Brief surgical procedures requiring short-duration paralysis',
        indicationAr: 'عمليات جراحية قصيرة تتطلب شلل عضلي قصير المدى',
        adultDose: '0.3–1.1 mg/kg IV initial, may supplement with continuous infusion 0.5–10 mg/min',
        adultDoseAr: '0.3-1.1 ملجم/كجم وريدي أولية، يمكن إضافة تسريب مستمر 0.5-10 ملجم/دقيقة',
        pediatricDose: 'Weight-based per anesthesia protocol',
        pediatricDoseAr: 'حسب الوزن وفق بروتوكول التخدير',
        maxDose: 'Titrate to procedure duration and train-of-four',
        duration: 'Repeated boluses or infusion as needed intraoperatively',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'Use with caution — avoid in patients with hyperkalemia or at risk of hyperkalemia from renal failure',
      hemodialysis: 'Not significantly dialyzed; use with caution given hyperkalemia risk'
    },
    hepaticAdjustment: 'Prolonged effect possible in severe hepatic impairment or pseudocholinesterase deficiency (reduced drug metabolism) — monitor closely',
    contraindications: [
      'Personal or family history of malignant hyperthermia',
      'Known hyperkalemia or conditions predisposing to hyperkalemia (burns, crush injury, severe trauma, denervating neuromuscular disease, prolonged immobilization >72 hours)',
      'Pseudocholinesterase deficiency (relative — prolonged paralysis)',
      'Penetrating eye injury or acute narrow-angle glaucoma (increases intraocular pressure)',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Can cause rhabdomyolysis, hyperkalemia with cardiac arrest in children with undiagnosed skeletal muscle myopathy (use particularly with caution for elective procedures in pediatric patients); may trigger malignant hyperthermia',
    blackBoxWarningAr: 'قد يسبب انحلال العضلات وفرط بوتاسيوم الدم مع سكتة قلبية عند الأطفال المصابين باعتلال عضلي غير مشخص؛ قد يُحفز فرط الحرارة الخبيث',
    mechanismOfAction: 'Binds and persistently activates nicotinic acetylcholine receptors at the neuromuscular junction, causing sustained depolarization (initial fasciculations) followed by flaccid paralysis as the receptor becomes desensitized',
    mechanismOfActionAr: 'يرتبط بمستقبلات الأسيتيل كولين النيكوتينية في الموصل العصبي العضلي وينشطها باستمرار، مسببًا استقطابًا مستدامًا (رعشات ابتدائية) يتبعه شلل رخو',
    halfLife: '~47 seconds (rapidly hydrolyzed by plasma pseudocholinesterase)',
    monitoringParameters: [
      'Serum potassium before and after administration in at-risk patients',
      'Signs of malignant hyperthermia (rising temperature, tachycardia, muscle rigidity, elevated CO2)',
      'Cardiac rhythm (bradycardia, especially with repeat dosing or in children)',
      'Train-of-four if repeated dosing used',
      'Adequate airway management readiness'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Causes a transient, usually clinically insignificant rise in serum potassium (~0.5 mEq/L) in normal patients — but can cause lethal hyperkalemia in burns, crush injury, or denervating conditions, where rocuronium is strongly preferred instead',
      'Malignant hyperthermia is a rare but life-threatening complication requiring immediate dantrolene administration, active cooling, and discontinuation of all triggering agents',
      'Causes brief muscle fasciculations on administration (from initial depolarization) which can cause post-procedure myalgia — can be blunted with a small "defasciculating" dose of a non-depolarizing agent beforehand, though this is less commonly practiced now',
      'Repeated dosing or infusion can cause bradycardia, especially in children — atropine should be available'
    ]
  },
  {
    id: 'lidocaine',
    genericName: 'Lidocaine',
    genericNameAr: 'ليدوكايين',
    brandNames: ['Xylocaine', 'Lidoderm (patch)', 'زايلوكايين'],
    drugClass: 'Amide Local Anesthetic / Class IB Antiarrhythmic',
    drugClassAr: 'مخدر موضعي من مجموعة الأميد / مضاد لاضطراب نظم القلب من الفئة IB',
    category: 'Rx',
    route: ['IV', 'topical', 'infiltration', 'nerve block'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-17',
    targetSpecialties: ['icu_emergency', 'cardiology'],
    keyHighlights: [
      'Dual clinical identity: most common local anesthetic in medicine AND a second-line IV antiarrhythmic for ventricular arrhythmias',
      'Local anesthetic systemic toxicity (LAST) is a feared complication of regional anesthesia/nerve blocks — treated with IV lipid emulsion',
      'Cleared almost entirely by the liver — toxicity accumulates rapidly in hepatic impairment or reduced hepatic blood flow (e.g., heart failure, shock)'
    ],
    indications: [
      {
        indication: 'Local/regional anesthesia (infiltration, nerve block)',
        indicationAr: 'التخدير الموضعي/الإقليمي (التسريب، الحصار العصبي)',
        adultDose: 'Infiltration: up to 4.5 mg/kg (max 300 mg) without epinephrine; up to 7 mg/kg (max 500 mg) with epinephrine',
        adultDoseAr: 'تسريب: حتى 4.5 ملجم/كجم (بحد أقصى 300 ملجم) بدون إبينفرين؛ حتى 7 ملجم/كجم (بحد أقصى 500 ملجم) مع إبينفرين',
        pediatricDose: '4–4.5 mg/kg (max per adult limits), weight-based',
        pediatricDoseAr: '4-4.5 ملجم/كجم (بحد أقصى الحدود البالغة)، حسب الوزن',
        maxDose: '300 mg without epinephrine; 500 mg with epinephrine (adult)',
        duration: 'Single administration, duration 1–2 hours (longer with epinephrine)',
        route: 'Infiltration/nerve block'
      },
      {
        indication: 'Ventricular arrhythmias (VT/VF, ACLS alternative to amiodarone)',
        indicationAr: 'اضطرابات نظم القلب البطينية (دعم القلب المتقدم، بديل للأميودارون)',
        adultDose: '1–1.5 mg/kg IV bolus, may repeat 0.5–0.75 mg/kg every 5–10 min (max total 3 mg/kg), then infusion 1–4 mg/min',
        adultDoseAr: '1-1.5 ملجم/كجم دفعة وريدية، يمكن تكرار 0.5-0.75 ملجم/كجم كل 5-10 دقائق (بحد أقصى إجمالي 3 ملجم/كجم)، ثم تسريب 1-4 ملجم/دقيقة',
        pediatricDose: '1 mg/kg IV bolus, then infusion 20–50 mcg/kg/min',
        pediatricDoseAr: '1 ملجم/كجم دفعة وريدية، ثم تسريب 20-50 ميكروجرام/كجم/دقيقة',
        maxDose: '3 mg/kg total bolus dosing',
        duration: 'Bolus then continuous infusion until rhythm controlled/transitioned',
        route: 'IV'
      },
      {
        indication: 'Topical anesthesia (minor procedures, pruritus)',
        indicationAr: 'التخدير الموضعي (إجراءات بسيطة، الحكة)',
        adultDose: 'Apply topical gel/patch/cream to intact skin or mucosa as directed, max 3 patches/day (5% patch)',
        adultDoseAr: 'يُطبّق هلام/لاصقة/كريم موضعي على الجلد السليم أو الغشاء المخاطي حسب التوجيه، بحد أقصى 3 لاصقات/يوم',
        pediatricDose: 'Weight-adjusted topical application, avoid large body surface area in infants',
        pediatricDoseAr: 'تطبيق موضعي معدّل حسب الوزن، يُتجنّب على مساحة كبيرة من الجسم عند الرضع',
        maxDose: 'Per product labeling; avoid excessive application area/duration',
        duration: 'As needed per product directions',
        route: 'Topical'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required for single doses; monitor with prolonged IV infusion',
      crclBelow10: 'Use with caution with prolonged IV infusion; active metabolites may accumulate',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce IV infusion rate/maintenance dose significantly in hepatic impairment or reduced hepatic perfusion (heart failure, shock) — primarily hepatically metabolized with risk of toxic accumulation',
    contraindications: [
      'Known hypersensitivity to amide-type local anesthetics',
      'Severe heart block (second- or third-degree, without pacemaker) for IV antiarrhythmic use',
      'Wolff-Parkinson-White syndrome or other accessory pathway arrhythmias (IV use, relative)',
      'Adams-Stokes syndrome'
    ],
    blackBoxWarning: 'Viscous oral lidocaine solution: cases of serious adverse effects including death have occurred from accidental overdose in young children; use exact measuring device and lowest effective dose',
    blackBoxWarningAr: 'محلول الليدوكايين اللزج الفموي: حدثت حالات تأثيرات جانبية خطيرة تشمل الوفاة من جرعة زائدة عرضية عند الأطفال الصغار؛ يجب استخدام أداة قياس دقيقة وأقل جرعة فعالة',
    mechanismOfAction: 'Blocks voltage-gated sodium channels in neuronal membranes (local anesthesia) and in cardiac Purkinje/ventricular tissue (antiarrhythmic), reducing excitability and conduction',
    mechanismOfActionAr: 'يحجب قنوات الصوديوم المعتمدة على الجهد في الأغشية العصبية (التخدير الموضعي) وفي نسيج القلب (مضاد لاضطراب النظم)، مما يقلل القابلية للاستثارة والتوصيل',
    halfLife: '1.5–2 hours (IV, prolonged in hepatic impairment/heart failure)',
    monitoringParameters: [
      'Signs of local anesthetic systemic toxicity (perioral numbness, tinnitus, confusion, seizures, cardiac arrhythmia) during regional techniques',
      'ECG and blood pressure during IV antiarrhythmic use',
      'CNS toxicity signs (drowsiness, confusion, tremor) with elevated serum levels',
      'Hepatic function and perfusion status'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Local anesthetic systemic toxicity (LAST) from inadvertent intravascular injection or excessive dose presents with early CNS signs (perioral numbness, tinnitus) progressing to seizures and cardiac arrest — IV lipid emulsion (Intralipid) is the specific treatment',
      'Always calculate maximum safe dose by weight BEFORE performing nerve blocks or large-volume infiltration, especially in combination with other local anesthetics',
      'Addition of epinephrine prolongs duration and reduces systemic absorption/peak levels by causing local vasoconstriction — but should be avoided in digits, nose, ears, penis (end-arterial areas)',
      'As a Class IB antiarrhythmic, now a second-line option after amiodarone for shock-refractory VF/pulseless VT in ACLS'
    ]
  },
  {
    id: 'hydrocortisone',
    genericName: 'Hydrocortisone',
    genericNameAr: 'هيدروكورتيزون',
    brandNames: ['Solu-Cortef', 'Cortef', 'سولوكورتيف'],
    drugClass: 'Short-Acting Corticosteroid (Glucocorticoid with Mineralocorticoid Activity)',
    drugClassAr: 'كورتيكوستيرويد قصير المفعول (له نشاط مشابه للألدوستيرون)',
    category: 'Rx',
    route: ['IV', 'IM', 'PO', 'topical'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['icu_emergency', 'internal_medicine'],
    keyHighlights: [
      'First-line for adrenal insufficiency (Addisonian crisis) and physiologic replacement — closest glucocorticoid to endogenous cortisol',
      'Retains significant mineralocorticoid activity unlike dexamethasone/methylprednisolone, making it preferred for adrenal crisis',
      'Stress-dose hydrocortisone is standard in septic shock refractory to fluids/vasopressors'
    ],
    indications: [
      {
        indication: 'Acute adrenal insufficiency (Addisonian crisis)',
        indicationAr: 'قصور الغدة الكظرية الحاد (نوبة أديسون)',
        adultDose: '100 mg IV bolus, then 50 mg IV every 6 hours (or 200 mg/24hr continuous infusion)',
        adultDoseAr: '100 ملجم دفعة وريدية، ثم 50 ملجم وريدي كل 6 ساعات (أو 200 ملجم/24 ساعة تسريب مستمر)',
        pediatricDose: '1–2 mg/kg IV bolus, then 25–150 mg/day divided per age/weight',
        pediatricDoseAr: '1-2 ملجم/كجم دفعة وريدية، ثم 25-150 ملجم/يوم مقسمة حسب العمر/الوزن',
        maxDose: '200 mg/day typically in crisis, tapered rapidly',
        duration: '24–72 hours then transition to maintenance oral replacement',
        route: 'IV'
      },
      {
        indication: 'Chronic adrenal insufficiency (maintenance replacement)',
        indicationAr: 'قصور الغدة الكظرية المزمن (العلاج التعويضي)',
        adultDose: '15–25 mg/day PO divided (e.g., 10–15 mg AM, 5–10 mg afternoon)',
        adultDoseAr: '15-25 ملجم/يوم فموي مقسمة (مثل 10-15 ملجم صباحًا، 5-10 ملجم بعد الظهر)',
        pediatricDose: '6–10 mg/m²/day PO divided, specialist-guided',
        pediatricDoseAr: '6-10 ملجم/م²/يوم فموي مقسمة، بإشراف متخصص',
        maxDose: 'Individualized; increase 2–3x during physiologic stress (illness, surgery)',
        duration: 'Lifelong',
        route: 'PO'
      },
      {
        indication: 'Septic shock, refractory to fluids/vasopressors (stress-dose steroids)',
        indicationAr: 'الصدمة الإنتانية المعندة على السوائل والرافعات الوعائية',
        adultDose: '50 mg IV every 6 hours or 200 mg/day continuous infusion',
        adultDoseAr: '50 ملجم وريدي كل 6 ساعات أو 200 ملجم/يوم تسريب مستمر',
        pediatricDose: 'Specialist ICU-guided weight-based dosing',
        pediatricDoseAr: 'جرعة حسب الوزن بإشراف العناية المركزة',
        maxDose: '200–300 mg/day',
        duration: 'Until vasopressor independence, then taper',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; monitor fluid/electrolyte status',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment typically required; monitor closely in severe hepatic impairment',
    contraindications: [
      'Systemic fungal infections (unless life-threatening and specifically indicated)',
      'Known hypersensitivity to hydrocortisone',
      'Live vaccine administration during high-dose therapy (relative)'
    ],
    mechanismOfAction: 'Binds intracellular glucocorticoid receptors, modulating gene transcription to suppress inflammatory mediators; also binds mineralocorticoid receptors in the renal tubule promoting sodium retention and potassium excretion',
    mechanismOfActionAr: 'يرتبط بمستقبلات الجلوكوكورتيكويد داخل الخلايا، معدّلًا نسخ الجينات لتثبيط الوسائط الالتهابية؛ كما يرتبط بمستقبلات الألدوستيرون في الكلى محفزًا احتباس الصوديوم وطرح البوتاسيوم',
    halfLife: '1.5–2 hours (biologic effect lasts 8–12 hours)',
    monitoringParameters: [
      'Blood pressure and volume status',
      'Serum electrolytes (sodium, potassium)',
      'Blood glucose',
      'Signs of infection (can be masked by steroid use)',
      'Signs of adrenal crisis resolution (hemodynamic stability)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Take oral doses with food to reduce GI upset'
    ],
    pearls: [
      'Unlike dexamethasone, hydrocortisone has substantial mineralocorticoid activity — it is the preferred agent for adrenal crisis since it addresses both glucocorticoid and mineralocorticoid deficiency simultaneously',
      'Patients on chronic replacement must be educated on "sick day rules" — double or triple their dose during illness, fever, or before surgery to mimic physiologic stress response',
      'Never abruptly stop chronic corticosteroid therapy — risk of precipitating adrenal crisis; taper gradually',
      'If adrenal crisis is suspected but diagnosis unconfirmed, treat empirically with hydrocortisone immediately rather than delaying for cosyntropin stimulation test results'
    ]
  },
  {
    id: 'desmopressin',
    genericName: 'Desmopressin (DDAVP)',
    genericNameAr: 'ديسموبريسين',
    brandNames: ['DDAVP', 'Stimate', 'ديدافب'],
    drugClass: 'Synthetic Vasopressin Analog (V2-Selective)',
    drugClassAr: 'نظير تخليقي للفازوبريسين (انتقائي لمستقبلات V2)',
    category: 'Rx',
    route: ['IV', 'intranasal', 'PO', 'SC'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine', 'pediatrics'],
    keyHighlights: [
      'Treatment of choice for central diabetes insipidus — V2-selective so lacks the vasoconstrictive (V1) effects of vasopressin',
      'Also used in mild hemophilia A and von Willebrand disease to release stored factor VIII/vWF from endothelium',
      'Severe hyponatremia risk with excessive free water intake — fluid restriction counseling is essential'
    ],
    indications: [
      {
        indication: 'Central diabetes insipidus',
        indicationAr: 'البوال التفهي المركزي',
        adultDose: '0.1–0.4 mg PO 2–3 times daily, or 10–40 mcg intranasal divided 1–2 times daily',
        adultDoseAr: '0.1-0.4 ملجم فموي 2-3 مرات يوميًا، أو 10-40 ميكروجرام أنفي مقسمة 1-2 مرة يوميًا',
        pediatricDose: '0.05 mg PO twice daily initially, titrate; intranasal weight-based per specialist',
        pediatricDoseAr: '0.05 ملجم فموي مرتين يوميًا مبدئيًا، تُعدّل؛ الأنفي حسب الوزن بإشراف متخصص',
        maxDose: '1.2 mg/day PO (highly individualized)',
        duration: 'Chronic, lifelong',
        route: 'PO/intranasal'
      },
      {
        indication: 'Mild hemophilia A / von Willebrand disease (bleeding prophylaxis/treatment)',
        indicationAr: 'الهيموفيليا الخفيفة A / داء فون ويلبراند (الوقاية/علاج النزيف)',
        adultDose: '0.3 mcg/kg IV infusion over 15–30 min, or 150–300 mcg intranasal single dose before procedure',
        adultDoseAr: '0.3 ميكروجرام/كجم تسريب وريدي خلال 15-30 دقيقة، أو 150-300 ميكروجرام أنفي جرعة واحدة قبل الإجراء',
        pediatricDose: '0.3 mcg/kg IV, weight-based (same as adult per kg)',
        pediatricDoseAr: '0.3 ميكروجرام/كجم وريدي، حسب الوزن (نفس جرعة البالغين بالكجم)',
        maxDose: 'Single dose typically, may repeat once after 6–24 hours (tachyphylaxis with repeated use)',
        duration: 'Single dose pre-procedure or as needed for minor bleeding',
        route: 'IV/intranasal'
      },
      {
        indication: 'Primary nocturnal enuresis',
        indicationAr: 'التبول اللا إرادي الليلي الأساسي',
        adultDose: 'Not typically applicable (pediatric indication)',
        adultDoseAr: 'غير مطبق عادة (دواعي استخدام عند الأطفال)',
        pediatricDose: '0.2 mg PO at bedtime, titrate up to 0.6 mg if needed (age ≥6 years)',
        pediatricDoseAr: '0.2 ملجم فموي عند النوم، تُزاد حتى 0.6 ملجم حسب الحاجة (عمر 6 سنوات فأكبر)',
        maxDose: '0.6 mg PO at bedtime',
        duration: 'Chronic with periodic reassessment; fluid restriction after evening dose essential',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Use with caution; increased risk of hyponatremia/fluid retention',
      crclBelow10: 'Avoid if possible; significantly increased hyponatremia risk',
      hemodialysis: 'Not dialyzed; use with extreme caution given fluid balance concerns'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Moderate to severe renal impairment (relative — increased hyponatremia risk)',
      'Hyponatremia or history of hyponatremia',
      'Syndrome of inappropriate antidiuretic hormone secretion (SIADH)',
      'Habitual or psychogenic polydipsia',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Hyponatremia and seizures have occurred, particularly in children and elderly, due to excessive fluid retention — fluid restriction is essential, especially for the nocturnal enuresis indication',
    blackBoxWarningAr: 'حدث نقص صوديوم الدم ونوبات تشنجية، خاصة عند الأطفال والمسنين، بسبب احتباس السوائل المفرط - تقييد السوائل ضروري خاصة لدواعي التبول الليلي',
    mechanismOfAction: 'Selectively activates V2 receptors in renal collecting ducts, increasing water reabsorption via aquaporin channels; also releases von Willebrand factor and factor VIII from vascular endothelial storage sites with minimal V1 (vasopressor) activity',
    mechanismOfActionAr: 'ينشط انتقائيًا مستقبلات V2 في القنوات الكلوية الجامعة، مما يزيد إعادة امتصاص الماء؛ كما يُحرر عامل فون ويلبراند والعامل الثامن من الخلايا البطانية مع نشاط ضئيل على مستقبلات V1',
    halfLife: '2–4 hours (IV); longer with intranasal/oral',
    monitoringParameters: [
      'Serum sodium (baseline and periodically, especially early in therapy)',
      'Urine output and osmolality in diabetes insipidus',
      'Fluid intake — counsel on restriction, especially evening doses',
      'Signs of hyponatremia (headache, confusion, seizures)',
      'Factor VIII/vWF levels when used for bleeding disorders'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Fluid intake should be limited to only what is needed to satisfy thirst while on desmopressin — excess free water intake combined with the drug\'s antidiuretic effect is the main cause of dangerous hyponatremia',
      'Tachyphylaxis (reduced response) occurs with repeated dosing for bleeding indications within 24–48 hours, limiting its use to occasional bleeding episodes or pre-procedure prophylaxis rather than chronic hemostasis',
      'Preferred over vasopressin for diabetes insipidus because its V2 selectivity avoids the vasoconstrictive/coronary ischemia risk of V1 activation',
      'Intranasal spray and oral tablet are NOT interchangeable on a 1:1 mcg/mg basis — dosing must be specifically converted'
    ]
  },
  {
    id: 'oxytocin',
    genericName: 'Oxytocin',
    genericNameAr: 'أوكسيتوسين',
    brandNames: ['Pitocin', 'Syntocinon', 'بيتوسين'],
    drugClass: 'Uterotonic Hormone (Posterior Pituitary Hormone)',
    drugClassAr: 'هرمون منشط لتقلص الرحم',
    category: 'Rx',
    route: ['IV infusion', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['icu_emergency', 'nursing'],
    keyHighlights: [
      'First-line uterotonic for labor induction/augmentation and postpartum hemorrhage prevention/treatment',
      'High-alert medication — overdose can cause uterine hyperstimulation, fetal distress, and uterine rupture',
      'Rapid IV push of undiluted oxytocin can cause severe hypotension and reflex tachycardia — always given as a controlled infusion'
    ],
    indications: [
      {
        indication: 'Labor induction/augmentation',
        indicationAr: 'تحريض/تعزيز المخاض',
        adultDose: 'Initial 0.5–2 milliunits/min IV infusion, titrate every 15–60 min by 1–2 milliunits/min per protocol',
        adultDoseAr: 'بداية 0.5-2 ملي وحدة/دقيقة تسريب وريدي، تُعدّل كل 15-60 دقيقة بزيادة 1-2 ملي وحدة/دقيقة حسب البروتوكول',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: 'Typically capped at 20–40 milliunits/min per institutional protocol',
        duration: 'Continuous infusion throughout labor, titrated to contraction pattern',
        route: 'IV infusion'
      },
      {
        indication: 'Postpartum hemorrhage prevention (active management of third stage)',
        indicationAr: 'الوقاية من نزيف ما بعد الولادة (الإدارة الفعالة للمرحلة الثالثة)',
        adultDose: '10 units IM, or 10–40 units in 500–1000 mL IV fluid infused after delivery',
        adultDoseAr: '10 وحدة عضلي، أو 10-40 وحدة في 500-1000 مل سوائل وريدية بعد الولادة',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '40 units/1000 mL infusion typical maximum concentration',
        duration: 'Single dose/short infusion immediately after delivery',
        route: 'IM/IV infusion'
      },
      {
        indication: 'Postpartum hemorrhage treatment (active bleeding)',
        indicationAr: 'علاج نزيف ما بعد الولادة (نزيف نشط)',
        adultDose: '10–40 units in 500–1000 mL IV fluid, infused rapidly, plus uterine massage',
        adultDoseAr: '10-40 وحدة في 500-1000 مل سوائل وريدية، تُسرّب بسرعة، مع تدليك الرحم',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: 'Per institutional PPH protocol; add second-line agents (methylergonovine, misoprostol, tranexamic acid) if unresponsive',
        duration: 'Until bleeding controlled',
        route: 'IV infusion'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; monitor fluid balance',
      hemodialysis: 'Not dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Significant cephalopelvic disproportion or fetal malposition preventing vaginal delivery',
      'Fetal distress where delivery is not imminent',
      'Unfavorable fetal positions (e.g., transverse lie) undeliverable without conversion',
      'Hypertonic or hyperactive uterus',
      'Prior classical cesarean section or significant uterine surgery (relative — rupture risk)'
    ],
    blackBoxWarning: 'Should not be used for elective labor induction without medical indication; inappropriate use can cause uterine hyperstimulation, fetal distress, uterine rupture, and water intoxication with high-dose prolonged infusion',
    blackBoxWarningAr: 'يجب عدم استخدامه لتحريض الولادة الاختياري بدون مؤشر طبي؛ الاستخدام غير الملائم قد يسبب فرط تحفيز الرحم وضيق الجنين وتمزق الرحم وتسمم مائي مع التسريب المطول بجرعات عالية',
    mechanismOfAction: 'Binds oxytocin receptors on uterine myometrium, increasing intracellular calcium and triggering rhythmic smooth muscle contractions; also causes milk ejection via receptors in mammary myoepithelial cells',
    mechanismOfActionAr: 'يرتبط بمستقبلات الأوكسيتوسين في عضلة الرحم، مما يزيد الكالسيوم داخل الخلايا ويُحدث تقلصات عضلية منتظمة؛ كما يسبب إفراز الحليب عبر مستقبلات في الخلايا العضلية الطلائية للثدي',
    halfLife: '1–6 minutes',
    monitoringParameters: [
      'Uterine contraction frequency, duration, and intensity (tocodynamometry)',
      'Fetal heart rate (continuous monitoring during induction/augmentation)',
      'Blood pressure (hypotension with rapid undiluted IV push)',
      'Signs of uterine hyperstimulation/tetany',
      'Fluid balance/serum sodium with prolonged high-dose use (water intoxication risk)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Always administer via controlled infusion pump, never as a rapid IV push of concentrated solution — this has caused severe maternal hypotension and cardiovascular collapse',
      'Continuous electronic fetal monitoring is mandatory during administration due to the hyperstimulation/fetal distress risk',
      'Has a very short half-life (minutes), so uterine tone normalizes quickly after stopping the infusion if hyperstimulation occurs',
      'Prolonged infusion of large volumes of hypotonic IV fluid carrying oxytocin can rarely cause water intoxication/hyponatremia due to oxytocin\'s structural similarity to vasopressin (weak ADH-like effect)'
    ]
  },
  {
    id: 'misoprostol',
    genericName: 'Misoprostol',
    genericNameAr: 'ميزوبروستول',
    brandNames: ['Cytotec', 'سايتوتك'],
    drugClass: 'Synthetic Prostaglandin E1 Analog',
    drugClassAr: 'نظير تخليقي للبروستاغلاندين E1',
    category: 'Rx',
    route: ['PO', 'sublingual', 'rectal', 'vaginal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['icu_emergency', 'internal_medicine'],
    keyHighlights: [
      'Dual clinical role: NSAID-induced gastric ulcer prevention AND obstetric uterotonic (second-line PPH treatment, cervical ripening, medical abortion)',
      'Absolute contraindication in pregnancy for the GI indication — potent abortifacient/uterotonic effect',
      'Inexpensive, heat-stable, and does not require refrigeration — valuable for postpartum hemorrhage treatment in resource-limited settings'
    ],
    indications: [
      {
        indication: 'NSAID-induced gastric ulcer prevention',
        indicationAr: 'الوقاية من قرحة المعدة الناتجة عن مضادات الالتهاب غير الستيرويدية',
        adultDose: '200 mcg PO 4 times daily with food, for the duration of NSAID therapy',
        adultDoseAr: '200 ميكروجرام فموي 4 مرات يوميًا مع الطعام، طوال مدة علاج مضادات الالتهاب',
        pediatricDose: 'Not established for this indication',
        pediatricDoseAr: 'غير مستقر لهذا الاستخدام',
        maxDose: '800 mcg/day',
        duration: 'Duration of concurrent NSAID therapy',
        route: 'PO'
      },
      {
        indication: 'Postpartum hemorrhage (second-line, when oxytocin unavailable or ineffective)',
        indicationAr: 'نزيف ما بعد الولادة (خط ثاني، عندما يكون الأوكسيتوسين غير متوفر أو غير فعال)',
        adultDose: '800–1000 mcg rectal or sublingual single dose',
        adultDoseAr: '800-1000 ميكروجرام شرجي أو تحت اللسان جرعة واحدة',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '1000 mcg single dose',
        duration: 'Single dose',
        route: 'Rectal/sublingual'
      },
      {
        indication: 'Cervical ripening / labor induction',
        indicationAr: 'تنضيج عنق الرحم / تحريض المخاض',
        adultDose: '25 mcg vaginal every 3–6 hours, or 25–50 mcg oral every 4 hours',
        adultDoseAr: '25 ميكروجرام مهبلي كل 3-6 ساعات، أو 25-50 ميكروجرام فموي كل 4 ساعات',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: 'Per institutional labor induction protocol',
        duration: 'Repeated dosing until adequate cervical ripening/labor established',
        route: 'Vaginal/PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Pregnancy, when used for the gastric ulcer prevention indication',
      'Prior cesarean section or major uterine surgery, when used for labor induction (rupture risk)',
      'Known hypersensitivity to prostaglandins',
      'Known allergy to misoprostol'
    ],
    blackBoxWarning: 'Can cause abortion, birth defects, or uterine rupture when used for labor induction/cervical ripening in women with a prior cesarean delivery or major uterine surgery; must not be used for GI ulcer prevention during pregnancy',
    blackBoxWarningAr: 'قد يسبب إجهاضًا أو تشوهات خلقية أو تمزق الرحم عند استخدامه لتحريض المخاض عند النساء اللاتي سبق لهن ولادة قيصرية أو جراحة رحمية كبرى؛ يجب عدم استخدامه للوقاية من قرحة المعدة أثناء الحمل',
    mechanismOfAction: 'Synthetic PGE1 analog that increases gastric mucus and bicarbonate secretion while inhibiting gastric acid secretion (cytoprotection); also stimulates uterine smooth muscle contraction and cervical ripening via prostaglandin EP receptors',
    mechanismOfActionAr: 'نظير تخليقي للبروستاغلاندين E1 يزيد إفراز المخاط والبيكربونات المعدي ويثبط إفراز الحمض؛ كما يحفز تقلص عضلة الرحم وتنضيج عنق الرحم',
    halfLife: '20–40 minutes',
    monitoringParameters: [
      'GI symptoms (diarrhea, cramping — common with GI indication)',
      'Uterine activity and fetal heart rate when used obstetrically',
      'Signs of uterine hyperstimulation or rupture',
      'Pregnancy status before initiating for GI indication'
    ],
    pregnancyCategory: 'X',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Take with food when used for GI ulcer prevention to reduce diarrhea'
    ],
    pearls: [
      'Pregnancy category X specifically for the gastric ulcer prevention indication — women of childbearing potential must have a negative pregnancy test and use effective contraception before starting for this use',
      'Heat-stable and inexpensive, making it a critical tool for postpartum hemorrhage management in settings without reliable cold-chain storage for oxytocin',
      'Diarrhea and abdominal cramping are very common with oral dosing — often dose-limiting for the GI indication',
      'Also used (often in combination with mifepristone) for medical termination of pregnancy and management of early pregnancy loss under appropriate protocols'
    ]
  },
  {
    id: 'etomidate',
    genericName: 'Etomidate',
    genericNameAr: 'إيتوميديت',
    brandNames: ['Amidate', 'أميديت'],
    drugClass: 'Imidazole-Derivative IV Anesthetic Induction Agent',
    drugClassAr: 'عامل تخدير وريدي حثي من مشتقات الإيميدازول',
    category: 'Rx',
    route: ['IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['icu_emergency'],
    keyHighlights: [
      'Preferred induction agent for rapid sequence intubation in hemodynamically unstable patients due to minimal cardiovascular depression',
      'Transiently suppresses adrenal cortisol synthesis (11-beta-hydroxylase inhibition) — a single dose\'s clinical significance remains debated but is a known consideration in septic shock',
      'No analgesic properties — must be paired with an analgesic/opioid for painful procedures'
    ],
    indications: [
      {
        indication: 'Rapid sequence intubation induction',
        indicationAr: 'حث التنبيب السريع المتسلسل',
        adultDose: '0.2–0.3 mg/kg IV push',
        adultDoseAr: '0.2-0.3 ملجم/كجم دفعة وريدية',
        pediatricDose: '0.2–0.3 mg/kg IV (safety/efficacy in children <10 years less established, used with caution)',
        pediatricDoseAr: '0.2-0.3 ملجم/كجم وريدي (الأمان والفعالية أقل ثباتًا تحت عمر 10 سنوات، يُستخدم بحذر)',
        maxDose: 'Weight-based; typically 20–40 mg in an average adult',
        duration: 'Onset 15–45 sec, duration 3–12 min',
        route: 'IV'
      },
      {
        indication: 'Procedural sedation (brief painful procedures, with analgesia)',
        indicationAr: 'التسكين للإجراءات (إجراءات مؤلمة قصيرة، مع مسكن)',
        adultDose: '0.1–0.15 mg/kg IV, may repeat smaller doses as needed',
        adultDoseAr: '0.1-0.15 ملجم/كجم وريدي، يمكن تكرار جرعات أصغر حسب الحاجة',
        pediatricDose: '0.2–0.3 mg/kg IV, specialist-guided for procedural sedation',
        pediatricDoseAr: '0.2-0.3 ملجم/كجم وريدي، بإشراف متخصص للتسكين الإجرائي',
        maxDose: 'Titrate to effect; cumulative dosing limited by myoclonus/adrenal suppression concerns',
        duration: 'Single or repeated small boluses for brief procedures',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No formal dose adjustment required; use with caution in severe hepatic impairment',
    contraindications: [
      'Known hypersensitivity to etomidate',
      'Relative caution in septic shock given adrenal suppression concerns (clinical significance debated, often still used as single induction dose)'
    ],
    mechanismOfAction: 'Potentiates GABA-A receptor-mediated chloride currents in the CNS, producing rapid hypnosis with relative hemodynamic stability compared to other induction agents',
    mechanismOfActionAr: 'يعزز تيارات الكلوريد المعتمدة على مستقبلات GABA-A في الجهاز العصبي المركزي، منتجًا تنويمًا سريعًا مع استقرار نسبي في الدورة الدموية مقارنة بعوامل الحث الأخرى',
    halfLife: '2.6–5 hours (clinical effect much shorter due to redistribution)',
    monitoringParameters: [
      'Blood pressure and heart rate (generally stable, still monitor)',
      'Myoclonic movements during induction (common, usually benign)',
      'Adequacy of sedation/need for additional analgesia',
      'Signs of adrenal insufficiency with repeated dosing or in critically ill patients'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Minimal effect on blood pressure and cardiac output makes it the induction agent of choice in hypotensive, hypovolemic, or cardiac-compromised patients undergoing RSI',
      'Myoclonic movements during induction are common and can be mistaken for seizure activity — generally benign and self-limited',
      'Does not provide any analgesia — always co-administer an opioid or other analgesic for painful stimuli',
      'A single induction dose causes transient adrenal suppression lasting several hours; while associated with some mortality signal in sepsis literature, it remains widely used as a one-time RSI induction agent given its hemodynamic advantages'
    ]
  },
  {
    id: 'dexamethasone',
    genericName: 'Dexamethasone',
    genericNameAr: 'ديكساميثازون',
    brandNames: ['Decadron', 'ديكادرون'],
    drugClass: 'Long-Acting Corticosteroid (Glucocorticoid, Minimal Mineralocorticoid Activity)',
    drugClassAr: 'كورتيكوستيرويد طويل المفعول (نشاط جلوكوكورتيكويد قوي، نشاط ألدوستيروني ضئيل)',
    category: 'Rx',
    route: ['PO', 'IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['icu_emergency', 'oncology', 'internal_medicine'],
    keyHighlights: [
      'Reduced mortality in COVID-19 patients requiring supplemental oxygen or mechanical ventilation (RECOVERY trial)',
      'Preferred steroid for cerebral edema (vasogenic, from tumors) due to good CNS penetration and minimal mineralocorticoid-related fluid retention',
      'Standard component of antiemetic prophylaxis for highly emetogenic chemotherapy regimens'
    ],
    indications: [
      {
        indication: 'COVID-19 (hypoxemic, requiring supplemental oxygen)',
        indicationAr: 'كوفيد-19 (نقص الأكسجين، يتطلب أكسجين تكميلي)',
        adultDose: '6 mg PO/IV once daily for up to 10 days',
        adultDoseAr: '6 ملجم فموي/وريدي مرة يوميًا لمدة تصل إلى 10 أيام',
        pediatricDose: '0.15 mg/kg/day (max 6 mg) once daily, specialist-guided',
        pediatricDoseAr: '0.15 ملجم/كجم/يوم (بحد أقصى 6 ملجم) مرة يوميًا، بإشراف متخصص',
        maxDose: '6 mg/day',
        duration: 'Up to 10 days or until discharge',
        route: 'PO/IV'
      },
      {
        indication: 'Cerebral edema (tumor-associated, vasogenic)',
        indicationAr: 'وذمة المخ (المرتبطة بالورم)',
        adultDose: '10 mg IV loading, then 4–6 mg IV/PO every 6 hours, taper once stable',
        adultDoseAr: '10 ملجم وريدي جرعة تحميل، ثم 4-6 ملجم وريدي/فموي كل 6 ساعات، تُدرّج عند الاستقرار',
        pediatricDose: '1–2 mg/kg loading (max 16 mg), then 1–1.5 mg/kg/day divided every 4–6 hours',
        pediatricDoseAr: '1-2 ملجم/كجم جرعة تحميل (بحد أقصى 16 ملجم)، ثم 1-1.5 ملجم/كجم/يوم مقسمة كل 4-6 ساعات',
        maxDose: '16 mg/day (varies by severity)',
        duration: 'Days to weeks, taper based on response and imaging',
        route: 'IV/PO'
      },
      {
        indication: 'Chemotherapy-induced nausea/vomiting prophylaxis',
        indicationAr: 'الوقاية من الغثيان والقيء الناتج عن العلاج الكيميائي',
        adultDose: '12–20 mg IV/PO before chemotherapy, then 8 mg daily for 2–4 days post-chemo',
        adultDoseAr: '12-20 ملجم وريدي/فموي قبل العلاج الكيميائي، ثم 8 ملجم يوميًا لـ 2-4 أيام بعد العلاج',
        pediatricDose: '10 mg/m² (max 20 mg) IV before chemotherapy, specialist-guided',
        pediatricDoseAr: '10 ملجم/م² (بحد أقصى 20 ملجم) وريدي قبل العلاج الكيميائي، بإشراف متخصص',
        maxDose: '20 mg per dose',
        duration: 'Pre-chemo plus 2–4 days post as combination antiemetic regimen',
        route: 'IV/PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment typically required; monitor closely in severe hepatic impairment',
    contraindications: [
      'Systemic fungal infections',
      'Known hypersensitivity to dexamethasone or sulfite components',
      'Live vaccine administration during high-dose therapy (relative)',
      'Epidural administration (not approved)'
    ],
    blackBoxWarning: 'Epidural administration not approved and associated with serious neurologic events including spinal cord infarction, paraplegia, and death',
    blackBoxWarningAr: 'الإعطاء فوق الجافية غير معتمد ويرتبط بأحداث عصبية خطيرة تشمل احتشاء النخاع الشوكي والشلل النصفي والوفاة',
    mechanismOfAction: 'Potent, highly selective glucocorticoid receptor agonist with minimal mineralocorticoid activity; suppresses multiple inflammatory pathways including cytokine production, leukocyte migration, and vascular permeability',
    mechanismOfActionAr: 'منشط قوي وانتقائي لمستقبلات الجلوكوكورتيكويد مع نشاط ألدوستيروني ضئيل؛ يثبط مسارات التهابية متعددة تشمل إفراز السيتوكينات وهجرة الخلايا البيضاء ونفاذية الأوعية',
    halfLife: '36–54 hours (biologic)',
    monitoringParameters: [
      'Blood glucose (hyperglycemia common)',
      'Signs of infection (can be masked)',
      'Mental status changes (steroid-induced psychosis/mood changes)',
      'GI symptoms (consider PPI/H2 blocker prophylaxis with prolonged use)',
      'Bone density with prolonged chronic use'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Take with food to reduce GI upset'
    ],
    pearls: [
      'Minimal mineralocorticoid activity compared to hydrocortisone makes it preferable when fluid retention/hypokalemia must be avoided, but unsuitable as sole therapy for adrenal crisis (lacks adequate mineralocorticoid replacement)',
      'Long biologic half-life allows once-daily dosing, improving adherence compared to shorter-acting steroids requiring multiple daily doses',
      'High potency relative to other corticosteroids (dexamethasone 0.75 mg ≈ hydrocortisone 20 mg) — always double-check equivalency when switching steroids',
      'Can falsely suppress cosyntropin (ACTH) stimulation test results and interferes with dexamethasone suppression testing for Cushing syndrome if timing is not carefully controlled'
    ]
  },
  {
    id: 'alprazolam',
    genericName: 'Alprazolam',
    genericNameAr: 'ألبرازولام',
    brandNames: ['Xanax', 'زاناكس'],
    drugClass: 'Benzodiazepine (Short-Acting)',
    drugClassAr: 'بنزوديازيبين قصير المفعول',
    category: 'Controlled',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'High potency and short half-life give rapid symptom relief but also the highest dependence/withdrawal risk among commonly used benzodiazepines',
      'First-line acute treatment for panic disorder, though SSRIs/SNRIs are preferred for long-term management',
      'Interdose withdrawal/rebound anxiety is common due to short half-life, often driving dose escalation'
    ],
    indications: [
      {
        indication: 'Panic disorder',
        indicationAr: 'اضطراب الهلع',
        adultDose: '0.5 mg PO three times daily initially, titrate every 3–4 days, usual range 1–4 mg/day divided',
        adultDoseAr: '0.5 ملجم فموي 3 مرات يوميًا مبدئيًا، تُزاد كل 3-4 أيام، المعدل المعتاد 1-4 ملجم/يوم مقسمة',
        pediatricDose: 'Not established in children',
        pediatricDoseAr: 'غير مستقر عند الأطفال',
        maxDose: '10 mg/day in severe cases (rarely needed)',
        duration: 'Short-term preferred; reassess chronic use regularly',
        route: 'PO'
      },
      {
        indication: 'Generalized anxiety disorder (short-term)',
        indicationAr: 'اضطراب القلق المعمم (قصير المدى)',
        adultDose: '0.25–0.5 mg PO three times daily, titrate as needed',
        adultDoseAr: '0.25-0.5 ملجم فموي 3 مرات يوميًا، تُزاد حسب الحاجة',
        pediatricDose: 'Not established in children',
        pediatricDoseAr: 'غير مستقر عند الأطفال',
        maxDose: '4 mg/day',
        duration: 'Short-term (days to weeks), avoid prolonged continuous use',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'Use with caution; start at lower dose',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose and/or extend dosing interval in hepatic impairment — elimination half-life significantly prolonged',
    contraindications: [
      'Narrow-angle glaucoma',
      'Concurrent use with ketoconazole or itraconazole (strong CYP3A4 inhibitors)',
      'Severe respiratory insufficiency',
      'Known hypersensitivity to benzodiazepines'
    ],
    blackBoxWarning: 'Concomitant use with opioids may result in profound sedation, respiratory depression, coma, and death; risk of abuse, misuse, and addiction; physical dependence and withdrawal (including seizures) with abrupt discontinuation',
    blackBoxWarningAr: 'الاستخدام المصاحب مع الأفيونيات قد يؤدي إلى تخدير شديد وتثبيط تنفسي وغيبوبة ووفاة؛ خطر التعاطي وسوء الاستخدام والإدمان؛ الاعتماد الجسدي والانسحاب (يشمل النوبات) مع التوقف المفاجئ',
    mechanismOfAction: 'Enhances GABA-A receptor-mediated chloride influx by binding the benzodiazepine binding site, increasing the frequency of channel opening and producing anxiolytic, sedative, and anticonvulsant effects',
    mechanismOfActionAr: 'يعزز تدفق الكلوريد عبر مستقبلات GABA-A بالارتباط بموقع البنزوديازيبين، منتجًا تأثيرات مزيلة للقلق ومهدئة ومضادة للتشنج',
    halfLife: '11–16 hours',
    monitoringParameters: [
      'Level of sedation/cognitive impairment',
      'Signs of dependence, tolerance, or misuse',
      'Interdose withdrawal symptoms (rebound anxiety between doses)',
      'Respiratory status, especially with concurrent opioids/CNS depressants',
      'Fall risk in elderly patients'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'Avoid alcohol (additive CNS/respiratory depression)',
      'Avoid grapefruit juice (increases alprazolam levels via CYP3A4 inhibition)'
    ],
    pearls: [
      'Short half-life causes interdose rebound anxiety more than longer-acting benzodiazepines (e.g., clonazepam), which can drive dose escalation and makes it a higher-risk agent for dependence',
      'Never abruptly discontinue after regular use — taper gradually to avoid withdrawal seizures, which can be life-threatening',
      'SSRIs/SNRIs remain first-line for long-term panic disorder management; benzodiazepines are best reserved for acute/bridge therapy',
      'Significant abuse potential and street value — prescribe the smallest effective quantity and monitor closely, especially with concurrent opioid use given fatal respiratory depression risk'
    ]
  },
  {
    id: 'venlafaxine',
    genericName: 'Venlafaxine',
    genericNameAr: 'فينلافاكسين',
    brandNames: ['Effexor', 'إيفكسور'],
    drugClass: 'Serotonin-Norepinephrine Reuptake Inhibitor (SNRI)',
    drugClassAr: 'مثبط إعادة امتصاص السيروتونين والنورإبينفرين',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Dose-dependent pharmacology: primarily serotonergic at low doses, with increasing noradrenergic effect at higher doses (>150 mg/day)',
      'One of the most notorious antidepressants for severe discontinuation syndrome — must be tapered very slowly',
      'Dose-related increase in blood pressure, particularly at higher doses — monitor BP'
    ],
    indications: [
      {
        indication: 'Major depressive disorder',
        indicationAr: 'اضطراب الاكتئاب الشديد',
        adultDose: 'IR: 75 mg/day divided 2–3 times, titrate; XR: 75 mg once daily, titrate to 150–225 mg/day',
        adultDoseAr: 'سريع المفعول: 75 ملجم/يوم مقسمة 2-3 مرات، تُزاد؛ طويل المفعول: 75 ملجم مرة يوميًا، تُزاد إلى 150-225 ملجم/يوم',
        pediatricDose: 'Not established for depression in children',
        pediatricDoseAr: 'غير مستقر للاكتئاب عند الأطفال',
        maxDose: '375 mg/day (IR); 225 mg/day (XR) typical ceiling',
        duration: 'Chronic, reassess at 4–6 weeks',
        route: 'PO'
      },
      {
        indication: 'Generalized anxiety disorder / social anxiety disorder / panic disorder',
        indicationAr: 'اضطراب القلق المعمم / اضطراب القلق الاجتماعي / اضطراب الهلع',
        adultDose: 'XR 37.5–75 mg once daily, titrate up to 225 mg/day',
        adultDoseAr: 'طويل المفعول 37.5-75 ملجم مرة يوميًا، تُزاد حتى 225 ملجم/يوم',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '225 mg/day',
        duration: 'Chronic, reassess periodically',
        route: 'PO'
      },
      {
        indication: 'Vasomotor symptoms (hot flashes) — off-label',
        indicationAr: 'الأعراض الوعائية الحركية (الهبات الساخنة) - استخدام خارج النشرة',
        adultDose: '37.5–75 mg XR once daily',
        adultDoseAr: '37.5-75 ملجم طويل المفعول مرة يوميًا',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '75 mg/day typically sufficient for this indication',
        duration: 'As needed for symptom control',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Reduce total daily dose by 25%',
      crclBelow10: 'Reduce total daily dose by 50%',
      hemodialysis: 'Reduce dose by 50%; administer after dialysis session; significantly dialyzed'
    },
    hepaticAdjustment: 'Reduce total daily dose by 50% in moderate hepatic impairment; use with caution and consider further reduction in severe impairment',
    contraindications: [
      'Use of MAO inhibitors within 14 days (or 7 days after stopping venlafaxine before starting an MAOI)',
      'Uncontrolled narrow-angle glaucoma',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Increased risk of suicidal thinking and behavior in children, adolescents, and young adults; monitor closely for clinical worsening, especially early in treatment or with dose changes',
    blackBoxWarningAr: 'خطر متزايد للتفكير والسلوك الانتحاري عند الأطفال والمراهقين والشباب؛ يجب المراقبة الدقيقة لأي تدهور سريري خاصة في بداية العلاج أو عند تغيير الجرعة',
    mechanismOfAction: 'Inhibits reuptake of serotonin and norepinephrine (and weakly dopamine at high doses); noradrenergic contribution increases with dose, giving dose-dependent pharmacologic effects',
    mechanismOfActionAr: 'يثبط إعادة امتصاص السيروتونين والنورإبينفرين (وبشكل ضعيف الدوبامين بالجرعات العالية)؛ المساهمة النورأدرينالية تزيد مع الجرعة',
    halfLife: '5 hours (parent); active metabolite O-desmethylvenlafaxine ~11 hours',
    monitoringParameters: [
      'Blood pressure (dose-dependent increase, especially above 150 mg/day)',
      'Mood and suicidality, especially early in treatment',
      'Signs of serotonin syndrome if combined with other serotonergic agents',
      'Sodium levels (SIADH/hyponatremia risk, especially elderly)',
      'Discontinuation symptoms if stopping or missing doses'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Avoid alcohol',
      'Take with food to reduce nausea'
    ],
    pearls: [
      'Has one of the most severe discontinuation syndromes among antidepressants (dizziness, "brain zaps," irritability, nausea) due to its relatively short half-life — must be tapered very gradually, especially after prolonged use',
      'Blood pressure should be checked at baseline and periodically during treatment, particularly as doses increase above 150 mg/day, where noradrenergic effects become more prominent',
      'Extended-release formulation improves GI tolerability and allows once-daily dosing compared to immediate-release',
      'Often used when SSRIs provide inadequate response, given its dual serotonin-norepinephrine mechanism, particularly for depression with comorbid pain or anxiety'
    ]
  },
  {
    id: 'olanzapine',
    genericName: 'Olanzapine',
    genericNameAr: 'أولانزابين',
    brandNames: ['Zyprexa', 'زيبريكسا'],
    drugClass: 'Atypical (Second-Generation) Antipsychotic',
    drugClassAr: 'مضاد ذهان غير نمطي (من الجيل الثاني)',
    category: 'Rx',
    route: ['PO', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Among the highest metabolic risk (weight gain, dyslipidemia, new-onset diabetes) of all atypical antipsychotics — requires baseline and ongoing metabolic monitoring',
      'IM formulation used for acute agitation; a rare post-injection delirium/sedation syndrome requires 3-hour monitoring after each IM dose',
      'Also effective as an adjunct antiemetic for highly emetogenic chemotherapy and refractory nausea'
    ],
    indications: [
      {
        indication: 'Schizophrenia',
        indicationAr: 'الفصام',
        adultDose: '5–10 mg PO once daily initially, titrate to 10–20 mg/day',
        adultDoseAr: '5-10 ملجم فموي مرة يوميًا مبدئيًا، تُزاد إلى 10-20 ملجم/يوم',
        pediatricDose: '2.5–5 mg PO once daily (age 13+), titrate to 10 mg/day max',
        pediatricDoseAr: '2.5-5 ملجم فموي مرة يوميًا (عمر 13+)، تُزاد بحد أقصى 10 ملجم/يوم',
        maxDose: '20 mg/day',
        duration: 'Chronic, lifelong maintenance typical',
        route: 'PO'
      },
      {
        indication: 'Bipolar I disorder (acute mania, maintenance)',
        indicationAr: 'اضطراب ثنائي القطب من النوع الأول (نوبة الهوس الحادة، الصيانة)',
        adultDose: '10–15 mg PO once daily, titrate to 5–20 mg/day',
        adultDoseAr: '10-15 ملجم فموي مرة يوميًا، تُزاد إلى 5-20 ملجم/يوم',
        pediatricDose: '2.5–5 mg PO once daily (age 13+), titrate to 10 mg/day max',
        pediatricDoseAr: '2.5-5 ملجم فموي مرة يوميًا (عمر 13+)، تُزاد بحد أقصى 10 ملجم/يوم',
        maxDose: '20 mg/day',
        duration: 'Acute episode then maintenance per response',
        route: 'PO'
      },
      {
        indication: 'Acute agitation (psychiatric emergency)',
        indicationAr: 'التهيج الحاد (حالة طوارئ نفسية)',
        adultDose: '5–10 mg IM, may repeat after 2 hours (max 3 doses/day)',
        adultDoseAr: '5-10 ملجم عضلي، يمكن تكرارها بعد ساعتين (بحد أقصى 3 جرعات/يوم)',
        pediatricDose: 'Not established for IM use in children',
        pediatricDoseAr: 'غير مستقر للاستخدام العضلي عند الأطفال',
        maxDose: '30 mg/day IM',
        duration: 'Single or repeated IM doses as needed, monitor 3 hours post-injection',
        route: 'IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; limited data, use with caution',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Consider lower starting dose (5 mg) in hepatic impairment; titrate cautiously',
    contraindications: [
      'Known hypersensitivity to olanzapine',
      'Not for use in elderly patients with dementia-related psychosis (increased mortality)'
    ],
    blackBoxWarning: 'Increased risk of death in elderly patients with dementia-related psychosis; not approved for this use. IM formulation: risk of post-injection delirium/sedation syndrome requiring observation for at least 3 hours after each injection',
    blackBoxWarningAr: 'خطر متزايد للوفاة عند المسنين المصابين بذهان مرتبط بالخرف؛ غير معتمد لهذا الاستخدام. الشكل العضلي: خطر متلازمة الهذيان/التخدير بعد الحقن يتطلب مراقبة لمدة 3 ساعات على الأقل بعد كل حقنة',
    mechanismOfAction: 'Antagonizes dopamine D2 and serotonin 5-HT2A receptors, along with histamine H1 and muscarinic receptors, reducing positive psychotic symptoms while contributing to sedation and metabolic effects',
    mechanismOfActionAr: 'يحجب مستقبلات الدوبامين D2 والسيروتونين 5-HT2A، بالإضافة لمستقبلات الهيستامين H1 والمسكارينية، مما يقلل الأعراض الذهانية الإيجابية مع المساهمة في التخدير والتأثيرات الاستقلابية',
    halfLife: '21–54 hours',
    monitoringParameters: [
      'Weight, BMI, waist circumference (baseline and periodically)',
      'Fasting glucose/HbA1c and lipid panel (baseline and every 3–12 months)',
      'Blood pressure',
      'Signs of extrapyramidal symptoms/tardive dyskinesia (lower risk than first-generation but still possible)',
      'Sedation level, especially with IM dosing (monitor 3 hours post-injection)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Avoid alcohol (additive CNS depression)',
      'Smoking (via CYP1A2 induction) can reduce olanzapine levels — dose adjustment may be needed if smoking status changes'
    ],
    pearls: [
      'Carries among the highest risk of clinically significant weight gain, dyslipidemia, and new-onset type 2 diabetes among atypical antipsychotics — baseline and regular metabolic monitoring (ADA/APA protocol) is essential',
      'IM injection has a unique risk of post-injection delirium/sedation syndrome (accidental intravascular injection), requiring in-facility observation for at least 3 hours after each dose',
      'Smoking induces CYP1A2 and can significantly lower olanzapine levels — dose may need adjustment if a patient starts or stops smoking during treatment',
      'Low-dose olanzapine (2.5–5 mg) is increasingly used off-label as an effective adjunct antiemetic for refractory chemotherapy-induced or palliative care nausea'
    ]
  },
  {
    id: 'sucralfate',
    genericName: 'Sucralfate',
    genericNameAr: 'سوكرالفات',
    brandNames: ['Carafate', 'كارافيت'],
    drugClass: 'Mucosal Protectant (Aluminum Sucrose Sulfate Complex)',
    drugClassAr: 'عامل حماية للغشاء المخاطي (مركب كبريتات السكروز والألمنيوم)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Forms a physical protective barrier over ulcerated mucosa rather than reducing acid secretion — a fundamentally different mechanism from PPIs/H2 blockers',
      'Requires an acidic environment to activate and must be taken on an empty stomach, strictly separated from other medications',
      'Significantly binds and reduces absorption of many co-administered oral drugs — timing separation of at least 2 hours is essential'
    ],
    indications: [
      {
        indication: 'Duodenal ulcer (treatment and maintenance)',
        indicationAr: 'قرحة الاثني عشر (العلاج والصيانة)',
        adultDose: '1 g PO four times daily on an empty stomach (1 hour before meals and at bedtime)',
        adultDoseAr: '1 جرام فموي 4 مرات يوميًا على معدة فارغة (قبل الوجبات بساعة وعند النوم)',
        pediatricDose: '40–80 mg/kg/day divided every 6 hours (limited pediatric data)',
        pediatricDoseAr: '40-80 ملجم/كجم/يوم مقسمة كل 6 ساعات (بيانات محدودة عند الأطفال)',
        maxDose: '8 g/day (treatment); 4 g/day (maintenance, typically 1 g twice daily)',
        duration: '4–8 weeks treatment course',
        route: 'PO'
      },
      {
        indication: 'Stress ulcer prophylaxis (ICU, mechanically ventilated patients)',
        indicationAr: 'الوقاية من قرحة التوتر (العناية المركزة، المرضى على التنفس الصناعي)',
        adultDose: '1 g PO/via feeding tube every 6 hours',
        adultDoseAr: '1 جرام فموي/عبر أنبوب التغذية كل 6 ساعات',
        pediatricDose: 'Not routinely established; specialist-guided if used',
        pediatricDoseAr: 'غير مستقرة بشكل روتيني؛ بإشراف متخصص إذا استُخدم',
        maxDose: '4 g/day for prophylaxis',
        duration: 'Duration of ICU stay/mechanical ventilation risk period',
        route: 'PO/enteral'
      },
      {
        indication: 'Radiation-induced or chemotherapy-induced mucositis (oral suspension, topical use)',
        indicationAr: 'التهاب الغشاء المخاطي الناتج عن العلاج الإشعاعي أو الكيميائي (معلق فموي، استخدام موضعي)',
        adultDose: '1 g (10 mL suspension) swish and swallow/spit 4 times daily',
        adultDoseAr: '1 جرام (10 مل معلق) يُغرغر ويُبلع/يُبصق 4 مرات يوميًا',
        pediatricDose: 'Specialist-guided for oncology supportive care',
        pediatricDoseAr: 'بإشراف متخصص للرعاية الداعمة في الأورام',
        maxDose: '4 g/day',
        duration: 'Duration of mucositis symptoms',
        route: 'PO (topical/swish)'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Use with caution; aluminum accumulation risk with prolonged use',
      crclBelow10: 'Avoid prolonged use if possible; significant aluminum accumulation risk',
      hemodialysis: 'Avoid prolonged use; aluminum toxicity risk in dialysis patients'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to sucralfate',
      'Severe renal impairment with prolonged use (aluminum toxicity risk)'
    ],
    mechanismOfAction: 'In an acidic environment, polymerizes and binds to proteins at the ulcer base, forming a protective physical barrier that shields the mucosa from acid, pepsin, and bile while also stimulating local prostaglandin and mucus production',
    mechanismOfActionAr: 'في بيئة حمضية، يتبلمر ويرتبط بالبروتينات في قاعدة القرحة، مكونًا حاجزًا ماديًا حاميًا يحمي الغشاء المخاطي من الحمض والببسين والصفراء، ويحفز إنتاج البروستاغلاندين والمخاط موضعيًا',
    halfLife: 'Minimal systemic absorption (acts locally)',
    monitoringParameters: [
      'Ulcer healing symptoms/endoscopic follow-up if indicated',
      'Constipation (common side effect)',
      'Aluminum levels with prolonged use in renal impairment',
      'Drug interaction review — timing with other oral medications'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'Must be taken on an EMPTY stomach, at least 1 hour before meals — food/antacids reduce activation and efficacy',
      'Separate administration from other oral drugs by at least 2 hours (binds and reduces absorption of many medications including fluoroquinolones, tetracyclines, levothyroxine, phenytoin, digoxin)'
    ],
    pearls: [
      'Must be taken on an empty stomach — co-administration with food, antacids, or H2 blockers/PPIs (which raise gastric pH) can reduce its activation and efficacy since it requires an acidic environment to polymerize',
      'Binds many commonly co-administered drugs (fluoroquinolones, tetracyclines, levothyroxine, digoxin, phenytoin), reducing their absorption — always separate dosing by at least 2 hours',
      'Constipation is the most common side effect due to its aluminum content',
      'A reasonable alternative to acid-suppressive stress ulcer prophylaxis in ICU patients when avoiding gastric pH elevation is desired (e.g., concern for ventilator-associated pneumonia), though PPIs/H2 blockers are more commonly used'
    ]
  },
  {
    id: 'lactulose',
    genericName: 'Lactulose',
    genericNameAr: 'لاكتولوز',
    brandNames: ['Kristalose', 'Enulose', 'كريستالوز'],
    drugClass: 'Osmotic Laxative (Synthetic Disaccharide)',
    drugClassAr: 'ملين حلولي (ثنائي سكاريد تخليقي)',
    category: 'Rx',
    route: ['PO', 'rectal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Dual indication: standard osmotic laxative for constipation AND first-line treatment for hepatic encephalopathy',
      'In hepatic encephalopathy, dosed to produce 2–3 soft stools/day, not titrated for maximal laxative effect',
      'Metabolized by colonic bacteria to organic acids, trapping ammonia (NH3→NH4+) in the gut lumen for excretion — the key mechanism in hepatic encephalopathy'
    ],
    indications: [
      {
        indication: 'Hepatic encephalopathy (treatment and prevention of recurrence)',
        indicationAr: 'اعتلال الدماغ الكبدي (العلاج والوقاية من التكرار)',
        adultDose: '20–30 g (30–45 mL) PO 2–4 times daily, titrate to 2–3 soft stools/day',
        adultDoseAr: '20-30 جرام (30-45 مل) فموي 2-4 مرات يوميًا، تُعدّل لتحقيق 2-3 حركات أمعاء لينة يوميًا',
        pediatricDose: 'Infants: 2.5–10 mL/day divided; children: 40–90 mL/day divided, titrate to effect',
        pediatricDoseAr: 'الرضع: 2.5-10 مل/يوم مقسمة؛ الأطفال: 40-90 مل/يوم مقسمة، تُعدّل حسب التأثير',
        maxDose: 'Titrate to 2–3 soft stools/day; no fixed ceiling',
        duration: 'Chronic, ongoing in cirrhosis with prior hepatic encephalopathy episodes',
        route: 'PO'
      },
      {
        indication: 'Severe hepatic encephalopathy (unable to take oral)',
        indicationAr: 'اعتلال الدماغ الكبدي الشديد (غير قادر على الفموي)',
        adultDose: '300 mL lactulose in 700 mL water as retention enema, every 4–6 hours',
        adultDoseAr: '300 مل لاكتولوز في 700 مل ماء كحقنة شرجية احتباسية، كل 4-6 ساعات',
        pediatricDose: 'Specialist-guided, weight-adjusted enema dosing',
        pediatricDoseAr: 'بإشراف متخصص، جرعة الحقنة حسب الوزن',
        maxDose: 'Per clinical response and mental status improvement',
        duration: 'Until oral route can be resumed',
        route: 'Rectal'
      },
      {
        indication: 'Chronic constipation',
        indicationAr: 'الإمساك المزمن',
        adultDose: '15–30 mL PO once or twice daily, titrate to effect',
        adultDoseAr: '15-30 مل فموي مرة أو مرتين يوميًا، تُعدّل حسب التأثير',
        pediatricDose: '1 mL/kg/day divided twice daily',
        pediatricDoseAr: '1 مل/كجم/يوم مقسمة مرتين يوميًا',
        maxDose: '60 mL/day',
        duration: 'As needed, can be used chronically',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; monitor electrolytes with excessive use',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No dose reduction required — in fact a mainstay treatment specifically for hepatic complications; dose titrated to clinical effect regardless of degree of hepatic impairment',
    contraindications: [
      'Galactosemia (contains galactose)',
      'Known hypersensitivity to lactulose',
      'Suspected bowel obstruction'
    ],
    mechanismOfAction: 'Non-absorbable synthetic disaccharide that reaches the colon unchanged, where bacterial fermentation produces organic acids that acidify the colonic lumen, converting absorbable ammonia (NH3) to non-absorbable ammonium (NH4+) for fecal excretion, while also exerting an osmotic laxative effect that speeds transit',
    mechanismOfActionAr: 'ثنائي سكاريد تخليقي غير قابل للامتصاص يصل إلى القولون دون تغيير، حيث يُخمّر بكتيريًا لإنتاج أحماض عضوية تُحمّض تجويف القولون، محولة الأمونيا القابلة للامتصاص إلى أمونيوم غير قابل للامتصاص يُطرح في البراز، مع تأثير ملين حلولي يُسرّع العبور',
    halfLife: 'Minimal systemic absorption (acts locally in the colon)',
    monitoringParameters: [
      'Stool frequency/consistency (target 2–3 soft stools/day in hepatic encephalopathy)',
      'Mental status/encephalopathy grade (West Haven criteria)',
      'Serum electrolytes with prolonged or high-dose use (risk of hypernatremia/dehydration from excessive diarrhea)',
      'Signs of over-treatment (excessive diarrhea, dehydration, worsening confusion from volume depletion)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'In hepatic encephalopathy, the dose is titrated to achieve 2–3 soft (not watery) stools per day — both under-dosing (inadequate ammonia clearance) and over-dosing (dehydration worsening encephalopathy) impair outcomes',
      'Flatulence, bloating, and abdominal cramping from colonic fermentation are very common early side effects that often improve with continued use',
      'Rifaximin is frequently added for recurrent hepatic encephalopathy despite adequate lactulose therapy, acting synergistically by reducing ammonia-producing gut flora',
      'Takes 24–48 hours to see onset of laxative effect — not useful for acute/rapid bowel evacuation needs'
    ]
  },
  {
    id: 'cefazolin',
    genericName: 'Cefazolin',
    genericNameAr: 'سيفازولين',
    brandNames: ['Ancef', 'Kefzol', 'أنسيف'],
    drugClass: 'First-Generation Cephalosporin Antibiotic',
    drugClassAr: 'مضاد حيوي من السيفالوسبورينات الجيل الأول',
    category: 'Rx',
    route: ['IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['infectious_diseases', 'internal_medicine'],
    keyHighlights: [
      'Gold-standard surgical prophylaxis antibiotic — excellent activity against skin flora (MSSA, streptococci) that cause most surgical site infections',
      'Narrower, more predictable spectrum than broader cephalosporins — preferred when susceptibility is confirmed to reduce resistance pressure',
      'Low cross-reactivity risk with penicillin allergy, making it often usable even in patients with non-severe penicillin allergies'
    ],
    indications: [
      {
        indication: 'Surgical prophylaxis',
        indicationAr: 'الوقاية الجراحية',
        adultDose: '2 g IV within 60 min before incision (3 g if ≥120 kg); redose if surgery >4 hours or significant blood loss',
        adultDoseAr: '2 جرام وريدي خلال 60 دقيقة قبل الشق (3 جرام إذا كان الوزن 120 كجم فأكثر)؛ تُكرر الجرعة إذا تجاوزت الجراحة 4 ساعات',
        pediatricDose: '30 mg/kg IV within 60 min before incision',
        pediatricDoseAr: '30 ملجم/كجم وريدي خلال 60 دقيقة قبل الشق',
        maxDose: '3 g per dose',
        duration: 'Single preoperative dose, redosed intraoperatively if prolonged',
        route: 'IV'
      },
      {
        indication: 'Skin and soft tissue infections (MSSA, streptococcal)',
        indicationAr: 'عدوى الجلد والنسيج الرخو (المكورات العنقودية الحساسة للميثيسيلين، العقديات)',
        adultDose: '1–2 g IV every 8 hours',
        adultDoseAr: '1-2 جرام وريدي كل 8 ساعات',
        pediatricDose: '25–50 mg/kg/day divided every 8 hours',
        pediatricDoseAr: '25-50 ملجم/كجم/يوم مقسمة كل 8 ساعات',
        maxDose: '6 g/day',
        duration: '7–14 days depending on severity',
        route: 'IV'
      },
      {
        indication: 'MSSA bacteremia / endocarditis',
        indicationAr: 'تجرثم الدم بالمكورات العنقودية الحساسة للميثيسيلين / التهاب الشغاف',
        adultDose: '2 g IV every 8 hours (higher-dose regimens for endocarditis per cardiology/ID input)',
        adultDoseAr: '2 جرام وريدي كل 8 ساعات (أنظمة بجرعات أعلى لالتهاب الشغاف بإشراف أمراض القلب والعدوى)',
        pediatricDose: 'Specialist-guided weight-based dosing',
        pediatricDoseAr: 'جرعة حسب الوزن بإشراف متخصص',
        maxDose: '6 g/day for severe infections',
        duration: '4–6 weeks for endocarditis; 2 weeks minimum for uncomplicated bacteremia',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: '1–2 g loading, then 50% of normal dose at normal interval',
      crclBelow10: '1–2 g loading, then 50% of normal dose every 18–24 hours',
      hemodialysis: '0.5–1 g after each dialysis session'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to cefazolin or other cephalosporins',
      'History of severe immediate hypersensitivity (anaphylaxis) to penicillins (relative — low but present cross-reactivity risk)'
    ],
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding penicillin-binding proteins, preventing peptidoglycan cross-linking, leading to cell lysis in susceptible organisms',
    mechanismOfActionAr: 'يثبط تخليق جدار الخلية البكتيري بالارتباط ببروتينات ربط البنسلين، مما يمنع الترابط المتصالب للببتيدوغليكان ويؤدي لتحلل الخلية',
    halfLife: '1.8–2 hours (normal renal function)',
    monitoringParameters: [
      'Renal function (dose adjustment)',
      'Signs of allergic/hypersensitivity reaction',
      'Clinical response (resolution of infection signs)',
      'Signs of C. difficile-associated diarrhea with prolonged use'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Timing of surgical prophylaxis is critical — must be infused and completed within 60 minutes before incision to ensure adequate tissue concentration at the time of the first cut',
      'Excellent choice for confirmed MSSA infections — narrower spectrum than vancomycin with better bactericidal activity against susceptible staphylococci ("cefazolin is better than vancomycin for MSSA")',
      'Low cross-reactivity with penicillins (often cited around 1–2%) means it can frequently be used even in patients reporting penicillin allergy, except with a clear history of severe/anaphylactic reaction',
      'Redosing intraoperatively is needed if surgery exceeds roughly two half-lives (~4 hours) or with major blood loss, to maintain adequate prophylactic tissue levels'
    ]
  },
  {
    id: 'tiotropium',
    genericName: 'Tiotropium',
    genericNameAr: 'تيوتروبيوم',
    brandNames: ['Spiriva', 'سبيريفا'],
    drugClass: 'Long-Acting Muscarinic Antagonist (LAMA)',
    drugClassAr: 'مضاد مسكاريني طويل المفعول',
    category: 'Rx',
    route: ['inhalation'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Maintenance bronchodilator of choice for COPD — once-daily dosing improves adherence vs. short-acting anticholinergics',
      'Also approved as add-on therapy for severe asthma uncontrolled on ICS-LABA',
      'Not for acute bronchospasm relief — onset is too slow; short-acting bronchodilators remain the rescue agent'
    ],
    indications: [
      {
        indication: 'COPD maintenance therapy',
        indicationAr: 'العلاج الصيانة لمرض الانسداد الرئوي المزمن',
        adultDose: '18 mcg once daily via HandiHaler, or 2.5 mcg (2 puffs) once daily via Respimat',
        adultDoseAr: '18 ميكروجرام مرة يوميًا عبر هاندي هيلر، أو 2.5 ميكروجرام (نفختان) مرة يوميًا عبر ريسبيمات',
        pediatricDose: 'Not established for COPD in children',
        pediatricDoseAr: 'غير مستقر لمرض الانسداد الرئوي عند الأطفال',
        maxDose: '18 mcg/day (HandiHaler) or 5 mcg/day (Respimat)',
        duration: 'Chronic, lifelong maintenance',
        route: 'Inhalation'
      },
      {
        indication: 'Severe asthma (add-on maintenance therapy)',
        indicationAr: 'الربو الشديد (علاج إضافي للصيانة)',
        adultDose: '2.5 mcg (2 puffs) once daily via Respimat, added to ICS-LABA',
        adultDoseAr: '2.5 ميكروجرام (نفختان) مرة يوميًا عبر ريسبيمات، تُضاف لعلاج الستيرويد الاستنشاقي وموسع الشعب طويل المفعول',
        pediatricDose: '2.5 mcg (2 puffs) once daily (age 6+ years)',
        pediatricDoseAr: '2.5 ميكروجرام (نفختان) مرة يوميًا (عمر 6 سنوات فأكبر)',
        maxDose: '5 mcg/day (Respimat)',
        duration: 'Chronic, add-on maintenance',
        route: 'Inhalation'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Use with caution; monitor for anticholinergic side effects',
      crclBelow10: 'Use with caution; increased systemic exposure possible',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to tiotropium, ipratropium, or atropine derivatives',
      'Acute bronchospasm (not indicated for rescue therapy)'
    ],
    mechanismOfAction: 'Long-acting competitive antagonist at muscarinic M1/M3 receptors in airway smooth muscle, blocking acetylcholine-mediated bronchoconstriction with slow dissociation providing a 24-hour duration of action',
    mechanismOfActionAr: 'مضاد تنافسي طويل المفعول لمستقبلات M1/M3 المسكارينية في العضلات الملساء للشعب الهوائية، يحجب تضيق الشعب المتوسط بالأسيتيل كولين مع تأثير يدوم 24 ساعة',
    halfLife: '5–6 days (terminal, inhaled route)',
    monitoringParameters: [
      'Pulmonary function (FEV1, symptom control)',
      'Signs of anticholinergic side effects (dry mouth, urinary retention, blurred vision)',
      'Intraocular pressure in patients with narrow-angle glaucoma',
      'Cardiovascular status (rare arrhythmia signal in some studies)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Strictly a maintenance medication — has no role in acute exacerbation rescue therapy due to slow onset; short-acting beta-agonists remain first-line for acute symptom relief',
      'Capsules for the HandiHaler device are for inhalation only and must never be swallowed',
      'Caution advised in men with bladder outlet obstruction/BPH or narrow-angle glaucoma given anticholinergic effects',
      'The UPLIFT and TIOSPIR trials established long-term safety and efficacy, with the Respimat (soft mist inhaler) formulation shown non-inferior in cardiovascular safety to the HandiHaler after initial signal concerns were resolved'
    ]
  },
  {
    id: 'fluticasone',
    genericName: 'Fluticasone Propionate',
    genericNameAr: 'فلوتيكازون بروبيونات',
    brandNames: ['Flovent', 'Flonase', 'فلوفنت'],
    drugClass: 'Inhaled Corticosteroid (ICS)',
    drugClassAr: 'كورتيكوستيرويد استنشاقي',
    category: 'Rx',
    route: ['inhalation', 'intranasal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine', 'pediatrics'],
    keyHighlights: [
      'Controller (maintenance) therapy backbone for persistent asthma — reduces airway inflammation, exacerbation frequency, and need for rescue inhaler use',
      'Rinse mouth after each inhaled dose to prevent oropharyngeal candidiasis and dysphonia',
      'Not a rescue inhaler — has no role in acute bronchospasm relief'
    ],
    indications: [
      {
        indication: 'Persistent asthma (maintenance/controller therapy)',
        indicationAr: 'الربو المستمر (علاج الصيانة/التحكم)',
        adultDose: '88–440 mcg twice daily via MDI, dose depends on severity (low/medium/high dose ICS)',
        adultDoseAr: '88-440 ميكروجرام مرتين يوميًا عبر بخاخ، الجرعة حسب الشدة',
        pediatricDose: '50–100 mcg twice daily (age 4+), titrate per severity and age',
        pediatricDoseAr: '50-100 ميكروجرام مرتين يوميًا (عمر 4 سنوات فأكبر)، تُعدّل حسب الشدة والعمر',
        maxDose: '880 mcg twice daily (high-dose, adult)',
        duration: 'Chronic, ongoing with step-down trials once controlled',
        route: 'Inhalation'
      },
      {
        indication: 'Allergic rhinitis',
        indicationAr: 'التهاب الأنف التحسسي',
        adultDose: '1–2 sprays per nostril once daily (intranasal)',
        adultDoseAr: '1-2 بخات في كل فتحة أنف مرة يوميًا (أنفي)',
        pediatricDose: '1 spray per nostril once daily (age 4+)',
        pediatricDoseAr: 'بخة واحدة في كل فتحة أنف مرة يوميًا (عمر 4 سنوات فأكبر)',
        maxDose: '2 sprays per nostril once daily',
        duration: 'Seasonal or chronic per symptom pattern',
        route: 'Intranasal'
      },
      {
        indication: 'COPD (combined with LABA, in select patients with frequent exacerbations)',
        indicationAr: 'مرض الانسداد الرئوي المزمن (مع موسع الشعب طويل المفعول، في مرضى مختارين بنوبات متكررة)',
        adultDose: '250–500 mcg twice daily as part of combination inhaler',
        adultDoseAr: '250-500 ميكروجرام مرتين يوميًا كجزء من بخاخ مركب',
        pediatricDose: 'Not applicable',
        pediatricDoseAr: 'غير قابل للتطبيق',
        maxDose: '500 mcg twice daily',
        duration: 'Chronic maintenance',
        route: 'Inhalation'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Use with caution in severe hepatic impairment due to reduced clearance and increased systemic exposure',
    contraindications: [
      'Primary treatment of acute bronchospasm or status asthmaticus',
      'Known hypersensitivity to fluticasone or inhaler components',
      'Untreated systemic fungal, bacterial, viral, or parasitic infections (relative — localized immunosuppressive effect)'
    ],
    mechanismOfAction: 'Binds glucocorticoid receptors in airway epithelium, suppressing multiple inflammatory cell types and mediators (eosinophils, mast cells, cytokines), reducing airway hyperresponsiveness and inflammation',
    mechanismOfActionAr: 'يرتبط بمستقبلات الجلوكوكورتيكويد في ظهارة الشعب الهوائية، مثبطًا أنواعًا متعددة من الخلايا والوسائط الالتهابية، مما يقلل فرط استجابة الشعب والالتهاب',
    halfLife: '7.8 hours (inhaled)',
    monitoringParameters: [
      'Asthma/COPD control (symptom frequency, rescue inhaler use, exacerbations)',
      'Oral cavity for candidiasis (thrush)',
      'Growth velocity in children with long-term use',
      'Bone density with high-dose, long-term use',
      'Adrenal function with very high doses or in combination with other corticosteroids'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'Patients must rinse mouth and spit after each inhaled dose to prevent oral candidiasis (thrush) and hoarseness — a simple step often overlooked that significantly reduces local side effects',
      'Use with a spacer device when using an MDI to improve lung deposition and reduce oropharyngeal deposition',
      'Not a substitute for a rescue inhaler — patients must understand the distinction between daily controller therapy and as-needed rescue bronchodilators',
      'Growth velocity should be monitored periodically in children on chronic ICS therapy, though the effect is generally small and outweighed by benefits of asthma control'
    ]
  },
  {
    id: 'formoterol',
    genericName: 'Formoterol',
    genericNameAr: 'فورموتيرول',
    brandNames: ['Foradil', 'Perforomist', 'فوراديل'],
    drugClass: 'Long-Acting Beta-2 Agonist (LABA)',
    drugClassAr: 'منشط بيتا-2 طويل المفعول',
    category: 'Rx',
    route: ['inhalation'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Unique among LABAs for its rapid onset (within minutes) combined with long duration (12 hours), allowing use in combination ICS-formoterol as both maintenance AND reliever (SMART/MART therapy)',
      'Must NEVER be used as monotherapy in asthma — always combined with an inhaled corticosteroid (black box warning for asthma-related death with LABA monotherapy)',
      'Core component of budesonide-formoterol combination inhalers used in modern asthma step-therapy'
    ],
    indications: [
      {
        indication: 'Asthma maintenance and reliever therapy (combined with ICS, e.g., budesonide-formoterol)',
        indicationAr: 'علاج الصيانة والتخفيف للربو (مع ستيرويد استنشاقي، مثل بوديسونيد-فورموتيرول)',
        adultDose: 'Per combination product labeling; typically 1–2 inhalations twice daily plus as-needed for symptoms (SMART regimen)',
        adultDoseAr: 'حسب نشرة المنتج المركب؛ عادة 1-2 استنشاق مرتين يوميًا بالإضافة لاستخدام حسب الحاجة للأعراض',
        pediatricDose: 'Per combination product labeling (age-specific, typically 4+ years)',
        pediatricDoseAr: 'حسب نشرة المنتج المركب (حسب العمر، عادة 4 سنوات فأكبر)',
        maxDose: 'Per combination product maximum daily inhalations',
        duration: 'Chronic maintenance with as-needed use per SMART protocol',
        route: 'Inhalation'
      },
      {
        indication: 'COPD maintenance (combined with ICS or LAMA)',
        indicationAr: 'علاج صيانة مرض الانسداد الرئوي المزمن (مع ستيرويد استنشاقي أو مضاد مسكاريني)',
        adultDose: '12 mcg (1 capsule via Aerolizer) or 20 mcg nebulized (Perforomist) twice daily',
        adultDoseAr: '12 ميكروجرام (كبسولة واحدة عبر إيروليزر) أو 20 ميكروجرام بالرذاذ مرتين يوميًا',
        pediatricDose: 'Not established for COPD in children',
        pediatricDoseAr: 'غير مستقر لمرض الانسداد الرئوي عند الأطفال',
        maxDose: '24 mcg/day (Aerolizer); 40 mcg/day (nebulized)',
        duration: 'Chronic maintenance',
        route: 'Inhalation'
      },
      {
        indication: 'Exercise-induced bronchospasm prevention',
        indicationAr: 'الوقاية من تشنج القصبات الناتج عن الرياضة',
        adultDose: '12 mcg (1 capsule) at least 15 minutes before exercise',
        adultDoseAr: '12 ميكروجرام (كبسولة واحدة) قبل التمرين بـ 15 دقيقة على الأقل',
        pediatricDose: '12 mcg (age 5+ years), same timing',
        pediatricDoseAr: '12 ميكروجرام (عمر 5 سنوات فأكبر)، نفس التوقيت',
        maxDose: 'Not more frequently than every 12 hours',
        duration: 'Single dose before exercise, not more than once every 12 hours',
        route: 'Inhalation'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Monotherapy in asthma without concomitant inhaled corticosteroid',
      'Primary treatment of acute bronchospasm or status asthmaticus (not a rescue agent on its own)',
      'Known hypersensitivity to formoterol'
    ],
    blackBoxWarning: 'Long-acting beta-agonists increase the risk of asthma-related death; formoterol should only be used in asthma as adjunct therapy with an inhaled corticosteroid, never as monotherapy',
    blackBoxWarningAr: 'منشطات بيتا طويلة المفعول تزيد خطر الوفاة المرتبطة بالربو؛ يجب استخدام فورموتيرول في الربو فقط كعلاج إضافي مع ستيرويد استنشاقي، وليس كعلاج منفرد',
    mechanismOfAction: 'Selectively stimulates beta-2 adrenergic receptors in bronchial smooth muscle, activating adenylate cyclase to increase cAMP, causing bronchial smooth muscle relaxation with both rapid onset and prolonged duration',
    mechanismOfActionAr: 'ينشط انتقائيًا مستقبلات بيتا-2 الأدرينالية في عضلات الشعب الهوائية، منشطًا إنزيم أدينيلات السيكلاز لزيادة cAMP، مسببًا ارتخاء العضلات الملساء ببداية سريعة ومدة طويلة',
    halfLife: '10 hours',
    monitoringParameters: [
      'Pulmonary function and symptom control',
      'Heart rate and rhythm (tachycardia, palpitations)',
      'Serum potassium (hypokalemia risk, especially with higher doses)',
      'Tremor (common, dose-related side effect)',
      'Frequency of as-needed use (increasing use signals worsening control)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'No significant food interactions'
    ],
    pearls: [
      'The rapid onset (within 1–3 minutes) distinguishes formoterol from other LABAs (e.g., salmeterol, which has delayed onset) — this unique property enables its use as both a scheduled maintenance dose AND an as-needed reliever within the same ICS-formoterol inhaler (SMART/MART strategy), now preferred in many international asthma guidelines over separate rescue SABA inhalers',
      'Must always be paired with an inhaled corticosteroid in asthma — LABA monotherapy carries a black box warning for increased asthma-related mortality',
      'Monitor for tremor, tachycardia, and hypokalemia, particularly with higher doses or in patients on concurrent diuretics or theophylline',
      'In COPD, unlike asthma, LABA monotherapy (without ICS) is an accepted and common treatment approach'
    ]
  },
  {
    id: 'theophylline',
    genericName: 'Theophylline',
    genericNameAr: 'ثيوفيلين',
    brandNames: ['Theo-24', 'Uniphyl', 'ثيو-24'],
    drugClass: 'Methylxanthine Bronchodilator',
    drugClassAr: 'موسع للشعب الهوائية من مجموعة الميثيل زانتين',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Narrow therapeutic index (10–20 mcg/mL historically, now often targeted lower at 5–15 mcg/mL) requiring regular serum level monitoring',
      'Largely replaced by inhaled bronchodilators and ICS as third/fourth-line add-on therapy due to toxicity risk and extensive drug interactions',
      'Numerous CYP1A2/CYP3A4-mediated interactions — smoking induces metabolism (lower levels), while many antibiotics (ciprofloxacin, erythromycin) and cimetidine inhibit it (higher levels/toxicity)'
    ],
    indications: [
      {
        indication: 'Asthma/COPD (add-on maintenance therapy, refractory cases)',
        indicationAr: 'الربو/مرض الانسداد الرئوي المزمن (علاج إضافي للصيانة، الحالات المعندة)',
        adultDose: '300–600 mg/day PO extended-release divided once or twice daily, titrate based on levels',
        adultDoseAr: '300-600 ملجم/يوم فموي طويل المفعول مقسمة مرة أو مرتين يوميًا، تُعدّل حسب المستويات',
        pediatricDose: '12–20 mg/kg/day divided, age-adjusted and titrated to levels (specialist-guided)',
        pediatricDoseAr: '12-20 ملجم/كجم/يوم مقسمة، معدّلة حسب العمر وتُعدّل حسب المستويات (بإشراف متخصص)',
        maxDose: 'Titrate to serum level 5–15 mcg/mL; individualized maximum',
        duration: 'Chronic maintenance with periodic level monitoring',
        route: 'PO'
      },
      {
        indication: 'Acute severe asthma/COPD exacerbation (IV aminophylline, rarely used now)',
        indicationAr: 'نوبة ربو/انسداد رئوي مزمن حادة شديدة (أمينوفيلين وريدي، نادر الاستخدام الآن)',
        adultDose: 'Loading 5–6 mg/kg IV over 20–30 min (if not on theophylline), then maintenance infusion 0.4–0.6 mg/kg/hr',
        adultDoseAr: 'جرعة تحميل 5-6 ملجم/كجم وريدي خلال 20-30 دقيقة، ثم تسريب صيانة 0.4-0.6 ملجم/كجم/ساعة',
        pediatricDose: 'Specialist ICU-guided weight-based loading and maintenance dosing',
        pediatricDoseAr: 'جرعة تحميل وصيانة حسب الوزن بإشراف العناية المركزة',
        maxDose: 'Titrate to serum level and clinical response; narrow margin to toxicity',
        duration: 'Short-term during acute exacerbation, with close level monitoring',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required; primarily hepatic metabolism',
      crclBelow10: 'No adjustment required for theophylline itself, but monitor closely',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'Reduce dose significantly in hepatic impairment, cirrhosis, or conditions reducing hepatic blood flow (heart failure) — clearance markedly reduced, high toxicity risk without adjustment',
    contraindications: [
      'Uncontrolled seizure disorder (relative — lowers seizure threshold)',
      'Uncontrolled cardiac arrhythmias (relative)',
      'Active peptic ulcer disease (relative — can worsen GI symptoms)',
      'Known hypersensitivity to theophylline or other xanthines'
    ],
    blackBoxWarning: 'Narrow therapeutic index — toxicity (seizures, arrhythmias) can occur even within or slightly above the therapeutic range; serum concentration monitoring is essential',
    blackBoxWarningAr: 'نافذة علاجية ضيقة - قد تحدث السمية (نوبات تشنجية، اضطراب نظم القلب) حتى داخل أو قريبًا من المعدل العلاجي؛ مراقبة مستوى الدم ضرورية',
    mechanismOfAction: 'Non-selectively inhibits phosphodiesterase enzymes (increasing cAMP/cGMP) and antagonizes adenosine receptors, producing bronchodilation, mild anti-inflammatory effects, and increased diaphragmatic contractility',
    mechanismOfActionAr: 'يثبط إنزيمات الفوسفوديستراز بشكل غير انتقائي ويضاد مستقبلات الأدينوزين، منتجًا توسعًا للشعب وتأثيرًا خفيفًا مضادًا للالتهاب وزيادة تقلص الحجاب الحاجز',
    halfLife: '3–9 hours (highly variable; shorter in smokers, longer in hepatic impairment/heart failure/elderly)',
    monitoringParameters: [
      'Serum theophylline level (target typically 5–15 mcg/mL; check 1–2 weeks after starting/dose change)',
      'Signs of toxicity (nausea, vomiting, tremor, tachycardia, seizures at high levels)',
      'Heart rhythm (arrhythmia risk)',
      'Concurrent medication review for CYP1A2/3A4 interactions',
      'Smoking status changes (significantly alters clearance)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Avoid excessive caffeine intake (additive stimulant effects)',
      'High-fat meals can affect absorption of some extended-release formulations — take consistently with regard to meals'
    ],
    pearls: [
      'Largely relegated to third/fourth-line add-on therapy in modern COPD/asthma management given its narrow therapeutic index and extensive interaction profile, now that inhaled therapies and biologics offer better safety margins',
      'Smoking induces CYP1A2 and significantly increases theophylline clearance — smoking cessation during therapy can precipitate toxicity if the dose is not reduced',
      'Many common antibiotics (ciprofloxacin, erythromycin, clarithromycin) and cimetidine inhibit theophylline metabolism, risking toxicity — always check for interactions before co-prescribing',
      'Toxicity can manifest as seizures or life-threatening arrhythmias even without preceding GI warning symptoms (nausea/vomiting) in some patients — serum level monitoring cannot be skipped based on symptom absence alone'
    ]
  },
  {
    id: 'insulin_aspart',
    genericName: 'Insulin Aspart',
    genericNameAr: 'أنسولين أسبارت',
    brandNames: ['NovoLog', 'Fiasp', 'نوفولوج'],
    drugClass: 'Rapid-Acting Insulin Analog',
    drugClassAr: 'نظير أنسولين سريع المفعول',
    category: 'Rx',
    route: ['SC', 'IV (regular formulation only in specific settings)'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine', 'pediatrics'],
    keyHighlights: [
      'Faster onset (10–20 min) and shorter duration (3–5 hours) than regular human insulin — allows dosing immediately before or even after meals',
      'Mainstay of prandial (mealtime) insulin coverage in both insulin pump (CSII) and multiple daily injection basal-bolus regimens',
      'Hypoglycemia is the most common and clinically significant adverse effect — patient education on recognition and treatment is essential'
    ],
    indications: [
      {
        indication: 'Type 1 diabetes mellitus (prandial/mealtime coverage)',
        indicationAr: 'السكري من النوع الأول (تغطية الوجبات)',
        adultDose: 'Individualized; typically 0.5–1 unit per 10–15 g carbohydrate, plus correction factor, given immediately before meals',
        adultDoseAr: 'فردية؛ عادة 0.5-1 وحدة لكل 10-15 جرام كربوهيدرات، بالإضافة لعامل التصحيح، تُعطى قبل الوجبات مباشرة',
        pediatricDose: 'Individualized weight-based carbohydrate-ratio dosing per endocrinology protocol',
        pediatricDoseAr: 'جرعة فردية حسب الوزن ونسبة الكربوهيدرات وفق بروتوكول الغدد الصماء',
        maxDose: 'No fixed ceiling; individualized to glycemic targets',
        duration: 'Lifelong, with mealtime dosing',
        route: 'SC'
      },
      {
        indication: 'Type 2 diabetes mellitus (prandial coverage, insulin pump therapy)',
        indicationAr: 'السكري من النوع الثاني (تغطية الوجبات، علاج مضخة الأنسولين)',
        adultDose: 'Individualized based on carbohydrate intake and current glucose, typically started at 4–10 units per meal',
        adultDoseAr: 'جرعة فردية حسب الكربوهيدرات والجلوكوز الحالي، عادة تبدأ بـ 4-10 وحدات لكل وجبة',
        pediatricDose: 'Individualized, specialist-guided',
        pediatricDoseAr: 'جرعة فردية بإشراف متخصص',
        maxDose: 'No fixed ceiling; individualized',
        duration: 'Ongoing as part of basal-bolus or pump regimen',
        route: 'SC'
      },
      {
        indication: 'Diabetic ketoacidosis / hyperglycemic crisis (IV regular insulin preferred; rapid-acting analogs used in specific protocols)',
        indicationAr: 'الحماض الكيتوني السكري / أزمة ارتفاع السكر (الأنسولين العادي الوريدي مفضل؛ النظائر سريعة المفعول في بروتوكولات محددة)',
        adultDose: 'Per institutional DKA protocol — typically regular insulin IV infusion preferred over SC rapid-acting analogs',
        adultDoseAr: 'حسب بروتوكول المستشفى للحماض الكيتوني - الأنسولين العادي الوريدي مفضل عادة',
        pediatricDose: 'Per pediatric DKA protocol, specialist ICU-guided',
        pediatricDoseAr: 'حسب بروتوكول الحماض الكيتوني عند الأطفال، بإشراف العناية المركزة',
        maxDose: 'Per institutional protocol',
        duration: 'Until resolution of ketoacidosis per protocol',
        route: 'IV (regular insulin preferred)'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Reduce dose; insulin requirements typically decrease as renal clearance of insulin falls',
      crclBelow10: 'Reduce dose significantly; monitor closely for hypoglycemia',
      hemodialysis: 'Not significantly dialyzed; dose based on glucose monitoring, often reduced requirements'
    },
    hepaticAdjustment: 'Reduce dose in significant hepatic impairment; monitor closely as hepatic gluconeogenesis impairment increases hypoglycemia risk',
    contraindications: [
      'Hypoglycemia (active, untreated)',
      'Known hypersensitivity to insulin aspart or its excipients'
    ],
    mechanismOfAction: 'Binds insulin receptors, promoting cellular glucose uptake (primarily in muscle and adipose tissue) and inhibiting hepatic glucose production; the amino acid substitution (proline to aspartic acid at B28) reduces self-association, allowing faster absorption than regular human insulin',
    mechanismOfActionAr: 'يرتبط بمستقبلات الأنسولين، محفزًا امتصاص الجلوكوز الخلوي ومثبطًا إنتاج الجلوكوز الكبدي؛ الاستبدال الحمضي الأميني يقلل التجمع الذاتي، مما يسمح بامتصاص أسرع من الأنسولين البشري العادي',
    halfLife: '~81 minutes (though clinical duration of action is 3–5 hours)',
    monitoringParameters: [
      'Blood glucose (self-monitoring or continuous glucose monitoring)',
      'HbA1c (every 3 months)',
      'Signs/symptoms of hypoglycemia',
      'Injection site rotation (lipohypertrophy prevention)',
      'Renal and hepatic function (affects insulin clearance/requirements)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'Must be dosed in coordination with carbohydrate intake — timing relative to meals is central to proper use',
      'Avoid alcohol in excess (can cause delayed hypoglycemia)'
    ],
    pearls: [
      'Unlike regular human insulin (which must be given 30 minutes before meals), rapid-acting analogs like aspart can be dosed immediately before, during, or even shortly after eating — particularly useful in patients with unpredictable food intake (young children, elderly)',
      'Insulin pumps (CSII) exclusively use rapid-acting analogs for both basal and bolus delivery, taking advantage of the fast onset/offset profile',
      'Always double-check insulin vial/pen labeling before administration — confusing rapid-acting with long-acting insulin is a well-documented, serious medication error',
      'Carbohydrate counting and correction factor calculations should be individualized and reassessed periodically as insulin sensitivity changes'
    ]
  },
  {
    id: 'pioglitazone',
    genericName: 'Pioglitazone',
    genericNameAr: 'بيوجليتازون',
    brandNames: ['Actos', 'أكتوس'],
    drugClass: 'Thiazolidinedione (Insulin Sensitizer)',
    drugClassAr: 'ثيازوليدين دايون (محسّن لحساسية الأنسولين)',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Improves insulin sensitivity in peripheral tissue without directly stimulating insulin secretion — low intrinsic hypoglycemia risk as monotherapy',
      'Causes fluid retention that can precipitate or worsen heart failure — contraindicated in NYHA Class III/IV heart failure',
      'Associated with increased risk of bone fractures (especially in women) and a possible small increased risk of bladder cancer with long-term use'
    ],
    indications: [
      {
        indication: 'Type 2 diabetes mellitus (monotherapy or combination)',
        indicationAr: 'السكري من النوع الثاني (علاج منفرد أو مركب)',
        adultDose: '15–30 mg PO once daily, titrate up to 45 mg once daily based on response',
        adultDoseAr: '15-30 ملجم فموي مرة يوميًا، تُزاد حتى 45 ملجم مرة يوميًا حسب الاستجابة',
        pediatricDose: 'Not established in children',
        pediatricDoseAr: 'غير مستقر عند الأطفال',
        maxDose: '45 mg/day',
        duration: 'Chronic, with periodic reassessment of benefit/risk (fracture, bladder cancer, fluid retention)',
        route: 'PO'
      },
      {
        indication: 'Non-alcoholic steatohepatitis (NASH) — off-label',
        indicationAr: 'التهاب الكبد الدهني غير الكحولي - استخدام خارج النشرة',
        adultDose: '30–45 mg PO once daily',
        adultDoseAr: '30-45 ملجم فموي مرة يوميًا',
        pediatricDose: 'Not established',
        pediatricDoseAr: 'غير مستقر',
        maxDose: '45 mg/day',
        duration: 'Long-term per hepatology guidance, with regular monitoring',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required; however, caution with fluid retention in advanced CKD',
      hemodialysis: 'Not dialyzed; no supplemental dose needed, use with caution given fluid status'
    },
    hepaticAdjustment: 'Avoid use with active liver disease or ALT >2.5x upper limit of normal; monitor liver function periodically',
    contraindications: [
      'NYHA Class III or IV heart failure',
      'Active bladder cancer or history of bladder cancer (relative, per some guidelines)',
      'Active liver disease',
      'Known hypersensitivity to pioglitazone'
    ],
    blackBoxWarning: 'May cause or exacerbate congestive heart failure in some patients; contraindicated in NYHA Class III or IV heart failure; monitor for signs/symptoms of heart failure after initiation or dose increase',
    blackBoxWarningAr: 'قد يسبب أو يفاقم قصور القلب الاحتقاني عند بعض المرضى؛ ممنوع في قصور القلب من الدرجة الثالثة أو الرابعة؛ يجب مراقبة علامات قصور القلب بعد البدء أو زيادة الجرعة',
    mechanismOfAction: 'Activates peroxisome proliferator-activated receptor gamma (PPAR-gamma) in adipose, muscle, and liver tissue, improving insulin sensitivity and reducing hepatic glucose output, without directly stimulating insulin secretion',
    mechanismOfActionAr: 'ينشط مستقبل PPAR-gamma في النسيج الدهني والعضلي والكبد، محسّنًا حساسية الأنسولين ومقللًا إنتاج الجلوكوز الكبدي، دون تحفيز إفراز الأنسولين مباشرة',
    halfLife: '3–7 hours (parent); active metabolites up to 24 hours',
    monitoringParameters: [
      'Signs/symptoms of heart failure (edema, dyspnea, weight gain) — especially after initiation or dose increase',
      'Liver function tests (baseline and periodically)',
      'HbA1c (every 3 months)',
      'Bone density/fracture risk, particularly in postmenopausal women',
      'Signs of bladder cancer (hematuria) with long-term use'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'May be taken with or without food'
    ],
    pearls: [
      'Fluid retention is dose-dependent and can manifest as peripheral edema or precipitate heart failure — counsel patients to report rapid weight gain or swelling, and avoid use in patients with significant pre-existing heart failure',
      'Unlike sulfonylureas or insulin, pioglitazone has low intrinsic hypoglycemia risk when used as monotherapy since it works by improving insulin sensitivity rather than increasing insulin levels',
      'Takes several weeks to reach full glycemic effect — not useful for rapid glucose control',
      'Increased fracture risk, particularly distal upper and lower limb fractures in women, should be factored into the risk-benefit discussion, especially in postmenopausal patients with osteoporosis risk'
    ]
  },
  {
    id: 'sulfasalazine',
    genericName: 'Sulfasalazine',
    genericNameAr: 'سلفاسالازين',
    brandNames: ['Azulfidine', 'أزولفيدين'],
    drugClass: 'Disease-Modifying Antirheumatic Drug (DMARD) / Aminosalicylate',
    drugClassAr: 'عقار مُعدِّل لمسار المرض الروماتويدي / أمينوساليسيلات',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Dual clinical role: conventional synthetic DMARD for rheumatoid/psoriatic arthritis AND first-line maintenance therapy for mild-moderate ulcerative colitis',
      'Metabolized by gut bacteria into sulfapyridine (systemic, responsible for most adverse effects) and 5-aminosalicylic acid (local gut anti-inflammatory effect)',
      'Reversible oligospermia in men — counsel patients concerned about fertility; folic acid supplementation recommended'
    ],
    indications: [
      {
        indication: 'Rheumatoid arthritis',
        indicationAr: 'التهاب المفاصل الروماتويدي',
        adultDose: '500 mg PO twice daily, titrate up to 1000 mg twice daily over several weeks',
        adultDoseAr: '500 ملجم فموي مرتين يوميًا، تُزاد حتى 1000 ملجم مرتين يوميًا على عدة أسابيع',
        pediatricDose: 'Not typically first-line in juvenile idiopathic arthritis; specialist-guided if used',
        pediatricDoseAr: 'ليس خطًا أولًا عادة في التهاب المفاصل اليفعي؛ بإشراف متخصص إذا استُخدم',
        maxDose: '3000 mg/day (rarely needed)',
        duration: 'Chronic, response assessed over 1–3 months',
        route: 'PO'
      },
      {
        indication: 'Ulcerative colitis (mild-moderate, induction and maintenance)',
        indicationAr: 'التهاب القولون التقرحي (خفيف-متوسط، الحث والصيانة)',
        adultDose: '3–4 g/day PO divided doses for active disease; 2 g/day divided for maintenance',
        adultDoseAr: '3-4 جرام/يوم فموي جرعات مقسمة للمرض النشط؛ 2 جرام/يوم مقسمة للصيانة',
        pediatricDose: '40–60 mg/kg/day divided, specialist gastroenterology-guided',
        pediatricDoseAr: '40-60 ملجم/كجم/يوم مقسمة، بإشراف أخصائي الجهاز الهضمي',
        maxDose: '4 g/day (active disease)',
        duration: 'Induction then long-term maintenance',
        route: 'PO'
      },
      {
        indication: 'Psoriatic arthritis / ankylosing spondylitis (peripheral joint involvement)',
        indicationAr: 'التهاب المفاصل الصدفي / التهاب الفقار اللاصق (إصابة المفاصل المحيطية)',
        adultDose: '2–3 g/day PO divided doses',
        adultDoseAr: '2-3 جرام/يوم فموي جرعات مقسمة',
        pediatricDose: 'Not routinely established',
        pediatricDoseAr: 'غير مستقرة بشكل روتيني',
        maxDose: '3 g/day',
        duration: 'Chronic with periodic response assessment',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Use with caution; consider dose reduction',
      crclBelow10: 'Avoid if possible; sulfapyridine metabolite accumulates significantly',
      hemodialysis: 'Dose after dialysis; limited data, use with caution'
    },
    hepaticAdjustment: 'Use with caution in hepatic impairment; monitor liver function closely, consider dose reduction',
    contraindications: [
      'Known hypersensitivity to sulfasalazine, sulfonamides, or salicylates',
      'Intestinal or urinary obstruction',
      'Porphyria',
      'Infants under 2 years of age (risk of kernicterus)',
      'G6PD deficiency (relative — hemolysis risk)'
    ],
    mechanismOfAction: 'Cleaved by colonic bacteria into sulfapyridine and 5-aminosalicylic acid (5-ASA); 5-ASA exerts local anti-inflammatory effects in the colonic mucosa by inhibiting prostaglandin and leukotriene synthesis, while the immunomodulatory mechanism in rheumatoid arthritis is less well defined',
    mechanismOfActionAr: 'يُشطر بواسطة بكتيريا القولون إلى سلفابيريدين وحمض 5-أمينوساليسيليك؛ يُمارس هذا الأخير تأثيرًا موضعيًا مضادًا للالتهاب في الغشاء المخاطي للقولون بتثبيط تخليق البروستاغلاندين والليكوترين',
    halfLife: '5–10 hours (parent); sulfapyridine metabolite half-life variable by acetylator status',
    monitoringParameters: [
      'CBC with differential (baseline, then every 2–4 weeks initially, then periodically — agranulocytosis risk)',
      'Liver function tests periodically',
      'Renal function periodically',
      'Signs of hypersensitivity reaction (rash, fever — can be severe, Stevens-Johnson syndrome reported)',
      'Sperm count/fertility counseling in men (reversible oligospermia)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Take with food to reduce GI upset',
      'Maintain adequate fluid intake to reduce crystalluria risk'
    ],
    pearls: [
      'Folic acid supplementation is routinely recommended since sulfasalazine inhibits intestinal folate absorption',
      'Causes reversible oligospermia (reduced sperm count/motility) in a significant proportion of men — reversible within approximately 2–3 months of discontinuation, important counseling point for men trying to conceive',
      'Orange-yellow discoloration of urine, skin, and contact lenses is a benign, expected finding — counsel patients in advance to avoid unnecessary concern',
      'Regular CBC monitoring is essential given risk of agranulocytosis/bone marrow suppression, particularly in the first several months of therapy'
    ]
  },
  {
    id: 'calcitriol',
    genericName: 'Calcitriol (Active Vitamin D)',
    genericNameAr: 'كالسيتريول (فيتامين د النشط)',
    brandNames: ['Rocaltrol', 'Calcijex', 'روكالترول'],
    drugClass: 'Active Vitamin D Analog (1,25-Dihydroxyvitamin D3)',
    drugClassAr: 'نظير فيتامين د النشط',
    category: 'Rx',
    route: ['PO', 'IV'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'The biologically active form of vitamin D — bypasses the renal 1-alpha-hydroxylation step that is impaired in chronic kidney disease',
      'Essential for managing secondary hyperparathyroidism and renal osteodystrophy in dialysis patients, unlike inactive vitamin D (cholecalciferol/ergocalciferol) which requires renal activation',
      'Narrow therapeutic window — hypercalcemia is the dose-limiting toxicity, requiring regular calcium/phosphate monitoring'
    ],
    indications: [
      {
        indication: 'Secondary hyperparathyroidism in chronic kidney disease (dialysis-dependent)',
        indicationAr: 'فرط نشاط الغدة جار الدرقية الثانوي في مرض الكلى المزمن (المعتمد على الديال)',
        adultDose: '0.25–0.5 mcg PO/IV 3 times weekly (with dialysis), titrate based on PTH/calcium',
        adultDoseAr: '0.25-0.5 ميكروجرام فموي/وريدي 3 مرات أسبوعيًا (مع الديال)، تُعدّل حسب الهرمون الجار درقي والكالسيوم',
        pediatricDose: 'Weight-based dosing per nephrology protocol',
        pediatricDoseAr: 'جرعة حسب الوزن وفق بروتوكول أمراض الكلى',
        maxDose: 'Titrate to PTH goal; individualized, avoid hypercalcemia',
        duration: 'Chronic, ongoing with dialysis',
        route: 'PO/IV'
      },
      {
        indication: 'Hypoparathyroidism',
        indicationAr: 'قصور الغدة جار الدرقية',
        adultDose: '0.5–2 mcg PO once daily, titrate based on serum calcium',
        adultDoseAr: '0.5-2 ميكروجرام فموي مرة يوميًا، تُعدّل حسب الكالسيوم',
        pediatricDose: '0.25–0.75 mcg/day, weight/age-adjusted',
        pediatricDoseAr: '0.25-0.75 ميكروجرام/يوم، معدّلة حسب الوزن/العمر',
        maxDose: 'Individualized; avoid hypercalcemia',
        duration: 'Chronic, lifelong',
        route: 'PO'
      },
      {
        indication: 'Renal osteodystrophy / CKD stage 3-5 not yet on dialysis',
        indicationAr: 'الحثل العظمي الكلوي / مرض الكلى المزمن المرحلة 3-5 قبل الديال',
        adultDose: '0.25 mcg PO once daily or every other day, titrate carefully',
        adultDoseAr: '0.25 ميكروجرام فموي مرة يوميًا أو كل يومين، تُعدّل بعناية',
        pediatricDose: 'Weight-based per nephrology protocol',
        pediatricDoseAr: 'حسب الوزن وفق بروتوكول أمراض الكلى',
        maxDose: 'Individualized; avoid hypercalcemia',
        duration: 'Chronic',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'Standard dosing; typically used for non-renal indications at this level',
      crcl10to50: 'No specific adjustment beyond titration to PTH/calcium goals',
      crclBelow10: 'Primary indication — dosed and titrated specifically for this population',
      hemodialysis: 'Dosed around dialysis schedule (e.g., 3 times weekly with dialysis sessions)'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Hypercalcemia',
      'Vitamin D toxicity',
      'Known hypersensitivity to calcitriol'
    ],
    mechanismOfAction: 'The active hormonal form of vitamin D that binds the vitamin D receptor, increasing intestinal calcium and phosphate absorption, promoting bone mineralization, and suppressing parathyroid hormone secretion — bypasses the need for renal 1-alpha-hydroxylation required to activate other vitamin D forms',
    mechanismOfActionAr: 'الشكل الهرموني النشط لفيتامين د يرتبط بمستقبل فيتامين د، يزيد امتصاص الكالسيوم والفوسفات المعوي، يعزز تمعدن العظام، ويثبط إفراز الهرمون الجار درقي - يتجاوز الحاجة لتنشيط كلوي',
    halfLife: '5–8 hours',
    monitoringParameters: [
      'Serum calcium and phosphate (frequently, especially during titration)',
      'Parathyroid hormone (PTH) levels',
      'Signs of hypercalcemia (nausea, constipation, confusion, polyuria)',
      '24-hour urinary calcium periodically'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'Avoid excessive calcium-containing antacids/supplements concurrently (additive hypercalcemia risk)',
      'Avoid magnesium-containing antacids in dialysis patients (hypermagnesemia risk)'
    ],
    pearls: [
      'Unlike cholecalciferol (vitamin D3) or ergocalciferol (vitamin D2), calcitriol does not require renal activation — making it essential in advanced CKD/dialysis where the kidney cannot perform this conversion',
      'Hypercalcemia is the primary dose-limiting toxicity — frequent calcium monitoring is mandatory, especially during dose titration',
      'Often used alongside phosphate binders (e.g., sevelamer) in CKD-mineral bone disease management, since calcitriol increases phosphate absorption which must be counterbalanced',
      'Vitamin D analogs with less hypercalcemic effect (e.g., paricalcitol, doxercalciferol) are increasingly preferred over calcitriol in dialysis patients to reduce hypercalcemia/vascular calcification risk'
    ]
  },
  {
    id: 'sodium_polystyrene_sulfonate',
    genericName: 'Sodium Polystyrene Sulfonate',
    genericNameAr: 'بوليسترين سلفونات الصوديوم',
    brandNames: ['Kayexalate', 'كاياكسالات'],
    drugClass: 'Cation-Exchange Resin (Potassium Binder)',
    drugClassAr: 'راتنج تبادل أيوني (رابط للبوتاسيوم)',
    category: 'Rx',
    route: ['PO', 'rectal (enema)'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['icu_emergency', 'internal_medicine'],
    keyHighlights: [
      'Treats hyperkalemia by binding potassium in the GI tract for fecal excretion — a slow-onset therapy (hours), NOT for acute life-threatening hyperkalemia with ECG changes',
      'Must never be confused with calcium gluconate/insulin-glucose/albuterol, which provide IMMEDIATE cardioprotection and intracellular potassium shift in true emergencies',
      'Rare but serious risk of intestinal necrosis, especially when combined with sorbitol or given to patients with reduced gut motility/postoperative states'
    ],
    indications: [
      {
        indication: 'Hyperkalemia (non-emergent, mild-moderate)',
        indicationAr: 'فرط بوتاسيوم الدم (غير طارئ، خفيف-متوسط)',
        adultDose: '15–30 g PO 1–4 times daily (or as needed), mixed in water/sorbitol-free vehicle',
        adultDoseAr: '15-30 جرام فموي 1-4 مرات يوميًا (أو حسب الحاجة)، يُمزج في ماء أو مذيب بدون سوربيتول',
        pediatricDose: '1 g/kg/dose PO or rectal every 6 hours, specialist-guided',
        pediatricDoseAr: '1 جرام/كجم/جرعة فموي أو شرجي كل 6 ساعات، بإشراف متخصص',
        maxDose: '15 g up to 4 times daily (60 g/day typical maximum)',
        duration: 'Until potassium normalized, then discontinue',
        route: 'PO'
      },
      {
        indication: 'Hyperkalemia (when oral route not feasible)',
        indicationAr: 'فرط بوتاسيوم الدم (عندما يتعذر الطريق الفموي)',
        adultDose: '30–50 g as a retention enema every 6 hours',
        adultDoseAr: '30-50 جرام كحقنة شرجية احتباسية كل 6 ساعات',
        pediatricDose: '1 g/kg rectal, specialist-guided',
        pediatricDoseAr: '1 جرام/كجم شرجي، بإشراف متخصص',
        maxDose: '50 g per dose',
        duration: 'Until potassium normalized or oral route resumed',
        route: 'Rectal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'Not typically indicated — used specifically in renal impairment/dialysis populations',
      crcl10to50: 'No adjustment required; dosed per serum potassium',
      crclBelow10: 'No adjustment required; dosed per serum potassium (common indication population)',
      hemodialysis: 'Not dialyzed; dosed per serum potassium, consider timing with dialysis sessions'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Bowel obstruction or postoperative ileus',
      'Severely reduced bowel motility',
      'Neonates (due to risk of bowel perforation)',
      'Known hypersensitivity'
    ],
    blackBoxWarning: 'Intestinal necrosis (sometimes fatal) has been reported, particularly when combined with sorbitol or in patients with reduced bowel motility (postoperative, opioid use) or bowel obstruction; avoid concurrent sorbitol-containing formulations',
    blackBoxWarningAr: 'تم الإبلاغ عن نخر الأمعاء (قد يكون قاتلًا)، خاصة عند دمجه مع السوربيتول أو عند المرضى ذوي الحركة المعوية المنخفضة؛ يُتجنب الدمج مع تركيبات تحتوي على السوربيتول',
    mechanismOfAction: 'Cation-exchange resin that releases sodium and binds potassium ions in the GI tract (predominantly colon), facilitating fecal potassium excretion rather than renal or cellular mechanisms',
    mechanismOfActionAr: 'راتنج تبادل أيوني يُحرر الصوديوم ويرتبط بأيونات البوتاسيوم في الجهاز الهضمي، مُسهّلًا طرح البوتاسيوم في البراز',
    halfLife: 'Not systemically absorbed (acts locally in GI tract)',
    monitoringParameters: [
      'Serum potassium (serially, response is slow — hours, not minutes)',
      'Bowel sounds/motility, signs of ileus or obstruction',
      'Signs of intestinal necrosis (severe abdominal pain, distension, GI bleeding)',
      'Serum sodium (sodium load from the resin can worsen fluid overload)'
    ],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'Avoid sorbitol-containing vehicles due to intestinal necrosis risk',
      'No significant food interactions otherwise'
    ],
    pearls: [
      'Onset of action is slow (hours) — this is NOT appropriate as sole therapy for severe/emergent hyperkalemia with ECG changes, where calcium gluconate (membrane stabilization), insulin-glucose and albuterol (intracellular shift), and consideration of dialysis take priority for immediate effect',
      'Newer potassium binders (patiromer, sodium zirconium cyclosilicate) have largely replaced sodium polystyrene sulfonate in many settings due to better tolerability and a more favorable safety profile regarding intestinal injury',
      'Never combine with sorbitol — this combination has been specifically linked to fatal intestinal necrosis',
      'Primarily useful for chronic/subacute potassium management rather than acute crisis stabilization'
    ]
  },
  {
    id: 'cyanocobalamin',
    genericName: 'Cyanocobalamin (Vitamin B12)',
    genericNameAr: 'سيانوكوبالامين (فيتامين ب12)',
    brandNames: ['Nascobal', 'B12', 'ناسكوبال'],
    drugClass: 'Water-Soluble Vitamin (Cobalamin)',
    drugClassAr: 'فيتامين قابل للذوبان في الماء (كوبالامين)',
    category: 'OTC',
    route: ['PO', 'IM', 'SC', 'intranasal'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['internal_medicine'],
    keyHighlights: [
      'Essential for DNA synthesis and myelin maintenance — deficiency causes megaloblastic anemia and potentially irreversible neurological damage if untreated',
      'Pernicious anemia (intrinsic factor deficiency) requires parenteral (IM/SC) or high-dose oral replacement since intestinal absorption is impaired',
      'Metformin, long-term PPI use, and bariatric surgery are common causes of acquired deficiency worth screening for'
    ],
    indications: [
      {
        indication: 'Vitamin B12 deficiency (pernicious anemia, malabsorption)',
        indicationAr: 'نقص فيتامين ب12 (فقر الدم الخبيث، سوء الامتصاص)',
        adultDose: '1000 mcg IM once daily for 1 week, then weekly for 4 weeks, then monthly maintenance; or 1000–2000 mcg PO daily if oral route adequate',
        adultDoseAr: '1000 ميكروجرام عضلي مرة يوميًا لأسبوع، ثم أسبوعيًا لـ4 أسابيع، ثم شهريًا للصيانة؛ أو 1000-2000 ميكروجرام فموي يوميًا إذا كان الطريق الفموي كافيًا',
        pediatricDose: '30–100 mcg IM daily for 2 weeks, then every 1–3 months maintenance, specialist-guided',
        pediatricDoseAr: '30-100 ميكروجرام عضلي يوميًا لأسبوعين، ثم كل 1-3 أشهر للصيانة، بإشراف متخصص',
        maxDose: 'No fixed ceiling; dosed to correct deficiency and maintain levels',
        duration: 'Lifelong in pernicious anemia/irreversible malabsorption',
        route: 'IM'
      },
      {
        indication: 'Nutritional B12 deficiency (dietary, mild cases)',
        indicationAr: 'نقص فيتامين ب12 الغذائي (حالات خفيفة)',
        adultDose: '1000–2000 mcg PO once daily',
        adultDoseAr: '1000-2000 ميكروجرام فموي مرة يوميًا',
        pediatricDose: 'Weight/age-adjusted per deficiency severity',
        pediatricDoseAr: 'معدّلة حسب الوزن/العمر وشدة النقص',
        maxDose: 'No fixed ceiling; water-soluble vitamin with wide safety margin',
        duration: 'Until levels normalize, then reassess need for ongoing supplementation',
        route: 'PO'
      },
      {
        indication: 'Nitrous oxide-induced or drug-induced B12 depletion (metformin, PPI long-term use)',
        indicationAr: 'نقص فيتامين ب12 الناتج عن أكسيد النيتروز أو الأدوية (ميتفورمين، مثبطات مضخة البروتون طويلة المدى)',
        adultDose: '1000 mcg IM or 1000–2000 mcg PO daily, per severity',
        adultDoseAr: '1000 ميكروجرام عضلي أو 1000-2000 ميكروجرام فموي يوميًا، حسب الشدة',
        pediatricDose: 'Not typically applicable for these specific causes',
        pediatricDoseAr: 'غير قابل للتطبيق عادة لهذه الأسباب المحددة',
        maxDose: 'No fixed ceiling',
        duration: 'Until resolved; consider periodic screening if the causative drug is continued long-term',
        route: 'PO/IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'No adjustment required',
      crclBelow10: 'No adjustment required',
      hemodialysis: 'Not significantly dialyzed; no supplemental dose needed'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to cobalamin or cobalt',
      'Leber\'s hereditary optic neuropathy (relative — case reports of worsened vision with cyanocobalamin specifically; hydroxocobalamin preferred if this condition is present)'
    ],
    mechanismOfAction: 'Essential cofactor for methionine synthase and methylmalonyl-CoA mutase enzymes, required for DNA synthesis, red blood cell maturation, and maintenance of myelin sheath integrity in the nervous system',
    mechanismOfActionAr: 'عامل مساعد أساسي لإنزيمي ميثيونين سينثاز وميثيل مالونيل-CoA موتاز، ضروري لتخليق الحمض النووي ونضج خلايا الدم الحمراء وصيانة غلاف المايلين العصبي',
    halfLife: '6 days (storage in liver can extend functional duration for months)',
    monitoringParameters: [
      'Serum B12 level and complete blood count (macrocytic anemia resolution)',
      'Methylmalonic acid/homocysteine levels (more sensitive markers in some cases)',
      'Neurological symptoms (paresthesias, gait disturbance, cognitive changes)',
      'Reticulocyte count (response indicator, typically rises within a week of adequate replacement)',
      'Potassium (can transiently drop with brisk hematologic response to replacement in severe deficiency)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'No significant food interactions; absorption of dietary B12 requires intrinsic factor, which supplementation with large oral doses can partially bypass via passive absorption'
    ],
    pearls: [
      'In pernicious anemia and other causes of impaired intestinal absorption, high-dose oral B12 (1000–2000 mcg/day) can still be effective due to a small amount of passive, intrinsic-factor-independent absorption (~1%), though parenteral therapy remains standard, especially with neurological involvement',
      'Correct B12 deficiency before or alongside folate deficiency when both coexist — treating folate deficiency alone in the presence of unrecognized B12 deficiency can mask the anemia while allowing neurological damage to progress',
      'Metformin use is a common, often overlooked cause of B12 deficiency with long-term use — periodic screening is reasonable in patients on metformin for several years',
      'Potassium levels should be monitored during the first 1–2 weeks of treating severe B12 deficiency, as the brisk erythropoietic response can precipitate hypokalemia'
    ]
  },
  {
    id: 'tenofovir_emtricitabine',
    genericName: 'Tenofovir Disoproxil Fumarate / Emtricitabine',
    genericNameAr: 'تينوفوفير ديسوبروكسيل فومارات / إمتريسيتابين',
    brandNames: ['Truvada', 'تروفادا'],
    drugClass: 'Nucleoside/Nucleotide Reverse Transcriptase Inhibitor (NRTI) Combination',
    drugClassAr: 'مركب مثبطات النيوكليوزيد/النيوكليوتيد العكسية',
    category: 'Rx',
    route: ['PO'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['infectious_diseases'],
    keyHighlights: [
      'Backbone of most HIV antiretroviral combination regimens, and the first FDA-approved oral regimen for HIV pre-exposure prophylaxis (PrEP)',
      'Must confirm HIV-negative status before initiating/continuing PrEP — using it in undiagnosed HIV infection risks resistance development',
      'Tenofovir disoproxil fumarate carries renal and bone density risks requiring baseline and periodic monitoring; tenofovir alafenamide (newer prodrug) has a more favorable renal/bone safety profile'
    ],
    indications: [
      {
        indication: 'HIV-1 infection (combination antiretroviral therapy backbone)',
        indicationAr: 'عدوى فيروس نقص المناعة المكتسب (أساس العلاج المضاد للفيروسات المركب)',
        adultDose: '1 tablet (300 mg/200 mg) PO once daily, combined with a third active agent per regimen',
        adultDoseAr: 'قرص واحد (300/200 ملجم) فموي مرة يوميًا، مع عامل ثالث فعال حسب النظام',
        pediatricDose: 'Weight-based dosing per pediatric HIV specialist protocol (age/weight ≥17 kg typically required)',
        pediatricDoseAr: 'جرعة حسب الوزن وفق بروتوكول أخصائي فيروس نقص المناعة عند الأطفال',
        maxDose: '1 tablet/day (fixed-dose combination)',
        duration: 'Lifelong as part of combination ART',
        route: 'PO'
      },
      {
        indication: 'HIV pre-exposure prophylaxis (PrEP)',
        indicationAr: 'الوقاية السابقة للتعرض من فيروس نقص المناعة',
        adultDose: '1 tablet (300 mg/200 mg) PO once daily, continuous dosing',
        adultDoseAr: 'قرص واحد فموي مرة يوميًا، جرعة مستمرة',
        pediatricDose: 'Adolescents weighing ≥35 kg at risk, same adult dosing per specialist guidance',
        pediatricDoseAr: 'المراهقون بوزن 35 كجم فأكثر المعرضون للخطر، نفس جرعة البالغين بإشراف متخصص',
        maxDose: '1 tablet/day',
        duration: 'Ongoing during periods of HIV exposure risk, with quarterly HIV testing',
        route: 'PO'
      },
      {
        indication: 'HIV post-exposure prophylaxis (PEP, combined with a third agent)',
        indicationAr: 'الوقاية بعد التعرض من فيروس نقص المناعة (مع عامل ثالث)',
        adultDose: '1 tablet (300 mg/200 mg) PO once daily for 28 days, started within 72 hours of exposure',
        adultDoseAr: 'قرص واحد فموي مرة يوميًا لمدة 28 يومًا، يُبدأ خلال 72 ساعة من التعرض',
        pediatricDose: 'Weight-based, specialist-guided',
        pediatricDoseAr: 'حسب الوزن، بإشراف متخصص',
        maxDose: '1 tablet/day',
        duration: '28-day course',
        route: 'PO'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Extend dosing interval (e.g., every 48 hours at CrCl 30–49); avoid for PrEP indication if CrCl <60',
      crclBelow10: 'Avoid use; not recommended',
      hemodialysis: 'Avoid use; not recommended without specialist guidance'
    },
    hepaticAdjustment: 'No specific adjustment required; monitor for hepatic flare if used in patients with concurrent hepatitis B who discontinue therapy',
    contraindications: [
      'CrCl <30 mL/min for most indications/combination products',
      'Unknown or positive HIV status when initiating for PrEP without appropriate confirmatory testing protocol',
      'Known hypersensitivity to tenofovir or emtricitabine'
    ],
    blackBoxWarning: 'Severe acute exacerbations of hepatitis B have occurred in patients co-infected with HIV and hepatitis B virus who discontinue this medication; lactic acidosis and severe hepatomegaly with steatosis have been reported with nucleoside analog use',
    blackBoxWarningAr: 'حدثت نوبات حادة شديدة من التهاب الكبد B عند المرضى المصابين بعدوى مشتركة مع فيروس نقص المناعة والتهاب الكبد B الذين أوقفوا هذا الدواء؛ تم الإبلاغ عن حماض لبني وتضخم كبدي شديد مع تشحم',
    mechanismOfAction: 'Both components are nucleos(t)ide analogs that are phosphorylated intracellularly to their active forms, which competitively inhibit HIV reverse transcriptase and cause chain termination during viral DNA synthesis',
    mechanismOfActionAr: 'كل المكونين نظائر نيوكليوزيد/نيوكليوتيد تُفسفر داخل الخلايا إلى أشكالها النشطة، التي تثبط تنافسيًا إنزيم الترانسكريبتاز العكسي وتسبب إنهاء السلسلة أثناء تخليق الحمض النووي الفيروسي',
    halfLife: 'Tenofovir: 17 hours; Emtricitabine: 10 hours',
    monitoringParameters: [
      'HIV status confirmation before and periodically during PrEP use (every 3 months)',
      'Renal function (creatinine, estimated GFR, urine protein) at baseline and periodically',
      'Bone mineral density in patients at risk for osteoporosis with long-term use',
      'Hepatitis B status (screen before initiating; monitor for flare if discontinued in co-infected patients)',
      'Signs of lactic acidosis (rare but serious)'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'May be taken with or without food'
    ],
    pearls: [
      'Before starting or continuing PrEP, HIV status MUST be confirmed negative — undiagnosed acute HIV infection treated with only two active drugs risks developing drug resistance',
      'Screen for and address hepatitis B status before initiating, since discontinuing therapy in a patient with undiagnosed chronic hepatitis B co-infection can precipitate a severe hepatic flare',
      'Renal function should be checked before starting and periodically during use, particularly with tenofovir disoproxil fumarate; the newer tenofovir alafenamide-based combination (Descovy) has less renal/bone toxicity though is not approved for receptive vaginal sex PrEP',
      'Adherence counseling is central to both treatment and PrEP efficacy — missed doses significantly reduce protective efficacy for PrEP and risk resistance in treatment'
    ]
  },
  {
    id: 'cefuroxime',
    genericName: 'Cefuroxime',
    genericNameAr: 'سيفوروكسيم',
    brandNames: ['Zinacef', 'Ceftin', 'زيناسيف'],
    drugClass: 'Second-Generation Cephalosporin Antibiotic',
    drugClassAr: 'مضاد حيوي من السيفالوسبورينات الجيل الثاني',
    category: 'Rx',
    route: ['PO', 'IV', 'IM'],
    isFeaturedToday: false,
    dateFeatured: '2026-11-18',
    targetSpecialties: ['infectious_diseases', 'pediatrics'],
    keyHighlights: [
      'Broader gram-negative coverage than first-generation cephalosporins while retaining good gram-positive activity — useful "step-up" option for respiratory and skin infections',
      'Available in both IV and oral formulations, facilitating IV-to-oral step-down therapy',
      'Oral tablet absorption is significantly enhanced by food — must be taken with meals, unlike many other antibiotics'
    ],
    indications: [
      {
        indication: 'Community-acquired pneumonia / acute bacterial sinusitis / otitis media',
        indicationAr: 'ذات الرئة المكتسبة من المجتمع / التهاب الجيوب الحاد / التهاب الأذن الوسطى',
        adultDose: '250–500 mg PO twice daily, or 750 mg–1.5 g IV every 8 hours for severe infection',
        adultDoseAr: '250-500 ملجم فموي مرتين يوميًا، أو 750 ملجم-1.5 جرام وريدي كل 8 ساعات للعدوى الشديدة',
        pediatricDose: '20–30 mg/kg/day PO divided twice daily (max 1 g/day); 50–100 mg/kg/day IV divided every 8 hours for severe infection',
        pediatricDoseAr: '20-30 ملجم/كجم/يوم فموي مقسمة مرتين يوميًا (بحد أقصى 1 جرام/يوم)؛ 50-100 ملجم/كجم/يوم وريدي مقسمة كل 8 ساعات للعدوى الشديدة',
        maxDose: '1.5 g IV every 8 hours (adult severe infection); 1 g/day PO',
        duration: '7–14 days depending on indication and severity',
        route: 'PO/IV'
      },
      {
        indication: 'Early Lyme disease (alternative to doxycycline)',
        indicationAr: 'داء لايم المبكر (بديل للدوكسيسيكلين)',
        adultDose: '500 mg PO twice daily for 14–21 days',
        adultDoseAr: '500 ملجم فموي مرتين يوميًا لمدة 14-21 يومًا',
        pediatricDose: '30 mg/kg/day divided twice daily (max 500 mg/dose) for 14–21 days',
        pediatricDoseAr: '30 ملجم/كجم/يوم مقسمة مرتين يوميًا (بحد أقصى 500 ملجم/جرعة) لمدة 14-21 يومًا',
        maxDose: '1 g/day',
        duration: '14–21 days',
        route: 'PO'
      },
      {
        indication: 'Surgical prophylaxis (gastrointestinal, orthopedic procedures)',
        indicationAr: 'الوقاية الجراحية (إجراءات الجهاز الهضمي والعظام)',
        adultDose: '1.5 g IV single dose within 60 minutes before incision',
        adultDoseAr: '1.5 جرام وريدي جرعة واحدة خلال 60 دقيقة قبل الشق',
        pediatricDose: '50 mg/kg IV single dose before incision',
        pediatricDoseAr: '50 ملجم/كجم وريدي جرعة واحدة قبل الشق',
        maxDose: '1.5 g per dose',
        duration: 'Single preoperative dose, redose if prolonged surgery',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'No adjustment required',
      crcl10to50: 'Administer usual dose every 12 hours',
      crclBelow10: 'Administer usual dose every 24 hours',
      hemodialysis: 'Dose after dialysis session'
    },
    hepaticAdjustment: 'No specific adjustment required',
    contraindications: [
      'Known hypersensitivity to cefuroxime or other cephalosporins',
      'History of severe immediate hypersensitivity (anaphylaxis) to penicillins (relative — low but present cross-reactivity risk)'
    ],
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding penicillin-binding proteins, preventing peptidoglycan cross-linking and leading to bacterial cell lysis; more resistant to many beta-lactamases than first-generation cephalosporins, broadening gram-negative coverage',
    mechanismOfActionAr: 'يثبط تخليق جدار الخلية البكتيري بالارتباط ببروتينات ربط البنسلين؛ أكثر مقاومة لكثير من إنزيمات بيتا لاكتاماز من الجيل الأول، مما يوسع التغطية ضد سالبة الغرام',
    halfLife: '1–2 hours (normal renal function)',
    monitoringParameters: [
      'Renal function (dose adjustment)',
      'Signs of allergic/hypersensitivity reaction',
      'Clinical response (resolution of infection signs)',
      'Signs of C. difficile-associated diarrhea with prolonged use'
    ],
    pregnancyCategory: 'B',
    lactationSafety: 'Safe',
    foodInteractions: [
      'Oral tablets should be taken WITH food — significantly improves absorption and bioavailability compared to fasting state'
    ],
    pearls: [
      'Unlike many antibiotics where food delays or reduces absorption, cefuroxime axetil (oral) absorption is enhanced by food — always counsel patients to take oral tablets with meals',
      'Useful IV-to-oral step-down option given availability in both formulations with reasonably comparable spectrum, facilitating early hospital discharge',
      'Broader gram-negative coverage than first-generation cephalosporins (cefazolin) due to increased beta-lactamase stability, but still lacks coverage for Pseudomonas, enterococci, or MRSA',
      'A reasonable alternative to doxycycline for early Lyme disease, particularly in young children or pregnant patients where tetracyclines are contraindicated'
    ]
  },
  {
    id: 'liraglutide',
    genericName: 'Liraglutide',
    genericNameAr: 'ليراجلوتايد',
    brandNames: ['Victoza', 'Saxenda', 'فيكتوزا', 'ساكسيندا'],
    drugClass: 'GLP-1 Receptor Agonist',
    drugClassAr: 'محفز مستقبلات GLP-1',
    category: 'Rx',
    route: ['Subcutaneous (يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-01',
    targetSpecialties: ['internal_medicine', 'cardiology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يعطى يومياً بعكس سيماجلوتايد الأسبوعي؛ خطر تداخل كبير في العد والجرعة بين الدوائين',
      'فائدة قلبية وعائية مثبتة (LEADER trial) في مرضى السكري عالي الخطورة',
      'يبطئ إفراغ المعدة؛ يراعى عند التخدير والصيام قبل الجراحة'
    ],
    indications: [
      {
        indication: 'Type 2 Diabetes Mellitus',
        indicationAr: 'السكري من النوع الثاني',
        adultDose: 'Initiate 0.6 mg SC once daily for 1 week, then increase to 1.2 mg daily; may increase to 1.8 mg daily if needed.',
        adultDoseAr: 'البدء بـ 0.6 مجم تحت الجلد يومياً لمدة أسبوع، ثم رفع الجرعة إلى 1.2 مجم يومياً، ويمكن الزيادة إلى 1.8 مجم يومياً عند الحاجة.',
        route: 'Subcutaneous'
      },
      {
        indication: 'Chronic Weight Management (Saxenda)',
        indicationAr: 'إدارة الوزن الزائد المزمن',
        adultDose: 'Titrate weekly from 0.6 mg to a maintenance dose of 3.0 mg SC once daily.',
        adultDoseAr: 'التدرج أسبوعياً من 0.6 مجم حتى جرعة المداومة 3.0 مجم تحت الجلد يومياً.',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'يستخدم بحذر مع مراقبة وظائف الكلى خاصة عند الجفاف أو القيء المستمر.',
      crclBelow10: 'بيانات محدودة جداً؛ يفضل تجنب الاستخدام في القصور الكلوي الشديد غير المدروس جيداً.',
      hemodialysis: 'لا توجد بيانات كافية؛ يستخدم بحذر شديد مع مراقبة سريرية حثيثة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي الخفيف إلى المتوسط؛ بيانات محدودة في القصور الشديد.',
    contraindications: [
      'تاريخ شخصي أو عائلي لسرطان الغدة الدرقية النخاعي (MTC)',
      'متلازمة الأورام الغدية الصماوية المتعددة النوع 2 (MEN 2)',
      'فرط الحساسية المعروف لليراجلوتايد'
    ],
    blackBoxWarning: 'Risk of Thyroid C-Cell Tumors (Medullary Thyroid Carcinoma in rodent studies).',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: خطر أورام الخلايا C الدرقية الملاحظ في الدراسات الحيوانية.',
    mechanismOfAction: 'Human GLP-1 analog (97% homology) that stimulates glucose-dependent insulin secretion and suppresses glucagon.',
    mechanismOfActionAr: 'مماثل لهرمون GLP-1 البشري (تطابق 97%) يحفز إفراز الإنسولين المعتمد على الجلوكوز ويثبط الجلوكاجون.',
    halfLife: '~13 hours',
    monitoringParameters: [
      'HbA1c وسكر الدم الصائم',
      'أعراض التهاب البنكرياس الحاد',
      'الوزن ومؤشر كتلة الجسم',
      'فحص الغدة الدرقية سريرياً'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: [
      'لا توجد قيود غذائية صارمة، لكن ينصح بوجبات أصغر لتقليل الغثيان خاصة عند بدء العلاج.'
    ],
    adverseEffects: ['غثيان وقيء (شائع جداً عند البدء)', 'إسهال أو إمساك', 'صداع', 'تفاعلات مكان الحقن'],
    adverseEffectsAr: ['غثيان وقيء (شائع جداً عند البدء)', 'إسهال أو إمساك', 'صداع', 'تفاعلات مكان الحقن'],
    warnings: ['خطر التهاب البنكرياس الحاد', 'لا يستخدم مع الإنسولين في نفس الحقنة'],
    warningsAr: ['خطر التهاب البنكرياس الحاد', 'لا يستخدم مع الإنسولين في نفس الحقنة'],
    pearls: [
      'يُحقن في أي وقت من اليوم بغض النظر عن الطعام، لكن يفضل نفس التوقيت يومياً.',
      'عند التحويل بين Victoza وSaxenda يجب الانتباه لاختلاف الجرعة القصوى المستهدفة (1.8 مقابل 3.0 مجم).',
      'لا يسبب هبوط سكر بمفرده إلا عند الاشتراك مع سلفونيل يوريا أو إنسولين.'
    ]
  },
  {
    id: 'dapagliflozin',
    genericName: 'Dapagliflozin',
    genericNameAr: 'دابا جليفلوزين',
    brandNames: ['Forxiga', 'Farxiga', 'فورксيجا'],
    drugClass: 'SGLT2 Inhibitor',
    drugClassAr: 'مثبط الناقل SGLT2',
    category: 'Rx',
    route: ['Oral (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-02',
    targetSpecialties: ['internal_medicine', 'cardiology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'فائدة مثبتة في قصور القلب (HFrEF وHFpEF) وأمراض الكلى المزمنة بصرف النظر عن وجود السكري',
      'خطر العدوى الفطرية التناسلية وDKA نظيف السكر (euglycemic DKA)',
      'يوقف مؤقتاً قبل الجراحات الكبرى وفي حالات المرض الحاد (Sick Day Rules)'
    ],
    indications: [
      {
        indication: 'Type 2 Diabetes Mellitus',
        indicationAr: 'السكري من النوع الثاني',
        adultDose: '5 mg PO once daily; may increase to 10 mg once daily.',
        adultDoseAr: '5 مجم فموياً مرة يومياً؛ يمكن زيادتها إلى 10 مجم مرة يومياً.',
        route: 'Oral'
      },
      {
        indication: 'Heart Failure (HFrEF/HFpEF)',
        indicationAr: 'قصور القلب',
        adultDose: '10 mg PO once daily regardless of diabetes status.',
        adultDoseAr: '10 مجم فموياً مرة يومياً بصرف النظر عن وجود السكري.',
        route: 'Oral'
      },
      {
        indication: 'Chronic Kidney Disease',
        indicationAr: 'مرض الكلى المزمن',
        adultDose: '10 mg PO once daily to slow CKD progression.',
        adultDoseAr: '10 مجم فموياً مرة يومياً لإبطاء تقدم مرض الكلى المزمن.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'يستخدم بحذر؛ فعالية خفض السكر تقل مع انخفاض GFR لكن الفائدة الكلوية/القلبية مستمرة حتى GFR أقل.',
      crclBelow10: 'لا يوصى بالبدء في القصور الكلوي الشديد جداً (GFR أقل من 25 لمعظم الاستطبابات غير الكلوية).',
      hemodialysis: 'غير مستطب في غسيل الكلى.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي الخفيف إلى المتوسط؛ يستخدم بحذر في القصور الشديد.',
    contraindications: [
      'غسيل الكلى أو قصور كلوي شديد جداً',
      'الحماض الكيتوني السكري',
      'فرط الحساسية المعروف للدواء'
    ],
    mechanismOfAction: 'Inhibits sodium-glucose cotransporter-2 (SGLT2) in the proximal renal tubule, reducing glucose reabsorption and increasing urinary glucose excretion.',
    mechanismOfActionAr: 'يثبط الناقل المشترك للصوديوم-جلوكوز SGLT2 في الأنبوب الكلوي القريب، فيقلل إعادة امتصاص الجلوكوز ويزيد إفرازه في البول.',
    halfLife: '~12.9 hours',
    monitoringParameters: [
      'وظائف الكلى (eGFR, Creatinine)',
      'علامات العدوى الفطرية التناسلية والمسالك البولية',
      'علامات الحماض الكيتوني حتى مع سكر دم طبيعي (Euglycemic DKA)',
      'ضغط الدم وعلامات الجفاف'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يؤخذ بغض النظر عن الطعام.'],
    adverseEffects: ['عدوى فطرية تناسلية (خاصة في النساء)', 'عدوى المسالك البولية', 'هبوط ضغط وجفاف', 'نادراً: غرغرينا فورنييه'],
    adverseEffectsAr: ['عدوى فطرية تناسلية (خاصة في النساء)', 'عدوى المسالك البولية', 'هبوط ضغط وجفاف', 'نادراً: غرغرينا فورنييه'],
    warnings: ['يوقف 3-4 أيام قبل الجراحات الكبرى', 'يوقف مؤقتاً أثناء المرض الحاد أو الصيام الطويل لتجنب DKA'],
    warningsAr: ['يوقف 3-4 أيام قبل الجراحات الكبرى', 'يوقف مؤقتاً أثناء المرض الحاد أو الصيام الطويل لتجنب DKA'],
    pearls: [
      'ينصح المريض بنظافة تناسلية جيدة لتقليل خطر العدوى الفطرية.',
      'الفائدة القلبية والكلوية تظهر حتى عند المرضى غير المصابين بالسكري.',
      'يجمع أحياناً مع ميتفورمين أو GLP-1 لكن ينتبه لتراكم خطر الجفاف مع المدرات.'
    ]
  },
  {
    id: 'sitagliptin',
    genericName: 'Sitagliptin',
    genericNameAr: 'سيتاجليبتين',
    brandNames: ['Januvia', 'جانوفيا'],
    drugClass: 'DPP-4 Inhibitor',
    drugClassAr: 'مثبط إنزيم DPP-4',
    category: 'Rx',
    route: ['Oral (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-03',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'محايد وزنياً وخطر منخفض لهبوط السكر عند استخدامه بمفرده',
      'يحتاج تعديل جرعة كبير حسب وظائف الكلى',
      'ارتبط نادراً بالتهاب البنكرياس الحاد وآلام مفصلية شديدة'
    ],
    indications: [
      {
        indication: 'Type 2 Diabetes Mellitus',
        indicationAr: 'السكري من النوع الثاني',
        adultDose: '100 mg PO once daily (normal renal function).',
        adultDoseAr: '100 مجم فموياً مرة يومياً (مع وظائف كلى طبيعية).',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: '100 مجم يومياً (لا يلزم تعديل).',
      crcl10to50: '50 مجم يومياً لـ CrCl 30-50، و25 مجم يومياً لـ CrCl أقل من 30.',
      crclBelow10: '25 مجم يومياً.',
      hemodialysis: '25 مجم يومياً، يعطى بغض النظر عن توقيت الغسيل.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي الخفيف إلى المتوسط.',
    contraindications: ['فرط الحساسية المعروف أو تاريخ وذمة وعائية عصبية (angioedema) مع أي مثبط DPP-4'],
    mechanismOfAction: 'Inhibits dipeptidyl peptidase-4 enzyme, increasing active incretin levels (GLP-1, GIP) to enhance glucose-dependent insulin release and reduce glucagon.',
    mechanismOfActionAr: 'يثبط إنزيم DPP-4 فيرفع مستوى هرمونات الإنكريتين النشطة (GLP-1, GIP) لتعزيز إفراز الإنسولين المعتمد على الجلوكوز وخفض الجلوكاجون.',
    halfLife: '~12.4 hours',
    monitoringParameters: ['HbA1c', 'وظائف الكلى لتعديل الجرعة', 'أعراض التهاب البنكرياس', 'آلام المفاصل الشديدة غير المبررة'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['يؤخذ بغض النظر عن الطعام.'],
    adverseEffects: ['صداع', 'التهاب البلعوم الأنفي', 'آلام مفصلية (نادراً شديدة)'],
    adverseEffectsAr: ['صداع', 'التهاب البلعوم الأنفي', 'آلام مفصلية (نادراً شديدة)'],
    warnings: ['يوقف فوراً عند ظهور علامات التهاب البنكرياس أو وذمة وعائية'],
    warningsAr: ['يوقف فوراً عند ظهور علامات التهاب البنكرياس أو وذمة وعائية'],
    pearls: [
      'من أكثر أدوية السكري أماناً وتحملاً في كبار السن بسبب محايديته الوزنية وقلة هبوط السكر.',
      'لا يحتاج تدرج جرعة (titration) عكس السلفونيل يوريا أو ميتفورمين.'
    ]
  },
  {
    id: 'dabigatran',
    genericName: 'Dabigatran',
    genericNameAr: 'دابيجاتران',
    brandNames: ['Pradaxa', 'براداكسا'],
    drugClass: 'Direct Thrombin Inhibitor (Oral Anticoagulant)',
    drugClassAr: 'مثبط مباشر للثرومبين (مضاد تخثر فموي)',
    category: 'Rx',
    route: ['Oral (مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-04',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy', 'icu_emergency'],
    keyHighlights: [
      'الدواء الوحيد من فئة DOAC له ترياق نوعي متاح (Idarucizumab/Praxbind)',
      'حساس جداً لوظائف الكلى لأن 80% منه يُطرح كلوياً دون تغيير',
      'لا يُفتح الكبسولة أو يُسحق؛ يفقد فعاليته ويزيد سمّيته عند كسر الغلاف'
    ],
    indications: [
      {
        indication: 'Nonvalvular Atrial Fibrillation (Stroke Prevention)',
        indicationAr: 'الرجفان الأذيني غير الصمامي (الوقاية من السكتة الدماغية)',
        adultDose: '150 mg PO twice daily (CrCl > 30 mL/min).',
        adultDoseAr: '150 مجم فموياً مرتين يومياً (مع CrCl أكبر من 30 مل/دقيقة).',
        route: 'Oral'
      },
      {
        indication: 'Treatment of DVT/PE',
        indicationAr: 'علاج الجلطة الوريدية العميقة والانصمام الرئوي',
        adultDose: '150 mg PO twice daily after 5-10 days of parenteral anticoagulation.',
        adultDoseAr: '150 مجم فموياً مرتين يومياً بعد 5-10 أيام من مضاد تخثر حقني.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: '150 مجم مرتين يومياً (لا يلزم تعديل).',
      crcl10to50: '75-110 مجم مرتين يومياً حسب CrCl ودواعي الاستخدام؛ يراجع بروتوكول محدد لكل حالة.',
      crclBelow10: 'غير موصى به؛ لا توجد بيانات كافية.',
      hemodialysis: 'غير موصى به إلا بحذر شديد تحت إشراف متخصص؛ يُزال جزئياً بالغسيل.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي الخفيف إلى المتوسط؛ يُتجنب في القصور الشديد (Child-Pugh C).',
    contraindications: ['نزيف نشط ذو دلالة سريرية', 'صمام قلب ميكانيكي اصطناعي', 'تضيق الصمام التاجي الروماتيزمي الشديد', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Direct, reversible inhibitor of free and clot-bound thrombin (Factor IIa), preventing fibrinogen conversion to fibrin.',
    mechanismOfActionAr: 'مثبط مباشر وقابل للعكس للثرومبين الحر والمرتبط بالجلطة (العامل IIa)، يمنع تحويل الفيبرينوجين إلى فيبرين.',
    halfLife: '12-17 hours (longer with renal impairment)',
    monitoringParameters: ['وظائف الكلى دورياً (كل 6-12 شهر أو عند أي تغيّر سريري)', 'علامات النزيف', 'الهيموجلوبين والهيماتوكريت', 'الالتزام بعدم كسر الكبسولة'],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.'],
    adverseEffects: ['عسر هضم وحرقة معدية (شائع)', 'نزيف', 'التهاب المعدة'],
    adverseEffectsAr: ['عسر هضم وحرقة معدية (شائع)', 'نزيف', 'التهاب المعدة'],
    warnings: ['يوقف قبل الجراحات حسب خطر النزيف ووظائف الكلى', 'خطر تجلط مرتد عند الإيقاف المفاجئ دون بديل'],
    warningsAr: ['يوقف قبل الجراحات حسب خطر النزيف ووظائف الكلى', 'خطر تجلط مرتد عند الإيقاف المفاجئ دون بديل'],
    pearls: [
      'يُحفظ في عبوته الأصلية فقط؛ الرطوبة تحلل الكبسولة خلال أسابيع إذا نُقلت لعلبة أدوية أسبوعية.',
      'Idarucizumab يعكس تأثيره خلال دقائق في النزيف المهدد للحياة أو الجراحة الطارئة.',
      'لا يحتاج مراقبة مخبرية روتينية للتخثر عكس الوارفارين.'
    ]
  },
  {
    id: 'prasugrel',
    genericName: 'Prasugrel',
    genericNameAr: 'براسوجريل',
    brandNames: ['Effient', 'إفينت'],
    drugClass: 'P2Y12 Platelet Inhibitor (Antiplatelet)',
    drugClassAr: 'مثبط مستقبلات P2Y12 الصفيحي (مضاد تصاق الصفائح)',
    category: 'Rx',
    route: ['Oral (مرة يومياً بعد جرعة التحميل)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-05',
    targetSpecialties: ['cardiology', 'icu_emergency', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'يحمل تحذير صندوق أسود لخطر النزيف الشديد والمهدد للحياة',
      'موانع استعمال صارمة: تاريخ سكتة دماغية/نوبة إقفارية عابرة سابقة',
      'يُوقف 7 أيام قبل الجراحات الكبرى إن أمكن'
    ],
    indications: [
      {
        indication: 'Acute Coronary Syndrome managed with PCI',
        indicationAr: 'المتلازمة الإكليلية الحادة مع قسطرة تداخلية (PCI)',
        adultDose: 'Loading dose 60 mg PO once, then 10 mg PO once daily with aspirin.',
        adultDoseAr: 'جرعة تحميل 60 مجم فموياً مرة واحدة، ثم 10 مجم فموياً يومياً مع الأسبرين.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة لكن يستخدم بحذر.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر شديد.',
      hemodialysis: 'لا توجد توصية جرعة محددة؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في Child-Pugh A/B؛ غير مدروس في القصور الشديد.',
    contraindications: ['نزيف نشط ذو دلالة سريرية', 'تاريخ سابق لسكتة دماغية أو نوبة إقفارية عابرة (TIA)', 'فرط الحساسية المعروف'],
    blackBoxWarning: 'Significant, sometimes fatal, bleeding risk. Not recommended in patients >= 75 years (except high-risk situations), weight <60 kg, or with prior stroke/TIA.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: خطر نزيف شديد وأحياناً مميت. لا يُنصح به لمن عمره 75 سنة فأكثر (إلا في حالات عالية الخطورة)، أو وزن أقل من 60 كجم، أو من له تاريخ سكتة دماغية/TIA.',
    mechanismOfAction: 'Irreversibly binds and inhibits the platelet P2Y12 ADP receptor, blocking platelet activation and aggregation.',
    mechanismOfActionAr: 'يرتبط بشكل غير قابل للعكس بمستقبل P2Y12 الصفيحي ويثبطه، فيمنع تنشيط الصفائح وتجمعها.',
    halfLife: '~7 hours (active metabolite)',
    monitoringParameters: ['علامات النزيف (خاصة الهضمي والجلدي)', 'الهيموجلوبين والهيماتوكريت', 'الالتزام المزدوج مع الأسبرين', 'الوزن والعمر كعوامل خطر'],
    pregnancyCategory: 'B',
    lactationSafety: 'Limited Data',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.'],
    adverseEffects: ['نزيف (الأكثر خطورة)', 'كدمات', 'نقص صفائح نادر'],
    adverseEffectsAr: ['نزيف (الأكثر خطورة)', 'كدمات', 'نقص صفائح نادر'],
    warnings: ['يوقف قبل أي جراحة اختيارية بـ7 أيام', 'لا يستخدم في من لديهم تاريخ TIA/CVA'],
    warningsAr: ['يوقف قبل أي جراحة اختيارية بـ7 أيام', 'لا يستخدم في من لديهم تاريخ TIA/CVA'],
    pearls: [
      'أسرع وأقوى تثبيطاً للصفائح من كلوبيدوجريل لكن بخطر نزيف أعلى.',
      'يُفضل تجنبه في كبار السن (75+) ومنخفضي الوزن (<60kg) إلا بجرعة مخفضة 5 مجم وتقييم دقيق للمخاطر والفوائد.'
    ]
  },
  {
    id: 'isotretinoin',
    genericName: 'Isotretinoin',
    genericNameAr: 'إيزوتريتينوين',
    brandNames: ['Accutane', 'Roaccutane', 'أكيوتين', 'روأكيوتين'],
    drugClass: 'Systemic Retinoid',
    drugClassAr: 'مشتق فيتامين أ الجهازي (ريتينويد)',
    category: 'Rx',
    route: ['Oral (مرتين يومياً مع الطعام)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-06',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'مشوه جنيني شديد (Teratogenic)؛ يتطلب برنامج منع حمل صارم موثق (iPLEDGE أو ما يعادله)',
      'يتطلب فحص دهون الدم ووظائف الكبد قبل وأثناء العلاج',
      'ارتبط بتقلبات مزاجية واكتئاب؛ يُراقب الحالة النفسية'
    ],
    indications: [
      {
        indication: 'Severe Recalcitrant Nodulocystic Acne',
        indicationAr: 'حب الشباب العقدي الكيسي الشديد المقاوم للعلاج',
        adultDose: '0.5-1 mg/kg/day PO divided twice daily for 15-20 weeks; cumulative dose 120-150 mg/kg.',
        adultDoseAr: '0.5-1 مجم/كجم/يوم فموياً مقسمة على جرعتين لمدة 15-20 أسبوعاً؛ الجرعة التراكمية المستهدفة 120-150 مجم/كجم.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة عادة.',
      crcl10to50: 'يبدأ بجرعة منخفضة (0.5 مجم/كجم) مع المراقبة.',
      crclBelow10: 'يستخدم بحذر شديد مع جرعة منخفضة ومراقبة لصيقة.',
      hemodialysis: 'بيانات محدودة؛ يستخدم تحت إشراف متخصص.'
    },
    hepaticAdjustment: 'يُمنع في القصور الكبدي النشط؛ يراقب إنزيمات الكبد شهرياً.',
    contraindications: [
      'الحمل أو التخطيط للحمل أو الإرضاع',
      'فرط حساسية معروف للريتينويدات',
      'فرط شحوم الدم الشديد غير المضبوط',
      'قصور كبدي نشط'
    ],
    blackBoxWarning: 'Severe teratogenicity (major birth defects). Must enroll in a pregnancy prevention risk management program; two forms of contraception required; monthly pregnancy tests.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: تشوه جنيني شديد. يجب التسجيل في برنامج إدارة خطر منع الحمل، واستخدام وسيلتين لمنع الحمل، وإجراء اختبار حمل شهري.',
    mechanismOfAction: 'Reduces sebaceous gland size and sebum production, normalizes follicular keratinization, and has anti-inflammatory/immunomodulatory effects.',
    mechanismOfActionAr: 'يقلل حجم الغدد الدهنية وإفراز الزهم، وينظم تقرن بصيلات الشعر، وله تأثير مضاد للالتهاب ومعدّل للمناعة.',
    halfLife: '~21 hours',
    monitoringParameters: [
      'اختبار حمل شهري إلزامي للنساء في سن الإنجاب',
      'دهون الدم (Triglycerides, Cholesterol) قبل وأثناء العلاج',
      'إنزيمات الكبد (ALT, AST)',
      'الحالة المزاجية وعلامات الاكتئاب',
      'جفاف الجلد والشفاه والعينين'
    ],
    pregnancyCategory: 'X',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يؤخذ مع الطعام الدسم لزيادة الامتصاص بشكل ملحوظ.', 'يتجنب مكملات فيتامين أ الإضافية لتفادي السمّية التراكمية.'],
    adverseEffects: ['جفاف شديد في الجلد والشفاه والعينين (شائع جداً)', 'ارتفاع دهون الدم', 'آلام مفصلية وعضلية', 'حساسية للضوء'],
    adverseEffectsAr: ['جفاف شديد في الجلد والشفاه والعينين (شائع جداً)', 'ارتفاع دهون الدم', 'آلام مفصلية وعضلية', 'حساسية للضوء'],
    warnings: ['يمنع التبرع بالدم أثناء العلاج ولمدة شهر بعده', 'لا يستخدم مع التتراسيكلين (خطر ارتفاع ضغط المخ الكاذب)', 'مراقبة نفسية دقيقة لأي تغير مزاجي'],
    warningsAr: ['يمنع التبرع بالدم أثناء العلاج ولمدة شهر بعده', 'لا يستخدم مع التتراسيكلين (خطر ارتفاع ضغط المخ الكاذب)', 'مراقبة نفسية دقيقة لأي تغير مزاجي'],
    pearls: [
      'يصرف حصراً عبر برنامج توزيع مقيد يتطلب تسجيل الطبيب والصيدلية والمريضة.',
      'تحسن حب الشباب قد يسبقه تفاقم مؤقت في الأسابيع الأولى من العلاج.',
      'يُنصح باستخدام مرطب شفاه ومرطب جلد وواقي شمسي يومياً طوال فترة العلاج.'
    ]
  },
  {
    id: 'clobetasol_propionate',
    genericName: 'Clobetasol Propionate',
    genericNameAr: 'كلوبيتاسول بروبيونات',
    brandNames: ['Dermovate', 'ديرموفيت'],
    drugClass: 'Super-High Potency Topical Corticosteroid',
    drugClassAr: 'كورتيزون موضعي فائق القوة',
    category: 'Rx',
    route: ['Topical (مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-07',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'من أقوى فئات الكورتيزون الموضعي؛ مدة الاستخدام المتصل محدودة بأسبوعين عادة',
      'يتجنب على الوجه وثنايا الجلد والمناطق التناسلية لخطر الضمور الجلدي',
      'الاستخدام على مساحات كبيرة أو تحت ضمادات محكمة يزيد الامتصاص الجهازي وخطر كبت الغدة الكظرية'
    ],
    indications: [
      {
        indication: 'Moderate to Severe Corticosteroid-Responsive Dermatoses (e.g., psoriasis, severe eczema)',
        indicationAr: 'الأمراض الجلدية المتوسطة إلى الشديدة المستجيبة للكورتيزون (مثل الصدفية والأكزيما الشديدة)',
        adultDose: 'Apply thin layer to affected area twice daily; limit to 2 consecutive weeks, max 50 g/week.',
        adultDoseAr: 'طبقة رقيقة على المنطقة المصابة مرتين يومياً؛ لا يتجاوز الاستخدام المتصل أسبوعين، وبحد أقصى 50 جم أسبوعياً.',
        route: 'Topical'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة (امتصاص جهازي ضئيل عادة).',
      crcl10to50: 'لا يلزم تعديل عادة؛ يراقب عند استخدام مساحات واسعة.',
      crclBelow10: 'يستخدم بحذر مع تحديد المساحة والمدة.',
      hemodialysis: 'لا توجد بيانات خاصة؛ يستخدم بأقل مساحة ومدة ممكنة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة لضآلة الامتصاص الجهازي.',
    contraindications: ['عدوى جلدية فيروسية أو فطرية أو بكتيرية غير معالجة في موضع التطبيق', 'حب الشباب الوردي (Rosacea)', 'التهاب الجلد حول الفم', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Binds glucocorticoid receptors, suppressing inflammatory mediators (cytokines, prostaglandins) and causing vasoconstriction.',
    mechanismOfActionAr: 'يرتبط بمستقبلات الجلوكوكورتيكويد، فيثبط الوسائط الالتهابية (السيتوكينات والبروستاجلاندين) ويسبب تضيقاً وعائياً.',
    halfLife: 'Systemic absorption minimal with intact skin',
    monitoringParameters: ['مساحة ومدة الاستخدام', 'علامات ضمور الجلد أو توسع الشعيرات', 'كبت محور الغدة الكظرية عند الاستخدام الواسع المطول', 'علامات العدوى الموضعية'],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['غير منطبق (استخدام موضعي).'],
    adverseEffects: ['ضمور الجلد وترقق', 'توسع الشعيرات الدموية', 'حب شباب ستيرويدي', 'علامات تمدد جلدية (striae)'],
    adverseEffectsAr: ['ضمور الجلد وترقق', 'توسع الشعيرات الدموية', 'حب شباب ستيرويدي', 'علامات تمدد جلدية (striae)'],
    warnings: ['لا يستخدم تحت ضمادة محكمة إلا بتوجيه طبي', 'الإيقاف المفاجئ بعد استخدام مطول قد يسبب ارتداد المرض'],
    warningsAr: ['لا يستخدم تحت ضمادة محكمة إلا بتوجيه طبي', 'الإيقاف المفاجئ بعد استخدام مطول قد يسبب ارتداد المرض'],
    pearls: [
      'يُستخدم عادة كعلاج نبضي (أيام محددة أسبوعياً) للحالات المزمنة لتقليل خطر الضمور الجلدي طويل الأمد.',
      'يُفضل الانتقال لكورتيزون أضعف فور تحسن الحالة (خطة التدرج التنازلي).'
    ]
  },
  {
    id: 'adapalene',
    genericName: 'Adapalene',
    genericNameAr: 'أدابالين',
    brandNames: ['Differin', 'ديفرين'],
    drugClass: 'Topical Retinoid',
    drugClassAr: 'ريتينويد موضعي',
    category: 'Rx',
    route: ['Topical (مرة واحدة مساءً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-08',
    targetSpecialties: ['internal_medicine', 'pharmacy'],
    keyHighlights: [
      'أكثر ريتينويدات موضعية تحملاً وأقلها تهيجاً مقارنة بالتريتينوين',
      'متاح بدون وصفة طبية بتركيز 0.1% في بعض الأسواق للحالات الخفيفة',
      'يزيد الحساسية للشمس؛ يُشدد على استخدام واقي الشمس'
    ],
    indications: [
      {
        indication: 'Acne Vulgaris (mild to moderate)',
        indicationAr: 'حب الشباب الشائع (خفيف إلى متوسط)',
        adultDose: 'Apply a pea-sized amount to affected area once daily at bedtime after cleansing.',
        adultDoseAr: 'تطبيق كمية بحجم حبة البازلاء على المنطقة المصابة مرة يومياً مساءً بعد التنظيف.',
        route: 'Topical'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'لا يلزم تعديل الجرعة (امتصاص جهازي ضئيل).',
      hemodialysis: 'لا توجد قيود خاصة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة.',
    contraindications: ['فرط الحساسية المعروف للأدابالين'],
    mechanismOfAction: 'Retinoid-like compound that normalizes follicular keratinization and has anti-inflammatory activity, preventing microcomedone formation.',
    mechanismOfActionAr: 'مركب شبيه بالريتينويد ينظم تقرن بصيلات الشعر وله فعالية مضادة للالتهاب، فيمنع تكون البثور الدقيقة الأولية.',
    halfLife: 'Minimal systemic absorption',
    monitoringParameters: ['تهيج الجلد واحمراره خاصة في الأسابيع الأولى', 'الاستجابة السريرية بعد 8-12 أسبوعاً'],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (استخدام موضعي).'],
    adverseEffects: ['احمرار وجفاف وتقشر الجلد (شائع في البداية)', 'حرقان خفيف عند التطبيق'],
    adverseEffectsAr: ['احمرار وجفاف وتقشر الجلد (شائع في البداية)', 'حرقان خفيف عند التطبيق'],
    warnings: ['يزيد الحساسية للأشعة فوق البنفسجية', 'يتجنب استخدامه مع مقشرات أخرى قوية في نفس الوقت لتقليل التهيج'],
    warningsAr: ['يزيد الحساسية للأشعة فوق البنفسجية', 'يتجنب استخدامه مع مقشرات أخرى قوية في نفس الوقت لتقليل التهيج'],
    pearls: [
      'يُنصح ببدء الاستخدام كل ليلتين ثم زيادة التكرار تدريجياً لتقليل التهيج (Start low, go slow).',
      'النتائج الواضحة تحتاج 8-12 أسبوعاً من الالتزام المستمر.'
    ]
  },
  {
    id: 'latanoprost',
    genericName: 'Latanoprost',
    genericNameAr: 'لاتانوبروست',
    brandNames: ['Xalatan', 'زالاتان'],
    drugClass: 'Prostaglandin F2-alpha Analog (Ophthalmic)',
    drugClassAr: 'مماثل البروستاجلاندين F2 ألفا (قطرة عينية)',
    category: 'Rx',
    route: ['Ophthalmic (قطرة مرة واحدة مساءً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-09',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'خط العلاج الأول الأكثر شيوعاً لخفض ضغط العين في الجلوكوما؛ جرعة واحدة مسائية فقط',
      'قد يسبب تغيراً دائماً في لون القزحية (تحول للبني) خاصة في العيون ذات الألوان المختلطة',
      'يطيل ويغمّق رموش العين مع الاستخدام المزمن'
    ],
    indications: [
      {
        indication: 'Open-Angle Glaucoma / Ocular Hypertension',
        indicationAr: 'الجلوكوما مفتوحة الزاوية / ارتفاع ضغط العين',
        adultDose: 'One drop in affected eye(s) once daily in the evening.',
        adultDoseAr: 'قطرة واحدة في العين (العينين) المصابة مرة يومياً مساءً.',
        route: 'Ophthalmic'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة (امتصاص جهازي ضئيل جداً).',
      crclBelow10: 'لا يلزم تعديل الجرعة.',
      hemodialysis: 'لا توجد قيود خاصة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة.',
    contraindications: ['فرط الحساسية المعروف للاتانوبروست أو أي مكون في التركيبة'],
    mechanismOfAction: 'Prostaglandin analog that increases uveoscleral outflow of aqueous humor, reducing intraocular pressure.',
    mechanismOfActionAr: 'مماثل بروستاجلاندين يزيد التصريف فوق الصلبة للخلط المائي في العين، فيخفض ضغط العين الداخلي.',
    halfLife: '~17 minutes (rapidly metabolized)',
    monitoringParameters: ['ضغط العين الداخلي دورياً', 'تغير لون القزحية', 'احمرار الملتحمة', 'الالتزام بالتوقيت المسائي الثابت'],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['غير منطبق (استخدام عيني موضعي).'],
    adverseEffects: ['احمرار العين (شائع)', 'تغير دائم في لون القزحية', 'إطالة وتغميق الرموش', 'تهيج خفيف عند التقطير'],
    adverseEffectsAr: ['احمرار العين (شائع)', 'تغير دائم في لون القزحية', 'إطالة وتغميق الرموش', 'تهيج خفيف عند التقطير'],
    warnings: ['يُنتظر 5 دقائق على الأقل بين هذه القطرة وأي قطرة عينية أخرى', 'يُحذر المريض من احتمال تغير لون العين بشكل دائم'],
    warningsAr: ['يُنتظر 5 دقائق على الأقل بين هذه القطرة وأي قطرة عينية أخرى', 'يُحذر المريض من احتمال تغير لون العين بشكل دائم'],
    pearls: [
      'يُحفظ في الثلاجة قبل الفتح، وبعد الفتح يمكن حفظه بحرارة الغرفة لمدة 6 أسابيع فقط.',
      'الجرعة المسائية الوحيدة تجعله الخيار المفضل للالتزام العلاجي طويل الأمد.'
    ]
  },
  {
    id: 'timolol_ophthalmic',
    genericName: 'Timolol (Ophthalmic)',
    genericNameAr: 'تيمولول (قطرة عينية)',
    brandNames: ['Timoptic', 'تيموبتيك'],
    drugClass: 'Non-Selective Beta-Blocker (Ophthalmic)',
    drugClassAr: 'حاصر بيتا غير انتقائي (قطرة عينية)',
    category: 'Rx',
    route: ['Ophthalmic (قطرة مرة أو مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-10',
    targetSpecialties: ['internal_medicine', 'cardiology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'امتصاص جهازي كافٍ ليسبب نفس موانع حاصرات بيتا الفموية (ربو، بطء قلب، حصار AF)',
      'الضغط على كيس الدمع (Nasolacrimal occlusion) دقيقة واحدة بعد التقطير يقلل الامتصاص الجهازي بشكل كبير',
      'يُستخدم كبديل أو إضافة للبروستاجلاندين في الجلوكوما'
    ],
    indications: [
      {
        indication: 'Open-Angle Glaucoma / Ocular Hypertension',
        indicationAr: 'الجلوكوما مفتوحة الزاوية / ارتفاع ضغط العين',
        adultDose: '1 drop of 0.25-0.5% solution in affected eye(s) once or twice daily.',
        adultDoseAr: 'قطرة واحدة من محلول 0.25-0.5% في العين المصابة مرة أو مرتين يومياً.',
        route: 'Ophthalmic'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل عادة؛ يراقب الأعراض الجهازية.',
      crclBelow10: 'يستخدم بحذر مع مراقبة معدل ضربات القلب والضغط.',
      hemodialysis: 'يستخدم بحذر؛ يراقب الأعراض الجهازية.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة.',
    contraindications: ['الربو القصبي أو مرض الانسداد الرئوي المزمن الشديد', 'بطء القلب الجيبي الشديد', 'حصار قلبي من الدرجة الثانية أو الثالثة', 'قصور القلب غير المعوض', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Non-selective beta-adrenergic antagonist that reduces aqueous humor production in the ciliary body, lowering intraocular pressure.',
    mechanismOfActionAr: 'مضاد غير انتقائي لمستقبلات بيتا الأدرينالية يقلل إنتاج الخلط المائي في الجسم الهدبي، فيخفض ضغط العين.',
    halfLife: '~4 hours (ophthalmic, systemic absorption variable)',
    monitoringParameters: ['ضغط العين الداخلي', 'معدل ضربات القلب وضغط الدم (خاصة في كبار السن وأمراض القلب)', 'أعراض تشنج الشعب الهوائية', 'علامات الامتصاص الجهازي'],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['غير منطبق (استخدام عيني موضعي).'],
    adverseEffects: ['حرقان وتهيج خفيف عند التقطير', 'بطء القلب (امتصاص جهازي)', 'تعب وإرهاق', 'تفاقم الربو عند المستعدين'],
    adverseEffectsAr: ['حرقان وتهيج خفيف عند التقطير', 'بطء القلب (امتصاص جهازي)', 'تعب وإرهاق', 'تفاقم الربو عند المستعدين'],
    warnings: ['يمنع في مرضى الربو حتى مع الاستخدام الموضعي فقط', 'ينتبه لتراكم تأثيره مع حاصرات بيتا الفموية في نفس المريض'],
    warningsAr: ['يمنع في مرضى الربو حتى مع الاستخدام الموضعي فقط', 'ينتبه لتراكم تأثيره مع حاصرات بيتا الفموية في نفس المريض'],
    pearls: [
      'يُعلّم المريض الضغط الخفيف على زاوية العين الداخلية (كيس الدمع) لمدة دقيقة بعد التقطير لتقليل التأثيرات الجهازية.',
      'يُفحص المريض عن تاريخ الربو أو أمراض القلب قبل البدء، فهذه قطرة بتأثير جهازي حقيقي وليست موضعية بحتة.'
    ]
  },
  {
    id: 'imatinib',
    genericName: 'Imatinib',
    genericNameAr: 'إيماتينيب',
    brandNames: ['Gleevec', 'Glivec', 'جليفيك'],
    drugClass: 'BCR-ABL Tyrosine Kinase Inhibitor',
    drugClassAr: 'مثبط كيناز التيروزين BCR-ABL',
    category: 'Rx',
    route: ['Oral (مرة أو مرتين يومياً مع الطعام)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-11',
    targetSpecialties: ['oncology', 'pharmacy', 'internal_medicine'],
    keyHighlights: [
      'أحدث ثورة في علاج ابيضاض الدم النقوي المزمن (CML) وحوّله لمرض يُدار مزمنياً',
      'تفاعلات دوائية كثيرة عبر إنزيم CYP3A4؛ يتجنب مع محرضات/مثبطات قوية',
      'يتطلب مراقبة دورية بالـ PCR الجزيئي لنسخ BCR-ABL لتقييم الاستجابة'
    ],
    indications: [
      {
        indication: 'Chronic Myeloid Leukemia (Philadelphia chromosome-positive)',
        indicationAr: 'ابيضاض الدم النقوي المزمن (الموجب لكروموسوم فيلادلفيا)',
        adultDose: '400 mg PO once daily (chronic phase); up to 600-800 mg/day in accelerated/blast phase.',
        adultDoseAr: '400 مجم فموياً مرة يومياً (المرحلة المزمنة)؛ حتى 600-800 مجم/يوم في المرحلة المتسارعة أو الانفجارية.',
        route: 'Oral'
      },
      {
        indication: 'GIST (Gastrointestinal Stromal Tumor), KIT-positive',
        indicationAr: 'الورم السدوي المعدي المعوي الموجب لمستقبل KIT',
        adultDose: '400-600 mg PO once daily depending on disease setting.',
        adultDoseAr: '400-600 مجم فموياً مرة يومياً حسب طبيعة المرض.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'تخفيض الجرعة الابتدائية بنسبة 50% تقريباً مع المراقبة الدقيقة.',
      crclBelow10: 'يستخدم بحذر شديد تحت إشراف أخصائي الأورام مع تخفيض الجرعة.',
      hemodialysis: 'بيانات محدودة؛ يستخدم بحذر شديد.'
    },
    hepaticAdjustment: 'تخفيض الجرعة حسب درجة القصور الكبدي ومراقبة إنزيمات الكبد دورياً.',
    contraindications: ['فرط الحساسية المعروف للإيماتينيب'],
    mechanismOfAction: 'Selectively inhibits BCR-ABL tyrosine kinase (and KIT, PDGFR), blocking proliferation of Philadelphia-chromosome-positive leukemic cells.',
    mechanismOfActionAr: 'يثبط بشكل انتقائي كيناز التيروزين BCR-ABL (وكذلك KIT وPDGFR)، فيمنع تكاثر الخلايا اللوكيمية الموجبة لكروموسوم فيلادلفيا.',
    halfLife: '~18 hours',
    monitoringParameters: ['تعداد الدم الكامل (أسبوعياً ثم شهرياً)', 'إنزيمات الكبد', 'الاستجابة الجزيئية (BCR-ABL PCR) كل 3 أشهر', 'احتباس السوائل والوذمة'],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يؤخذ مع وجبة طعام وكأس كبير من الماء لتقليل تهيج المعدة.', 'يتجنب عصير الجريب فروت (يثبط CYP3A4 ويزيد مستوى الدواء).'],
    adverseEffects: ['غثيان وإسهال', 'وذمة واحتباس سوائل (خاصة حول العين)', 'تشنجات عضلية', 'نقص تعداد الدم (قلة الكريات البيض والصفائح)'],
    adverseEffectsAr: ['غثيان وإسهال', 'وذمة واحتباس سوائل (خاصة حول العين)', 'تشنجات عضلية', 'نقص تعداد الدم (قلة الكريات البيض والصفائح)'],
    warnings: ['تفاعلات دوائية خطيرة مع محرضات/مثبطات CYP3A4 القوية (مثل الريفامبين والأزولات)', 'يراقب وظائف الكبد بانتظام'],
    warningsAr: ['تفاعلات دوائية خطيرة مع محرضات/مثبطات CYP3A4 القوية (مثل الريفامبين والأزولات)', 'يراقب وظائف الكبد بانتظام'],
    pearls: [
      'الالتزام اليومي الصارم ضروري جداً؛ انقطاع الجرعات يرتبط بفقدان الاستجابة الجزيئية ومقاومة الدواء.',
      'أول مثبط كيناز تيروزين مُعتمد، ويبقى معياراً مرجعياً رغم ظهور أجيال أحدث (داساتينيب، نيلوتينيب) لحالات المقاومة.'
    ]
  },
  {
    id: 'rituximab',
    genericName: 'Rituximab',
    genericNameAr: 'ريتوكسيماب',
    brandNames: ['Rituxan', 'MabThera', 'ريتوكسان', 'مابثيرا'],
    drugClass: 'Anti-CD20 Monoclonal Antibody',
    drugClassAr: 'جسم مضاد وحيد النسيلة ضد CD20',
    category: 'Rx',
    route: ['IV Infusion (حسب البروتوكول)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-12',
    targetSpecialties: ['oncology', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يتطلب علاجاً وقائياً قبل كل جرعة (مضاد هيستامين + خافض حرارة ± كورتيزون) لتقليل تفاعلات الحقن',
      'خطر إعادة تنشيط فيروس التهاب الكبد B؛ يُفحص HBsAg وanti-HBc قبل البدء إلزامياً',
      'يستخدم في أمراض أورام الدم (الليمفوما) وأمراض مناعية ذاتية (الروماتويد، الذئبة)'
    ],
    indications: [
      {
        indication: 'Non-Hodgkin Lymphoma (CD20-positive)',
        indicationAr: 'ليمفوما اللاهودجكين (موجبة CD20)',
        adultDose: '375 mg/m2 IV infusion once weekly for 4-8 doses per protocol.',
        adultDoseAr: '375 مجم/م² تسريب وريدي مرة أسبوعياً لـ4-8 جرعات حسب البروتوكول.',
        route: 'Intravenous'
      },
      {
        indication: 'Rheumatoid Arthritis (moderate-severe, inadequate response to TNF inhibitors)',
        indicationAr: 'التهاب المفاصل الروماتويدي المتوسط-الشديد غير المستجيب لمثبطات TNF',
        adultDose: '1000 mg IV, repeated after 2 weeks; course may be repeated every 24 weeks based on response.',
        adultDoseAr: '1000 مجم تسريباً وريدياً، تكرر بعد أسبوعين؛ يمكن تكرار الدورة كل 24 أسبوعاً حسب الاستجابة.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة عادة.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر مع مراقبة سريرية.',
      hemodialysis: 'لا توجد توصية جرعة خاصة؛ يستخدم تحت إشراف أخصائي.'
    },
    hepaticAdjustment: 'لا توجد توصية تعديل جرعة محددة؛ يراقب وظائف الكبد خاصة عند خطر التهاب الكبد B.',
    contraindications: ['فرط الحساسية الشديد المعروف للريتوكسيماب أو بروتينات الفئران', 'عدوى نشطة شديدة غير مسيطر عليها'],
    blackBoxWarning: 'Fatal infusion reactions, Tumor Lysis Syndrome, severe mucocutaneous reactions, and Hepatitis B virus reactivation (can cause fulminant hepatitis and death).',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: تفاعلات تسريب قد تكون مميتة، متلازمة انحلال الورم، تفاعلات جلدية مخاطية شديدة، وإعادة تنشيط فيروس التهاب الكبد B (قد يسبب التهاب كبد خاطف ووفاة).',
    mechanismOfAction: 'Chimeric monoclonal antibody targeting CD20 antigen on B-lymphocytes, triggering complement-dependent and antibody-dependent cytotoxicity leading to B-cell depletion.',
    mechanismOfActionAr: 'جسم مضاد وحيد النسيلة خيمري يستهدف مستضد CD20 على الخلايا الليمفاوية البائية، فيحفز السمّية الخلوية المعتمدة على المتممة والأجسام المضادة، مما يؤدي لاستنزاف الخلايا البائية.',
    halfLife: '~18-32 days (variable, increases with repeated dosing)',
    monitoringParameters: ['فحص التهاب الكبد B (HBsAg, anti-HBc) قبل البدء', 'العلامات الحيوية أثناء التسريب (خطر تفاعل حاد)', 'تعداد الدم الكامل', 'علامات متلازمة انحلال الورم في الأورام سريعة النمو'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['غير منطبق (تسريب وريدي).'],
    adverseEffects: ['تفاعلات التسريب (حمى، قشعريرة، هبوط ضغط) خاصة في الجرعة الأولى', 'عدوى (نقص مناعة مرتبط باستنزاف الخلايا البائية)', 'نقص تعداد الدم', 'نادراً: اعتلال الدماغ متعدد البؤر التقدمي (PML)'],
    adverseEffectsAr: ['تفاعلات التسريب (حمى، قشعريرة، هبوط ضغط) خاصة في الجرعة الأولى', 'عدوى (نقص مناعة مرتبط باستنزاف الخلايا البائية)', 'نقص تعداد الدم', 'نادراً: اعتلال الدماغ متعدد البؤر التقدمي (PML)'],
    warnings: ['يُعطى تحت مراقبة طبية لصيقة مع تجهيزات الإنعاش خاصة في أول تسريب', 'يفحص لالتهاب الكبد B إلزامياً قبل كل دورة علاج جديدة'],
    warningsAr: ['يُعطى تحت مراقبة طبية لصيقة مع تجهيزات الإنعاش خاصة في أول تسريب', 'يفحص لالتهاب الكبد B إلزامياً قبل كل دورة علاج جديدة'],
    pearls: [
      'معدل التسريب يبدأ بطيئاً جداً ويُرفع تدريجياً حسب التحمل؛ الجرعة الأولى الأعلى خطورة لتفاعلات الحقن.',
      'يُعطى عادة مع بريميدات (Paracetamol + Antihistamine ± Corticosteroid) قبل كل جرعة بـ30-60 دقيقة.'
    ]
  },
  {
    id: 'paclitaxel',
    genericName: 'Paclitaxel',
    genericNameAr: 'باكليتاكسيل',
    brandNames: ['Taxol', 'تاكسول'],
    drugClass: 'Taxane Chemotherapy Agent (Mitotic Inhibitor)',
    drugClassAr: 'عامل كيميائي من فئة التاكسان (مثبط انقسام خلوي)',
    category: 'Rx',
    route: ['IV Infusion'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-13',
    targetSpecialties: ['oncology', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يتطلب علاجاً وقائياً إلزامياً (كورتيزون + مضاد هيستامين H1/H2) قبل كل جرعة لمنع تفاعلات فرط الحساسية الشديدة',
      'مذيب الدواء (Cremophor EL) هو السبب الرئيسي لتفاعلات الحساسية، وليس الباكليتاكسيل نفسه غالباً',
      'اعتلال الأعصاب الطرفي تراكمي ويحدد سقف الجرعة التراكمية في كثير من البروتوكولات'
    ],
    indications: [
      {
        indication: 'Breast, Ovarian, and Non-Small Cell Lung Cancer',
        indicationAr: 'سرطان الثدي والمبيض وسرطان الرئة غير صغير الخلايا',
        adultDose: '135-175 mg/m2 IV over 3 hours every 3 weeks, per protocol.',
        adultDoseAr: '135-175 مجم/م² تسريباً وريدياً على مدى 3 ساعات كل 3 أسابيع حسب البروتوكول.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة عادة.',
      crcl10to50: 'لا يلزم تعديل الجرعة عادة؛ يراقب السمّية.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر مع مراقبة لصيقة لأخصائي الأورام.',
      hemodialysis: 'بيانات محدودة؛ يستخدم تحت إشراف متخصص.'
    },
    hepaticAdjustment: 'تخفيض الجرعة مطلوب حسب مستوى البيليروبين وإنزيمات الكبد وفق بروتوكولات محددة.',
    contraindications: ['فرط حساسية شديد سابق للباكليتاكسيل أو مذيبه (Cremophor EL)', 'نقص العدلات الشديد الأساسي (دون تصحيح)'],
    mechanismOfAction: 'Binds to tubulin, stabilizing microtubules and preventing their depolymerization, which arrests cell division in the G2/M phase.',
    mechanismOfActionAr: 'يرتبط بالتيوبيولين ويثبت الأنيبيبات الدقيقة ويمنع تفككها، مما يوقف الانقسام الخلوي في طور G2/M.',
    halfLife: '~3-52 hours (dose and schedule dependent)',
    monitoringParameters: ['تعداد الدم الكامل قبل كل دورة (خطر نقص العدلات الشديد)', 'علامات اعتلال الأعصاب الطرفي', 'العلامات الحيوية أثناء التسريب (خطر فرط الحساسية)', 'وظائف الكبد'],
    pregnancyCategory: 'D',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['غير منطبق (تسريب وريدي).'],
    adverseEffects: ['نقص العدلات الشديد (الأكثر شيوعاً وخطورة)', 'اعتلال الأعصاب الطرفي الحسي', 'تساقط الشعر الكامل', 'آلام عضلية ومفصلية بعد التسريب بيومين تقريباً'],
    adverseEffectsAr: ['نقص العدلات الشديد (الأكثر شيوعاً وخطورة)', 'اعتلال الأعصاب الطرفي الحسي', 'تساقط الشعر الكامل', 'آلام عضلية ومفصلية بعد التسريب بيومين تقريباً'],
    warnings: ['يُعطى العلاج الوقائي قبل التسريب بـ12 و6 ساعات (ديكساميثازون) بالإضافة لمضادات الهيستامين قبل التسريب مباشرة', 'يستخدم أنابيب خالية من PVC وDEHP لتفادي تسرب المواد من الأنابيب البلاستيكية'],
    warningsAr: ['يُعطى العلاج الوقائي قبل التسريب بـ12 و6 ساعات (ديكساميثازون) بالإضافة لمضادات الهيستامين قبل التسريب مباشرة', 'يستخدم أنابيب خالية من PVC وDEHP لتفادي تسرب المواد من الأنابيب البلاستيكية'],
    pearls: [
      'معظم تفاعلات فرط الحساسية الشديدة تحدث خلال أول 10 دقائق من التسريب الأول؛ تراقب العلامات الحيوية عن قرب في هذه الفترة.',
      'الصيغ الحديثة المرتبطة بالألبومين (Nab-paclitaxel/Abraxane) لا تحتاج علاجاً وقائياً لأنها خالية من Cremophor EL.'
    ]
  },
  {
    id: 'dolutegravir',
    genericName: 'Dolutegravir',
    genericNameAr: 'دولوتيجرافير',
    brandNames: ['Tivicay', 'تيفيكاي'],
    drugClass: 'HIV Integrase Strand Transfer Inhibitor (INSTI)',
    drugClassAr: 'مثبط دمج الفيروس في الحمض النووي (INSTI)',
    category: 'Rx',
    route: ['Oral (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-14',
    targetSpecialties: ['infectious_diseases', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'من الأدوية الأساسية في معظم بروتوكولات العلاج الأول لفيروس الإيدز (ART) لقوة فعاليته وعائق مقاومة عالٍ',
      'يرفع مستوى الكرياتينين بشكل غير ضار (يثبط إفرازه الأنبوبي) دون التأثير الفعلي على GFR الحقيقي',
      'يجب الفصل الزمني عن مضادات الحموضة والمكملات المعدنية (كالسيوم، حديد، مغنيسيوم) بساعتين على الأقل'
    ],
    indications: [
      {
        indication: 'HIV-1 Infection (combination antiretroviral therapy)',
        indicationAr: 'عدوى فيروس نقص المناعة البشرية (ضمن علاج ثلاثي مركب)',
        adultDose: '50 mg PO once daily (treatment-naive or INSTI-naive); 50 mg twice daily if INSTI resistance suspected.',
        adultDoseAr: '50 مجم فموياً مرة يومياً (للمرضى الجدد أو غير المقاومين)؛ 50 مجم مرتين يومياً عند الاشتباه بمقاومة لمثبطات الدمج.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'لا يلزم تعديل الجرعة؛ بيانات محدودة في القصور الشديد جداً.',
      hemodialysis: 'لا توجد بيانات كافية؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في Child-Pugh A/B؛ غير مدروس في القصور الشديد.',
    contraindications: ['الاستخدام المصاحب مع دوفيتيليد (Dofetilide)', 'فرط الحساسية المعروف للدولوتيجرافير'],
    mechanismOfAction: 'Inhibits HIV integrase enzyme, blocking strand transfer step essential for viral DNA integration into host genome.',
    mechanismOfActionAr: 'يثبط إنزيم الدمج الفيروسي (Integrase)، فيمنع خطوة نقل السلسلة اللازمة لدمج الحمض النووي الفيروسي في الجينوم المضيف.',
    halfLife: '~14 hours',
    monitoringParameters: ['الحمل الفيروسي (HIV RNA) وتعداد CD4 دورياً', 'الكرياتينين (ارتفاع كاذب متوقع لا يعكس تضرر كلوي حقيقي)', 'وظائف الكبد خاصة مع التهاب كبد مصاحب', 'الوزن (ارتباط ببعض الزيادة الوزنية)'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يؤخذ مع أو بدون طعام.', 'يفصل عن مضادات الحموضة الحاوية مغنيسيوم/ألومنيوم والمكملات المعدنية بساعتين قبل أو 6 ساعات بعد.'],
    adverseEffects: ['صداع وأرق', 'غثيان خفيف', 'ارتفاع كاذب في الكرياتينين', 'زيادة وزن (أكثر من بعض الفئات الأخرى)'],
    adverseEffectsAr: ['صداع وأرق', 'غثيان خفيف', 'ارتفاع كاذب في الكرياتينين', 'زيادة وزن (أكثر من بعض الفئات الأخرى)'],
    warnings: ['يُفحص عن فيروس التهاب الكبد B قبل البدء', 'نادراً: ردود فعل تحسسية جلدية/كبدية شديدة تستدعي الإيقاف الفوري'],
    warningsAr: ['يُفحص عن فيروس التهاب الكبد B قبل البدء', 'نادراً: ردود فعل تحسسية جلدية/كبدية شديدة تستدعي الإيقاف الفوري'],
    pearls: [
      'عائق المقاومة الجيني العالي يجعله من أقوى خيارات مثبطات الدمج ضد السلالات غير المعالجة سابقاً.',
      'يُنصح بتثقيف المريض جيداً حول توقيت تناوله بالنسبة لمكملات الحديد والكالسيوم الشائعة لتفادي فشل العلاج بسبب تداخل الامتصاص.'
    ]
  },
  {
    id: 'lamivudine',
    genericName: 'Lamivudine',
    genericNameAr: 'لاميفودين',
    brandNames: ['Epivir', '3TC', 'إبيفير'],
    drugClass: 'Nucleoside Reverse Transcriptase Inhibitor (NRTI)',
    drugClassAr: 'مثبط نسخ عكسي نيوكليوزيدي (NRTI)',
    category: 'Rx',
    route: ['Oral (مرة أو مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-15',
    targetSpecialties: ['infectious_diseases', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يستخدم مزدوجاً في علاج فيروس الإيدز وفيروس التهاب الكبد B المزمن بجرعات مختلفة لكل استطباب',
      'إيقاف الدواء المفاجئ في مرضى التهاب الكبد B قد يسبب تفاقماً حاداً ومميتاً للكبد (Flare)',
      'من أكثر مضادات الفيروسات القهقرية أماناً وتحملاً مع آثار جانبية قليلة'
    ],
    indications: [
      {
        indication: 'HIV-1 Infection (combination ART)',
        indicationAr: 'عدوى فيروس نقص المناعة البشرية (ضمن علاج مركب)',
        adultDose: '300 mg PO once daily or 150 mg twice daily.',
        adultDoseAr: '300 مجم فموياً مرة يومياً أو 150 مجم مرتين يومياً.',
        route: 'Oral'
      },
      {
        indication: 'Chronic Hepatitis B',
        indicationAr: 'التهاب الكبد B المزمن',
        adultDose: '100 mg PO once daily (lower dose than HIV indication).',
        adultDoseAr: '100 مجم فموياً مرة يومياً (جرعة أقل من استطباب فيروس الإيدز).',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'تخفيض الجرعة حسب CrCl (مثال: 150 مجم يومياً لـCrCl 30-49).',
      crclBelow10: 'تخفيض كبير للجرعة (حتى 25-50 مجم يومياً) حسب البروتوكول.',
      hemodialysis: 'جرعة مخفضة تعطى بعد الجلسة؛ يستشار بروتوكول محدد.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة في القصور الكبدي.',
    contraindications: ['فرط الحساسية المعروف للاميفودين'],
    mechanismOfAction: 'Synthetic nucleoside analog incorporated into viral DNA by reverse transcriptase, causing chain termination.',
    mechanismOfActionAr: 'مماثل نيوكليوزيدي اصطناعي يُدمج في الحمض النووي الفيروسي بواسطة إنزيم النسخ العكسي، فيسبب إنهاء السلسلة.',
    halfLife: '~5-7 hours',
    monitoringParameters: ['الحمل الفيروسي لـHIV أو HBV DNA حسب الاستطباب', 'وظائف الكبد (خاصة عند الإيقاف في مرضى التهاب الكبد B)', 'وظائف الكلى لتعديل الجرعة', 'تعداد الدم الكامل'],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يؤخذ مع أو بدون طعام.'],
    adverseEffects: ['صداع خفيف', 'غثيان', 'تعب عام', 'نادراً: حماض لبني وتضخم كبدي دهني (تأثير فئة NRTI)'],
    adverseEffectsAr: ['صداع خفيف', 'غثيان', 'تعب عام', 'نادراً: حماض لبني وتضخم كبدي دهني (تأثير فئة NRTI)'],
    warnings: ['تفاقم حاد خطير لالتهاب الكبد B عند الإيقاف المفاجئ؛ يراقب وظائف الكبد لأشهر بعد الإيقاف', 'ينتبه للجرعة المختلفة بين استطباب الإيدز والتهاب الكبد B'],
    warningsAr: ['تفاقم حاد خطير لالتهاب الكبد B عند الإيقاف المفاجئ؛ يراقب وظائف الكبد لأشهر بعد الإيقاف', 'ينتبه للجرعة المختلفة بين استطباب الإيدز والتهاب الكبد B'],
    pearls: [
      'من أقدم وأكثر مضادات الفيروسات القهقرية أماناً؛ لا يزال ركيزة أساسية في معظم التركيبات الثلاثية.',
      'لا يُستخدم بمفرده لعلاج فيروس الإيدز أبداً لسهولة تطور المقاومة السريعة (طفرة M184V)؛ يُجمع دائماً مع أدوية أخرى.'
    ]
  },
  {
    id: 'efavirenz',
    genericName: 'Efavirenz',
    genericNameAr: 'إيفافيرنز',
    brandNames: ['Sustiva', 'ساستيفا'],
    drugClass: 'Non-Nucleoside Reverse Transcriptase Inhibitor (NNRTI)',
    drugClassAr: 'مثبط نسخ عكسي غير نيوكليوزيدي (NNRTI)',
    category: 'Rx',
    route: ['Oral (مرة واحدة قبل النوم)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-16',
    targetSpecialties: ['infectious_diseases', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يسبب أعراضاً عصبية نفسية مميزة (أحلام غريبة، دوخة) في الأسابيع الأولى؛ يؤخذ ليلاً على معدة فارغة لتقليلها',
      'محرض قوي لإنزيم CYP3A4؛ تفاعلات دوائية عديدة تشمل تقليل فعالية موانع الحمل الهرمونية',
      'استُبدل في كثير من البروتوكولات الحديثة بمثبطات الدمج (مثل الدولوتيجرافير) لتحمل أفضل'
    ],
    indications: [
      {
        indication: 'HIV-1 Infection (combination ART)',
        indicationAr: 'عدوى فيروس نقص المناعة البشرية (ضمن علاج مركب)',
        adultDose: '600 mg PO once daily at bedtime, preferably on an empty stomach.',
        adultDoseAr: '600 مجم فموياً مرة واحدة قبل النوم، ويُفضل على معدة فارغة.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'لا يلزم تعديل الجرعة (استقلاب كبدي بشكل أساسي).',
      hemodialysis: 'لا يلزم تعديل الجرعة أو جرعة إضافية بعد الغسيل.'
    },
    hepaticAdjustment: 'يستخدم بحذر في القصور الكبدي الخفيف؛ يتجنب في القصور المتوسط إلى الشديد.',
    contraindications: ['الاستخدام المصاحب مع بعض الأدوية المعتمدة على CYP3A4 بشدة (مثل بعض مضادات الصرع والحمو ergot)', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Binds directly to reverse transcriptase, causing a conformational change that blocks RNA- and DNA-dependent DNA polymerase activity.',
    mechanismOfActionAr: 'يرتبط مباشرة بإنزيم النسخ العكسي ويسبب تغيراً في شكله يمنع نشاط بوليميراز الحمض النووي المعتمد على الـ RNA والـ DNA.',
    halfLife: '40-55 hours',
    monitoringParameters: ['الحمل الفيروسي وتعداد CD4', 'الأعراض النفسية والعصبية (اكتئاب، أفكار انتحارية نادراً)', 'وظائف الكبد', 'دهون الدم'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يُؤخذ على معدة فارغة ويُفضل وقت النوم لتقليل الأعراض العصبية؛ الطعام الدسم يزيد الامتصاص وقد يزيد السمّية العصبية.'],
    adverseEffects: ['دوخة وأحلام غريبة واضطراب نوم (شائع جداً في أول 2-4 أسابيع)', 'طفح جلدي', 'اكتئاب ونادراً أفكار انتحارية', 'ارتفاع إنزيمات الكبد'],
    adverseEffectsAr: ['دوخة وأحلام غريبة واضطراب نوم (شائع جداً في أول 2-4 أسابيع)', 'طفح جلدي', 'اكتئاب ونادراً أفكار انتحارية', 'ارتفاع إنزيمات الكبد'],
    warnings: ['يُراقب للأعراض النفسية عن كثب خاصة في من لديهم تاريخ اكتئاب', 'يقلل فعالية حبوب منع الحمل الهرمونية؛ ينصح بوسيلة إضافية'],
    warningsAr: ['يُراقب للأعراض النفسية عن كثب خاصة في من لديهم تاريخ اكتئاب', 'يقلل فعالية حبوب منع الحمل الهرمونية؛ ينصح بوسيلة إضافية'],
    pearls: [
      'ينصح المريض بأن الأعراض العصبية (دوخة، أحلام حية) تتحسن عادة تلقائياً خلال 2-4 أسابيع من الاستمرار.',
      'يُعطى عادة مساءً قبل النوم بساعتين من الطعام لتقليل شدة الأعراض العصبية في اليوم التالي.'
    ]
  },
  {
    id: 'adalimumab',
    genericName: 'Adalimumab',
    genericNameAr: 'أداليموماب',
    brandNames: ['Humira', 'هوميرا'],
    drugClass: 'TNF-alpha Inhibitor (Biologic DMARD)',
    drugClassAr: 'مثبط عامل نخر الورم ألفا (دواء بيولوجي معدّل لسير المرض)',
    category: 'Rx',
    route: ['Subcutaneous (كل أسبوعين عادة)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-17',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يتطلب فحص إلزامي لمرض السل الكامن (PPD أو IGRA) وفيروسات الكبد B قبل البدء',
      'يحمل تحذير صندوق أسود لزيادة خطر العدوى الخطيرة والسرطانات اللمفاوية',
      'يُحفظ في الثلاجة؛ يُخرج 15-30 دقيقة قبل الحقن للوصول لحرارة الغرفة وتقليل ألم الحقن'
    ],
    indications: [
      {
        indication: 'Rheumatoid Arthritis / Psoriatic Arthritis / Ankylosing Spondylitis',
        indicationAr: 'التهاب المفاصل الروماتويدي / الصدفي / التهاب الفقار اللاصق',
        adultDose: '40 mg SC every other week (may increase to weekly if needed, usually without concurrent methotrexate).',
        adultDoseAr: '40 مجم تحت الجلد كل أسبوعين (يمكن زيادتها لأسبوعياً عند الحاجة، عادة دون ميتوتريكسات مصاحب).',
        route: 'Subcutaneous'
      },
      {
        indication: "Crohn's Disease / Ulcerative Colitis",
        indicationAr: 'داء كرون / التهاب القولون التقرحي',
        adultDose: 'Induction 160 mg SC week 0, 80 mg week 2, then 40 mg every other week maintenance.',
        adultDoseAr: 'جرعة بدء 160 مجم تحت الجلد في الأسبوع صفر، 80 مجم في الأسبوع الثاني، ثم 40 مجم كل أسبوعين للمداومة.',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا توجد بيانات تستدعي تعديل الجرعة الروتيني.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر مع مراقبة سريرية.',
      hemodialysis: 'لا توجد بيانات كافية؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'لا توجد توصية تعديل جرعة محددة؛ يراقب وظائف الكبد.',
    contraindications: ['عدوى نشطة شديدة (بما فيها السل غير المعالج)', 'قصور قلب شديد غير معوض (درجة NYHA III/IV بجرعات عالية)', 'فرط الحساسية المعروف'],
    blackBoxWarning: 'Increased risk of serious infections (including tuberculosis reactivation, invasive fungal infections) and malignancy, including lymphoma, especially in children/adolescents.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: زيادة خطر العدوى الخطيرة (بما فيها إعادة تنشيط السل والعدوى الفطرية الغازية) والأورام الخبيثة بما فيها الليمفوما، خاصة في الأطفال والمراهقين.',
    mechanismOfAction: 'Fully human monoclonal antibody that binds specifically to TNF-alpha, blocking its interaction with p55 and p75 cell surface receptors.',
    mechanismOfActionAr: 'جسم مضاد وحيد النسيلة بشري بالكامل يرتبط بشكل نوعي بعامل نخر الورم ألفا، فيمنع تفاعله مع مستقبلات الخلايا p55 وp75.',
    halfLife: '~14 days',
    monitoringParameters: ['فحص السل الكامن قبل البدء وسنوياً أثناء العلاج', 'فحص التهاب الكبد B/C قبل البدء', 'علامات العدوى (حمى، أعراض تنفسية)', 'تعداد الدم الكامل دورياً'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (حقن تحت الجلد).'],
    adverseEffects: ['تفاعل مكان الحقن (احمرار، ألم شائع)', 'زيادة خطر العدوى التنفسية العلوية', 'صداع', 'طفح جلدي'],
    adverseEffectsAr: ['تفاعل مكان الحقن (احمرار، ألم شائع)', 'زيادة خطر العدوى التنفسية العلوية', 'صداع', 'طفح جلدي'],
    warnings: ['يُوقف مؤقتاً عند حدوث عدوى نشطة حتى السيطرة عليها', 'يُجنّب إعطاء اللقاحات الحية أثناء العلاج'],
    warningsAr: ['يُوقف مؤقتاً عند حدوث عدوى نشطة حتى السيطرة عليها', 'يُجنّب إعطاء اللقاحات الحية أثناء العلاج'],
    pearls: [
      'يُحدّث جدول اللقاحات قبل البدء بالعلاج، فاللقاحات الحية تصبح ممنوعة بعد البدء.',
      'توجد نسخ حيوية مشابهة (Biosimilars) معتمدة بأسعار أقل وفعالية مكافئة.'
    ]
  },
  {
    id: 'etanercept',
    genericName: 'Etanercept',
    genericNameAr: 'إيتانرسبت',
    brandNames: ['Enbrel', 'إنبريل'],
    drugClass: 'TNF-alpha Inhibitor (Biologic DMARD, Fusion Protein)',
    drugClassAr: 'مثبط عامل نخر الورم ألفا (بروتين اندماجي بيولوجي)',
    category: 'Rx',
    route: ['Subcutaneous (مرة أسبوعياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-18',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'بروتين اندماجي مستقبلي وليس جسماً مضاداً كاملاً مثل بقية فئة مثبطات TNF',
      'نفس تحذيرات العدوى الخطيرة وإعادة تنشيط السل لبقية فئة مثبطات TNF',
      'نصف عمر أقصر نسبياً يسمح بزوال التأثير المناعي أسرع عند الإيقاف قبل الجراحات'
    ],
    indications: [
      {
        indication: 'Rheumatoid Arthritis / Psoriatic Arthritis / Ankylosing Spondylitis / Plaque Psoriasis',
        indicationAr: 'التهاب المفاصل الروماتويدي / الصدفي / التهاب الفقار اللاصق / الصدفية اللويحية',
        adultDose: '50 mg SC once weekly (or 25 mg twice weekly).',
        adultDoseAr: '50 مجم تحت الجلد مرة أسبوعياً (أو 25 مجم مرتين أسبوعياً).',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا توجد بيانات تستدعي تعديل روتيني.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر.',
      hemodialysis: 'بيانات محدودة؛ يستخدم بحذر تحت إشراف متخصص.'
    },
    hepaticAdjustment: 'لا توجد توصية تعديل جرعة محددة.',
    contraindications: ['عدوى نشطة شديدة أو إنتان', 'فرط الحساسية المعروف لإيتانرسبت أو مكونات التركيبة'],
    blackBoxWarning: 'Increased risk of serious infections (including tuberculosis reactivation, invasive fungal infections) and malignancy, including lymphoma, especially in children/adolescents.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: زيادة خطر العدوى الخطيرة (بما فيها إعادة تنشيط السل والعدوى الفطرية الغازية) والأورام الخبيثة بما فيها الليمفوما، خاصة في الأطفال والمراهقين.',
    mechanismOfAction: 'Fusion protein combining TNF receptor with human IgG1 Fc portion, acting as a soluble decoy receptor that binds and neutralizes TNF-alpha.',
    mechanismOfActionAr: 'بروتين اندماجي يجمع مستقبل TNF مع جزء Fc من IgG1 البشري، ويعمل كمستقبل خادع قابل للذوبان يرتبط بعامل نخر الورم ألفا ويحيّده.',
    halfLife: '~4 days',
    monitoringParameters: ['فحص السل الكامن قبل البدء', 'فحص التهاب الكبد B قبل البدء', 'علامات العدوى بانتظام', 'تعداد الدم الكامل دورياً'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (حقن تحت الجلد).'],
    adverseEffects: ['تفاعل مكان الحقن (شائع جداً)', 'عدوى تنفسية علوية', 'صداع', 'نادراً: تفاقم قصور القلب'],
    adverseEffectsAr: ['تفاعل مكان الحقن (شائع جداً)', 'عدوى تنفسية علوية', 'صداع', 'نادراً: تفاقم قصور القلب'],
    warnings: ['يوقف عند ظهور عدوى خطيرة حتى السيطرة عليها', 'يتجنب إعطاء اللقاحات الحية أثناء العلاج'],
    warningsAr: ['يوقف عند ظهور عدوى خطيرة حتى السيطرة عليها', 'يتجنب إعطاء اللقاحات الحية أثناء العلاج'],
    pearls: [
      'يُفضل تدوير مكان الحقن (بطن، فخذ، ذراع) لتقليل تفاعلات موضع الحقن المتكررة.',
      'عادة لا يُجمع مع مثبطات TNF أخرى أو أدوية بيولوجية أخرى في نفس الوقت لزيادة خطر العدوى الشديدة.'
    ]
  },
  {
    id: 'alendronate',
    genericName: 'Alendronate',
    genericNameAr: 'أليندرونات',
    brandNames: ['Fosamax', 'فوساماكس'],
    drugClass: 'Bisphosphonate (Bone Resorption Inhibitor)',
    drugClassAr: 'ثنائي الفوسفونات (مثبط ارتشاف العظم)',
    category: 'Rx',
    route: ['Oral (مرة أسبوعياً أو يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-19',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'تعليمات تناول صارمة جداً: يؤخذ صباحاً على معدة فارغة بكوب ماء كامل والبقاء منتصباً 30 دقيقة دون طعام أو استلقاء',
      'التهاب المريء وتقرحه من أشهر الآثار الجانبية المرتبطة بسوء الالتزام بتعليمات التناول',
      'خطر نادر لكن خطير لنخر عظم الفك وكسور الفخذ اللانمطية مع الاستخدام طويل الأمد'
    ],
    indications: [
      {
        indication: 'Osteoporosis (Postmenopausal / Male / Glucocorticoid-induced)',
        indicationAr: 'هشاشة العظام (بعد انقطاع الطمث / عند الرجال / الناتجة عن الكورتيزون)',
        adultDose: '70 mg PO once weekly or 10 mg PO once daily.',
        adultDoseAr: '70 مجم فموياً مرة أسبوعياً أو 10 مجم فموياً مرة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة (CrCl ≥ 35 مل/دقيقة).',
      crcl10to50: 'لا يوصى به إذا كان CrCl أقل من 35 مل/دقيقة.',
      crclBelow10: 'غير موصى به؛ لا توجد بيانات كافية.',
      hemodialysis: 'غير موصى به.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي.',
    contraindications: ['اضطرابات المريء (تضيق، عدم القدرة على الوقوف/الجلوس منتصباً 30 دقيقة)', 'نقص كالسيوم الدم غير المصحح', 'قصور كلوي شديد (CrCl < 35)', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Nitrogen-containing bisphosphonate that inhibits osteoclast-mediated bone resorption by interfering with the mevalonate pathway.',
    mechanismOfActionAr: 'ثنائي فوسفونات نيتروجيني يثبط ارتشاف العظم بواسطة الخلايا الآكلة للعظم عن طريق التدخل في مسار الميفالونات.',
    halfLife: '~10 years (sequestered in bone matrix)',
    monitoringParameters: ['كثافة العظام (DEXA scan) كل 1-2 سنة', 'مستوى الكالسيوم وفيتامين D قبل البدء وأثناء العلاج', 'وظائف الكلى', 'فحص الأسنان قبل بدء العلاج طويل الأمد'],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'يؤخذ صباحاً فور الاستيقاظ على معدة فارغة تماماً بكوب ماء كامل (200-240 مل) فقط.',
      'يُمنع تناول أي طعام أو شراب أو دواء آخر (بما فيها الكالسيوم) لمدة 30 دقيقة على الأقل بعده.',
      'يُحظر الاستلقاء لمدة 30 دقيقة بعد تناوله لتقليل خطر التهيج المريئي.'
    ],
    adverseEffects: ['التهاب المريء وحرقة (خاصة مع سوء الالتزام بالتعليمات)', 'آلام عضلية وعظمية', 'نادراً: نخر عظم الفك', 'نادراً: كسور الفخذ اللانمطية مع الاستخدام طويل الأمد'],
    adverseEffectsAr: ['التهاب المريء وحرقة (خاصة مع سوء الالتزام بالتعليمات)', 'آلام عضلية وعظمية', 'نادراً: نخر عظم الفك', 'نادراً: كسور الفخذ اللانمطية مع الاستخدام طويل الأمد'],
    warnings: ['يُنصح بإجراء فحص أسنان شامل قبل بدء العلاج طويل الأمد', 'يُنظر في "عطلة علاجية" (Drug Holiday) بعد 3-5 سنوات من الاستخدام المستمر حسب خطر الكسور'],
    warningsAr: ['يُنصح بإجراء فحص أسنان شامل قبل بدء العلاج طويل الأمد', 'يُنظر في "عطلة علاجية" (Drug Holiday) بعد 3-5 سنوات من الاستخدام المستمر حسب خطر الكسور'],
    pearls: [
      'الالتزام الدقيق بتعليمات التناول هو العامل الأهم في تجنب الأعراض الجانبية الهضمية وضمان الامتصاص (الامتصاص الفموي أصلاً ضعيف جداً أقل من 1%).',
      'يُصحح نقص فيتامين D وكالسيوم الدم قبل البدء بالعلاج لتجنب تفاقم نقص كالسيوم الدم.'
    ]
  },
  {
    id: 'denosumab',
    genericName: 'Denosumab',
    genericNameAr: 'دينوسوماب',
    brandNames: ['Prolia', 'Xgeva', 'بروليا', 'إكسجيفا'],
    drugClass: 'RANKL Inhibitor (Monoclonal Antibody, Bone Resorption Inhibitor)',
    drugClassAr: 'مثبط RANKL (جسم مضاد وحيد النسيلة، مثبط ارتشاف العظم)',
    category: 'Rx',
    route: ['Subcutaneous (كل 6 أشهر أو شهرياً حسب الاستطباب)'],
    isFeaturedToday: false,
    dateFeatured: '2025-01-20',
    targetSpecialties: ['internal_medicine', 'oncology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'إيقافه بدون علاج بديل (خاصة بيسفوسفونات) يسبب ارتداداً سريعاً وخطيراً في فقدان كثافة العظم وخطر كسور فقرية متعددة',
      'خطر نقص كالسيوم الدم الشديد مرتفع خاصة في القصور الكلوي؛ يصحح نقص الكالسيوم وفيتامين D قبل البدء',
      'تركيزان مختلفان لاستطبابين مختلفين: Prolia لهشاشة العظام وXgeva (جرعة أعلى) للأورام العظمية'
    ],
    indications: [
      {
        indication: 'Osteoporosis (Postmenopausal women / Men at high fracture risk)',
        indicationAr: 'هشاشة العظام (النساء بعد انقطاع الطمث / الرجال عالي خطر الكسر)',
        adultDose: '60 mg SC once every 6 months (Prolia).',
        adultDoseAr: '60 مجم تحت الجلد مرة كل 6 أشهر (Prolia).',
        route: 'Subcutaneous'
      },
      {
        indication: 'Prevention of Skeletal-Related Events in Bone Metastases (Xgeva)',
        indicationAr: 'الوقاية من المضاعفات العظمية في النقائل العظمية للأورام (Xgeva)',
        adultDose: '120 mg SC once every 4 weeks.',
        adultDoseAr: '120 مجم تحت الجلد مرة كل 4 أسابيع.',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة لكن يراقب الكالسيوم عن كثب (خطر نقص كالسيوم أعلى).',
      crclBelow10: 'خطر مرتفع جداً لنقص كالسيوم الدم الشديد؛ يراقب الكالسيوم بتكرار أكبر.',
      hemodialysis: 'خطر مرتفع لنقص كالسيوم الدم الشديد؛ يستخدم تحت إشراف دقيق مع تصحيح الكالسيوم.'
    },
    hepaticAdjustment: 'لا توجد توصية تعديل جرعة محددة؛ غير مستقلب كبدياً (جسم مضاد).',
    contraindications: ['نقص كالسيوم الدم غير المصحح', 'فرط الحساسية المعروف للدينوسوماب', 'الحمل'],
    blackBoxWarning: 'Severe hypocalcemia, including fatal cases, especially in patients with advanced chronic kidney disease (including those on dialysis).',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: نقص كالسيوم دم شديد قد يكون مميتاً، خاصة في مرضى القصور الكلوي المزمن المتقدم (بمن فيهم مرضى الغسيل الكلوي).',
    mechanismOfAction: 'Fully human monoclonal antibody that binds RANKL, preventing osteoclast formation, function, and survival, thereby decreasing bone resorption.',
    mechanismOfActionAr: 'جسم مضاد وحيد النسيلة بشري بالكامل يرتبط بـRANKL، فيمنع تكوّن ووظيفة وبقاء الخلايا الآكلة للعظم، مما يقلل ارتشاف العظم.',
    halfLife: '~25-26 days',
    monitoringParameters: ['مستوى الكالسيوم في الدم قبل كل جرعة (خاصة مع القصور الكلوي)', 'مستوى فيتامين D', 'كثافة العظام (DEXA)', 'فحص الأسنان دورياً (خطر نخر عظم الفك)'],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['غير منطبق (حقن تحت الجلد)؛ يُنصح بمكملات الكالسيوم وفيتامين D اليومية أثناء العلاج.'],
    adverseEffects: ['نقص كالسيوم الدم (قد يكون شديداً)', 'آلام عضلية هيكلية', 'عدوى الجلد (التهاب النسيج الخلوي)', 'نادراً: نخر عظم الفك وكسور الفخذ اللانمطية'],
    adverseEffectsAr: ['نقص كالسيوم الدم (قد يكون شديداً)', 'آلام عضلية هيكلية', 'عدوى الجلد (التهاب النسيج الخلوي)', 'نادراً: نخر عظم الفك وكسور الفخذ اللانمطية'],
    warnings: ['لا يُوقف دون الانتقال فوراً لعلاج بديل (عادة بيسفوسفونات) لتفادي ارتداد فقدان العظم وكسور الفقرات المتعددة', 'يصحح نقص كالسيوم الدم وفيتامين D قبل كل جرعة'],
    warningsAr: ['لا يُوقف دون الانتقال فوراً لعلاج بديل (عادة بيسفوسفونات) لتفادي ارتداد فقدان العظم وكسور الفقرات المتعددة', 'يصحح نقص كالسيوم الدم وفيتامين D قبل كل جرعة'],
    pearls: [
      'على عكس البيسفوسفونات، تأثيره قابل للعكس تماماً عند الإيقاف، وهذا بالتحديد سبب خطورة إيقافه المفاجئ دون بديل.',
      'يُعطى عادة في العيادة بواسطة الطاقم الطبي وليس ذاتياً من قبل المريض، لضمان الالتزام بالجدول الزمني الصارم كل 6 أشهر.'
    ]
  },
  {
    id: 'risperidone',
    genericName: 'Risperidone',
    genericNameAr: 'ريسبيريدون',
    brandNames: ['Risperdal', 'ريسبيردال'],
    drugClass: 'Atypical (Second-Generation) Antipsychotic',
    drugClassAr: 'مضاد ذهان غير نمطي (الجيل الثاني)',
    category: 'Rx',
    route: ['Oral (مرة أو مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-01',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'أكثر مضادات الذهان غير النمطية ارتباطاً بارتفاع البرولاكتين والأعراض خارج الهرمية في جرعات أعلى',
      'يحمل تحذير صندوق أسود لزيادة الوفيات في كبار السن المصابين بالخرف',
      'متاح بصيغة حقن طويلة المفعول (Risperdal Consta) للالتزام العلاجي طويل الأمد'
    ],
    indications: [
      {
        indication: 'Schizophrenia',
        indicationAr: 'الفصام',
        adultDose: 'Initiate 2 mg/day PO (single or divided dose); titrate to 4-8 mg/day.',
        adultDoseAr: 'البدء بـ2 مجم/يوم فموياً (جرعة واحدة أو مقسمة)؛ التدرج حتى 4-8 مجم/يوم.',
        route: 'Oral'
      },
      {
        indication: 'Bipolar Mania',
        indicationAr: 'النوبة الهوسية في اضطراب ثنائي القطب',
        adultDose: '2-3 mg/day PO, may increase up to 6 mg/day.',
        adultDoseAr: '2-3 مجم/يوم فموياً، يمكن زيادتها حتى 6 مجم/يوم.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'البدء بنصف الجرعة الاعتيادية والتدرج ببطء.',
      crclBelow10: 'البدء بنصف الجرعة الاعتيادية والتدرج ببطء شديد مع المراقبة.',
      hemodialysis: 'يستخدم بحذر مع جرعة ابتدائية منخفضة.'
    },
    hepaticAdjustment: 'البدء بنصف الجرعة الاعتيادية في القصور الكبدي والتدرج ببطء.',
    contraindications: ['فرط الحساسية المعروف للريسبيريدون'],
    blackBoxWarning: 'Increased mortality in elderly patients with dementia-related psychosis.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: زيادة الوفيات في كبار السن المصابين بذهان مرتبط بالخرف.',
    mechanismOfAction: 'Antagonizes dopamine D2 and serotonin 5-HT2A receptors, reducing positive and negative symptoms of psychosis.',
    mechanismOfActionAr: 'يضاد مستقبلات الدوبامين D2 والسيروتونين 5-HT2A، فيقلل الأعراض الإيجابية والسلبية للذهان.',
    halfLife: '~20 hours (active metabolite)',
    monitoringParameters: ['الأعراض خارج الهرمية (EPS)', 'البرولاكتين عند ظهور أعراض (ثر اللبن، اضطراب الطمث)', 'الوزن ومؤشرات التمثيل الغذائي', 'ضغط الدم عند الوقوف (خاصة في كبار السن)'],
    pregnancyCategory: 'C',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.'],
    adverseEffects: ['أعراض خارج هرمية (خاصة بجرعات أعلى من 6 مجم)', 'ارتفاع البرولاكتين', 'زيادة وزن', 'نعاس'],
    adverseEffectsAr: ['أعراض خارج هرمية (خاصة بجرعات أعلى من 6 مجم)', 'ارتفاع البرولاكتين', 'زيادة وزن', 'نعاس'],
    warnings: ['يُراقب كبار السن المصابين بالخرف بحذر شديد لزيادة خطر الوفاة والسكتة الدماغية', 'خطر متلازمة الذهان الخبيثة النادرة (NMS)'],
    warningsAr: ['يُراقب كبار السن المصابين بالخرف بحذر شديد لزيادة خطر الوفاة والسكتة الدماغية', 'خطر متلازمة الذهان الخبيثة النادرة (NMS)'],
    pearls: [
      'من أكثر مضادات الذهان غير النمطية تسبباً في الأعراض خارج الهرمية بين فئته، خاصة فوق جرعة 6 مجم يومياً.',
      'الصيغة طويلة المفعول (Consta) تُعطى كل أسبوعين عضلياً وتحتاج تداخل مع الفموي لمدة 3 أسابيع عند البدء.'
    ]
  },
  {
    id: 'aripiprazole',
    genericName: 'Aripiprazole',
    genericNameAr: 'أريبيبرازول',
    brandNames: ['Abilify', 'أبيليفاي'],
    drugClass: 'Atypical (Third-Generation/Dopamine Partial Agonist) Antipsychotic',
    drugClassAr: 'مضاد ذهان غير نمطي (ناهض جزئي للدوبامين)',
    category: 'Rx',
    route: ['Oral (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-02',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'ناهض جزئي للدوبامين وليس مضاداً خالصاً مثل بقية الفئة؛ محايد تقريباً للبرولاكتين',
      'أقل ارتباطاً بزيادة الوزن ومتلازمة التمثيل الغذائي مقارنة بالأولانزابين والكلوزابين',
      'يحمل نفس تحذير زيادة الوفيات في كبار السن المصابين بالخرف المرتبط بكل الفئة'
    ],
    indications: [
      {
        indication: 'Schizophrenia / Bipolar Disorder / Adjunctive MDD',
        indicationAr: 'الفصام / اضطراب ثنائي القطب / إضافي لعلاج الاكتئاب الشديد',
        adultDose: '10-15 mg PO once daily; range 10-30 mg/day.',
        adultDoseAr: '10-15 مجم فموياً مرة يومياً؛ النطاق 10-30 مجم/يوم.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'لا يلزم تعديل الجرعة (استقلاب كبدي بشكل أساسي).',
      hemodialysis: 'لا توجد توصية خاصة؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة في القصور الكبدي الخفيف إلى المتوسط.',
    contraindications: ['فرط الحساسية المعروف للأريبيبرازول'],
    blackBoxWarning: 'Increased mortality in elderly patients with dementia-related psychosis.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: زيادة الوفيات في كبار السن المصابين بذهان مرتبط بالخرف.',
    mechanismOfAction: 'Partial agonist at dopamine D2 and serotonin 5-HT1A receptors, and antagonist at 5-HT2A, stabilizing dopaminergic/serotonergic tone.',
    mechanismOfActionAr: 'ناهض جزئي لمستقبلات الدوبامين D2 والسيروتونين 5-HT1A، ومضاد لمستقبلات 5-HT2A، فيثبت توازن الدوبامين والسيروتونين.',
    halfLife: '~75 hours',
    monitoringParameters: ['الأعراض النفسية والاستجابة السريرية', 'الوزن ومؤشرات التمثيل الغذائي', 'الأرق أو القلق (شائع نسبياً مقارنة بالفئة)', 'سلوكيات الإدمان القهري (قمار، تسوق) النادرة الموصوفة'],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.'],
    adverseEffects: ['أرق أو قلق', 'صداع', 'غثيان خفيف', 'أقل زيادة وزن نسبياً داخل الفئة'],
    adverseEffectsAr: ['أرق أو قلق', 'صداع', 'غثيان خفيف', 'أقل زيادة وزن نسبياً داخل الفئة'],
    warnings: ['نادراً: سلوكيات اندفاعية قهرية جديدة (قمار مرضي، شراهة) يجب الإبلاغ عنها فوراً', 'خطر متلازمة الذهان الخبيثة النادرة (NMS)'],
    warningsAr: ['نادراً: سلوكيات اندفاعية قهرية جديدة (قمار مرضي، شراهة) يجب الإبلاغ عنها فوراً', 'خطر متلازمة الذهان الخبيثة النادرة (NMS)'],
    pearls: [
      'نصف عمره الطويل جداً (~75 ساعة) يعني أن ظهور الأثر الكامل والآثار الجانبية قد يتأخر أسابيع.',
      'متاح أيضاً كحقن شهري طويل المفعول (Abilify Maintena) لتحسين الالتزام العلاجي.'
    ]
  },
  {
    id: 'lamotrigine',
    genericName: 'Lamotrigine',
    genericNameAr: 'لاموتريجين',
    brandNames: ['Lamictal', 'لاميكتال'],
    drugClass: 'Anticonvulsant / Mood Stabilizer',
    drugClassAr: 'مضاد اختلاج / مثبت مزاج',
    category: 'Rx',
    route: ['Oral (مرة أو مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-03',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يحمل تحذير صندوق أسود لطفح جلدي خطير (متلازمة ستيفنز-جونسون) مرتبط مباشرة بسرعة رفع الجرعة',
      'التدرج البطيء في الجرعة إلزامي تماماً؛ لا يُستأنف بجرعة سابقة بعد انقطاع أكثر من 5 أيام',
      'تفاعل دوائي كبير مع حمض الفالبرويك (يضاعف خطر الطفح الجلدي ويتطلب جرعة ابتدائية أقل)'
    ],
    indications: [
      {
        indication: 'Bipolar Disorder (maintenance)',
        indicationAr: 'اضطراب ثنائي القطب (علاج المداومة)',
        adultDose: 'Slow titration over 6 weeks to a target of 200 mg/day (per specific titration schedule).',
        adultDoseAr: 'تدرج بطيء على مدى 6 أسابيع للوصول لجرعة مستهدفة 200 مجم/يوم (حسب جدول تدرج محدد).',
        route: 'Oral'
      },
      {
        indication: 'Epilepsy (adjunctive or monotherapy)',
        indicationAr: 'الصرع (علاج إضافي أو منفرد)',
        adultDose: 'Titrate slowly per protocol; maintenance typically 225-375 mg/day divided.',
        adultDoseAr: 'تدرج بطيء حسب البروتوكول؛ جرعة المداومة عادة 225-375 مجم/يوم مقسمة.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'يستخدم بحذر مع تخفيض الجرعة إذا لزم.',
      crclBelow10: 'تخفيض الجرعة الابتدائية والمداومة بنسبة كبيرة مع المراقبة.',
      hemodialysis: 'يحتاج جرعة إضافية بعد الجلسة لتعويض الإزالة بالغسيل.'
    },
    hepaticAdjustment: 'تخفيض الجرعة بشكل كبير في القصور الكبدي المتوسط إلى الشديد.',
    contraindications: ['فرط الحساسية المعروف للاموتريجين'],
    blackBoxWarning: 'Serious, potentially life-threatening skin rashes (Stevens-Johnson syndrome, toxic epidermal necrolysis), strongly correlated with high initial dose and rapid titration.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: طفح جلدي خطير قد يهدد الحياة (متلازمة ستيفنز-جونسون، انحلال البشرة السمي)، يرتبط بشدة بالجرعة الابتدائية العالية والتدرج السريع.',
    mechanismOfAction: 'Blocks voltage-gated sodium channels, stabilizing neuronal membranes and inhibiting excessive glutamate release.',
    mechanismOfActionAr: 'يحجب قنوات الصوديوم المعتمدة على الفولت، فيثبت أغشية الخلايا العصبية ويثبط إفراز الجلوتامات الزائد.',
    halfLife: '~25 hours (monotherapy); shorter with enzyme inducers, longer with valproate',
    monitoringParameters: ['الطفح الجلدي (يُوقف فوراً عند أي طفح غير مبرر)', 'الحالة المزاجية وأفكار الانتحار', 'الالتزام بجدول التدرج البطيء', 'مستوى الدواء عند التشارك مع فالبروات أو محرضات الإنزيم'],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.'],
    adverseEffects: ['طفح جلدي (الأخطر؛ شائع نسبياً في الأسابيع الأولى)', 'دوخة وصداع', 'ازدواج الرؤية', 'ترنح'],
    adverseEffectsAr: ['طفح جلدي (الأخطر؛ شائع نسبياً في الأسابيع الأولى)', 'دوخة وصداع', 'ازدواج الرؤية', 'ترنح'],
    warnings: ['يُوقف فوراً عند ظهور أي طفح جلدي ولا يُعاد البدء دون تقييم طبي', 'الجرعة يجب أن تُنصّف عند الإضافة لفالبروات حسب الجدول الخاص'],
    warningsAr: ['يُوقف فوراً عند ظهور أي طفح جلدي ولا يُعاد البدء دون تقييم طبي', 'الجرعة يجب أن تُنصّف عند الإضافة لفالبروات حسب الجدول الخاص'],
    pearls: [
      'انقطاع العلاج لأكثر من 5 أيام متتالية يتطلب إعادة البدء من الجرعة الابتدائية الأولى والتدرج من جديد وليس استئناف الجرعة الأخيرة.',
      'يُعتبر من أفضل مثبتات المزاج للوقاية من نوبات الاكتئاب في ثنائي القطب تحديداً (أقل فاعلية ضد الهوس الحاد).'
    ]
  },
  {
    id: 'topiramate',
    genericName: 'Topiramate',
    genericNameAr: 'توبيرامات',
    brandNames: ['Topamax', 'توباماكس'],
    drugClass: 'Anticonvulsant (Sulfamate-Substituted Monosaccharide)',
    drugClassAr: 'مضاد اختلاج (مشتق سكر أحادي مسلفن)',
    category: 'Rx',
    route: ['Oral (مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-04',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يسبب ضعفاً إدراكياً وصعوبة في إيجاد الكلمات ("Dopamax") أكثر من معظم مضادات الصرع الأخرى',
      'مشوه جنيني (خاصة الشفة الأرنبية)؛ يستخدم بحذر شديد في النساء في سن الإنجاب',
      'يُستخدم أيضاً خارج نشرة الدواء على نطاق واسع للوقاية من الصداع النصفي وإنقاص الوزن'
    ],
    indications: [
      {
        indication: 'Epilepsy (adjunctive or monotherapy)',
        indicationAr: 'الصرع (علاج إضافي أو منفرد)',
        adultDose: 'Titrate from 25-50 mg/day to a target of 200-400 mg/day divided twice daily.',
        adultDoseAr: 'تدرج من 25-50 مجم/يوم حتى جرعة مستهدفة 200-400 مجم/يوم مقسمة على جرعتين.',
        route: 'Oral'
      },
      {
        indication: 'Migraine Prophylaxis',
        indicationAr: 'الوقاية من الصداع النصفي',
        adultDose: 'Titrate to a target of 100 mg/day divided twice daily.',
        adultDoseAr: 'تدرج حتى جرعة مستهدفة 100 مجم/يوم مقسمة على جرعتين.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'تخفيض الجرعة بمقدار النصف تقريباً.',
      crclBelow10: 'تخفيض الجرعة بشكل كبير مع التدرج البطيء.',
      hemodialysis: 'يحتاج جرعة إضافية بعد الجلسة لتعويض الإزالة بالغسيل.'
    },
    hepaticAdjustment: 'يستخدم بحذر في القصور الكبدي المتوسط إلى الشديد؛ قد يحتاج تخفيض الجرعة.',
    contraindications: ['فرط الحساسية المعروف للتوبيرامات'],
    mechanismOfAction: 'Blocks voltage-gated sodium channels, enhances GABA-A activity, and antagonizes glutamate (AMPA/kainate) receptors; also inhibits carbonic anhydrase.',
    mechanismOfActionAr: 'يحجب قنوات الصوديوم المعتمدة على الفولت، ويعزز نشاط GABA-A، ويضاد مستقبلات الجلوتامات؛ كما يثبط إنزيم الأنهيدراز الكربوني.',
    halfLife: '~21 hours',
    monitoringParameters: ['الوظائف الإدراكية (التركيز، إيجاد الكلمات)', 'الوزن (إنقاص وزن شائع)', 'الحماض الاستقلابي (بيكربونات الدم)', 'علامات حصوات الكلى (ألم خاصرة، دم في البول)', 'الحالة المزاجية وأفكار الانتحار'],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.', 'ينصح بزيادة شرب الماء لتقليل خطر حصوات الكلى.'],
    adverseEffects: ['ضعف إدراكي وصعوبة التركيز وإيجاد الكلمات (شائع ومميز)', 'تنميل الأطراف (Paresthesia)', 'إنقاص الوزن', 'حصوات كلوية'],
    adverseEffectsAr: ['ضعف إدراكي وصعوبة التركيز وإيجاد الكلمات (شائع ومميز)', 'تنميل الأطراف (Paresthesia)', 'إنقاص الوزن', 'حصوات كلوية'],
    warnings: ['يزيد خطر حصوات الكلى خاصة مع جفاف أو تاريخ سابق للحصوات', 'يزيد خطر الحماض الاستقلابي، يُراقب خاصة مع مثبطات الأنهيدراز الكربوني الأخرى'],
    warningsAr: ['يزيد خطر حصوات الكلى خاصة مع جفاف أو تاريخ سابق للحصوات', 'يزيد خطر الحماض الاستقلابي، يُراقب خاصة مع مثبطات الأنهيدراز الكربوني الأخرى'],
    pearls: [
      'يُفضل تجنبه في النساء الحوامل أو المخطط للحمل بسبب خطر التشوهات الخلقية (خاصة الشفة/الحنك المشقوق).',
      'إنقاص الوزن المصاحب جعله يُستخدم أيضاً (بتركيبة مع فنترمين) كعلاج معتمد للسمنة.'
    ]
  },
  {
    id: 'pregabalin',
    genericName: 'Pregabalin',
    genericNameAr: 'بريجابالين',
    brandNames: ['Lyrica', 'ليريكا'],
    drugClass: 'Gabapentinoid (Alpha-2-Delta Calcium Channel Ligand)',
    drugClassAr: 'جابابنتينويد (رابط قناة الكالسيوم ألفا-2-دلتا)',
    category: 'Controlled',
    route: ['Oral (مرتين أو ثلاث مرات يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-05',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'مادة خاضعة للرقابة (Schedule V أو ما يعادلها) لاحتمالية إساءة الاستخدام',
      'يحتاج تعديل جرعة كبير وحساس جداً لوظائف الكلى',
      'خطر تراكمي خطير لكبت الجهاز التنفسي عند الجمع مع الأفيونات أو مثبطات الجهاز العصبي المركزي الأخرى'
    ],
    indications: [
      {
        indication: 'Neuropathic Pain (diabetic neuropathy, post-herpetic neuralgia)',
        indicationAr: 'الألم العصبي (اعتلال الأعصاب السكري، الألم العصبي التالي للهربس النطاقي)',
        adultDose: '150 mg/day divided 2-3 times daily; may increase to 300-600 mg/day.',
        adultDoseAr: '150 مجم/يوم مقسمة على 2-3 جرعات؛ يمكن زيادتها إلى 300-600 مجم/يوم.',
        route: 'Oral'
      },
      {
        indication: 'Fibromyalgia / Generalized Anxiety Disorder (where approved)',
        indicationAr: 'الألم العضلي الليفي / اضطراب القلق العام (في الدول المعتمد فيها)',
        adultDose: '150-450 mg/day divided twice daily.',
        adultDoseAr: '150-450 مجم/يوم مقسمة على جرعتين.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة الكاملة حسب الاستطباب.',
      crcl10to50: 'تخفيض كبير ومتدرج للجرعة حسب CrCl (مثال: تخفيض 50% لـCrCl 30-60).',
      crclBelow10: 'تخفيض كبير جداً للجرعة (قد تصل لـ25-75 مجم/يوم).',
      hemodialysis: 'جرعة إضافية بعد كل جلسة غسيل لتعويض الإزالة الفعالة بالغسيل.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة (إفراز كلوي بشكل أساسي دون تغيير).',
    contraindications: ['فرط الحساسية المعروف للبريجابالين'],
    mechanismOfAction: 'Binds to the alpha-2-delta subunit of voltage-gated calcium channels, reducing release of excitatory neurotransmitters (glutamate, substance P).',
    mechanismOfActionAr: 'يرتبط بالوحدة الفرعية ألفا-2-دلتا لقنوات الكالسيوم المعتمدة على الفولت، فيقلل إفراز الناقلات العصبية المثيرة.',
    halfLife: '~6.3 hours',
    monitoringParameters: ['الاستجابة لتخفيف الألم', 'علامات كبت الجهاز التنفسي عند الجمع مع أفيونات', 'الوذمة الطرفية', 'علامات سوء الاستخدام أو الاعتماد'],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.'],
    adverseEffects: ['دوخة ونعاس (شائع جداً)', 'زيادة وزن ووذمة طرفية', 'ازدواج الرؤية', 'جفاف الفم'],
    adverseEffectsAr: ['دوخة ونعاس (شائع جداً)', 'زيادة وزن ووذمة طرفية', 'ازدواج الرؤية', 'جفاف الفم'],
    warnings: ['لا يُوقف فجأة بعد استخدام مطول (خطر أعراض انسحاب وتشنجات)', 'يُجمع بحذر شديد مع الأفيونات أو البنزوديازيبينات لخطر كبت التنفس'],
    warningsAr: ['لا يُوقف فجأة بعد استخدام مطول (خطر أعراض انسحاب وتشنجات)', 'يُجمع بحذر شديد مع الأفيونات أو البنزوديازيبينات لخطر كبت التنفس'],
    pearls: [
      'امتصاصه الفموي أسرع وأكثر قابلية للتنبؤ من الجابابنتين (لا يعتمد على ناقل مشبع)، فتأثيره يبدأ أسرع.',
      'يُدرج ضمن الأدوية الخاضعة للرقابة في كثير من الدول بسبب تقارير متزايدة لسوء الاستخدام، خاصة مع الأفيونات.'
    ]
  },
  {
    id: 'ethinyl_estradiol_levonorgestrel',
    genericName: 'Ethinyl Estradiol / Levonorgestrel',
    genericNameAr: 'إيثينيل استراديول / ليفونورجستريل',
    brandNames: ['Microgynon', 'ميكروجينون'],
    drugClass: 'Combined Oral Contraceptive (Estrogen-Progestin)',
    drugClassAr: 'حبوب منع حمل مركبة (إستروجين-بروجستين)',
    category: 'Rx',
    route: ['Oral (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-06',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'موانع استعمال مطلقة صارمة: التدخين فوق 35 سنة، الصداع النصفي مع أورة، تاريخ جلطات وريدية',
      'يحمل تحذير صندوق أسود لخطر الجلطات القلبية الوعائية خاصة في المدخنات فوق 35 سنة',
      'تفاعلات دوائية مهمة مع محرضات الإنزيم الكبدي (ريفامبين، بعض مضادات الصرع) تقلل فعاليته'
    ],
    indications: [
      {
        indication: 'Contraception',
        indicationAr: 'منع الحمل',
        adultDose: 'One tablet PO once daily, same time each day, per 21/7 or 24/4 regimen.',
        adultDoseAr: 'قرص واحد فموياً مرة يومياً بنفس الموعد كل يوم، حسب نظام 21/7 أو 24/4.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة عادة.',
      crclBelow10: 'يستخدم بحذر؛ بيانات محدودة.',
      hemodialysis: 'لا توجد بيانات خاصة؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'يُمنع في أمراض الكبد النشطة أو الأورام الكبدية.',
    contraindications: ['التدخين فوق سن 35 سنة', 'تاريخ جلطات وريدية أو شريانية', 'الصداع النصفي مع أورة', 'ارتفاع ضغط الدم غير المضبوط', 'سرطان الثدي الحالي أو السابق', 'أمراض الكبد النشطة'],
    blackBoxWarning: 'Cigarette smoking increases the risk of serious cardiovascular side effects; this risk increases with age and heavy smoking, especially in women over 35.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: التدخين يزيد خطر الآثار القلبية الوعائية الخطيرة، ويزداد هذا الخطر مع التقدم في العمر وكثافة التدخين، خاصة فوق سن 35 سنة.',
    mechanismOfAction: 'Suppresses gonadotropin release (LH/FSH) preventing ovulation; thickens cervical mucus and alters endometrium.',
    mechanismOfActionAr: 'يثبط إفراز الهرمونات الموجهة للغدد التناسلية فيمنع الإباضة؛ كما يزيد سماكة مخاط عنق الرحم ويغير بطانة الرحم.',
    halfLife: '~24 hours (ethinyl estradiol)',
    monitoringParameters: ['ضغط الدم بانتظام', 'علامات الجلطات الوريدية (ألم/تورم الساق، ضيق تنفس)', 'الصداع (خاصة مع أورة)', 'حالة التدخين'],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.', 'يفصل عن المكملات العشبية مثل نبتة سانت جون (تقلل فعاليته).'],
    adverseEffects: ['غثيان خفيف خاصة في البداية', 'صداع', 'ألم وتوتر بالثدي', 'نزيف اختراقي بين الدورات'],
    adverseEffectsAr: ['غثيان خفيف خاصة في البداية', 'صداع', 'ألم وتوتر بالثدي', 'نزيف اختراقي بين الدورات'],
    warnings: ['يُوقف فوراً عند ظهور علامات جلطة وريدية أو صداع نصفي بأورة جديدة', 'فعاليته تقل مع محرضات إنزيم الكبد؛ تُستخدم وسيلة إضافية'],
    warningsAr: ['يُوقف فوراً عند ظهور علامات جلطة وريدية أو صداع نصفي بأورة جديدة', 'فعاليته تقل مع محرضات إنزيم الكبد؛ تُستخدم وسيلة إضافية'],
    pearls: [
      'نسيان قرص واحد عادة لا يستدعي وسيلة إضافية إذا أُخذ خلال 24 ساعة من الموعد؛ نسيان قرصين أو أكثر يستدعي وسيلة حاجزة إضافية.',
      'يُنصح بالتوقف عن التدخين تماماً كبديل للتحويل لوسيلة أخرى في المدخنات فوق 35 سنة، نظراً للفائدة الكبيرة لمنع الحمل الهرموني.'
    ]
  },
  {
    id: 'medroxyprogesterone_acetate',
    genericName: 'Medroxyprogesterone Acetate (Depot)',
    genericNameAr: 'ميدروكسي بروجستيرون أسيتات (حقن مديدة)',
    brandNames: ['Depo-Provera', 'ديبو-بروفيرا'],
    drugClass: 'Progestin-Only Injectable Contraceptive',
    drugClassAr: 'وسيلة منع حمل حقنية بروجستينية فقط',
    category: 'Rx',
    route: ['Intramuscular/Subcutaneous (كل 12-13 أسبوعاً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-07',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يحمل تحذير صندوق أسود لفقدان كثافة العظم مع الاستخدام طويل الأمد (أكثر من سنتين)',
      'خيار جيد للنساء اللاتي يُمنع عليهن الإستروجين (مدخنات، صداع نصفي بأورة)',
      'تأخر عودة الخصوبة بعد الإيقاف قد يصل لعدة أشهر مقارنة بوسائل أخرى'
    ],
    indications: [
      {
        indication: 'Contraception',
        indicationAr: 'منع الحمل',
        adultDose: '150 mg IM (or 104 mg SC) every 12-13 weeks.',
        adultDoseAr: '150 مجم عضلياً (أو 104 مجم تحت الجلد) كل 12-13 أسبوعاً.',
        route: 'Intramuscular'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة عادة.',
      crclBelow10: 'يستخدم بحذر؛ بيانات محدودة.',
      hemodialysis: 'لا توجد بيانات خاصة؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'يُمنع في أمراض الكبد النشطة.',
    contraindications: ['نزيف مهبلي غير مشخص', 'سرطان الثدي الحالي أو السابق', 'أمراض الكبد النشطة', 'تاريخ جلطات وريدية حديثة'],
    blackBoxWarning: 'Significant loss of bone mineral density with prolonged use (greater than 2 years); consider other methods for long-term use.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: فقدان ملحوظ لكثافة المعادن العظمية مع الاستخدام المطول (أكثر من سنتين)؛ يُنظر في وسائل أخرى للاستخدام طويل الأمد.',
    mechanismOfAction: 'Suppresses gonadotropin secretion, inhibiting ovulation; thickens cervical mucus and thins endometrium.',
    mechanismOfActionAr: 'يثبط إفراز الهرمونات الموجهة للغدد التناسلية فيمنع الإباضة؛ كما يزيد سماكة مخاط عنق الرحم ويُرقق بطانة الرحم.',
    halfLife: '~50 days',
    monitoringParameters: ['كثافة العظام عند الاستخدام طويل الأمد', 'الوزن (زيادة وزن شائعة)', 'نمط النزيف المهبلي (شائع عدم انتظامه)', 'الحالة المزاجية'],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Safe',
    foodInteractions: ['غير منطبق (حقن).'],
    adverseEffects: ['زيادة وزن (شائعة)', 'نزيف مهبلي غير منتظم أو انقطاع الطمث', 'صداع', 'اكتئاب مزاجي'],
    adverseEffectsAr: ['زيادة وزن (شائعة)', 'نزيف مهبلي غير منتظم أو انقطاع الطمث', 'صداع', 'اكتئاب مزاجي'],
    warnings: ['لا يُستخدم كخط أول طويل الأمد (أكثر من سنتين) إلا بعد تقييم فوائد/مخاطر كثافة العظم', 'يُنصح بمكملات الكالسيوم وفيتامين D مع الاستخدام المطول'],
    warningsAr: ['لا يُستخدم كخط أول طويل الأمد (أكثر من سنتين) إلا بعد تقييم فوائد/مخاطر كثافة العظم', 'يُنصح بمكملات الكالسيوم وفيتامين D مع الاستخدام المطول'],
    pearls: [
      'خيار ممتاز للنساء المرضعات أو اللاتي يُمنع عليهن الإستروجين تماماً.',
      'يُحذّر المريضة أن عودة الخصوبة قد تتأخر 6-12 شهراً بعد آخر حقنة، فهو ليس خياراً مثالياً لمن تخطط للحمل القريب.'
    ]
  },
  {
    id: 'sofosbuvir_velpatasvir',
    genericName: 'Sofosbuvir / Velpatasvir',
    genericNameAr: 'سوفوسبوفير / فيلباتاسفير',
    brandNames: ['Epclusa', 'إبكلوسا'],
    drugClass: 'Direct-Acting Antiviral (NS5B Polymerase Inhibitor + NS5A Inhibitor) for Hepatitis C',
    drugClassAr: 'مضاد فيروسي مباشر المفعول (مثبط NS5B + مثبط NS5A) لالتهاب الكبد C',
    category: 'Rx',
    route: ['Oral (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-08',
    targetSpecialties: ['infectious_diseases', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'ثوري في علاج التهاب الكبد C؛ معدلات شفاء تتجاوز 95% بمدة علاج قصيرة (12 أسبوعاً عادة) بدون إنترفيرون',
      'خطر بطء قلب خطير عند الجمع مع الأميودارون (تفاعل حرج موثق يستدعي تجنب الجمع أو مراقبة قلبية مكثفة)',
      'فعالية مخفضة مع مثبطات الحموضة القوية (خاصة مثبطات مضخة البروتون) بسبب حاجة فيلباتاسفير لحموضة معدية للامتصاص'
    ],
    indications: [
      {
        indication: 'Chronic Hepatitis C (all genotypes 1-6)',
        indicationAr: 'التهاب الكبد C المزمن (كل الأنماط الجينية 1-6)',
        adultDose: 'One tablet (400 mg/100 mg) PO once daily for 12 weeks.',
        adultDoseAr: 'قرص واحد (400 مجم/100 مجم) فموياً مرة يومياً لمدة 12 أسبوعاً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'لا يلزم تعديل الجرعة (بيانات حديثة تدعم الاستخدام حتى في القصور الشديد).',
      hemodialysis: 'يستخدم بحذر؛ بيانات محدودة نسبياً مقارنة بالقصور الأخف.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في Child-Pugh A/B/C؛ يراقب عن كثب في Child-Pugh C.',
    contraindications: ['الاستخدام المصاحب مع محرضات P-gp القوية (مثل ريفامبين، كارباماز epine)', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Sofosbuvir inhibits HCV NS5B RNA-dependent RNA polymerase; velpatasvir inhibits NS5A protein, both blocking viral replication.',
    mechanismOfActionAr: 'سوفوسبوفير يثبط بوليميراز RNA الفيروسي NS5B؛ وفيلباتاسفير يثبط بروتين NS5A، وكلاهما يمنع تضاعف الفيروس.',
    halfLife: '~15 hours (sofosbuvir metabolite); ~15 hours (velpatasvir)',
    monitoringParameters: ['الحمل الفيروسي لالتهاب الكبد C (HCV RNA) أثناء وبعد العلاج', 'معدل ضربات القلب عند التشارك مع الأميودارون (إن تعذر تجنبه)', 'وظائف الكبد', 'التهاب الكبد B (خطر إعادة تنشيط)'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['يؤخذ مع أو بدون طعام.', 'يفصل عن مضادات الحموضة ومثبطات مضخة البروتون قدر الإمكان، أو يؤخذ معها بتوقيت محدد لتقليل تأثر الامتصاص.'],
    adverseEffects: ['صداع (شائع)', 'تعب عام', 'غثيان خفيف'],
    adverseEffectsAr: ['صداع (شائع)', 'تعب عام', 'غثيان خفيف'],
    warnings: ['يُتجنب الجمع مع الأميودارون إن أمكن؛ إن تعذر، يُراقب القلب بشدة في أول أسابيع العلاج داخل المستشفى', 'يُفحص لالتهاب الكبد B قبل البدء لخطر إعادة التنشيط'],
    warningsAr: ['يُتجنب الجمع مع الأميودارون إن أمكن؛ إن تعذر، يُراقب القلب بشدة في أول أسابيع العلاج داخل المستشفى', 'يُفحص لالتهاب الكبد B قبل البدء لخطر إعادة التنشيط'],
    pearls: [
      'أحدث تحولاً جذرياً حوّل التهاب الكبد C من مرض مزمن مدى الحياة لمرض قابل للشفاء التام في معظم الحالات.',
      'يُنصح بتجنب مثبطات الحموضة القوية تماماً أثناء فترة العلاج إن أمكن لضمان أفضل امتصاص وأعلى معدل شفاء.'
    ]
  },
  {
    id: 'entecavir',
    genericName: 'Entecavir',
    genericNameAr: 'إنتيكافير',
    brandNames: ['Baraclude', 'براكلود'],
    drugClass: 'Nucleoside Analog Antiviral for Hepatitis B',
    drugClassAr: 'مماثل نيوكليوزيدي مضاد فيروسي لالتهاب الكبد B',
    category: 'Rx',
    route: ['Oral (مرة يومياً على معدة فارغة)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-09',
    targetSpecialties: ['infectious_diseases', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يُؤخذ على معدة فارغة تماماً (قبل الطعام بساعتين أو بعده بساعتين) لضمان امتصاص كامل',
      'إيقافه المفاجئ قد يسبب تفاقماً حاداً خطيراً لالتهاب الكبد B؛ يتطلب مراقبة كبدية لأشهر بعد الإيقاف',
      'جرعة أعلى مطلوبة في المرضى المقاومين سابقاً للاميفودين'
    ],
    indications: [
      {
        indication: 'Chronic Hepatitis B (treatment-naive)',
        indicationAr: 'التهاب الكبد B المزمن (غير معالج سابقاً)',
        adultDose: '0.5 mg PO once daily on an empty stomach.',
        adultDoseAr: '0.5 مجم فموياً مرة يومياً على معدة فارغة.',
        route: 'Oral'
      },
      {
        indication: 'Chronic Hepatitis B (lamivudine-resistant or decompensated liver disease)',
        indicationAr: 'التهاب الكبد B المزمن (مقاوم للاميفودين أو مع مرض كبد لا تعويضي)',
        adultDose: '1 mg PO once daily on an empty stomach.',
        adultDoseAr: '1 مجم فموياً مرة يومياً على معدة فارغة.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة الكاملة (0.5 أو 1 مجم حسب الاستطباب).',
      crcl10to50: 'تخفيض كبير للجرعة وإطالة الفترة بين الجرعات حسب CrCl.',
      crclBelow10: 'تخفيض كبير جداً للجرعة مع إطالة الفترة بين الجرعات.',
      hemodialysis: 'يعطى بعد الجلسة مباشرة بجرعة مخفضة حسب البروتوكول.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي (باستثناء استخدام الجرعة الأعلى 1 مجم في المرض اللا تعويضي كما هو مذكور أعلاه).',
    contraindications: ['فرط الحساسية المعروف للإنتيكافير'],
    mechanismOfAction: 'Guanosine nucleoside analog that inhibits HBV polymerase (reverse transcriptase), blocking priming, DNA synthesis, and reverse transcription.',
    mechanismOfActionAr: 'مماثل نيوكليوزيدي للجوانوزين يثبط بوليميراز فيروس التهاب الكبد B، فيمنع بدء وتصنيع الحمض النووي الفيروسي.',
    halfLife: '~128-149 hours (intracellular)',
    monitoringParameters: ['وظائف الكبد وHBV DNA دورياً', 'علامات تفاقم التهاب الكبد عند الإيقاف (لأشهر بعد التوقف)', 'وظائف الكلى لتعديل الجرعة', 'علامات حماض لبني (نادر لكن خطير، خاصة مع مرض كبد متقدم)'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['يُؤخذ على معدة فارغة تماماً: قبل الطعام بساعتين أو بعده بساعتين لضمان أعلى امتصاص.'],
    adverseEffects: ['صداع خفيف', 'تعب', 'دوخة', 'غثيان خفيف'],
    adverseEffectsAr: ['صداع خفيف', 'تعب', 'دوخة', 'غثيان خفيف'],
    warnings: ['لا يُوقف دون متابعة طبية وثيقة لخطر التفاقم الحاد الخطير لالتهاب الكبد', 'يُراقب الحماض اللبني خاصة في مرضى الكبد المتقدم أو المصابين أيضاً بـHIV غير المعالج بشكل كامل'],
    warningsAr: ['لا يُوقف دون متابعة طبية وثيقة لخطر التفاقم الحاد الخطير لالتهاب الكبد', 'يُراقب الحماض اللبني خاصة في مرضى الكبد المتقدم أو المصابين أيضاً بـHIV غير المعالج بشكل كامل'],
    pearls: [
      'عائق مقاومة جيني عالٍ جداً في المرضى غير المعالجين سابقاً، لكنه ينخفض كثيراً في وجود مقاومة سابقة للاميفودين، ما يستدعي جرعة مضاعفة.',
      'الالتزام اليومي الصارم بتوقيت معدة فارغة ضروري جداً لتحقيق أقصى استفادة من الدواء.'
    ]
  },
  {
    id: 'omalizumab',
    genericName: 'Omalizumab',
    genericNameAr: 'أوماليزوماب',
    brandNames: ['Xolair', 'إكسوليير'],
    drugClass: 'Anti-IgE Monoclonal Antibody',
    drugClassAr: 'جسم مضاد وحيد النسيلة ضد IgE',
    category: 'Rx',
    route: ['Subcutaneous (كل 2-4 أسابيع)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-10',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'أول علاج بيولوجي مُعتمد للربو التحسسي الشديد وما زال خياراً أساسياً حتى مع ظهور بيولوجيات أحدث',
      'يحمل تحذير صندوق أسود لخطر التأق (Anaphylaxis) حتى بعد جرعات سابقة آمنة',
      'الجرعة والتكرار (كل 2 أو 4 أسابيع) يُحددان حسب الوزن ومستوى IgE الأساسي عبر جدول خاص'
    ],
    indications: [
      {
        indication: 'Moderate-to-Severe Persistent Allergic Asthma',
        indicationAr: 'الربو التحسسي المستمر المتوسط إلى الشديد',
        adultDose: '75-375 mg SC every 2-4 weeks, dosed by body weight and baseline IgE level per dosing table.',
        adultDoseAr: '75-375 مجم تحت الجلد كل 2-4 أسابيع، تُحدد حسب الوزن ومستوى IgE الأساسي وفق جدول جرعات خاص.',
        route: 'Subcutaneous'
      },
      {
        indication: 'Chronic Spontaneous Urticaria',
        indicationAr: 'الشرى التلقائي المزمن',
        adultDose: '150-300 mg SC every 4 weeks.',
        adultDoseAr: '150-300 مجم تحت الجلد كل 4 أسابيع.',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا توجد بيانات تستدعي تعديل روتيني.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر.',
      hemodialysis: 'بيانات محدودة؛ يستخدم بحذر تحت إشراف متخصص.'
    },
    hepaticAdjustment: 'لا توجد توصية تعديل جرعة محددة.',
    contraindications: ['فرط الحساسية الشديد المعروف للأوماليزوماب'],
    blackBoxWarning: 'Anaphylaxis has been reported after administration, including after the first dose but also after a year or more of regular treatment; observe patients after injection.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: حدوث تأق موثق بعد الإعطاء، سواء بعد أول جرعة أو حتى بعد سنة أو أكثر من العلاج المنتظم؛ يُراقب المريض بعد كل حقنة.',
    mechanismOfAction: 'Binds free circulating IgE, preventing it from binding to mast cell and basophil receptors, reducing allergic inflammatory cascade.',
    mechanismOfActionAr: 'يرتبط بالـIgE الحر في الدورة الدموية، فيمنعه من الارتباط بمستقبلات الخلايا البدينة والخلايا القاعدية، فيقلل التسلسل الالتهابي التحسسي.',
    halfLife: '~26 days',
    monitoringParameters: ['المراقبة لمدة 2 ساعة بعد أول 3 جرعات للتأق', 'وظائف الرئة والتحكم في أعراض الربو', 'مستوى IgE الأساسي (لا يُستخدم لمتابعة الاستجابة لأنه يرتفع كاذباً مع العلاج)', 'علامات التأق المتأخر حتى بعد أشهر من العلاج المنتظم'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (حقن تحت الجلد).'],
    adverseEffects: ['تفاعل مكان الحقن (شائع)', 'صداع', 'نادراً: تأق (قد يكون متأخراً)', 'نادراً: أورام خبيثة (ارتباط غير مؤكد تماماً)'],
    adverseEffectsAr: ['تفاعل مكان الحقن (شائع)', 'صداع', 'نادراً: تأق (قد يكون متأخراً)', 'نادراً: أورام خبيثة (ارتباط غير مؤكد تماماً)'],
    warnings: ['يُراقب المريض في العيادة لمدة ساعتين بعد أول 3 حقن على الأقل', 'يُعلّم المريض والأسرة على استخدام الإبينفرين الذاتي (EpiPen) احتياطاً'],
    warningsAr: ['يُراقب المريض في العيادة لمدة ساعتين بعد أول 3 حقن على الأقل', 'يُعلّم المريض والأسرة على استخدام الإبينفرين الذاتي (EpiPen) احتياطاً'],
    pearls: [
      'لا يُستخدم لعلاج نوبة الربو الحادة؛ هو علاج وقائي طويل الأمد فقط ولا بديل سريع المفعول له.',
      'الاستجابة الكاملة قد تحتاج 12-16 أسبوعاً من العلاج المنتظم قبل الحكم على الفعالية.'
    ]
  },
  {
    id: 'dupilumab',
    genericName: 'Dupilumab',
    genericNameAr: 'دوبيلوماب',
    brandNames: ['Dupixent', 'دوبيكسنت'],
    drugClass: 'IL-4Rα Inhibitor (Monoclonal Antibody, Blocks IL-4 and IL-13)',
    drugClassAr: 'مثبط مستقبل IL-4 ألفا (جسم مضاد وحيد النسيلة، يحجب IL-4 وIL-13)',
    category: 'Rx',
    route: ['Subcutaneous (كل أسبوعين عادة)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-11',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'استطبابات واسعة ومتزايدة: الإكزيما التأتبية الشديدة، الربو، التهاب الجيوب الأنفية مع سلائل أنفية، ومرض الحمو المريئي اليوزيني',
      'ارتبط بالتهاب ملتحمة العين كأثر جانبي مميز نسبياً بين البيولوجيات',
      'لا يُستخدم لعلاج نوبة الربو الحادة أو تشنج قصبي حاد؛ علاج وقائي طويل الأمد فقط'
    ],
    indications: [
      {
        indication: 'Moderate-to-Severe Atopic Dermatitis',
        indicationAr: 'الإكزيما التأتبية المتوسطة إلى الشديدة',
        adultDose: 'Loading dose 600 mg SC, then 300 mg SC every 2 weeks.',
        adultDoseAr: 'جرعة تحميل 600 مجم تحت الجلد، ثم 300 مجم تحت الجلد كل أسبوعين.',
        route: 'Subcutaneous'
      },
      {
        indication: 'Moderate-to-Severe Asthma with Eosinophilic/Type 2 Phenotype',
        indicationAr: 'الربو المتوسط إلى الشديد ذو النمط اليوزيني/النمط الثاني',
        adultDose: '200-300 mg SC every 2 weeks (dose per phenotype and comorbidities).',
        adultDoseAr: '200-300 مجم تحت الجلد كل أسبوعين (حسب النمط والأمراض المصاحبة).',
        route: 'Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا توجد بيانات تستدعي تعديل روتيني.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر.',
      hemodialysis: 'بيانات محدودة؛ يستخدم بحذر تحت إشراف متخصص.'
    },
    hepaticAdjustment: 'لا توجد توصية تعديل جرعة محددة.',
    contraindications: ['فرط الحساسية الشديد المعروف للدوبيلوماب'],
    mechanismOfAction: 'Binds IL-4Rα subunit, blocking signaling of both IL-4 and IL-13 cytokines central to Type 2 inflammatory pathways.',
    mechanismOfActionAr: 'يرتبط بالوحدة الفرعية لمستقبل IL-4 ألفا، فيحجب إشارات كل من السيتوكينين IL-4 وIL-13 المحوريين في مسارات الالتهاب من النمط الثاني.',
    halfLife: '~2 weeks',
    monitoringParameters: ['الاستجابة السريرية (شدة الإكزيما، التحكم في الربو)', 'علامات التهاب الملتحمة أو جفاف العين', 'تعداد اليوزينيات (قد يرتفع عابراً دون دلالة سريرية عادة)', 'علامات التأق (نادرة)'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (حقن تحت الجلد).'],
    adverseEffects: ['تفاعل مكان الحقن (شائع)', 'التهاب الملتحمة وجفاف العين (مميز نسبياً)', 'ارتفاع عابر في اليوزينيات', 'آلام مفصلية'],
    adverseEffectsAr: ['تفاعل مكان الحقن (شائع)', 'التهاب الملتحمة وجفاف العين (مميز نسبياً)', 'ارتفاع عابر في اليوزينيات', 'آلام مفصلية'],
    warnings: ['لا يُستخدم لعلاج نوبة الربو الحادة', 'يُقيّم العين عند ظهور أعراض التهاب الملتحمة المستمرة'],
    warningsAr: ['لا يُستخدم لعلاج نوبة الربو الحادة', 'يُقيّم العين عند ظهور أعراض التهاب الملتحمة المستمرة'],
    pearls: [
      'من أكثر البيولوجيات استطبابات متعددة معتمدة (إكزيما، ربو، سلائل أنفية، حمو مريئي يوزيني)، ما يجعله خياراً جذاباً في المرضى بأمراض تحسسية متعددة متزامنة.',
      'لا يتطلب فحوصات مخبرية روتينية قبل البدء خلافاً لكثير من البيولوجيات الأخرى (لا حاجة لفحص السل الكامن مثلاً).'
    ]
  },
  {
    id: 'tolvaptan',
    genericName: 'Tolvaptan',
    genericNameAr: 'تولفابتان',
    brandNames: ['Samsca', 'Jynarque', 'سامسكا'],
    drugClass: 'Vasopressin V2-Receptor Antagonist',
    drugClassAr: 'مضاد مستقبل الفازوبريسين V2',
    category: 'Rx',
    route: ['Oral (مرة أو مرتين يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-12',
    targetSpecialties: ['internal_medicine', 'nursing', 'pharmacy'],
    keyHighlights: [
      'يحمل تحذير صندوق أسود لخطر تلف الكبد الخطير؛ يُمنع استخدامه لأكثر من 30 يوماً متواصلاً لاستطباب نقص صوديوم الدم',
      'يجب بدء العلاج داخل المستشفى فقط مع مراقبة صوديوم الدم المتكررة لتفادي تصحيحه بسرعة مفرطة (خطر متلازمة إزالة الميالين الجسري)',
      'يحتاج وصول حر للماء وعدم تقييد السوائل أثناء العلاج'
    ],
    indications: [
      {
        indication: 'Clinically Significant Hypervolemic/Euvolemic Hyponatremia',
        indicationAr: 'نقص صوديوم الدم ذو الدلالة السريرية (فرط أو سوي الحجم)',
        adultDose: 'Initiate 15 mg PO once daily, titrate up to max 60 mg/day; initiate in hospital.',
        adultDoseAr: 'البدء بـ15 مجم فموياً مرة يومياً، والتدرج حتى 60 مجم/يوم كحد أقصى؛ يبدأ داخل المستشفى.',
        route: 'Oral'
      },
      {
        indication: 'Autosomal Dominant Polycystic Kidney Disease (Jynarque)',
        indicationAr: 'مرض الكلى متعدد الكيسات وراثي الصبغي الجسدي السائد',
        adultDose: 'Split-dose titration regimen per specific ADPKD protocol (morning/afternoon dosing).',
        adultDoseAr: 'نظام جرعات مقسمة متدرجة حسب بروتوكول خاص (جرعة صباحية وجرعة بعد الظهر).',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'يستخدم بحذر؛ فعالية أقل قد تُلاحظ مع تضرر كلوي متقدم.',
      crclBelow10: 'غير فعال عملياً في القصور الكلوي الشديد (يعتمد على إفراز كلوي لتأثيره).',
      hemodialysis: 'غير مستطب عملياً (لا فائدة متوقعة في غسيل الكلى).'
    },
    hepaticAdjustment: 'يُمنع في أمراض الكبد النشطة أو تضرر كبدي سابق موثق بالدواء نفسه.',
    contraindications: ['نقص صوديوم الدم الحاد الشديد المصحوب بأعراض يتطلب تصحيحاً سريعاً (محلول ملحي مركز)', 'عدم القدرة على الإحساس بالعطش أو الوصول للماء', 'أمراض الكبد النشطة', 'فرط حجم الدم مع عدم وجود أعراض'],
    blackBoxWarning: 'Can cause serious liver injury that may lead to liver failure or death; do not use for more than 30 days or in patients with underlying liver disease.',
    blackBoxWarningAr: 'تحذير الصندوق الأسود: قد يسبب تلفاً كبدياً خطيراً قد يؤدي لفشل كبدي أو وفاة؛ لا يُستخدم لأكثر من 30 يوماً أو في مرضى الكبد الأساسي.',
    mechanismOfAction: 'Selectively antagonizes vasopressin V2 receptors in the renal collecting duct, promoting free water excretion (aquaresis) without significant electrolyte loss.',
    mechanismOfActionAr: 'يضاد بشكل انتقائي مستقبلات الفازوبريسين V2 في الأنبوب الكلوي الجامع، فيعزز إفراز الماء الحر دون فقد ملحوظ للشوارد.',
    halfLife: '~6-8 hours',
    monitoringParameters: ['صوديوم الدم بشكل متكرر جداً عند البدء (كل 6-8 ساعات أولاً)', 'إنزيمات الكبد قبل وأثناء العلاج', 'حالة الترطيب والعطش', 'سرعة تصحيح الصوديوم (لا تتجاوز الحدود الآمنة يومياً)'],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يُتجنب عصير الجريب فروت (يثبط CYP3A4 ويزيد مستوى الدواء).'],
    adverseEffects: ['عطش شديد (متوقع من آلية العمل)', 'جفاف الفم', 'زيادة التبول', 'ارتفاع إنزيمات الكبد'],
    adverseEffectsAr: ['عطش شديد (متوقع من آلية العمل)', 'جفاف الفم', 'زيادة التبول', 'ارتفاع إنزيمات الكبد'],
    warnings: ['يُبدأ داخل المستشفى حصراً مع مراقبة صوديوم متكررة', 'لا يُستخدم مع تقييد السوائل؛ يجب السماح بالوصول الحر للماء'],
    warningsAr: ['يُبدأ داخل المستشفى حصراً مع مراقبة صوديوم متكررة', 'لا يُستخدم مع تقييد السوائل؛ يجب السماح بالوصول الحر للماء'],
    pearls: [
      'تصحيح الصوديوم الأسرع من الحد الآمن الموصى به (عادة لا يتجاوز 8-10 mEq/L في اليوم) يستدعي إيقاف الدواء فوراً وربما إعطاء ماء حر أو محلول هيبوتوني لتعديل المسار.',
      'يُعتبر الاستخدام في ADPKD (Jynarque) برنامجاً منفصلاً يتطلب برنامج مراقبة كبدية شهرية صارم (REMS) لمدة 18 شهراً الأولى.'
    ]
  },
  {
    id: 'cinacalcet',
    genericName: 'Cinacalcet',
    genericNameAr: 'سيناكالست',
    brandNames: ['Sensipar', 'Mimpara', 'سينسيبار'],
    drugClass: 'Calcimimetic (Calcium-Sensing Receptor Agonist)',
    drugClassAr: 'محاكي كالسيوم (ناهض مستقبل استشعار الكالسيوم)',
    category: 'Rx',
    route: ['Oral (مرة يومياً مع الطعام)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-13',
    targetSpecialties: ['internal_medicine', 'nursing', 'pharmacy'],
    keyHighlights: [
      'يُستخدم لعلاج فرط نشاط الغدة جار الدرقية الثانوي في مرضى غسيل الكلى، وفرط كالسيوم الدم في سرطان الغدة جار الدرقية',
      'خطر نقص كالسيوم الدم الشديد؛ يُراقب الكالسيوم بشكل متكرر خاصة في البداية',
      'يُؤخذ مع الطعام إلزامياً لتحسين الامتصاص بشكل ملحوظ'
    ],
    indications: [
      {
        indication: 'Secondary Hyperparathyroidism in Chronic Kidney Disease on Dialysis',
        indicationAr: 'فرط نشاط الغدة جار الدرقية الثانوي في مرضى الكلى المزمن على الغسيل',
        adultDose: 'Initiate 30 mg PO once daily with food; titrate every 2-4 weeks to control PTH, max 180 mg/day.',
        adultDoseAr: 'البدء بـ30 مجم فموياً مرة يومياً مع الطعام؛ التدرج كل 2-4 أسابيع للتحكم في PTH، بحد أقصى 180 مجم/يوم.',
        route: 'Oral'
      },
      {
        indication: 'Hypercalcemia of Parathyroid Carcinoma',
        indicationAr: 'فرط كالسيوم الدم في سرطان الغدة جار الدرقية',
        adultDose: 'Initiate 30 mg PO twice daily; titrate to normalize calcium, max 90 mg four times daily.',
        adultDoseAr: 'البدء بـ30 مجم فموياً مرتين يومياً؛ التدرج لتطبيع الكالسيوم، بحد أقصى 90 مجم أربع مرات يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة (الاستطباب الأساسي في مرضى الغسيل أصلاً).',
      crcl10to50: 'لا توجد توصية تعديل خاصة إضافية.',
      crclBelow10: 'لا توجد توصية تعديل خاصة إضافية خارج استطباب غسيل الكلى.',
      hemodialysis: 'لا يلزم تعديل توقيت الجرعة بالنسبة للغسيل؛ يعطى مع الطعام بغض النظر عن أيام الجلسة.'
    },
    hepaticAdjustment: 'تخفيض الجرعة الابتدائية والمراقبة الدقيقة في القصور الكبدي المتوسط إلى الشديد.',
    contraindications: ['نقص كالسيوم الدم غير المصحح', 'فرط الحساسية المعروف للسيناكالست'],
    mechanismOfAction: 'Allosterically increases sensitivity of the calcium-sensing receptor on parathyroid chief cells to extracellular calcium, suppressing PTH secretion.',
    mechanismOfActionAr: 'يزيد بشكل تآثري حساسية مستقبل استشعار الكالسيوم على خلايا الغدة جار الدرقية للكالسيوم خارج الخلية، فيثبط إفراز هرمون PTH.',
    halfLife: '~30-40 hours',
    monitoringParameters: ['الكالسيوم في الدم (خلال أسبوع من البدء وبعد كل تعديل جرعة)', 'هرمون PTH دورياً', 'الفوسفور وحاصل ضرب الكالسيوم×الفوسفور', 'أعراض نقص كالسيوم الدم (تنميل، تشنج عضلي، تشنجات)'],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: ['يُؤخذ مع الطعام أو بعده مباشرة؛ الطعام يزيد الامتصاص بشكل ملحوظ مقارنة بمعدة فارغة.'],
    adverseEffects: ['غثيان وقيء (شائع)', 'نقص كالسيوم الدم (الأهم)', 'إسهال', 'آلام عضلية'],
    adverseEffectsAr: ['غثيان وقيء (شائع)', 'نقص كالسيوم الدم (الأهم)', 'إسهال', 'آلام عضلية'],
    warnings: ['لا يُبدأ إذا كان الكالسيوم المصحح أقل من الحد الطبيعي الأدنى', 'يُراقب القلب (QT) في المرضى المعرضين لخطر إطالة QT المرتبط بنقص الكالسيوم'],
    warningsAr: ['لا يُبدأ إذا كان الكالسيوم المصحح أقل من الحد الطبيعي الأدنى', 'يُراقب القلب (QT) في المرضى المعرضين لخطر إطالة QT المرتبط بنقص الكالسيوم'],
    pearls: [
      'يُفضل تناوله مساءً مع وجبة العشاء في جدولة غسيل الكلى لتقليل أعراض الغثيان المصاحبة للجرعة.',
      'يُستخدم أحياناً بالتبادل أو بالإضافة لمثبطات فيتامين D (كالسيتريول/باريكالسيتول) حسب نمط اضطراب العظم والمعادن الكلوي لدى كل مريض.'
    ]
  },
  {
    id: 'daptomycin',
    genericName: 'Daptomycin',
    genericNameAr: 'دابتوميسين',
    brandNames: ['Cubicin', 'كوبيسين'],
    drugClass: 'Cyclic Lipopeptide Antibiotic',
    drugClassAr: 'مضاد حيوي ليبوببتيدي حلقي',
    category: 'Rx',
    route: ['IV Infusion (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-14',
    targetSpecialties: ['infectious_diseases', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'فعال ضد البكتيريا موجبة الجرام المقاومة بما فيها MRSA وVRE المعوية',
      'يُعطّل بواسطة الفاعل بالسطح الرئوي (Surfactant)؛ لا يُستخدم إطلاقاً لعلاج الالتهاب الرئوي المكتسب من المجتمع',
      'يسبب ارتفاع إنزيم CPK وسمّية عضلية؛ يُراقب أسبوعياً خاصة مع الستاتينات المصاحبة'
    ],
    indications: [
      {
        indication: 'Complicated Skin and Soft Tissue Infections',
        indicationAr: 'عدوى الجلد والأنسجة الرخوة المعقدة',
        adultDose: '4 mg/kg IV once daily over 30 minutes (normal renal function).',
        adultDoseAr: '4 مجم/كجم تسريباً وريدياً مرة يومياً على مدى 30 دقيقة (مع وظائف كلى طبيعية).',
        route: 'Intravenous'
      },
      {
        indication: 'Staphylococcus aureus Bacteremia / Right-Sided Endocarditis',
        indicationAr: 'تجرثم الدم بالمكورات العنقودية الذهبية / التهاب الشغاف الأيمن',
        adultDose: '6 mg/kg IV once daily (may increase up to 8-10 mg/kg in some protocols).',
        adultDoseAr: '6 مجم/كجم تسريباً وريدياً مرة يومياً (يمكن زيادتها حتى 8-10 مجم/كجم في بعض البروتوكولات).',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة الكاملة كل 24 ساعة.',
      crcl10to50: 'نفس الجرعة لكن كل 48 ساعة لـCrCl أقل من 30.',
      crclBelow10: 'نفس الجرعة كل 48 ساعة مع مراقبة لصيقة.',
      hemodialysis: 'يعطى بعد الجلسة في أيام الغسيل كل 48 ساعة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة في القصور الكبدي.',
    contraindications: ['فرط الحساسية المعروف للدابتوميسين', 'الالتهاب الرئوي (غير فعال، يُعطّل بالفاعل بالسطح الرئوي)'],
    mechanismOfAction: 'Binds bacterial cell membrane in a calcium-dependent manner, causing rapid depolarization and membrane disruption, leading to cell death.',
    mechanismOfActionAr: 'يرتبط بغشاء الخلية البكتيرية بطريقة معتمدة على الكالسيوم، فيسبب إزالة استقطاب سريعة وتمزقاً غشائياً يؤدي لموت الخلية.',
    halfLife: '~8-9 hours',
    monitoringParameters: ['إنزيم CPK أسبوعياً (أو أكثر تكراراً مع الستاتينات)', 'وظائف الكلى', 'علامات الاعتلال العصبي العضلي المحيطي (نادر)', 'الاستجابة السريرية ومزارع الدم المتابعة في تجرثم الدم'],
    pregnancyCategory: 'B',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (تسريب وريدي).'],
    adverseEffects: ['ارتفاع CPK واعتلال عضلي (الأهم)', 'غثيان', 'إسهال', 'ارتفاع إنزيمات الكبد'],
    adverseEffectsAr: ['ارتفاع CPK واعتلال عضلي (الأهم)', 'غثيان', 'إسهال', 'ارتفاع إنزيمات الكبد'],
    warnings: ['يُمنع استخدامه لعلاج الالتهاب الرئوي لعدم فعاليته (يُعطّل بالفاعل بالسطح الرئوي)', 'يُنظر في إيقاف الستاتينات مؤقتاً أثناء العلاج لتقليل خطر الاعتلال العضلي التراكمي'],
    warningsAr: ['يُمنع استخدامه لعلاج الالتهاب الرئوي لعدم فعاليته (يُعطّل بالفاعل بالسطح الرئوي)', 'يُنظر في إيقاف الستاتينات مؤقتاً أثناء العلاج لتقليل خطر الاعتلال العضلي التراكمي'],
    pearls: [
      'بديل ممتاز للفانكومايسين في عدوى MRSA الغازية خاصة عند الفشل العلاجي أو ضعف الاستجابة للفانكومايسين.',
      'يُراقب إنزيم CPK قبل البدء وأسبوعياً طوال فترة العلاج، وليس فقط عند ظهور أعراض.'
    ]
  },
  {
    id: 'ertapenem',
    genericName: 'Ertapenem',
    genericNameAr: 'إرتابينيم',
    brandNames: ['Invanz', 'إنفانز'],
    drugClass: 'Carbapenem Antibiotic',
    drugClassAr: 'مضاد حيوي كاربابينيمي',
    category: 'Rx',
    route: ['IV/IM (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-15',
    targetSpecialties: ['infectious_diseases', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'جرعة واحدة يومياً فقط (عكس الكاربابينيمات الأخرى) لنصف عمره الأطول، مما يسهل العلاج المنزلي بالتسريب الوريدي',
      'لا يغطي الزائفة الزنجارية (Pseudomonas) أو الراكدة (Acinetobacter) عكس الميروبينيم والإيميبينيم',
      'يحتوي الشكل الوريدي على ليدوكايين كمخفف للحقن العضلي؛ يُنتبه لموانع استعمال الليدوكايين عند الحقن العضلي'
    ],
    indications: [
      {
        indication: 'Complicated Intra-Abdominal, Skin/Soft Tissue, and Urinary Tract Infections',
        indicationAr: 'عدوى البطن المعقدة، الجلد والأنسجة الرخوة، والمسالك البولية',
        adultDose: '1 g IV or IM once daily.',
        adultDoseAr: '1 جم وريدياً أو عضلياً مرة يومياً.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: '1 جم مرة يومياً (لا يلزم تعديل).',
      crcl10to50: '500 مجم مرة يومياً لـCrCl 30 أو أقل.',
      crclBelow10: '500 مجم مرة يومياً مع المراقبة.',
      hemodialysis: '500 مجم مرة يومياً؛ إن أُعطيت الجرعة خلال 6 ساعات قبل الغسيل تُعطى جرعة إضافية 150 مجم بعد الجلسة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي.',
    contraindications: ['فرط الحساسية المعروف للكاربابينيمات', 'الحقن العضلي ممنوع في من لديهم حساسية لمخدرات أميد (بسبب الليدوكايين المضاف)'],
    mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding penicillin-binding proteins, causing cell lysis and death.',
    mechanismOfActionAr: 'يثبط تخليق جدار الخلية البكتيرية عبر الارتباط ببروتينات ربط البنسلين، فيسبب تحلل الخلية وموتها.',
    halfLife: '~4 hours',
    monitoringParameters: ['الاستجابة السريرية ومزارع المتابعة', 'وظائف الكلى لتعديل الجرعة', 'علامات حساسية (طفح، تأق خاصة في من لديهم تاريخ حساسية للبنسلين)', 'علامات تشنجات (نادرة، أعلى خطورة مع القصور الكلوي أو جرعات عالية)'],
    pregnancyCategory: 'B',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (تسريب وريدي/حقن عضلي).'],
    adverseEffects: ['إسهال', 'غثيان', 'صداع', 'تفاعل مكان الحقن/التسريب'],
    adverseEffectsAr: ['إسهال', 'غثيان', 'صداع', 'تفاعل مكان الحقن/التسريب'],
    warnings: ['لا يغطي الزائفة الزنجارية؛ لا يُستخدم كعلاج تجريبي وحيد في المرضى المعرضين لخطرها', 'حساسية متصالبة محتملة مع البنسلينات في من لديهم تاريخ حساسية شديدة'],
    warningsAr: ['لا يغطي الزائفة الزنجارية؛ لا يُستخدم كعلاج تجريبي وحيد في المرضى المعرضين لخطرها', 'حساسية متصالبة محتملة مع البنسلينات في من لديهم تاريخ حساسية شديدة'],
    pearls: [
      'الجرعة الواحدة اليومية تجعله مثالياً لبرامج العلاج الوريدي المنزلي (OPAT) بعد الخروج من المستشفى.',
      'يُفضّل الميروبينيم أو الإيميبينيم بدلاً منه في العدوى المكتسبة من المستشفى أو عند الاشتباه بالزائفة.'
    ]
  },
  {
    id: 'alteplase',
    genericName: 'Alteplase (tPA)',
    genericNameAr: 'ألتيبلاز (منشط البلازمينوجين النسيجي)',
    brandNames: ['Activase', 'أكتيفيز'],
    drugClass: 'Thrombolytic (Tissue Plasminogen Activator)',
    drugClassAr: 'حال للخثرة (منشط البلازمينوجين النسيجي)',
    category: 'Rx',
    route: ['IV Infusion/Bolus (حسب البروتوكول والاستطباب)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-16',
    targetSpecialties: ['icu_emergency', 'cardiology', 'pharmacy', 'nursing'],
    keyHighlights: [
      'نافذة علاجية ضيقة جداً للسكتة الدماغية الإقفارية الحادة (عادة حتى 4.5 ساعة من بدء الأعراض)؛ كل دقيقة تأخير تقلل الفائدة',
      'أخطر أثر جانبي هو النزيف داخل المخ؛ يتطلب استبعاد النزيف بالأشعة المقطعية قبل الإعطاء إلزامياً',
      'بروتوكولات جرعات مختلفة تماماً حسب الاستطباب (سكتة دماغية مقابل احتشاء عضلة قلب مقابل انصمام رئوي)'
    ],
    indications: [
      {
        indication: 'Acute Ischemic Stroke (within therapeutic window)',
        indicationAr: 'السكتة الدماغية الإقفارية الحادة (ضمن النافذة العلاجية)',
        adultDose: '0.9 mg/kg IV (max 90 mg); 10% as bolus over 1 minute, remainder over 60 minutes.',
        adultDoseAr: '0.9 مجم/كجم وريدياً (بحد أقصى 90 مجم)؛ 10% كجرعة دفعية على مدى دقيقة، والباقي على مدى 60 دقيقة.',
        route: 'Intravenous'
      },
      {
        indication: 'Acute ST-Elevation Myocardial Infarction / Massive Pulmonary Embolism',
        indicationAr: 'احتشاء عضلة القلب الحاد المصحوب بارتفاع ST / الانصمام الرئوي الهائل',
        adultDose: 'Weight-based accelerated infusion protocol over 90 minutes (STEMI) or 2 hours (PE), per specific protocol.',
        adultDoseAr: 'بروتوكول تسريب متسارع معتمد على الوزن على مدى 90 دقيقة (احتشاء القلب) أو ساعتين (انصمام رئوي)، حسب البروتوكول المحدد.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة (استقلاب كبدي بشكل أساسي).',
      crclBelow10: 'لا يلزم تعديل الجرعة؛ يراعى خطر النزيف العام المرتبط بيوريمياً.',
      hemodialysis: 'لا توجد توصية تعديل خاصة؛ يستخدم تحت إشراف متخصص.'
    },
    hepaticAdjustment: 'لا توجد توصية تعديل جرعة محددة؛ يُمنع في فشل الكبد الشديد مع اعتلال تخثر.',
    contraindications: ['نزيف داخل المخ حالي أو سابق', 'سكتة دماغية إقفارية أو إصابة رأس خلال 3 أشهر', 'نزيف نشط ذو دلالة سريرية', 'جراحة كبرى أو صدمة خلال أسابيع', 'ارتفاع ضغط دم شديد غير مضبوط', 'اضطراب تخثر معروف أو استخدام مضاد تخثر فعال'],
    mechanismOfAction: 'Converts plasminogen to plasmin, which degrades fibrin clots, restoring blood flow in occluded vessels.',
    mechanismOfActionAr: 'يحول البلازمينوجين إلى بلازمين، الذي يحلل خثرات الفيبرين، فيعيد تدفق الدم في الأوعية المسدودة.',
    halfLife: '~4-6 minutes (rapid plasma clearance)',
    monitoringParameters: ['علامات النزيف (خاصة داخل المخ) كل 15 دقيقة في أول ساعتين', 'ضغط الدم بشكل متكرر (يجب ضبطه قبل وأثناء الإعطاء)', 'الفحص العصبي المتكرر في السكتة الدماغية', 'تعداد الدم والفيبرينوجين'],
    pregnancyCategory: 'C',
    lactationSafety: 'Limited Data',
    foodInteractions: ['غير منطبق (تسريب وريدي طارئ).'],
    adverseEffects: ['نزيف (الأخطر، قد يكون داخل المخ ومميتاً)', 'هبوط ضغط', 'حساسية نادرة', 'وذمة وعائية (نادرة خاصة مع مثبطات الإنزيم المحول للأنجيوتنسين)'],
    adverseEffectsAr: ['نزيف (الأخطر، قد يكون داخل المخ ومميتاً)', 'هبوط ضغط', 'حساسية نادرة', 'وذمة وعائية (نادرة خاصة مع مثبطات الإنزيم المحول للأنجيوتنسين)'],
    warnings: ['يُستبعد النزيف المخي بالأشعة المقطعية قبل الإعطاء في السكتة الدماغية إلزامياً', 'ضغط الدم يجب أن يكون أقل من 185/110 قبل البدء وأثناءه في بروتوكول السكتة الدماغية'],
    warningsAr: ['يُستبعد النزيف المخي بالأشعة المقطعية قبل الإعطاء في السكتة الدماغية إلزامياً', 'ضغط الدم يجب أن يكون أقل من 185/110 قبل البدء وأثناءه في بروتوكول السكتة الدماغية'],
    pearls: [
      '"الوقت هو الدماغ" (Time is Brain): كل 15 دقيقة تأخير في إعطاء الدواء للسكتة الدماغية ترتبط بفقدان ملايين الخلايا العصبية.',
      'يُحظر إعطاء أي مضاد تخثر أو مضاد صفائح آخر خلال 24 ساعة بعد الألتيبلاز في بروتوكول السكتة الدماغية.'
    ]
  },
  {
    id: 'ivabradine',
    genericName: 'Ivabradine',
    genericNameAr: 'إيفابرادين',
    brandNames: ['Procoralan', 'Corlanor', 'بروكورالان'],
    drugClass: 'HCN Channel (If Current) Inhibitor',
    drugClassAr: 'مثبط قناة HCN (التيار If)',
    category: 'Rx',
    route: ['Oral (مرتين يومياً مع الطعام)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-17',
    targetSpecialties: ['cardiology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'يخفض معدل ضربات القلب دون أي تأثير على قوة انقباض القلب أو ضغط الدم، بعكس حاصرات بيتا',
      'يُستخدم فقط في المرضى ذوي النظم الجيبي (Sinus Rhythm)؛ لا فائدة له إطلاقاً في الرجفان الأذيني',
      'يسبب ظاهرة بصرية مميزة (Phosphenes - ومضات ضوئية) كأثر جانبي شائع نسبياً وغير خطير'
    ],
    indications: [
      {
        indication: 'Chronic Heart Failure (HFrEF) with Sinus Rhythm, HR ≥ 70 bpm',
        indicationAr: 'قصور القلب المزمن (HFrEF) مع نظم جيبي ومعدل ضربات قلب 70 أو أكثر',
        adultDose: 'Initiate 5 mg PO twice daily with food; titrate to 7.5 mg twice daily based on heart rate.',
        adultDoseAr: 'البدء بـ5 مجم فموياً مرتين يومياً مع الطعام؛ التدرج حتى 7.5 مجم مرتين يومياً حسب معدل ضربات القلب.',
        route: 'Oral'
      },
      {
        indication: 'Chronic Stable Angina (where beta-blockers contraindicated/not tolerated)',
        indicationAr: 'الذبحة الصدرية المستقرة المزمنة (عند منع/عدم تحمل حاصرات بيتا)',
        adultDose: '5 mg PO twice daily, may increase to 7.5 mg twice daily.',
        adultDoseAr: '5 مجم فموياً مرتين يومياً، يمكن زيادتها حتى 7.5 مجم مرتين يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة في القصور الخفيف إلى المتوسط.',
      crclBelow10: 'يستخدم بحذر؛ بيانات محدودة جداً في القصور الشديد (CrCl < 15).',
      hemodialysis: 'بيانات محدودة جداً؛ يستخدم بحذر شديد.'
    },
    hepaticAdjustment: 'يستخدم بحذر في القصور الكبدي الخفيف إلى المتوسط؛ يُمنع في القصور الشديد.',
    contraindications: ['معدل ضربات قلب أقل من 60 قبل العلاج', 'الرجفان الأذيني أو أي اضطراب نظم غير جيبي', 'صدمة قلبية', 'احتشاء عضلة قلب حاد', 'هبوط ضغط شديد', 'قصور كبدي شديد', 'الحمل'],
    mechanismOfAction: 'Selectively inhibits the If (funny) current in the sinoatrial node, slowing diastolic depolarization and reducing heart rate without affecting contractility.',
    mechanismOfActionAr: 'يثبط بشكل انتقائي التيار If في العقدة الجيبية الأذينية، فيبطئ إزالة الاستقطاب الانبساطي ويقلل معدل ضربات القلب دون التأثير على قوة الانقباض.',
    halfLife: '~2 hours (active metabolite ~11 hours)',
    monitoringParameters: ['معدل ضربات القلب (يُوقف أو تُخفض الجرعة إذا انخفض دون 50)', 'نظم القلب (تطور رجفان أذيني)', 'الأعراض البصرية (ومضات ضوئية)', 'أعراض قصور القلب السريرية'],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يُؤخذ مع الطعام لتحسين الامتصاص وتقليل التقلب الدوائي.', 'يُتجنب عصير الجريب فروت (يثبط CYP3A4 ويزيد مستوى الدواء).'],
    adverseEffects: ['ومضات ضوئية بصرية (Phosphenes - شائعة ومميزة)', 'بطء القلب', 'صداع', 'دوخة'],
    adverseEffectsAr: ['ومضات ضوئية بصرية (Phosphenes - شائعة ومميزة)', 'بطء القلب', 'صداع', 'دوخة'],
    warnings: ['يزيد خطر تطور الرجفان الأذيني؛ يُوقف فوراً إذا تطور', 'لا يغني عن حاصرات بيتا في قصور القلب؛ يُضاف عليها وليس بديلاً عنها عادة'],
    warningsAr: ['يزيد خطر تطور الرجفان الأذيني؛ يُوقف فوراً إذا تطور', 'لا يغني عن حاصرات بيتا في قصور القلب؛ يُضاف عليها وليس بديلاً عنها عادة'],
    pearls: [
      'يُعتبر إضافة مفيدة لحاصرات بيتا (وليس بديلاً عنها) في مرضى قصور القلب الذين يبقى معدل ضربات قلبهم مرتفعاً رغم الجرعة القصوى المتحملة من حاصر بيتا.',
      'الومضات الضوئية (Phosphenes) عادة خفيفة ومؤقتة وتزول عند التوقف، لكنها قد تدفع بعض المرضى لإيقاف الدواء دون داع إن لم يُشرح لهم الأمر مسبقاً.'
    ]
  },
  {
    id: 'brimonidine',
    genericName: 'Brimonidine (Ophthalmic)',
    genericNameAr: 'بريمونيدين (قطرة عينية)',
    brandNames: ['Alphagan', 'ألفاجان'],
    drugClass: 'Alpha-2 Adrenergic Agonist (Ophthalmic)',
    drugClassAr: 'ناهض ألفا-2 أدريناليني (قطرة عينية)',
    category: 'Rx',
    route: ['Ophthalmic (قطرة 2-3 مرات يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-18',
    targetSpecialties: ['internal_medicine', 'pediatrics', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يُمنع منعاً باتاً في الرضع والأطفال دون سن معينة (عادة أقل من سنتين) لخطر كبت الجهاز التنفسي المركزي الشديد والنعاس العميق',
      'يعمل بآلية مزدوجة: يقلل إنتاج الخلط المائي ويزيد تصريفه فوق الصلبة',
      'قد يسبب احمراراً ارتدادياً أو تفاعل حساسية موضعي تأخري مع الاستخدام المطول'
    ],
    indications: [
      {
        indication: 'Open-Angle Glaucoma / Ocular Hypertension',
        indicationAr: 'الجلوكوما مفتوحة الزاوية / ارتفاع ضغط العين',
        adultDose: '1 drop in affected eye(s) 3 times daily (approximately every 8 hours).',
        adultDoseAr: 'قطرة واحدة في العين المصابة 3 مرات يومياً (كل 8 ساعات تقريباً).',
        route: 'Ophthalmic'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل عادة؛ يراقب الأعراض الجهازية.',
      crclBelow10: 'يستخدم بحذر مع مراقبة الأعراض الجهازية (نعاس، هبوط ضغط).',
      hemodialysis: 'يستخدم بحذر؛ يراقب الأعراض الجهازية.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة.',
    contraindications: ['الرضع وصغار الأطفال (خطر كبت تنفسي وعصبي مركزي شديد)', 'الاستخدام المصاحب مع مثبطات MAO', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Selective alpha-2 adrenergic agonist that reduces aqueous humor production and increases uveoscleral outflow.',
    mechanismOfActionAr: 'ناهض انتقائي لمستقبلات ألفا-2 الأدرينالية يقلل إنتاج الخلط المائي ويزيد تصريفه فوق الصلبة.',
    halfLife: '~2-3 hours (ophthalmic)',
    monitoringParameters: ['ضغط العين الداخلي', 'احمرار أو حساسية الملتحمة الموضعية', 'النعاس خاصة في كبار السن أو الأطفال (إن أُعطي خطأً)', 'ضغط الدم (نادراً تأثير جهازي)'],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['غير منطبق (استخدام عيني موضعي).'],
    adverseEffects: ['احمرار العين وحرقان عند التقطير (شائع)', 'جفاف الفم', 'نعاس', 'تفاعل حساسية موضعي تأخري مع الاستخدام المطول'],
    adverseEffectsAr: ['احمرار العين وحرقان عند التقطير (شائع)', 'جفاف الفم', 'نعاس', 'تفاعل حساسية موضعي تأخري مع الاستخدام المطول'],
    warnings: ['يُمنع تماماً في الرضع والأطفال الصغار؛ خطر توقف تنفسي موثق', 'يُفصل 5 دقائق على الأقل عن أي قطرة عينية أخرى'],
    warningsAr: ['يُمنع تماماً في الرضع والأطفال الصغار؛ خطر توقف تنفسي موثق', 'يُفصل 5 دقائق على الأقل عن أي قطرة عينية أخرى'],
    pearls: [
      'يُستخدم غالباً كعلاج إضافي (ثاني أو ثالث خط) وليس خط أول، نظراً لتكرار الجرعة 3 مرات يومياً وتفاعل الحساسية الموضعية التأخرية المحتمل.',
      'يُحفظ بشدة بعيداً عن متناول الأطفال في المنزل؛ ابتلاع عرضي لقطرة واحدة فقط من عبوة الأطفال سبب حالات توقف تنفسي موثقة.'
    ]
  },
  {
    id: 'dorzolamide',
    genericName: 'Dorzolamide (Ophthalmic)',
    genericNameAr: 'دورزولاميد (قطرة عينية)',
    brandNames: ['Trusopt', 'تروسوبت'],
    drugClass: 'Carbonic Anhydrase Inhibitor (Ophthalmic)',
    drugClassAr: 'مثبط الأنهيدراز الكربوني (قطرة عينية)',
    category: 'Rx',
    route: ['Ophthalmic (قطرة 2-3 مرات يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-19',
    targetSpecialties: ['internal_medicine', 'pharmacy', 'nursing'],
    keyHighlights: [
      'يحمل نفس تحذير الحساسية المتصالبة مع السلفوناميدات رغم الاستخدام الموضعي',
      'يسبب طعماً مراً مميزاً في الفم بعد التقطير بسبب وصوله للبلعوم عبر القناة الأنفية الدمعية',
      'بديل موضعي لأسيتازولاميد الفموي بآثار جانبية جهازية أقل بكثير'
    ],
    indications: [
      {
        indication: 'Open-Angle Glaucoma / Ocular Hypertension',
        indicationAr: 'الجلوكوما مفتوحة الزاوية / ارتفاع ضغط العين',
        adultDose: '1 drop in affected eye(s) 3 times daily (or 2 times daily if combined with a beta-blocker).',
        adultDoseAr: 'قطرة واحدة في العين المصابة 3 مرات يومياً (أو مرتين يومياً إذا جُمعت مع حاصر بيتا).',
        route: 'Ophthalmic'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل عادة.',
      crclBelow10: 'يستخدم بحذر؛ لم يُدرس جيداً في القصور الكلوي الشديد (CrCl < 30) لاحتمال تراكم جهازي.',
      hemodialysis: 'يستخدم بحذر؛ بيانات محدودة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة.',
    contraindications: ['فرط الحساسية الشديد المعروف للسلفوناميدات (حساسية متصالبة محتملة)', 'قصور كلوي شديد (استخدام حذر وليس منع مطلق لكن يُراعى)'],
    mechanismOfAction: 'Inhibits carbonic anhydrase II in the ciliary processes, reducing bicarbonate and aqueous humor formation.',
    mechanismOfActionAr: 'يثبط إنزيم الأنهيدراز الكربوني II في النتوءات الهدبية، فيقلل تكوّن البيكربونات والخلط المائي.',
    halfLife: '~4 months (accumulates in erythrocytes with chronic dosing)',
    monitoringParameters: ['ضغط العين الداخلي', 'علامات حساسية جلدية أو جهازية (حتى مع الاستخدام الموضعي)', 'وظائف الكلى في المرضى المعرضين للخطر', 'تعداد خلايا بطانة القرنية مع الاستخدام طويل الأمد'],
    pregnancyCategory: 'C',
    lactationSafety: 'Use with Caution',
    foodInteractions: ['غير منطبق (استخدام عيني موضعي).'],
    adverseEffects: ['حرقان وطعم مرّ في الفم بعد التقطير (شائع جداً ومميز)', 'احمرار العين', 'تهيج العين', 'نادراً: تفاعلات حساسية جهازية (كما مع السلفوناميدات الفموية)'],
    adverseEffectsAr: ['حرقان وطعم مرّ في الفم بعد التقطير (شائع جداً ومميز)', 'احمرار العين', 'تهيج العين', 'نادراً: تفاعلات حساسية جهازية (كما مع السلفوناميدات الفموية)'],
    warnings: ['يُسأل المريض عن تاريخ حساسية السلفا قبل الوصف رغم كون الاستخدام موضعياً', 'يُستخدم بحذر في اعتلال بطانة القرنية المزمن'],
    warningsAr: ['يُسأل المريض عن تاريخ حساسية السلفا قبل الوصف رغم كون الاستخدام موضعياً', 'يُستخدم بحذر في اعتلال بطانة القرنية المزمن'],
    pearls: [
      'الضغط الخفيف على كيس الدمع بعد التقطير لمدة دقيقة يقلل الطعم المر في الفم بشكل ملحوظ بالإضافة لتقليل الامتصاص الجهازي.',
      'متاح بتركيبة مجمعة مع تيمولول (Cosopt) لتقليل عدد القطرات اليومية وتحسين الالتزام.'
    ]
  },
  {
    id: 'letrozole',
    genericName: 'Letrozole',
    genericNameAr: 'ليتروزول',
    brandNames: ['Femara', 'فيمارا'],
    drugClass: 'Non-Steroidal Aromatase Inhibitor',
    drugClassAr: 'مثبط أروماتاز غير ستيرويدي',
    category: 'Rx',
    route: ['Oral (مرة يومياً)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-20',
    targetSpecialties: ['oncology', 'internal_medicine', 'pharmacy'],
    keyHighlights: [
      'خط العلاج الهرموني القياسي لسرطان الثدي الموجب لمستقبلات الهرمون بعد انقطاع الطمث',
      'يسبب فقدان كثافة العظم بشكل ملحوظ أكثر من التاموكسيفين؛ يتطلب مراقبة DEXA دورية',
      'يُستخدم أيضاً خارج نشرة الدواء على نطاق واسع لتحفيز التبويض في تأخر الإنجاب'
    ],
    indications: [
      {
        indication: 'Hormone Receptor-Positive Breast Cancer (Postmenopausal, Adjuvant/Extended Adjuvant/Metastatic)',
        indicationAr: 'سرطان الثدي الموجب لمستقبل الهرمون (بعد انقطاع الطمث، علاج مساعد أو نقائل)',
        adultDose: '2.5 mg PO once daily.',
        adultDoseAr: '2.5 مجم فموياً مرة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'يستخدم بحذر؛ بيانات محدودة في القصور الشديد.',
      hemodialysis: 'بيانات محدودة؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي الخفيف إلى المتوسط؛ يستخدم بحذر في القصور الشديد.',
    contraindications: ['النساء قبل انقطاع الطمث (غير فعال وقد يرفع الهرمونات التناسلية بشكل غير متوقع)', 'الحمل', 'فرط الحساسية المعروف'],
    mechanismOfAction: 'Inhibits aromatase enzyme, blocking peripheral conversion of androgens to estrogens, significantly lowering circulating estrogen levels.',
    mechanismOfActionAr: 'يثبط إنزيم الأروماتاز، فيمنع تحويل الأندروجينات إلى إستروجين في الأنسجة المحيطية، فيخفض مستوى الإستروجين المتداول بشكل كبير.',
    halfLife: '~2 days',
    monitoringParameters: ['كثافة العظام (DEXA) دورياً', 'دهون الدم', 'آلام المفاصل والعضلات (شائعة جداً)', 'الاستجابة السرطانية حسب بروتوكول المتابعة الورمية'],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['يمكن تناوله مع أو بدون طعام.'],
    adverseEffects: ['هبات ساخنة', 'آلام مفصلية وعضلية (شائعة جداً وقد تحد الالتزام)', 'فقدان كثافة العظم', 'جفاف مهبلي'],
    adverseEffectsAr: ['هبات ساخنة', 'آلام مفصلية وعضلية (شائعة جداً وقد تحد الالتزام)', 'فقدان كثافة العظم', 'جفاف مهبلي'],
    warnings: ['يُراقب كثافة العظم بانتظام؛ قد يحتاج إضافة بيسفوسفونات وقائية', 'لا فائدة منه في النساء قبل انقطاع الطمث دون كبت مبيضي مصاحب'],
    warningsAr: ['يُراقب كثافة العظم بانتظام؛ قد يحتاج إضافة بيسفوسفونات وقائية', 'لا فائدة منه في النساء قبل انقطاع الطمث دون كبت مبيضي مصاحب'],
    pearls: [
      'آلام المفاصل الشائعة جداً (Aromatase Inhibitor Arthralgia) من أكثر أسباب عدم الالتزام بالعلاج؛ يُنصح بالتمارين الرياضية المنتظمة للتخفيف.',
      'يُفضل أحياناً على التاموكسيفين في بعض السيناريوهات لفعالية أعلى قليلاً في بعض الدراسات، لكن بثمن فقدان عظمي أكبر.'
    ]
  },
  {
    id: 'pembrolizumab',
    genericName: 'Pembrolizumab',
    genericNameAr: 'بيمبروليزوماب',
    brandNames: ['Keytruda', 'كيترودا'],
    drugClass: 'PD-1 Immune Checkpoint Inhibitor (Immunotherapy)',
    drugClassAr: 'مثبط نقطة التفتيش المناعية PD-1 (علاج مناعي)',
    category: 'Rx',
    route: ['IV Infusion (كل 3 أو 6 أسابيع)'],
    isFeaturedToday: false,
    dateFeatured: '2025-02-21',
    targetSpecialties: ['oncology', 'icu_emergency', 'pharmacy', 'nursing'],
    keyHighlights: [
      'نوعية سمّية فريدة تماماً عن الكيماوي التقليدي: "الأحداث المناعية الضائرة" (irAEs) قد تصيب أي عضو (الرئة، الأمعاء، الغدد الصماء، الكبد، الجلد)',
      'معتمد عبر عدد هائل ومتزايد من أنواع الأورام (سرطان الرئة، الجلد، المثانة، وغيرها كثير) وكذلك علامة بيولوجية خاصة (MSI-H/dMMR) بصرف النظر عن نوع الورم',
      'الأحداث المناعية الضائرة تُدار بالكورتيزون وليس بإيقاف المناعة التقليدي؛ التشخيص المبكر حاسم'
    ],
    indications: [
      {
        indication: 'Multiple Solid Tumors (NSCLC, Melanoma, Urothelial, MSI-H/dMMR tumors, and others)',
        indicationAr: 'أورام صلبة متعددة (سرطان الرئة، الميلانوما، المسالك البولية، أورام MSI-H/dMMR، وغيرها)',
        adultDose: '200 mg IV every 3 weeks OR 400 mg IV every 6 weeks, per protocol.',
        adultDoseAr: '200 مجم تسريباً وريدياً كل 3 أسابيع أو 400 مجم كل 6 أسابيع، حسب البروتوكول.',
        route: 'Intravenous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل الجرعة.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'بيانات محدودة؛ يستخدم بحذر تحت إشراف أخصائي الأورام.',
      hemodialysis: 'بيانات محدودة؛ يستخدم بحذر.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي الخفيف؛ بيانات محدودة في القصور المتوسط إلى الشديد.',
    contraindications: ['فرط الحساسية الشديد المعروف للبيمبروليزوماب', 'زراعة الأعضاء الصلبة النشطة (خطر رفض حاد مرتفع)'],
    mechanismOfAction: 'Blocks PD-1 receptor on T-cells, preventing tumor cells from evading immune detection, thereby enhancing anti-tumor T-cell activity.',
    mechanismOfActionAr: 'يحجب مستقبل PD-1 على الخلايا التائية، فيمنع خلايا الورم من التهرب من الكشف المناعي، مما يعزز نشاط الخلايا التائية المضاد للورم.',
    halfLife: '~22-26 days',
    monitoringParameters: ['وظائف الغدة الدرقية (كل دورة)', 'وظائف الكبد والكلى', 'أعراض الالتهاب الرئوي المناعي (سعال، ضيق تنفس)', 'أعراض التهاب القولون المناعي (إسهال، ألم بطني)', 'وظائف الغدة الكظرية والنخامية'],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Contraindicated',
    foodInteractions: ['غير منطبق (تسريب وريدي).'],
    adverseEffects: ['تعب عام (شائع)', 'أحداث مناعية ضائرة قد تصيب أي عضو (الأخطر)', 'طفح جلدي', 'اضطراب الغدة الدرقية (قصور أو فرط نشاط)'],
    adverseEffectsAr: ['تعب عام (شائع)', 'أحداث مناعية ضائرة قد تصيب أي عضو (الأخطر)', 'طفح جلدي', 'اضطراب الغدة الدرقية (قصور أو فرط نشاط)'],
    warnings: ['أي عرض جديد غير مبرر أثناء العلاج يجب افتراض أنه مناعي المنشأ حتى يثبت العكس', 'الأحداث المناعية الضائرة المتوسطة إلى الشديدة تُدار بجرعات عالية من الكورتيزون الجهازي وقد تستدعي إيقاف الدواء نهائياً'],
    warningsAr: ['أي عرض جديد غير مبرر أثناء العلاج يجب افتراض أنه مناعي المنشأ حتى يثبت العكس', 'الأحداث المناعية الضائرة المتوسطة إلى الشديدة تُدار بجرعات عالية من الكورتيزون الجهازي وقد تستدعي إيقاف الدواء نهائياً'],
    pearls: [
      'الأحداث المناعية الضائرة قد تظهر بعد أشهر من آخر جرعة، فالتاريخ المرضي يجب أن يشمل دائماً سؤال "هل تلقيت علاجاً مناعياً من قبل؟" حتى لو مضت شهور.',
      'على عكس الكيماوي التقليدي، الاستجابة السرطانية قد تُسبقها زيادة ظاهرية في حجم الورم (Pseudoprogression) قبل التراجع الحقيقي، مما يعقّد تقييم الاستجابة المبكرة.'
    ]
  },
  {
    id: 'ethambutol',
    genericName: 'Ethambutol',
    genericNameAr: 'إيثامبيوتول',
    brandNames: [
      'Myambutol',
      'ميامبيوتول'
    ],
    drugClass: 'Antimycobacterial (Antituberculosis)',
    drugClassAr: 'مضاد للمتفطرات (مضاد السل)',
    category: 'Rx',
    route: [
      'Oral (مرة يومياً)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'infectious_diseases',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'جزء أساسي من نظام الرباعي (RIPE) لعلاج السل النشط',
      'سمية بصرية (التهاب العصب البصري) هي أهم أثر جانبي يجب مراقبته',
      'يحتاج تعديل جرعة كبير في القصور الكلوي'
    ],
    indications: [
      {
        indication: 'Active Pulmonary Tuberculosis (combination therapy)',
        indicationAr: 'السل الرئوي النشط (ضمن علاج مشترك)',
        adultDose: '15-25 mg/kg PO once daily, typically as part of RIPE regimen for the initial 2-month intensive phase.',
        adultDoseAr: '15-25 مجم/كجم فموياً مرة يومياً، عادة ضمن نظام الرباعي RIPE لمدة شهرين في المرحلة المكثفة.',
        pediatricDose: '15-20 mg/kg/day PO once daily; use with caution in young children unable to report visual symptoms.',
        pediatricDoseAr: '15-20 مجم/كجم/يوم فموياً مرة يومياً؛ يستخدم بحذر في الأطفال الصغار غير القادرين على الإبلاغ عن أعراض بصرية.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: '15-25 مجم/كجم يومياً (لا يلزم تعديل).',
      crcl10to50: '15-25 مجم/كجم كل 24-36 ساعة حسب المستوى.',
      crclBelow10: '15-25 مجم/كجم كل 48 ساعة مع مراقبة المستوى الدوائي.',
      hemodialysis: 'جرعة بعد الجلسة؛ يحتاج مراقبة دقيقة لتراكم الدواء وسميته البصرية.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة عادة في القصور الكبدي لأن الإخراج كلوي بشكل أساسي.',
    contraindications: [
      'التهاب العصب البصري المعروف السابق',
      'عدم القدرة على تقييم حدة البصر وتمييز الألوان (مثل الأطفال الصغار جداً) إلا بحذر شديد'
    ],
    mechanismOfAction: 'Inhibits arabinosyl transferase enzymes involved in mycobacterial cell wall arabinogalactan synthesis, impairing cell wall formation.',
    mechanismOfActionAr: 'يثبط إنزيمات أرابينوسيل ترانسفيريز المشاركة في تخليق الأرابينوجالاكتان في جدار خلية المتفطرة، مما يعيق تكوين جدار الخلية.',
    halfLife: '~3-4 hours',
    monitoringParameters: [
      'حدة البصر الأساسية والدورية',
      'تمييز الألوان الأخضر/الأحمر',
      'وظائف الكلى',
      'حمض اليوريك في الدم'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام؛ يُفصل عن مضادات الحموضة المحتوية على ألومنيوم بساعتين لتجنب نقص الامتصاص.'
    ],
    adverseEffects: [
      'التهاب العصب البصري خلف المقلة (جرعة معتمدة)',
      'فرط حمض اليوريك',
      'طفح جلدي',
      'اعتلال عصبي محيطي نادر'
    ],
    adverseEffectsAr: [
      'التهاب العصب البصري خلف المقلة (جرعة معتمدة)',
      'فرط حمض اليوريك',
      'طفح جلدي',
      'اعتلال عصبي محيطي نادر'
    ],
    warnings: [
      'يوقف فوراً عند أي تغير في حدة البصر أو رؤية الألوان ويُحول المريض لطبيب عيون عاجلاً'
    ],
    warningsAr: [
      'يوقف فوراً عند أي تغير في حدة البصر أو رؤية الألوان ويُحول المريض لطبيب عيون عاجلاً'
    ],
    pearls: [
      'يجب إجراء فحص بصري أساسي (حدة البصر وتمييز الألوان) قبل البدء وشهرياً أثناء العلاج خاصة بجرعات أعلى من 15 مجم/كجم أو لمدة أطول من شهرين.',
      'السمية البصرية غالباً عكوسة إذا اكتُشفت مبكراً وأُوقف الدواء فوراً.'
    ]
  },
  {
    id: 'pyrazinamide',
    genericName: 'Pyrazinamide',
    genericNameAr: 'بيرازيناميد',
    brandNames: [
      'PZA',
      'بي زد إيه'
    ],
    drugClass: 'Antimycobacterial (Antituberculosis)',
    drugClassAr: 'مضاد للمتفطرات (مضاد السل)',
    category: 'Rx',
    route: [
      'Oral (مرة يومياً)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'infectious_diseases',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'يُعطى فقط في المرحلة المكثفة الأولى (شهرين) من علاج السل الرباعي',
      'سمية كبدية هي الخطر الرئيسي ويحتاج مراقبة إنزيمات الكبد',
      'يسبب فرط حمض اليوريك وقد يستثير نوبة نقرس'
    ],
    indications: [
      {
        indication: 'Active Pulmonary Tuberculosis (initial intensive phase)',
        indicationAr: 'السل الرئوي النشط (المرحلة المكثفة الأولى)',
        adultDose: '20-25 mg/kg PO once daily (or per weight-band dosing) for the first 2 months of RIPE therapy.',
        adultDoseAr: '20-25 مجم/كجم فموياً مرة يومياً لأول شهرين من علاج الرباعي RIPE.',
        pediatricDose: '30-40 mg/kg/day PO once daily.',
        pediatricDoseAr: '30-40 مجم/كجم/يوم فموياً مرة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية يومياً.',
      crcl10to50: 'الجرعة القياسية (لا يُطرح بشكل كبير عبر الكلى بشكله الأصلي، لكن مستقلباته تتراكم).',
      crclBelow10: 'يُعطى 3 مرات أسبوعياً بدلاً من يومياً لتقليل تراكم المستقلبات.',
      hemodialysis: 'يُعطى 3 مرات أسبوعياً بعد جلسة الغسيل.'
    },
    hepaticAdjustment: 'مضاد استطباب في أمراض الكبد الحادة غير المستقرة أو التليف الكبدي اللا معاوض؛ يحتاج حذر شديد ومراقبة متكررة في أي قصور كبدي مزمن.',
    contraindications: [
      'مرض كبدي حاد شديد',
      'نقرس حاد',
      'فرط حساسية معروف للبيرازيناميد'
    ],
    mechanismOfAction: 'Converted by mycobacterial pyrazinamidase to active pyrazinoic acid, which disrupts membrane energetics and fatty acid synthesis in semi-dormant mycobacteria within acidic phagolysosomal environments.',
    mechanismOfActionAr: 'يُحول بواسطة إنزيم بيرازيناميداز في المتفطرة لحمض بيرازينويك النشط، الذي يعطل طاقة الغشاء وتخليق الأحماض الدهنية في المتفطرات شبه الكامنة داخل بيئة حمضية.',
    halfLife: '~9-10 hours',
    monitoringParameters: [
      'إنزيمات الكبد (ALT/AST) الأساسية وكل 2-4 أسابيع',
      'حمض اليوريك في الدم',
      'أعراض النقرس'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يمكن تناوله مع الطعام لتقليل اضطراب المعدة.'
    ],
    adverseEffects: [
      'سمية كبدية (الأكثر شيوعاً والأخطر)',
      'فرط حمض اليوريك ونوبات نقرس',
      'آلام مفصلية غير نقرسية',
      'طفح جلدي وحساسية للضوء'
    ],
    adverseEffectsAr: [
      'سمية كبدية (الأكثر شيوعاً والأخطر)',
      'فرط حمض اليوريك ونوبات نقرس',
      'آلام مفصلية غير نقرسية',
      'طفح جلدي وحساسية للضوء'
    ],
    warnings: [
      'يوقف فوراً عند ارتفاع إنزيمات الكبد لأكثر من 3-5 أضعاف الحد الطبيعي مع أعراض أو 5-10 أضعاف بدون أعراض'
    ],
    warningsAr: [
      'يوقف فوراً عند ارتفاع إنزيمات الكبد لأكثر من 3-5 أضعاف الحد الطبيعي مع أعراض أو 5-10 أضعاف بدون أعراض'
    ],
    pearls: [
      'يُعطى فقط في أول شهرين من العلاج (المرحلة المكثفة) ثم يوقف في مرحلة الاستمرار بعكس الإيزونيازيد والريفامبين.',
      'فرط حمض اليوريك متوقع ولا يتطلب إيقاف الدواء إلا مع نوبة نقرس سريرية فعلية.'
    ]
  },
  {
    id: 'itraconazole',
    genericName: 'Itraconazole',
    genericNameAr: 'إيتراكونازول',
    brandNames: [
      'Sporanox',
      'سبورانوكس'
    ],
    drugClass: 'Triazole Antifungal',
    drugClassAr: 'مضاد فطريات ثلاثي الآزول',
    category: 'Rx',
    route: [
      'Oral (كبسولة/محلول)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'infectious_diseases',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'تحذير صندوق أسود: مضاد استطباب في قصور القلب الاحتقاني بسبب تأثير سلبي على القلب',
      'الامتصاص يختلف كثيراً بين الكبسولة (تحتاج حموضة/طعام) والمحلول (يُؤخذ على معدة فارغة)',
      'مثبط قوي لـ CYP3A4 مع تداخلات دوائية خطيرة عديدة'
    ],
    indications: [
      {
        indication: 'Blastomycosis, Histoplasmosis, Aspergillosis (non-life-threatening)',
        indicationAr: 'داء الفطريات الأرومية، داء المكورات الهستوبلازمية، داء الرشاشيات (غير مهدد للحياة)',
        adultDose: '200 mg PO once or twice daily (capsules with food, or oral solution on empty stomach); loading dose 200 mg TID for 3 days in severe infections.',
        adultDoseAr: '200 مجم فموياً مرة أو مرتين يومياً (الكبسولة مع الطعام، أو المحلول على معدة فارغة)؛ جرعة تحميل 200 مجم 3 مرات يومياً لـ3 أيام في العدوى الشديدة.',
        route: 'Oral'
      },
      {
        indication: 'Onychomycosis (fungal nail infection)',
        indicationAr: 'فطريات الأظافر',
        adultDose: '200 mg PO once daily for 3 months, or pulse dosing 200 mg BID for 1 week/month for 2-3 months.',
        adultDoseAr: '200 مجم فموياً مرة يومياً لمدة 3 أشهر، أو جرعات نبضية 200 مجم مرتين يومياً لأسبوع شهرياً لمدة 2-3 أشهر.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'لا يلزم تعديل الجرعة الفموية عادة لكن يُراقب لتراكم السيكلودكسترين في محلول الوريد (غير منطبق هنا لأنه فموي فقط).',
      crclBelow10: 'يُستخدم بحذر؛ يُفضل تجنبه أو مراقبة مستوى الدواء في القصور الكلوي الشديد.',
      hemodialysis: 'لا يُزال بالغسيل الدموي؛ لا تلزم جرعة إضافية.'
    },
    hepaticAdjustment: 'مضاد استطباب نسبي في أمراض الكبد النشطة؛ يحتاج مراقبة إنزيمات الكبد، ويُوقف عند ظهور أعراض سمية كبدية.',
    contraindications: [
      'قصور القلب الاحتقاني أو تاريخ له (مضاد استطباب لعلاج فطريات الأظافر تحديداً)',
      'الاستخدام المتزامن مع العديد من الأدوية المعتمدة على CYP3A4 (مثل بعض الستاتينات، الكينيدين، بعض محصرات قنوات الكالسيوم)',
      'فرط حساسية معروف للآزولات'
    ],
    blackBoxWarning: 'Do not administer for the treatment of onychomycosis in patients with evidence of ventricular dysfunction such as congestive heart failure (CHF) or a history of CHF. Itraconazole has been shown to have a negative inotropic effect.',
    blackBoxWarningAr: 'لا يُعطى لعلاج فطريات الأظافر في مرضى قصور وظيفة البطين مثل قصور القلب الاحتقاني أو تاريخ له. أثبت الإيتراكونازول تأثيراً سلبياً على انقباض عضلة القلب.',
    mechanismOfAction: 'Inhibits fungal cytochrome P450-dependent synthesis of ergosterol, a key component of the fungal cell membrane.',
    mechanismOfActionAr: 'يثبط تخليق الإرغوستيرول المعتمد على السيتوكروم P450 الفطري، وهو مكون رئيسي لغشاء الخلية الفطرية.',
    halfLife: '~21 hours (parent drug), longer with active metabolite',
    monitoringParameters: [
      'وظائف الكبد الأساسية وكل 4 أسابيع في العلاج المطول',
      'علامات وأعراض قصور القلب',
      'مستوى الدواء في العدوى الشديدة أو الفشل العلاجي',
      'التداخلات الدوائية عبر CYP3A4'
    ],
    pregnancyCategory: 'Contraindicated',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'الكبسولة تحتاج حموضة معدية وتُؤخذ مع وجبة كاملة؛ مضادات الحموضة أو مثبطات مضخة البروتون تقلل الامتصاص بشكل كبير. المحلول الفموي يُؤخذ على معدة فارغة لامتصاص أفضل.'
    ],
    adverseEffects: [
      'غثيان وألم بطني',
      'سمية كبدية',
      'وذمة وأعراض قصور قلب',
      'طفح جلدي'
    ],
    adverseEffectsAr: [
      'غثيان وألم بطني',
      'سمية كبدية',
      'وذمة وأعراض قصور قلب',
      'طفح جلدي'
    ],
    warnings: [
      'يُوقف فوراً عند ظهور علامات قصور القلب (ضيق تنفس، وذمة، تعب غير مبرر) أثناء العلاج'
    ],
    warningsAr: [
      'يُوقف فوراً عند ظهور علامات قصور القلب (ضيق تنفس، وذمة، تعب غير مبرر) أثناء العلاج'
    ],
    pearls: [
      'يجب مراجعة كل أدوية المريض بحثاً عن تداخلات CYP3A4 قبل البدء لأن القائمة طويلة وتتضمن أدوية شائعة جداً.',
      'امتصاص الكبسولة غير موثوق في نقص الحموضة المعدية (مثل استخدام مثبطات مضخة البروتون)، وهو سبب شائع لفشل العلاج.'
    ]
  },
  {
    id: 'valacyclovir',
    genericName: 'Valacyclovir',
    genericNameAr: 'فالاسيكلوفير',
    brandNames: [
      'Valtrex',
      'فالتركس'
    ],
    drugClass: 'Antiviral (Guanosine Analog Prodrug)',
    drugClassAr: 'مضاد فيروسات (بروأدوية نظير الجوانوزين)',
    category: 'Rx',
    route: [
      'Oral (حسب الاستطباب)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'infectious_diseases',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'بروأدوية الأسيكلوفير بجرعة فموية أقل وأعلى امتصاصاً (حيوية توافرية أفضل 3-5 أضعاف)',
      'يحتاج تعديل جرعة كبير في القصور الكلوي لتجنب السمية العصبية',
      'نادراً ما يسبب فرفرية نقص الصفيحات الخثارية (TTP) بجرعات عالية في مرضى نقص المناعة'
    ],
    indications: [
      {
        indication: 'Herpes Zoster (Shingles)',
        indicationAr: 'الحلأ النطاقي (الهربس النطاقي)',
        adultDose: '1 g PO three times daily for 7 days, started within 72 hours of rash onset.',
        adultDoseAr: '1 جم فموياً 3 مرات يومياً لمدة 7 أيام، يبدأ خلال 72 ساعة من ظهور الطفح.',
        route: 'Oral'
      },
      {
        indication: 'Genital Herpes (recurrent episode / suppression)',
        indicationAr: 'الهربس التناسلي (نوبة متكررة / علاج وقائي)',
        adultDose: 'Recurrent: 500 mg PO BID for 3 days. Suppression: 500-1000 mg PO once daily.',
        adultDoseAr: 'النوبة المتكررة: 500 مجم فموياً مرتين يومياً لـ3 أيام. العلاج الوقائي: 500-1000 مجم فموياً مرة يومياً.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'لعلاج الحلأ النطاقي: 1 جم كل 12-24 ساعة حسب CrCl؛ تعديلات مماثلة لكل استطباب.',
      crclBelow10: '500 مجم - 1 جم كل 24 ساعة حسب الاستطباب، مع مراقبة دقيقة للسمية العصبية.',
      hemodialysis: 'جرعة بعد الجلسة؛ يُعطى عادة كل 24 ساعة بجرعة مخفضة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي عادة.',
    contraindications: [
      'فرط حساسية معروف للفالاسيكلوفير أو الأسيكلوفير'
    ],
    mechanismOfAction: 'Rapidly converted to acyclovir, which is phosphorylated by viral thymidine kinase and incorporated into viral DNA, causing chain termination and inhibiting viral DNA polymerase.',
    mechanismOfActionAr: 'يُحول بسرعة للأسيكلوفير النشط، الذي يُفسفر بواسطة إنزيم الثيميدين كينيز الفيروسي ويُدمج في الحمض النووي الفيروسي، مسبباً إيقاف السلسلة وتثبيط بوليميريز الحمض النووي الفيروسي.',
    halfLife: '~2.5-3.3 hours (as acyclovir)',
    monitoringParameters: [
      'وظائف الكلى خاصة في كبار السن أو الجرعات العالية',
      'علامات السمية العصبية (ارتباك، تهيج) في القصور الكلوي',
      'عدد الصفائح والوظيفة الكلوية مع الجرعات العالية في نقص المناعة'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام.'
    ],
    adverseEffects: [
      'صداع',
      'غثيان',
      'سمية عصبية (ارتباك، هلاوس) خاصة في القصور الكلوي أو كبار السن',
      'فرفرية نقص الصفيحات الخثارية (نادراً، بجرعات عالية مطولة)'
    ],
    adverseEffectsAr: [
      'صداع',
      'غثيان',
      'سمية عصبية (ارتباك، هلاوس) خاصة في القصور الكلوي أو كبار السن',
      'فرفرية نقص الصفيحات الخثارية (نادراً، بجرعات عالية مطولة)'
    ],
    warnings: [
      'يجب تعديل الجرعة بدقة حسب وظائف الكلى لتجنب التراكم والسمية العصبية، خاصة في كبار السن'
    ],
    warningsAr: [
      'يجب تعديل الجرعة بدقة حسب وظائف الكلى لتجنب التراكم والسمية العصبية، خاصة في كبار السن'
    ],
    pearls: [
      'البدء المبكر (خلال 72 ساعة من ظهور الطفح) ضروري لفعالية علاج الحلأ النطاقي في تقليل الألم العصبي التالي للهربس.',
      'ضمان إماهة كافية (ترطيب) مهم لتقليل خطر الترسب الكلوي للبلورات، خاصة مع الجرعات العالية.'
    ]
  },
  {
    id: 'carboplatin',
    genericName: 'Carboplatin',
    genericNameAr: 'كاربوبلاتين',
    brandNames: [
      'Paraplatin',
      'بارابلاتين'
    ],
    drugClass: 'Platinum-Based Alkylating Antineoplastic',
    drugClassAr: 'مضاد أورام يحتوي البلاتين (مؤلكل)',
    category: 'Rx',
    route: [
      'IV Infusion (بالتسريب الوريدي)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'oncology',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'الجرعة تُحسب بمعادلة Calvert بناءً على وظائف الكلى (GFR) وليس مساحة سطح الجسم كالعادة',
      'أقل سمية كلوية وعصبية من السيسبلاتين لكن سمية نخاع العظم (خاصة الصفائح) أكثر',
      'خطر تفاعلات فرط حساسية يزيد مع تكرار دورات العلاج'
    ],
    indications: [
      {
        indication: 'Ovarian Carcinoma, Lung Cancer, Head & Neck Cancer (various protocols)',
        indicationAr: 'سرطان المبيض، سرطان الرئة، سرطان الرأس والرقبة (بروتوكولات متعددة)',
        adultDose: 'Dose calculated via Calvert formula: Total Dose (mg) = Target AUC x (GFR + 25), typically AUC 5-7, given every 3-4 weeks.',
        adultDoseAr: 'تُحسب الجرعة عبر معادلة كالفيرت: الجرعة الكلية (مجم) = AUC المستهدف × (معدل الترشيح الكبيبي + 25)، عادة AUC من 5-7، تُعطى كل 3-4 أسابيع.',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'تُحسب الجرعة مباشرة عبر معادلة Calvert باستخدام GFR الفعلي.',
      crcl10to50: 'الجرعة محسوبة ذاتياً عبر معادلة Calvert لتعكس انخفاض الإخراج الكلوي؛ لا يلزم تعديل إضافي لأن المعادلة تضبط الجرعة أصلاً.',
      crclBelow10: 'يُستخدم بحذر شديد مع مراقبة دقيقة لتثبيط نخاع العظم؛ استشارة أونكولوجي متخصص ضرورية.',
      hemodialysis: 'يحتاج بروتوكول متخصص لتوقيت الجرعة بالنسبة لجلسة الغسيل؛ استشارة صيدلي أورام إلزامية.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي لأن الإخراج كلوي بشكل أساسي.',
    contraindications: [
      'قصور كلوي شديد غير مُعالج دون تعديل جرعة عبر معادلة Calvert',
      'تثبيط نخاع عظم شديد موجود مسبقاً',
      'فرط حساسية معروف للبلاتين'
    ],
    mechanismOfAction: 'Forms platinum-DNA crosslinks (intrastrand and interstrand adducts) that inhibit DNA replication and transcription, triggering apoptosis.',
    mechanismOfActionAr: 'يكوّن روابط متصالبة بين البلاتين والحمض النووي تثبط تضاعف ونسخ الحمض النووي، مما يحفز موت الخلية المبرمج.',
    halfLife: '~22-40 hours (total platinum)',
    monitoringParameters: [
      'تعداد الدم الكامل مع الصفائح (أسبوعياً، أدنى نقطة عادة يوم 21)',
      'وظائف الكلى قبل كل دورة',
      'علامات فرط الحساسية خاصة من الدورة السابعة فصاعداً',
      'الكهارل (مغنيسيوم، بوتاسيوم)'
    ],
    lactationSafety: 'Contraindicated',
    pregnancyCategory: 'Contraindicated',
    foodInteractions: [
      'لا توجد تفاعلات غذائية معروفة مهمة؛ يُعطى تحت إشراف طبي صارم في مركز أورام.'
    ],
    adverseEffects: [
      'تثبيط نخاع العظم (خاصة نقص الصفائح الحاد)',
      'غثيان وقيء',
      'فرط حساسية تحسسي (قد يكون شديداً مع تكرار الدورات)',
      'سمية عصبية ومذاقية خفيفة'
    ],
    adverseEffectsAr: [
      'تثبيط نخاع العظم (خاصة نقص الصفائح الحاد)',
      'غثيان وقيء',
      'فرط حساسية تحسسي (قد يكون شديداً مع تكرار الدورات)',
      'سمية عصبية ومذاقية خفيفة'
    ],
    warnings: [
      'يجب توفر معدات الإنعاش عند الإعطاء بسبب خطر تفاعلات فرط الحساسية الحادة، خاصة بعد عدة دورات'
    ],
    warningsAr: [
      'يجب توفر معدات الإنعاش عند الإعطاء بسبب خطر تفاعلات فرط الحساسية الحادة، خاصة بعد عدة دورات'
    ],
    pearls: [
      'خطأ شائع وخطير هو حساب الجرعة بمساحة سطح الجسم بدلاً من معادلة Calvert المعتمدة على وظائف الكلى - يجب التحقق المزدوج دائماً.',
      'نقطة الأدنى لنقص الصفائح تحدث متأخرة نسبياً (حوالي اليوم 21) مقارنة بأدوية العلاج الكيماوي الأخرى.'
    ]
  },
  {
    id: 'fluorouracil',
    genericName: 'Fluorouracil (5-FU)',
    genericNameAr: 'فلورويوراسيل',
    brandNames: [
      'Adrucil',
      'أدروسيل'
    ],
    drugClass: 'Pyrimidine Antimetabolite Antineoplastic',
    drugClassAr: 'مضاد أيض بيريميديني مضاد للأورام',
    category: 'Rx',
    route: [
      'IV Bolus/Infusion (حقنة أو تسريب وريدي)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'oncology',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'نقص إنزيم DPD الوراثي قد يسبب سمية قاتلة؛ يُنصح بفحصه قبل أول دورة عند الإمكان',
      'السمية القلبية (تشنج الشريان التاجي) نادرة لكن خطيرة ومميزة لهذا الدواء',
      'يُستخدم غالباً مع اللوكوفورين لتعزيز فعاليته (تثبيط Thymidylate Synthase)'
    ],
    indications: [
      {
        indication: 'Colorectal Cancer, Breast Cancer, Various GI Malignancies (combination protocols)',
        indicationAr: 'سرطان القولون والمستقيم، سرطان الثدي، أورام الجهاز الهضمي (بروتوكولات مشتركة)',
        adultDose: 'Protocol-dependent, e.g., FOLFOX/FOLFIRI: bolus 400 mg/m2 then continuous infusion 2400-3600 mg/m2 over 46 hours, per specific regimen.',
        adultDoseAr: 'تعتمد على البروتوكول، مثلاً FOLFOX/FOLFIRI: جرعة دفعية 400 مجم/م2 ثم تسريب مستمر 2400-3600 مجم/م2 خلال 46 ساعة، حسب النظام المحدد.',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية حسب البروتوكول.',
      crcl10to50: 'لا يلزم تعديل كبير عادة؛ الإخراج الكلوي محدود نسبياً لأن الاستقلاب الكبدي (عبر DPD) هو الطريق الرئيسي.',
      crclBelow10: 'يُستخدم بحذر مع مراقبة دقيقة للسمية؛ استشارة أونكولوجي متخصص.',
      hemodialysis: 'يحتاج بروتوكول متخصص؛ استشارة صيدلي أورام إلزامية.'
    },
    hepaticAdjustment: 'يُخفض الجرعة في القصور الكبدي الشديد لأن الاستقلاب (عبر إنزيم DPD) كبدي بشكل أساسي؛ استشارة أونكولوجي متخصص.',
    contraindications: [
      'نقص إنزيم DPD (ثنائي هيدروبيريميدين ديهيدروجينيز) الشديد المعروف',
      'تثبيط نخاع عظم شديد موجود مسبقاً',
      'حمل',
      'سوء تغذية شديد أو عدوى نشطة شديدة'
    ],
    blackBoxWarning: 'Fatal toxicity can occur in patients with dihydropyrimidine dehydrogenase (DPD) deficiency. Withhold fluorouracil in patients with evidence of acute early-onset or unusually severe toxicity, which may indicate near-complete or total absence of DPD activity.',
    blackBoxWarningAr: 'قد تحدث سمية قاتلة في مرضى نقص إنزيم DPD. يُوقف الدواء فوراً عند ظهور سمية حادة مبكرة أو غير معتادة الشدة، لأنها قد تشير لنقص شبه كامل أو كامل لنشاط الإنزيم.',
    mechanismOfAction: 'Converted intracellularly to active metabolites that inhibit thymidylate synthase (blocking DNA synthesis) and incorporate into RNA, disrupting RNA processing and function.',
    mechanismOfActionAr: 'يُحول داخل الخلية لمستقلبات نشطة تثبط إنزيم ثيميديلات سينثيز (تمنع تخليق الحمض النووي) وتندمج في الحمض النووي الريبوزي، مما يعطل معالجته ووظيفته.',
    halfLife: '~8-20 minutes (very short, requires continuous infusion for sustained effect)',
    monitoringParameters: [
      'تعداد الدم الكامل',
      'وظائف الكبد',
      'علامات التهاب الفم والإسهال',
      'علامات ألم الصدر/تشنج الشريان التاجي',
      'متلازمة اليد والقدم (حمامي أخمصية راحية)'
    ],
    lactationSafety: 'Contraindicated',
    pregnancyCategory: 'Contraindicated',
    foodInteractions: [
      'لا توجد تفاعلات غذائية مباشرة مهمة؛ يُعطى تحت إشراف طبي صارم في مركز أورام.'
    ],
    adverseEffects: [
      'التهاب الفم والمخاطية الهضمية',
      'إسهال حاد (قد يهدد الحياة)',
      'تثبيط نخاع العظم',
      'متلازمة اليد والقدم',
      'سمية قلبية نادرة (تشنج شرياني تاجي، احتشاء)'
    ],
    adverseEffectsAr: [
      'التهاب الفم والمخاطية الهضمية',
      'إسهال حاد (قد يهدد الحياة)',
      'تثبيط نخاع العظم',
      'متلازمة اليد والقدم',
      'سمية قلبية نادرة (تشنج شرياني تاجي، احتشاء)'
    ],
    warnings: [
      'يوقف فوراً عند الإسهال الشديد أو التهاب الفم الحاد لتجنب الجفاف الشديد والسمية القاتلة'
    ],
    warningsAr: [
      'يوقف فوراً عند الإسهال الشديد أو التهاب الفم الحاد لتجنب الجفاف الشديد والسمية القاتلة'
    ],
    pearls: [
      'ألم الصدر أثناء التسريب قد يكون تشنجاً شريانياً تاجياً نادراً لكن خطيراً وليس بالضرورة قلقاً أو حموضة - يجب تقييمه جدياً.',
      'فحص نشاط إنزيم DPD قبل البدء، حيث متاح، يمكن أن يمنع سمية قاتلة في المرضى ذوي النقص الوراثي.'
    ]
  },
  {
    id: 'leucovorin',
    genericName: 'Leucovorin (Folinic Acid)',
    genericNameAr: 'لوكوفورين (حمض الفولينيك)',
    brandNames: [
      'Wellcovorin',
      'ويلكوفورين'
    ],
    drugClass: 'Folate Analog / Chemotherapy Rescue Agent',
    drugClassAr: 'نظير حمض الفوليك / عامل إنقاذ كيميائي',
    category: 'Rx',
    route: [
      'Oral / IV / IM (حسب الاستطباب)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'oncology',
      'icu_emergency',
      'pharmacy'
    ],
    keyHighlights: [
      'له دوران متناقضان: "إنقاذ" من سمية الميثوتريكسيت، و"تعزيز" لفعالية الفلورويوراسيل - الجرعة والتوقيت يختلفان تماماً',
      'يجب عدم الخلط بينه وبين حمض الفوليك العادي في سياق إنقاذ الميثوتريكسيت لأنه الشكل النشط المباشر',
      'توقيت إعطاء جرعة الإنقاذ بعد الميثوتريكسيت حرج وينقذ الحياة'
    ],
    indications: [
      {
        indication: 'Methotrexate Toxicity Rescue (High-Dose Methotrexate Therapy)',
        indicationAr: 'إنقاذ من سمية الميثوتريكسيت (علاج الميثوتريكسيت عالي الجرعة)',
        adultDose: '10-15 mg/m2 IV/PO every 6 hours, starting 24 hours after methotrexate dose, continued until methotrexate level is below toxic threshold (typically <0.05-0.1 micromol/L).',
        adultDoseAr: '10-15 مجم/م2 وريدياً أو فموياً كل 6 ساعات، تبدأ بعد 24 ساعة من جرعة الميثوتريكسيت، وتستمر حتى ينخفض مستوى الميثوتريكسيت دون العتبة السامة.',
        route: 'IV/Oral'
      },
      {
        indication: 'Biochemical Modulation with 5-Fluorouracil (Colorectal Cancer)',
        indicationAr: 'التعديل الكيميائي الحيوي مع فلورويوراسيل (سرطان القولون والمستقيم)',
        adultDose: '200-400 mg/m2 IV prior to or with fluorouracil, per specific protocol (e.g., FOLFOX, FOLFIRI).',
        adultDoseAr: '200-400 مجم/م2 وريدياً قبل أو مع فلورويوراسيل، حسب البروتوكول المحدد.',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'قد يحتاج جرعات أعلى وأطول مدة لإنقاذ الميثوتريكسيت لأن إخراج الميثوتريكسيت نفسه يتأخر.',
      crclBelow10: 'إنقاذ مطول ومكثف مطلوب مع مراقبة متكررة لمستوى الميثوتريكسيت؛ قد يحتاج غسيلاً كلوياً مساعداً لإزالة الميثوتريكسيت.',
      hemodialysis: 'يُعطى بعد الجلسة إذا كان الاستطباب إنقاذ الميثوتريكسيت؛ التوقيت يُنسق مع فريق الأورام.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي.',
    contraindications: [
      'فقر الدم الخبيث أو فقر الدم الناجم عن نقص فيتامين ب12 غير المعالج (قد يُخفي التشخيص ويسمح بتطور الأعراض العصبية)',
      'فرط حساسية معروف لللوكوفورين أو حمض الفوليك'
    ],
    mechanismOfAction: 'A reduced folate that bypasses dihydrofolate reductase inhibition by methotrexate, directly providing the active tetrahydrofolate cofactor needed for purine/pyrimidine synthesis, thereby rescuing normal cells from antifolate toxicity. With fluorouracil, it stabilizes the ternary complex with thymidylate synthase, enhancing cytotoxicity.',
    mechanismOfActionAr: 'شكل مختزل من حمض الفوليك يتجاوز تثبيط إنزيم ديهيدروفولات ريدكتاز بواسطة الميثوتريكسيت، فيوفر مباشرة العامل المساعد النشط اللازم لتخليق البيورين والبيريميدين، منقذاً الخلايا الطبيعية من سمية مضادات الفولات. مع الفلورويوراسيل، يثبت المعقد الثلاثي مع إنزيم ثيميديلات سينثيز، معززاً سميته للخلايا السرطانية.',
    halfLife: '~15 minutes (parent), ~35 minutes (active metabolite)',
    monitoringParameters: [
      'مستوى الميثوتريكسيت في الدم (عند استخدامه للإنقاذ)',
      'وظائف الكلى',
      'تعداد الدم الكامل',
      'درجة حموضة البول (يُحافظ عليها قلوية لتعزيز إخراج الميثوتريكسيت)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'لا توجد تفاعلات غذائية مهمة.'
    ],
    adverseEffects: [
      'غثيان وطفح جلدي (نادر)',
      'حمى',
      'اضطرابات هضمية خفيفة'
    ],
    adverseEffectsAr: [
      'غثيان وطفح جلدي (نادر)',
      'حمى',
      'اضطرابات هضمية خفيفة'
    ],
    warnings: [
      'يجب عدم تأخير جرعة الإنقاذ بعد الميثوتريكسيت عالي الجرعة؛ التأخير قد يسبب سمية كلوية ونخاعية لا رجعة فيها'
    ],
    warningsAr: [
      'يجب عدم تأخير جرعة الإنقاذ بعد الميثوتريكسيت عالي الجرعة؛ التأخير قد يسبب سمية كلوية ونخاعية لا رجعة فيها'
    ],
    pearls: [
      'يجب التفريق الدقيق بين بروتوكول "الإنقاذ" (بعد الميثوتريكسيت) وبروتوكول "التعزيز" (مع الفلورويوراسيل) لأن الخلط بينهما خطأ دوائي خطير.',
      'تمييه المريض وقلونة البول يُعتبران إجراءين أساسيين مصاحبين لعلاج الميثوتريكسيت عالي الجرعة، بالإضافة لللوكوفورين.'
    ]
  },
  {
    id: 'buspirone',
    genericName: 'Buspirone',
    genericNameAr: 'بسبيرون',
    brandNames: [
      'Buspar',
      'بسبار'
    ],
    drugClass: 'Azapirone Anxiolytic',
    drugClassAr: 'مضاد قلق من فئة الأزابيرون',
    category: 'Rx',
    route: [
      'Oral (مرتين إلى 3 مرات يومياً)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'internal_medicine',
      'pharmacy',
      'nursing'
    ],
    keyHighlights: [
      'لا يسبب إدمان أو تحمل أو أعراض انسحاب كالبنزوديازيبينات، وغير مصنف كمادة خاضعة للرقابة',
      'يحتاج 2-4 أسابيع لظهور الفعالية الكاملة؛ غير مناسب للتحكم السريع في نوبات القلق الحادة',
      'مساهم محتمل في متلازمة السيروتونين عند الجمع مع أدوية سيروتونينية أخرى'
    ],
    indications: [
      {
        indication: 'Generalized Anxiety Disorder (GAD)',
        indicationAr: 'اضطراب القلق المعمم',
        adultDose: 'Initial 7.5 mg PO BID or 5 mg TID; increase by 5 mg/day every 2-3 days as needed; usual range 20-30 mg/day divided, max 60 mg/day.',
        adultDoseAr: 'البداية 7.5 مجم فموياً مرتين يومياً أو 5 مجم 3 مرات يومياً؛ تُزاد بمقدار 5 مجم/يوم كل 2-3 أيام حسب الحاجة؛ النطاق المعتاد 20-30 مجم/يوم مقسمة، الحد الأقصى 60 مجم/يوم.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'يُستخدم بحذر مع جرعة بداية أقل؛ مراقبة التأثيرات الدوائية.',
      crclBelow10: 'يتجنب الاستخدام أو يُستخدم بحذر شديد مع جرعة مخفضة بشكل كبير؛ بيانات محدودة.',
      hemodialysis: 'لا يُزال بشكل كبير بالغسيل الدموي؛ لا تلزم جرعة إضافية بعد الجلسة لكن يُستخدم بحذر.'
    },
    hepaticAdjustment: 'يُستخدم بحذر شديد مع جرعات أقل وفترات أطول بين الجرعات في القصور الكبدي؛ يُتجنب في القصور الكبدي الشديد.',
    contraindications: [
      'الاستخدام المتزامن مع مثبطات MAO (خطر أزمة ارتفاع ضغط)',
      'فرط حساسية معروف للبسبيرون'
    ],
    mechanismOfAction: 'Partial agonist at presynaptic and postsynaptic serotonin 5-HT1A receptors, with weak dopamine D2 receptor antagonism; does not affect GABA receptors.',
    mechanismOfActionAr: 'ناهض جزئي لمستقبلات السيروتونين 5-HT1A قبل وبعد المشبكية، مع تأثير مضاد ضعيف لمستقبلات الدوبامين D2؛ لا يؤثر على مستقبلات GABA.',
    halfLife: '~2-3 hours',
    monitoringParameters: [
      'استجابة أعراض القلق خلال 2-4 أسابيع',
      'علامات متلازمة السيروتونين عند الجمع مع أدوية سيروتونينية',
      'وظائف الكبد والكلى الأساسية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُفضل تناوله بنفس التوقيت بالنسبة للطعام (مع أو بدون) بثبات، لأن الطعام يزيد التوافر الحيوي قليلاً. يتجنب الجريب فروت بكميات كبيرة لأنه يثبط CYP3A4.'
    ],
    adverseEffects: [
      'دوخة',
      'صداع',
      'غثيان',
      'تعب',
      'أرق خفيف'
    ],
    adverseEffectsAr: [
      'دوخة',
      'صداع',
      'غثيان',
      'تعب',
      'أرق خفيف'
    ],
    warnings: [
      'لا يوفر تأثيراً فورياً للقلق الحاد؛ يجب تثقيف المريض بضرورة الانتظار أسابيع للفعالية الكاملة'
    ],
    warningsAr: [
      'لا يوفر تأثيراً فورياً للقلق الحاد؛ يجب تثقيف المريض بضرورة الانتظار أسابيع للفعالية الكاملة'
    ],
    pearls: [
      'خيار ممتاز لمرضى القلق المعمم ذوي تاريخ إدمان مواد لأنه لا يسبب تعوداً أو إساءة استخدام.',
      'لا يُستخدم للتبديل الفوري من بنزوديازيبين دون تدرج تخفيض تدريجي، لأنه لا يمنع أعراض انسحاب البنزوديازيبين.'
    ]
  },
  {
    id: 'trazodone',
    genericName: 'Trazodone',
    genericNameAr: 'ترازودون',
    brandNames: [
      'Desyrel',
      'ديسيريل'
    ],
    drugClass: 'Serotonin Antagonist and Reuptake Inhibitor (SARI)',
    drugClassAr: 'مضاد ومثبط لاستعادة السيروتونين (SARI)',
    category: 'Rx',
    route: [
      'Oral (عادة عند النوم)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'internal_medicine',
      'pharmacy',
      'nursing'
    ],
    keyHighlights: [
      'يُستخدم غالباً بجرعة منخفضة (25-100 مجم) "خارج النشرة" لعلاج الأرق وليس الاكتئاب',
      'القساح (انتصاب مؤلم مستمر) أثر جانبي نادر لكنه طارئ طبي يهدد الوظيفة الجنسية',
      'تأثير مهدئ قوي مع خطر هبوط ضغط انتصابي خاصة في كبار السن'
    ],
    indications: [
      {
        indication: 'Major Depressive Disorder',
        indicationAr: 'اضطراب الاكتئاب الجسيم',
        adultDose: 'Initial 150 mg/day in divided doses; may increase by 50 mg/day every 3-4 days; usual range 150-400 mg/day.',
        adultDoseAr: 'البداية 150 مجم/يوم مقسمة؛ قد تُزاد بمقدار 50 مجم/يوم كل 3-4 أيام؛ النطاق المعتاد 150-400 مجم/يوم.',
        route: 'Oral'
      },
      {
        indication: 'Insomnia (off-label, low dose)',
        indicationAr: 'الأرق (استخدام خارج النشرة، جرعة منخفضة)',
        adultDose: '25-100 mg PO at bedtime.',
        adultDoseAr: '25-100 مجم فموياً عند النوم.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'يُستخدم بحذر مع جرعة بداية أقل.',
      crclBelow10: 'يُستخدم بحذر شديد مع جرعة مخفضة بشكل كبير ومراقبة دقيقة للتخدير وهبوط الضغط.',
      hemodialysis: 'لا تلزم جرعة إضافية بعد الجلسة؛ يُستخدم بحذر.'
    },
    hepaticAdjustment: 'يُستخدم بحذر مع جرعة أقل في القصور الكبدي؛ يُراقب لتراكم الدواء وزيادة التخدير.',
    contraindications: [
      'الاستخدام المتزامن مع مثبطات MAO أو خلال 14 يوماً من إيقافها',
      'فترة التعافي الحادة من احتشاء عضلة القلب',
      'فرط حساسية معروف للترازودون'
    ],
    blackBoxWarning: 'Antidepressants increase the risk of suicidal thinking and behavior in children, adolescents, and young adults with major depressive disorder and other psychiatric disorders.',
    blackBoxWarningAr: 'مضادات الاكتئاب تزيد خطر التفكير والسلوك الانتحاري لدى الأطفال والمراهقين والشباب المصابين باضطراب الاكتئاب الجسيم واضطرابات نفسية أخرى.',
    mechanismOfAction: 'Potent antagonist of postsynaptic 5-HT2A receptors combined with weak inhibition of serotonin reuptake, and antagonism at alpha-1 adrenergic and histamine H1 receptors contributing to sedation and orthostatic hypotension.',
    mechanismOfActionAr: 'مضاد قوي لمستقبلات 5-HT2A بعد المشبكية مع تثبيط ضعيف لإعادة امتصاص السيروتونين، ومضاد لمستقبلات ألفا-1 الأدرينالية والهيستامين H1 مما يساهم في التخدير وهبوط الضغط الانتصابي.',
    halfLife: '~5-9 hours',
    monitoringParameters: [
      'أعراض الاكتئاب/الأرق',
      'ضغط الدم الانتصابي خاصة في كبار السن',
      'أفكار انتحارية خاصة في بداية العلاج أو تعديل الجرعة',
      'علامات القساح (الانتصاب المؤلم المستمر)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُؤخذ بعد وجبة خفيفة أو عند النوم لتقليل الدوخة والتخدير النهاري.'
    ],
    adverseEffects: [
      'تخدير وإرهاق نهاري',
      'دوخة وهبوط ضغط انتصابي',
      'جفاف الفم',
      'القساح (نادر لكن طارئ)'
    ],
    adverseEffectsAr: [
      'تخدير وإرهاق نهاري',
      'دوخة وهبوط ضغط انتصابي',
      'جفاف الفم',
      'القساح (نادر لكن طارئ)'
    ],
    warnings: [
      'يُثقف الذكور على طلب الرعاية الطارئة فوراً عند انتصاب مستمر لأكثر من 4 ساعات (قساح) لتجنب ضرر دائم'
    ],
    warningsAr: [
      'يُثقف الذكور على طلب الرعاية الطارئة فوراً عند انتصاب مستمر لأكثر من 4 ساعات (قساح) لتجنب ضرر دائم'
    ],
    pearls: [
      'بجرعته المنخفضة المستخدمة للأرق (25-100 مجم) يكون التأثير المضاد للاكتئاب ضعيفاً جداً ولا يُعتمد عليه لعلاج الاكتئاب.',
      'بديل جيد للمرضى المعرضين لخطر إدمان الأدوية المنومة التقليدية (البنزوديازيبينات والأدوية الشبيهة بها).'
    ]
  },
  {
    id: 'mirtazapine',
    genericName: 'Mirtazapine',
    genericNameAr: 'ميرتازابين',
    brandNames: [
      'Remeron',
      'ريميرون'
    ],
    drugClass: 'Noradrenergic and Specific Serotonergic Antidepressant (NaSSA)',
    drugClassAr: 'مضاد اكتئاب نورأدريناليني وسيروتونيني نوعي (NaSSA)',
    category: 'Rx',
    route: [
      'Oral (عند النوم غالباً)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'internal_medicine',
      'pharmacy',
      'nursing'
    ],
    keyHighlights: [
      'يسبب زيادة شهية ووزن وتخديراً أكثر وضوحاً بالجرعات المنخفضة مقارنة بالجرعات الأعلى (تأثير معاكس جرعياً)',
      'خيار ممتاز للمرضى المكتئبين الذين يعانون من فقدان شهية وأرق معاً',
      'خطر قلة العدلات النادر لكن الخطير يحتاج توخي الحذر مع أعراض العدوى'
    ],
    indications: [
      {
        indication: 'Major Depressive Disorder',
        indicationAr: 'اضطراب الاكتئاب الجسيم',
        adultDose: 'Initial 15 mg PO at bedtime; may increase every 1-2 weeks; usual range 15-45 mg/day at bedtime.',
        adultDoseAr: 'البداية 15 مجم فموياً عند النوم؛ قد تُزاد كل 1-2 أسبوع؛ النطاق المعتاد 15-45 مجم/يوم عند النوم.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'يُقلل الإخراج بنسبة ~30%؛ يُستخدم بحذر مع جرعة بداية أقل.',
      crclBelow10: 'يُقلل الإخراج بشكل أكبر (~50%)؛ يُستخدم بجرعة أقل مع مراقبة دقيقة.',
      hemodialysis: 'لا تلزم جرعة إضافية بعد الجلسة؛ يُستخدم بحذر.'
    },
    hepaticAdjustment: 'يُقلل الإخراج بنسبة ~30% في القصور الكبدي؛ يُستخدم بجرعة بداية أقل مع مراقبة.',
    contraindications: [
      'الاستخدام المتزامن مع مثبطات MAO أو خلال 14 يوماً من إيقافها',
      'فرط حساسية معروف للميرتازابين'
    ],
    blackBoxWarning: 'Antidepressants increase the risk of suicidal thinking and behavior in children, adolescents, and young adults with major depressive disorder and other psychiatric disorders.',
    blackBoxWarningAr: 'مضادات الاكتئاب تزيد خطر التفكير والسلوك الانتحاري لدى الأطفال والمراهقين والشباب المصابين باضطراب الاكتئاب الجسيم واضطرابات نفسية أخرى.',
    mechanismOfAction: 'Antagonizes central presynaptic alpha-2 adrenergic autoreceptors and heteroreceptors, increasing noradrenergic and serotonergic neurotransmission; also potently blocks 5-HT2 and 5-HT3 receptors and histamine H1 receptors.',
    mechanismOfActionAr: 'يضاد مستقبلات ألفا-2 الأدرينالية الذاتية والمغايرة قبل المشبكية مركزياً، مما يزيد النقل العصبي النورأدريناليني والسيروتونيني؛ كما يحجب بقوة مستقبلات 5-HT2 و5-HT3 ومستقبلات الهيستامين H1.',
    halfLife: '~20-40 hours',
    monitoringParameters: [
      'أعراض الاكتئاب',
      'الوزن والشهية',
      'تعداد الدم الكامل عند أعراض عدوى (حمى، التهاب حلق)',
      'أفكار انتحارية خاصة في بداية العلاج'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يُؤخذ عند النوم بغض النظر عن الطعام؛ يتجنب الكحول لتعزيز التخدير.'
    ],
    adverseEffects: [
      'زيادة شهية ووزن ملحوظة',
      'تخدير (أكثر بالجرعات المنخفضة)',
      'جفاف الفم',
      'ارتفاع دهون الدم',
      'قلة عدلات نادرة'
    ],
    adverseEffectsAr: [
      'زيادة شهية ووزن ملحوظة',
      'تخدير (أكثر بالجرعات المنخفضة)',
      'جفاف الفم',
      'ارتفاع دهون الدم',
      'قلة عدلات نادرة'
    ],
    warnings: [
      'يُثقف المريض بالإبلاغ الفوري عن حمى أو التهاب حلق أو علامات عدوى بسبب خطر قلة العدلات النادر'
    ],
    warningsAr: [
      'يُثقف المريض بالإبلاغ الفوري عن حمى أو التهاب حلق أو علامات عدوى بسبب خطر قلة العدلات النادر'
    ],
    pearls: [
      'خيار ممتاز في المرضى المسنين أو من يعانون سوء تغذية واكتئاب مصاحب لفقدان الشهية والأرق، بفضل تأثيره المحفز للشهية والمهدئ.',
      'بعكس معظم مضادات الاكتئاب، التخدير وزيادة الشهية أكثر وضوحاً بالجرعات المنخفضة (15 مجم) منها بالجرعات الأعلى بسبب زيادة النشاط النورأدريناليني النسبي.'
    ]
  },
  {
    id: 'bupivacaine',
    genericName: 'Bupivacaine',
    genericNameAr: 'بوبيفاكايين',
    brandNames: [
      'Marcaine',
      'ماركايين'
    ],
    drugClass: 'Amide Local Anesthetic',
    drugClassAr: 'مخدر موضعي من فئة الأميد',
    category: 'Rx',
    route: [
      'Local Infiltration / Epidural / Spinal / Nerve Block (حسب الاستطباب)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'icu_emergency',
      'pharmacy',
      'internal_medicine'
    ],
    keyHighlights: [
      'أطول تأثيراً من الليدوكايين (4-8 ساعات) لكن أعلى سمية قلبية نسبياً إذا حُقن وريدياً بالخطأ',
      'السمية الجهازية للمخدر الموضعي (LAST) طوارئ تهدد الحياة وعلاجها المحلول الدهني الوريدي (Lipid Emulsion)',
      'الشكل المقيد بالتركيز (0.75%) مضاد استطباب في التخدير فوق الجافية الوريدي القيصري بسبب خطر السمية القلبية'
    ],
    indications: [
      {
        indication: 'Local Infiltration Anesthesia, Peripheral Nerve Block, Epidural/Spinal Anesthesia',
        indicationAr: 'التخدير الموضعي بالارتشاح، حصار الأعصاب المحيطية، التخدير فوق الجافية/النخاعي',
        adultDose: 'Varies widely by procedure/route: local infiltration up to 175 mg (2.5 mg/kg) without epinephrine, up to 225 mg with epinephrine; max single dose generally not to exceed 400 mg/day.',
        adultDoseAr: 'تختلف كثيراً حسب الإجراء والطريق: الارتشاح الموضعي حتى 175 مجم (2.5 مجم/كجم) بدون إبينفرين، وحتى 225 مجم معه؛ الحد الأقصى للجرعة اليومية عادة لا يتجاوز 400 مجم.',
        route: 'Local/Epidural/Spinal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'لا يلزم تعديل كبير للجرعة الواحدة؛ يُحذر من التكرار المتقارب أو التسريب المستمر المطول.',
      crclBelow10: 'يُستخدم بحذر مع تقليل الجرعة الكلية وتجنب التسريب المستمر المطول لتجنب التراكم.',
      hemodialysis: 'لا يُزال بشكل كبير بالغسيل؛ يُستخدم بحذر.'
    },
    hepaticAdjustment: 'يُستخدم بحذر مع جرعات أقل في القصور الكبدي الشديد لأن الاستقلاب كبدي بشكل أساسي (عبر CYP3A4/CYP1A2).',
    contraindications: [
      'التخدير الوريدي الإقليمي (حصار بير) بالتركيز 0.75%',
      'فرط حساسية معروف للمخدرات الموضعية من فئة الأميد',
      'بعض بروتوكولات التخدير القيصري فوق الجافية بالتركيز 0.75% (خطر سمية قلبية)'
    ],
    mechanismOfAction: 'Reversibly blocks voltage-gated sodium channels in neuronal membranes, preventing depolarization and propagation of nerve impulses.',
    mechanismOfActionAr: 'يحجب بشكل عكسي قنوات الصوديوم المعتمدة على الفولت في أغشية الخلايا العصبية، مما يمنع زوال الاستقطاب وانتقال النبضات العصبية.',
    halfLife: '~2.7 hours (adults)',
    monitoringParameters: [
      'علامات السمية الجهازية للمخدر الموضعي (تنميل حول الفم، طنين، تشنجات، اضطراب نظم قلبي)',
      'ضغط الدم ومعدل ضربات القلب أثناء وبعد الحقن',
      'مستوى الحصار الحسي/الحركي في التخدير الإقليمي'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: [
      'غير منطبق (دواء بالحقن الموضعي).'
    ],
    adverseEffects: [
      'تنميل حول الفم ودوخة (علامات مبكرة للسمية)',
      'اضطراب نظم قلبي وانخفاض انقباض عضلة القلب (سمية شديدة)',
      'تشنجات (سمية عصبية مركزية شديدة)',
      'هبوط ضغط من الحصار الودي في التخدير فوق الجافية/النخاعي'
    ],
    adverseEffectsAr: [
      'تنميل حول الفم ودوخة (علامات مبكرة للسمية)',
      'اضطراب نظم قلبي وانخفاض انقباض عضلة القلب (سمية شديدة)',
      'تشنجات (سمية عصبية مركزية شديدة)',
      'هبوط ضغط من الحصار الودي في التخدير فوق الجافية/النخاعي'
    ],
    warnings: [
      'يجب توفر محلول دهني وريدي (Intralipid) جاهزاً في أي مكان يُستخدم فيه بوبيفاكايين بكميات كبيرة لعلاج السمية القلبية الحادة'
    ],
    warningsAr: [
      'يجب توفر محلول دهني وريدي (Intralipid) جاهزاً في أي مكان يُستخدم فيه بوبيفاكايين بكميات كبيرة لعلاج السمية القلبية الحادة'
    ],
    pearls: [
      'الحقن الوريدي العرضي غير المقصود هو السبب الأشيع للسمية الجهازية الخطيرة؛ السحب الراجع (aspiration) قبل الحقن إجراء سلامة أساسي.',
      'علاج السمية القلبية الشديدة الناتجة عن حقن عرضي وريدي يعتمد على المحلول الدهني الوريدي (Lipid Emulsion Therapy) كعلاج نوعي منقذ للحياة.'
    ]
  },
  {
    id: 'betamethasone',
    genericName: 'Betamethasone',
    genericNameAr: 'بيتاميثازون',
    brandNames: [
      'Celestone',
      'سيليستون'
    ],
    drugClass: 'Long-Acting Corticosteroid',
    drugClassAr: 'كورتيزون طويل المفعول',
    category: 'Rx',
    route: [
      'IM / Topical (حسب الاستطباب)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'internal_medicine',
      'pharmacy',
      'icu_emergency'
    ],
    keyHighlights: [
      'الاستطباب الأهم: تسريع نضج الرئة الجنينية قبل الولادة المبكرة المتوقعة (24-34 أسبوعاً)',
      'التوقيت الأمثل للولادة هو بعد 24 ساعة إلى 7 أيام من الجرعة الكاملة لتحقيق أقصى فائدة',
      'له شكل موضعي قوي جداً (كلوبيتاسول من نفس الفئة) يُستخدم في الأمراض الجلدية الالتهابية الشديدة'
    ],
    indications: [
      {
        indication: 'Fetal Lung Maturation (Antenatal Corticosteroid, Preterm Labor Risk)',
        indicationAr: 'تسريع نضج الرئة الجنينية (كورتيزون قبل الولادة، خطر الولادة المبكرة)',
        adultDose: '12 mg IM, two doses 24 hours apart (betamethasone acetate/phosphate suspension), given to the mother between 24-34 weeks gestation when preterm delivery is anticipated within 7 days.',
        adultDoseAr: '12 مجم عضلياً، جرعتان بفارق 24 ساعة، تُعطى للأم بين الأسبوعين 24-34 من الحمل عند توقع ولادة مبكرة خلال 7 أيام.',
        route: 'IM'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'لا يلزم تعديل الجرعة عادة.',
      crclBelow10: 'لا يلزم تعديل الجرعة عادة؛ يُراقب لاحتباس السوائل والبوتاسيوم.',
      hemodialysis: 'لا تلزم جرعة إضافية بعد الجلسة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل كبير في القصور الكبدي؛ يُراقب تأثيرات الكورتيزون الجهازية.',
    contraindications: [
      'عدوى فطرية جهازية نشطة',
      'فرط حساسية معروف للبيتاميثازون أو مكونات التركيبة'
    ],
    mechanismOfAction: 'Binds intracellular glucocorticoid receptors, modulating gene transcription to reduce inflammatory mediators; in the fetus, accelerates surfactant production by type II pneumocytes and structural lung maturation.',
    mechanismOfActionAr: 'يرتبط بمستقبلات الكورتيزون داخل الخلية، معدلاً نسخ الجينات لتقليل الوسائط الالتهابية؛ وفي الجنين، يسرّع إنتاج الفاعل بالسطح من خلايا الرئة النوع الثاني ونضج البنية الرئوية.',
    halfLife: '~5.6 hours (plasma); biologic effect 36-72 hours',
    monitoringParameters: [
      'سكر الدم للأم (قد يرتفع مؤقتاً)',
      'علامات العدوى (تثبيط مناعي مؤقت)',
      'معدل ضربات القلب الجنيني (قد يتأثر مؤقتاً)',
      'علامات الولادة المبكرة الفعلية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'غير منطبق بشكل كبير (يُعطى عضلياً)؛ يُراقب سكر الدم إذا كانت الأم سكرية.'
    ],
    adverseEffects: [
      'ارتفاع سكر الدم المؤقت لدى الأم (خاصة السكريات الحوامل)',
      'تثبيط مناعي مؤقت',
      'احتباس سوائل خفيف',
      'تحسن نادر مؤقت في معدل ضربات قلب الجنين'
    ],
    adverseEffectsAr: [
      'ارتفاع سكر الدم المؤقت لدى الأم (خاصة السكريات الحوامل)',
      'تثبيط مناعي مؤقت',
      'احتباس سوائل خفيف',
      'تحسن نادر مؤقت في معدل ضربات قلب الجنين'
    ],
    warnings: [
      'مراقبة سكر الدم عن قرب في الأمهات السكريات لأن الكورتيزون يرفع مقاومة الإنسولين مؤقتاً'
    ],
    warningsAr: [
      'مراقبة سكر الدم عن قرب في الأمهات السكريات لأن الكورتيزون يرفع مقاومة الإنسولين مؤقتاً'
    ],
    pearls: [
      'أقصى فائدة لتقليل متلازمة الضائقة التنفسية عند الخديج تحدث إذا وُلد الجنين بعد 24 ساعة إلى 7 أيام من إكمال الجرعتين.',
      'جرعة إضافية واحدة (بوستر) قد تُعطى إذا تكرر خطر الولادة المبكرة بعد 7-14 يوماً من الدورة الأولى وقبل 34 أسبوعاً، حسب البروتوكول المحلي.'
    ]
  },
  {
    id: 'caffeine_citrate',
    genericName: 'Caffeine Citrate',
    genericNameAr: 'سترات الكافيين',
    brandNames: [
      'Cafcit',
      'كافسيت'
    ],
    drugClass: 'Methylxanthine (Respiratory Stimulant)',
    drugClassAr: 'ميثيل زانثين (محفز تنفسي)',
    category: 'Rx',
    route: [
      'IV / Oral (للخدج)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'pediatrics',
      'icu_emergency',
      'pharmacy'
    ],
    keyHighlights: [
      'العلاج القياسي الأول لتوقف التنفس عند الخدج (Apnea of Prematurity)',
      'يُقلل بشكل كبير من معدل خلل التنسج القصبي الرئوي والحاجة للتهوية الميكانيكية',
      'هامش أمان جيد نسبياً مقارنة بالثيوفيلين مع مراقبة أقل تكراراً للمستوى الدوائي'
    ],
    indications: [
      {
        indication: 'Apnea of Prematurity',
        indicationAr: 'توقف التنفس عند الخدج',
        adultDose: 'Not applicable (neonatal indication only).',
        adultDoseAr: 'غير منطبق (استطباب خاص بحديثي الولادة فقط).',
        pediatricDose: 'Loading dose: 20-25 mg/kg (as caffeine citrate) IV/PO once. Maintenance: 5-10 mg/kg/day IV/PO once daily, starting 24 hours after loading dose.',
        pediatricDoseAr: 'جرعة التحميل: 20-25 مجم/كجم وريدياً أو فموياً مرة واحدة. جرعة الصيانة: 5-10 مجم/كجم/يوم وريدياً أو فموياً مرة يومياً، تبدأ بعد 24 ساعة من جرعة التحميل.',
        route: 'IV/Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'غير منطبق بشكل مباشر (استطباب خاص بالخدج)؛ الاستقلاب كبدي بشكل أساسي لدى الرضع.',
      crcl10to50: 'يُستخدم بحذر مع مراقبة المستوى الدوائي في القصور الكلوي الشديد لدى الرضيع.',
      crclBelow10: 'يُستخدم بحذر شديد مع مراقبة دقيقة للمستوى الدوائي والتراكم.',
      hemodialysis: 'نادراً ما يُطبق في سياق حديثي الولادة؛ استشارة متخصص حديثي ولادة إلزامية.'
    },
    hepaticAdjustment: 'الاستقلاب الكبدي لدى الخدج غير ناضج، مما يطيل عمر النصف بشكل طبيعي (حتى 100 ساعة)؛ يُراقب المستوى الدوائي عند الاشتباه بالتراكم أو السمية.',
    contraindications: [
      'فرط حساسية معروف للكافيين أو الزانثينات',
      'اضطراب نظم قلبي كبير غير مُتحكم به'
    ],
    mechanismOfAction: 'Antagonizes adenosine receptors in the central nervous system, stimulating the respiratory center and increasing diaphragmatic contractility and minute ventilation.',
    mechanismOfActionAr: 'يضاد مستقبلات الأدينوزين في الجهاز العصبي المركزي، محفزاً مركز التنفس وزائداً انقباضية الحجاب الحاجز والتهوية الدقيقة.',
    halfLife: '~37-230 hours in neonates (highly variable, much longer than in adults due to immature hepatic metabolism)',
    monitoringParameters: [
      'نوبات توقف التنفس (تكرارها وشدتها)',
      'معدل ضربات القلب (تسرع القلب)',
      'علامات التهيج وعدم الاستقرار',
      'مستوى الكافيين في الدم عند الاشتباه بالسمية أو فشل العلاج'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Safe',
    foodInteractions: [
      'غير منطبق بشكل كبير في سياق التغذية الوريدية/الفموية لحديثي الولادة.'
    ],
    adverseEffects: [
      'تسرع القلب',
      'تهيج وأرق',
      'ارتجاع معدي مريئي',
      'نادراً تشنجات مع مستويات سامة جداً'
    ],
    adverseEffectsAr: [
      'تسرع القلب',
      'تهيج وأرق',
      'ارتجاع معدي مريئي',
      'نادراً تشنجات مع مستويات سامة جداً'
    ],
    warnings: [
      'يُراقب معدل ضربات القلب بانتظام أثناء العلاج؛ التسرع القلبي المفرط قد يستدعي إعادة تقييم الجرعة'
    ],
    warningsAr: [
      'يُراقب معدل ضربات القلب بانتظام أثناء العلاج؛ التسرع القلبي المفرط قد يستدعي إعادة تقييم الجرعة'
    ],
    pearls: [
      'يُفضل الكافيين سترات على الثيوفيلين كعلاج أول لتوقف التنفس عند الخدج بسبب هامش الأمان الأوسع وجرعة مرة يومياً الأسهل.',
      'أظهرت دراسة CAP الكبرى أن العلاج المبكر بالكافيين يرتبط بتحسن النتائج العصبية النمائية طويلة المدى عند الخدج.'
    ]
  },
  {
    id: 'mupirocin',
    genericName: 'Mupirocin',
    genericNameAr: 'ميوبيروسين',
    brandNames: [
      'Bactroban',
      'باكتروبان'
    ],
    drugClass: 'Topical Antibiotic',
    drugClassAr: 'مضاد حيوي موضعي',
    category: 'Rx',
    route: [
      'Topical / Intranasal (موضعي/داخل الأنف)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'internal_medicine',
      'pharmacy',
      'nursing'
    ],
    keyHighlights: [
      'الخيار القياسي لاستئصال الحمل الأنفي لبكتيريا المكورات العنقودية الذهبية المقاومة للميثيسيلين (MRSA)',
      'فعال موضعياً ضد القوباء والعدوى الجلدية السطحية البكتيرية الخفيفة',
      'آلية عمل فريدة (تثبيط إنزيم Isoleucyl-tRNA Synthetase) تجعل مقاومته التصالبية مع مضادات حيوية أخرى نادرة'
    ],
    indications: [
      {
        indication: 'Impetigo and Superficial Skin Infections',
        indicationAr: 'القوباء والعدوى الجلدية السطحية',
        adultDose: 'Apply a small amount to the affected area 3 times daily for 5-10 days.',
        adultDoseAr: 'تُطبق كمية صغيرة على المنطقة المصابة 3 مرات يومياً لمدة 5-10 أيام.',
        route: 'Topical'
      },
      {
        indication: 'Nasal MRSA Decolonization',
        indicationAr: 'استئصال الحمل الأنفي لبكتيريا المكورات العنقودية المقاومة (MRSA)',
        adultDose: 'Apply approximately half of the ointment from a single-use tube into each nostril twice daily for 5 days (intranasal formulation).',
        adultDoseAr: 'يُطبق حوالي نصف المرهم من الأنبوبة أحادية الاستخدام في كل فتحة أنف مرتين يومياً لمدة 5 أيام (التركيبة الأنفية).',
        route: 'Intranasal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'لا يلزم تعديل (امتصاص جهازي ضئيل جداً).',
      crcl10to50: 'لا يلزم تعديل.',
      crclBelow10: 'لا يلزم تعديل.',
      hemodialysis: 'لا تلزم جرعة إضافية.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي (استخدام موضعي بامتصاص جهازي ضئيل).',
    contraindications: [
      'فرط حساسية معروف للميوبيروسين أو مكونات التركيبة (بولي إيثيلين جلايكول في بعض الأشكال، خاصة مع ضعف وظائف الكلى)'
    ],
    mechanismOfAction: 'Reversibly and specifically binds bacterial isoleucyl-tRNA synthetase, inhibiting bacterial protein and RNA synthesis.',
    mechanismOfActionAr: 'يرتبط بشكل عكسي ونوعي بإنزيم إيزوليوسيل تي آر إن إيه سينثيتيز البكتيري، مثبطاً تخليق البروتين والحمض النووي الريبوزي البكتيري.',
    halfLife: 'Minimal systemic absorption; not clinically relevant',
    monitoringParameters: [
      'استجابة الآفة الجلدية أو نجاح استئصال الحمل الأنفي',
      'علامات تهيج موضعي أو حساسية'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'غير منطبق (دواء موضعي).'
    ],
    adverseEffects: [
      'حرقان أو لسعة موضعية خفيفة',
      'جفاف أو تهيج الجلد',
      'صداع (مع الشكل الأنفي، نادر)'
    ],
    adverseEffectsAr: [
      'حرقان أو لسعة موضعية خفيفة',
      'جفاف أو تهيج الجلد',
      'صداع (مع الشكل الأنفي، نادر)'
    ],
    warnings: [
      'يتجنب التركيبة المحتوية على بولي إيثيلين جلايكول على مساحات جلدية كبيرة أو جروح مفتوحة في مرضى القصور الكلوي بسبب خطر امتصاص جهازي للمادة الحاملة'
    ],
    warningsAr: [
      'يتجنب التركيبة المحتوية على بولي إيثيلين جلايكول على مساحات جلدية كبيرة أو جروح مفتوحة في مرضى القصور الكلوي بسبب خطر امتصاص جهازي للمادة الحاملة'
    ],
    pearls: [
      'لا يُستخدم للعدوى الجلدية العميقة أو الجهازية؛ فعاليته محصورة في العدوى السطحية الموضعية.',
      'بروتوكولات استئصال الحمل قبل الجراحة لتقليل عدوى الموقع الجراحي بـMRSA تعتمد عليه بشكل أساسي.'
    ]
  },
  {
    id: 'methimazole',
    genericName: 'Methimazole',
    genericNameAr: 'ميثيمازول',
    brandNames: [
      'Tapazole',
      'تاباازول'
    ],
    drugClass: 'Thioamide Antithyroid Agent',
    drugClassAr: 'مضاد للغدة الدرقية من فئة الثيوأميد',
    category: 'Rx',
    route: [
      'Oral (مرة إلى 3 مرات يومياً)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'internal_medicine',
      'pharmacy',
      'nursing'
    ],
    keyHighlights: [
      'الخط الأول لعلاج فرط نشاط الغدة الدرقية (مرض جريفز) عدا الثلث الأول من الحمل حيث يُفضل بروبيل ثيوراسيل',
      'ندرة المحببات (Agranulocytosis) أثر جانبي نادر لكنه طارئ يحتاج إيقافاً فورياً',
      'تشوهات جنينية (aplasia cutis, تشوهات معوية) موثقة مع الاستخدام في الثلث الأول من الحمل'
    ],
    indications: [
      {
        indication: 'Hyperthyroidism (Graves Disease, Toxic Nodular Goiter)',
        indicationAr: 'فرط نشاط الغدة الدرقية (مرض جريفز، الدراق العقدي السام)',
        adultDose: 'Initial 15-30 mg/day PO (divided or once daily) depending on severity; maintenance typically 5-15 mg/day once euthyroid.',
        adultDoseAr: 'البداية 15-30 مجم/يوم فموياً (مقسمة أو مرة يومياً) حسب الشدة؛ الصيانة عادة 5-15 مجم/يوم بعد الوصول لحالة الدرقية الطبيعية.',
        route: 'Oral'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'لا يلزم تعديل كبير عادة.',
      crclBelow10: 'يُستخدم بحذر مع مراقبة دقيقة لوظائف الغدة الدرقية والأعراض الجانبية.',
      hemodialysis: 'لا تلزم جرعة إضافية بعد الجلسة.'
    },
    hepaticAdjustment: 'يُستخدم بحذر مع مراقبة دقيقة لإنزيمات الكبد؛ يُوقف عند ظهور سمية كبدية.',
    contraindications: [
      'الثلث الأول من الحمل (يُفضل بروبيل ثيوراسيل)',
      'تاريخ سابق من ندرة المحببات مع الميثيمازول',
      'فرط حساسية معروف للثيوأميدات'
    ],
    blackBoxWarning: 'Severe liver injury, including acute liver failure (some fatal), has been reported in patients treated with methimazole.',
    blackBoxWarningAr: 'تم تسجيل إصابات كبدية شديدة، بما في ذلك فشل كبدي حاد (بعضها قاتل)، لدى مرضى يُعالجون بالميثيمازول.',
    mechanismOfAction: 'Inhibits thyroid peroxidase, blocking the oxidation and organification of iodide and coupling of iodotyrosines, thereby decreasing thyroid hormone synthesis.',
    mechanismOfActionAr: 'يثبط إنزيم بيروكسيداز الغدة الدرقية، مانعاً أكسدة وعضونة اليوديد واقتران اليودوتيروسينات، مما يقلل تخليق هرمون الغدة الدرقية.',
    halfLife: '~4-6 hours (but intrathyroidal effect lasts much longer, allowing once-daily dosing)',
    monitoringParameters: [
      'وظائف الغدة الدرقية (TSH, Free T4) كل 4-6 أسابيع حتى الاستقرار',
      'تعداد الدم الكامل عند أعراض عدوى (حمى، التهاب حلق)',
      'إنزيمات الكبد الأساسية والدورية',
      'علامات اليرقان'
    ],
    pregnancyCategory: 'D',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يمكن تناوله مع الطعام لتقليل اضطراب المعدة.'
    ],
    adverseEffects: [
      'طفح جلدي وحكة',
      'ألم مفصلي',
      'ندرة المحببات (نادرة لكن خطيرة)',
      'سمية كبدية (نادرة لكن قد تكون شديدة)'
    ],
    adverseEffectsAr: [
      'طفح جلدي وحكة',
      'ألم مفصلي',
      'ندرة المحببات (نادرة لكن خطيرة)',
      'سمية كبدية (نادرة لكن قد تكون شديدة)'
    ],
    warnings: [
      'يُثقف المريض بالإبلاغ الفوري عن حمى أو التهاب حلق أو يرقان أو بول داكن لأنها قد تشير لندرة محببات أو سمية كبدية طارئة'
    ],
    warningsAr: [
      'يُثقف المريض بالإبلاغ الفوري عن حمى أو التهاب حلق أو يرقان أو بول داكن لأنها قد تشير لندرة محببات أو سمية كبدية طارئة'
    ],
    pearls: [
      'يُفضل عدم استخدامه في الثلث الأول من الحمل بسبب خطر تشوهات جنينية موصوفة (aplasia cutis، تشوهات الحاجز الأنفي والمريء)؛ يُبدل لبروبيل ثيوراسيل في هذه الفترة ثم يُعاد للميثيمازول في الثلث الثاني والثالث.',
      'تحسن الأعراض السريرية (نبض، رجفة) قد يسبق تطبيع فحوصات الغدة الدرقية بأسابيع.'
    ]
  },
  {
    id: 'idarucizumab',
    genericName: 'Idarucizumab',
    genericNameAr: 'إيداروسيزوماب',
    brandNames: [
      'Praxbind',
      'براكسباند'
    ],
    drugClass: 'Monoclonal Antibody Fragment (Dabigatran Reversal Agent)',
    drugClassAr: 'جزء جسم مضاد وحيد النسيلة (ترياق نوعي للدابيجاتران)',
    category: 'Rx',
    route: [
      'IV Infusion/Injection (وريدي)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'icu_emergency',
      'cardiology',
      'pharmacy'
    ],
    keyHighlights: [
      'الترياق النوعي الوحيد المتاح للدابيجاتران، مع ارتباط أعلى بـ350 ضعفاً من ارتباط الدابيجاتران بالثرومبين',
      'يعكس تأثير الدابيجاتران المضاد للتخثر خلال دقائق في معظم الحالات',
      'يُستخدم في النزيف المهدد للحياة أو الحاجة لجراحة طارئة لدى مرضى الدابيجاتران'
    ],
    indications: [
      {
        indication: 'Reversal of Dabigatran Anticoagulant Effect (Life-Threatening Bleeding or Emergency Surgery)',
        indicationAr: 'عكس تأثير الدابيجاتران المضاد للتخثر (نزيف مهدد للحياة أو جراحة طارئة)',
        adultDose: '5 g IV, given as two separate 2.5 g/50 mL doses no more than 15 minutes apart (or as a single infusion where available).',
        adultDoseAr: '5 جم وريدياً، تُعطى كجرعتين منفصلتين بمقدار 2.5 جم/50 مل بفاصل لا يزيد عن 15 دقيقة (أو كتسريب واحد حيث متاح).',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية 5 جم (لا يلزم تعديل).',
      crcl10to50: 'الجرعة القياسية 5 جم (لا يلزم تعديل الجرعة حسب وظائف الكلى).',
      crclBelow10: 'الجرعة القياسية 5 جم؛ يُراقب لاحتمال ارتفاع متكرر لتأثير الدابيجاتران المتبقي (rebound) نظراً لتراكمه الكلوي الأساسي.',
      hemodialysis: 'الجرعة القياسية 5 جم؛ يُفكر في الغسيل الكلوي كإجراء مساعد لإزالة الدابيجاتران المتبقي في حالات محددة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي.',
    contraindications: [
      'لا توجد موانع استخدام مطلقة معروفة في سياق الطوارئ المهددة للحياة؛ يُستخدم بحذر عام مع فرط حساسية معروف سابق للإيداروسيزوماب'
    ],
    mechanismOfAction: 'A humanized monoclonal antibody fragment (Fab) that binds dabigatran with much higher affinity than dabigatran binds thrombin, neutralizing its anticoagulant activity specifically and immediately without affecting other coagulation factors.',
    mechanismOfActionAr: 'جزء جسم مضاد وحيد النسيلة مؤنسن (Fab) يرتبط بالدابيجاتران بقوة أعلى بكثير من ارتباط الدابيجاتران بالثرومبين، معادلاً نشاطه المضاد للتخثر بشكل نوعي وفوري دون التأثير على عوامل تخثر أخرى.',
    halfLife: '~45 minutes (initial), though effect on dabigatran neutralization is immediate and durable',
    monitoringParameters: [
      'علامات توقف النزيف السريرية',
      'فحوصات التخثر (aPTT، زمن الثرومبين المخفف) قبل وبعد الإعطاء',
      'علامات عودة تأثير الدابيجاتران (rebound) خاصة في القصور الكلوي خلال 24 ساعة التالية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'غير منطبق (دواء بالحقن الوريدي في سياق طوارئ).'
    ],
    adverseEffects: [
      'صداع',
      'حالات فرط حساسية نادرة',
      'خطر نظري لحدوث جلطات مع عودة حالة فرط التخثر الأساسية بعد عكس تأثير الدابيجاتران'
    ],
    adverseEffectsAr: [
      'صداع',
      'حالات فرط حساسية نادرة',
      'خطر نظري لحدوث جلطات مع عودة حالة فرط التخثر الأساسية بعد عكس تأثير الدابيجاتران'
    ],
    warnings: [
      'يجب استئناف العلاج المضاد للتخثر المناسب بأسرع وقت ممكن سريرياً بعد السيطرة على النزيف أو إتمام الجراحة لتجنب الجلطات من حالة فرط التخثر الأساسية غير المعالجة'
    ],
    warningsAr: [
      'يجب استئناف العلاج المضاد للتخثر المناسب بأسرع وقت ممكن سريرياً بعد السيطرة على النزيف أو إتمام الجراحة لتجنب الجلطات من حالة فرط التخثر الأساسية غير المعالجة'
    ],
    pearls: [
      'يجب توفره في كل مركز يعالج مرضى على الدابيجاتران لأنه الترياق النوعي الوحيد مقابل الترياقات غير النوعية (مثل مركزات عوامل التخثر) المستخدمة لمضادات التخثر الفموية المباشرة الأخرى.',
      'زمن الثرومبين المخفف (dTT) أو زمن إيكارين هما الفحصان الأدق لتقييم المستوى الفعلي للدابيجاتران قبل وبعد عكس التأثير.'
    ]
  },
  {
    id: 'deferoxamine',
    genericName: 'Deferoxamine',
    genericNameAr: 'ديفيروكسامين',
    brandNames: [
      'Desferal',
      'ديسفيرال'
    ],
    drugClass: 'Iron Chelating Agent',
    drugClassAr: 'عامل مخلب للحديد',
    category: 'Rx',
    route: [
      'IV / IM (حسب الحالة)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'icu_emergency',
      'pediatrics',
      'pharmacy'
    ],
    keyHighlights: [
      'الترياق النوعي لتسمم الحديد الحاد ولإدارة فرط الحديد المزمن (مثل مرضى تلاسيميا متعددي نقل الدم)',
      'التسريب السريع جداً قد يسبب متلازمة شبيهة بالصدمة التأقية (احمرار، هبوط ضغط، شرى)',
      'يسبب تسمماً سمعياً وبصرياً مع الاستخدام طويل المدى أو الجرعات العالية المزمنة'
    ],
    indications: [
      {
        indication: 'Acute Iron Poisoning',
        indicationAr: 'التسمم الحاد بالحديد',
        adultDose: 'IV infusion starting at 5 mg/kg/hour (adults) or 15 mg/kg/hour in severe cases, not to exceed 6 g/day total; rate titrated to clinical response and tolerability.',
        adultDoseAr: 'تسريب وريدي يبدأ بـ5 مجم/كجم/ساعة (للبالغين) أو 15 مجم/كجم/ساعة في الحالات الشديدة، بحد أقصى 6 جم/يوم إجمالاً؛ تُعدل السرعة حسب الاستجابة السريرية والتحمل.',
        pediatricDose: 'Similar weight-based dosing as adults, titrated carefully; consult poison control for pediatric iron ingestion protocols.',
        pediatricDoseAr: 'جرعة مماثلة حسب الوزن كالبالغين، تُعدل بعناية؛ تُستشار مراكز السموم لبروتوكولات تسمم الحديد عند الأطفال.',
        route: 'IV'
      },
      {
        indication: 'Chronic Iron Overload (Transfusion-Dependent Thalassemia)',
        indicationAr: 'فرط الحديد المزمن (التلاسيميا المعتمدة على نقل الدم)',
        adultDose: 'Subcutaneous or IV infusion of 20-40 mg/kg/day over 8-24 hours, typically 5-7 nights per week.',
        adultDoseAr: 'تسريب تحت الجلد أو وريدي بمقدار 20-40 مجم/كجم/يوم على مدى 8-24 ساعة، عادة 5-7 ليالٍ أسبوعياً.',
        route: 'IV/Subcutaneous'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'يُستخدم بحذر مع مراقبة دقيقة؛ قد تتراكم مركبات الحديد-ديفيروكسامين.',
      crclBelow10: 'يُستخدم بحذر شديد؛ قد يحتاج الغسيل الكلوي كإجراء مساعد لإزالة المركب المخلب في القصور الكلوي الشديد.',
      hemodialysis: 'يُزال المركب جزئياً بالغسيل؛ يُنسق التوقيت مع فريق الكلى والسموم.'
    },
    hepaticAdjustment: 'لا يلزم تعديل كبير في القصور الكبدي؛ يُستخدم بحذر عام.',
    contraindications: [
      'قصور كلوي شديد (أنوريا) غير المدعوم بغسيل كلوي في سياق فرط الحديد المزمن',
      'فرط حساسية معروف للديفيروكسامين'
    ],
    mechanismOfAction: 'Chelates free (non-transferrin-bound) iron, forming water-soluble ferrioxamine complex that is excreted renally and in bile, removing iron from tissues and preventing iron-catalyzed free radical formation.',
    mechanismOfActionAr: 'يخلب الحديد الحر (غير المرتبط بالترانسفيرين)، مكوناً مركب فيريوكسامين قابلاً للذوبان في الماء يُطرح كلوياً وصفراوياً، مزيلاً الحديد من الأنسجة ومانعاً تكوّن الجذور الحرة المحفزة بالحديد.',
    halfLife: '~6 hours (parent drug)',
    monitoringParameters: [
      'مستوى الحديد والفريتين في الدم',
      'ضغط الدم أثناء التسريب (خطر هبوط ضغط مع السرعة العالية)',
      'فحص السمع والبصر الدوري مع الاستخدام طويل المدى',
      'وظائف الكلى'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'غير منطبق بشكل مباشر (دواء بالحقن).'
    ],
    adverseEffects: [
      'هبوط ضغط مع التسريب السريع',
      'احمرار وشرى',
      'سمية سمعية وبصرية (مع الاستخدام المزمن)',
      'تفاعلات موضعية في مكان الحقن'
    ],
    adverseEffectsAr: [
      'هبوط ضغط مع التسريب السريع',
      'احمرار وشرى',
      'سمية سمعية وبصرية (مع الاستخدام المزمن)',
      'تفاعلات موضعية في مكان الحقن'
    ],
    warnings: [
      'يُحدد معدل التسريب بعناية ولا يتجاوز 15 مجم/كجم/ساعة في الحالات الشديدة إلا تحت مراقبة دقيقة لتجنب هبوط الضغط الشديد'
    ],
    warningsAr: [
      'يُحدد معدل التسريب بعناية ولا يتجاوز 15 مجم/كجم/ساعة في الحالات الشديدة إلا تحت مراقبة دقيقة لتجنب هبوط الضغط الشديد'
    ],
    pearls: [
      'لون البول الوردي-الأحمر (مثل نبيذ الروزيه) أثناء العلاج علامة طبيعية متوقعة تعكس إخراج معقد الفيريوكسامين وليست علامة تحذيرية.',
      'في تسمم الحديد الحاد، شدة الأعراض السريرية ومستوى الحديد المصلي (وليس فقط صورة الأشعة) يوجهان قرار بدء العلاج بالديفيروكسامين.'
    ]
  },
  {
    id: 'fomepizole',
    genericName: 'Fomepizole',
    genericNameAr: 'فوميبيزول',
    brandNames: [
      'Antizol',
      'أنتيزول'
    ],
    drugClass: 'Alcohol Dehydrogenase Inhibitor (Antidote)',
    drugClassAr: 'مثبط إنزيم كحول ديهيدروجينيز (ترياق)',
    category: 'Rx',
    route: [
      'IV Infusion (وريدي)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'icu_emergency',
      'pharmacy'
    ],
    keyHighlights: [
      'الترياق المفضل لتسمم الميثانول والإثيلين جلايكول (أفضل من الإيثانول من حيث سهولة الجرعة والسلامة)',
      'يجب البدء به مبكراً بناءً على الشك السريري وفجوة الأسموزية دون انتظار نتيجة مستوى السموم المؤكدة',
      'الغسيل الكلوي غالباً مطلوب بالتزامن في التسمم الشديد لإزالة المستقلبات السامة المتكونة فعلياً'
    ],
    indications: [
      {
        indication: 'Methanol or Ethylene Glycol Poisoning',
        indicationAr: 'تسمم الميثانول أو الإثيلين جلايكول',
        adultDose: 'Loading dose 15 mg/kg IV, then 10 mg/kg IV every 12 hours for 4 doses, then 15 mg/kg IV every 12 hours until methanol/ethylene glycol level <20 mg/dL and patient asymptomatic with normal pH.',
        adultDoseAr: 'جرعة تحميل 15 مجم/كجم وريدياً، ثم 10 مجم/كجم وريدياً كل 12 ساعة لـ4 جرعات، ثم 15 مجم/كجم وريدياً كل 12 ساعة حتى ينخفض المستوى دون 20 مجم/دل ويصبح المريض بلا أعراض مع حموضة دم طبيعية.',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'الجرعة القياسية مع مراقبة دقيقة؛ قد يحتاج تعديل توقيت الجرعة حول جلسات الغسيل إن وجدت.',
      crclBelow10: 'يُعطى بالتزامن مع الغسيل الكلوي في معظم الحالات الشديدة؛ الجرعة تُعدل حسب بروتوكول الغسيل.',
      hemodialysis: 'يُزال الفوميبيزول نفسه بالغسيل الكلوي، لذا يُعطى بجرعة إضافية كل 4 ساعات أثناء الغسيل أو مباشرة بعده حسب البروتوكول.'
    },
    hepaticAdjustment: 'لا يلزم تعديل كبير في القصور الكبدي؛ يُستقلب جزئياً عبر الكبد.',
    contraindications: [
      'فرط حساسية معروف للفوميبيزول أو البيرازولات الأخرى'
    ],
    mechanismOfAction: 'Competitively inhibits alcohol dehydrogenase, the enzyme that converts methanol to formaldehyde/formic acid and ethylene glycol to glycolaldehyde and toxic organic acids, preventing formation of these toxic metabolites.',
    mechanismOfActionAr: 'يثبط تنافسياً إنزيم كحول ديهيدروجينيز، الإنزيم الذي يحول الميثانول لفورمالدهيد/حمض الفورميك والإثيلين جلايكول لجلايكولالدهيد وأحماض عضوية سامة، مانعاً تكوّن هذه المستقلبات السامة.',
    halfLife: '~1-20 hours (dose-dependent, saturable metabolism)',
    monitoringParameters: [
      'مستوى الميثانول أو الإثيلين جلايكول في الدم',
      'فجوة الأسموزية وفجوة الأنيونات',
      'غازات الدم الشرياني ودرجة الحموضة',
      'وظائف الكلى (خاصة في تسمم الإثيلين جلايكول)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'غير منطبق (دواء بالحقن في سياق طوارئ).'
    ],
    adverseEffects: [
      'صداع',
      'غثيان',
      'دوخة',
      'تفاعل موضعي في مكان الحقن'
    ],
    adverseEffectsAr: [
      'صداع',
      'غثيان',
      'دوخة',
      'تفاعل موضعي في مكان الحقن'
    ],
    warnings: [
      'يجب البدء بالعلاج فوراً عند الاشتباه السريري القوي (فجوة أسموزية مرتفعة مع حموضة استقلابية وتاريخ تعرض) دون انتظار تأكيد مستوى السموم المرسل للمختبر المرجعي'
    ],
    warningsAr: [
      'يجب البدء بالعلاج فوراً عند الاشتباه السريري القوي (فجوة أسموزية مرتفعة مع حموضة استقلابية وتاريخ تعرض) دون انتظار تأكيد مستوى السموم المرسل للمختبر المرجعي'
    ],
    pearls: [
      'يُفضل على الإيثانول الوريدي كترياق أول لأنه أسهل في الجرعة، لا يسبب تسمماً أو تخديراً إضافياً، ولا يحتاج مراقبة مستوى دوري متكرر بنفس الدقة.',
      'في حال عدم توفر فحص مستوى السموم بسرعة، فجوة الأسموزية المرتفعة مع فجوة الأنيونات وحموضة الدم الاستقلابية تكفي لاتخاذ قرار البدء بالعلاج.'
    ]
  },
  {
    id: 'glucagon',
    genericName: 'Glucagon',
    genericNameAr: 'جلوكاجون',
    brandNames: [
      'GlucaGen',
      'جلوكاجين'
    ],
    drugClass: 'Pancreatic Hormone (Hyperglycemic Agent / Antidote)',
    drugClassAr: 'هرمون بنكرياسي (رافع لسكر الدم / ترياق)',
    category: 'Rx',
    route: [
      'IM / IV / SC (حسب الاستطباب)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'icu_emergency',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'العلاج الإسعافي الأول لهبوط السكر الشديد عندما يتعذر الوصول الوريدي أو ابتلاع الجلوكوز',
      'له دور ثانٍ مهم كترياق لتسمم حاصرات بيتا وحاصرات قنوات الكالسيوم (تأثير إيجابي على التقلص غير معتمد على مستقبلات بيتا)',
      'غير فعال في حالات استنزاف مخازن الجليكوجين الكبدي (مثل سوء التغذية الشديد أو إدمان الكحول المزمن)'
    ],
    indications: [
      {
        indication: 'Severe Hypoglycemia (unable to take oral glucose)',
        indicationAr: 'هبوط السكر الشديد (عدم القدرة على تناول الجلوكوز فموياً)',
        adultDose: '1 mg IM/SC/IV once; may repeat in 15 minutes if no response.',
        adultDoseAr: '1 مجم عضلياً أو تحت الجلد أو وريدياً مرة واحدة؛ قد تُكرر بعد 15 دقيقة عند عدم الاستجابة.',
        pediatricDose: '0.5 mg IM/SC/IV if <25 kg (or <6-8 years), 1 mg if >=25 kg.',
        pediatricDoseAr: '0.5 مجم عضلياً/تحت الجلد/وريدياً إذا كان الوزن أقل من 25 كجم، و1 مجم إذا كان 25 كجم أو أكثر.',
        route: 'IM/SC/IV'
      },
      {
        indication: 'Beta-Blocker or Calcium Channel Blocker Overdose (Antidote)',
        indicationAr: 'تسمم حاصرات بيتا أو حاصرات قنوات الكالسيوم (ترياق)',
        adultDose: 'Bolus 3-10 mg IV over 3-5 minutes, followed by continuous infusion of 2-10 mg/hour titrated to hemodynamic response.',
        adultDoseAr: 'جرعة دفعية 3-10 مجم وريدياً خلال 3-5 دقائق، تليها تسريب مستمر 2-10 مجم/ساعة تُعدل حسب الاستجابة الديناميكية الدموية.',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'لا يلزم تعديل الجرعة.',
      crclBelow10: 'لا يلزم تعديل الجرعة.',
      hemodialysis: 'لا تلزم جرعة إضافية بعد الجلسة.'
    },
    hepaticAdjustment: 'لا يلزم تعديل الجرعة في القصور الكبدي؛ لكن الفعالية قد تقل في استنزاف مخازن الجليكوجين الكبدي الشديد (مثل التليف الكبدي المتقدم).',
    contraindications: [
      'ورم القواتم المعروف (قد يستثير إفراز كاتيكولامينات مفرط)',
      'ورم إنسولينوما (قد يسبب هبوط سكر ارتدادي)',
      'فرط حساسية معروف للجلوكاجون'
    ],
    mechanismOfAction: 'Activates hepatic glucagon receptors, stimulating glycogenolysis and gluconeogenesis to raise blood glucose. In beta-blocker/CCB toxicity, activates adenylate cyclase independently of beta-receptors, increasing intracellular cAMP and restoring cardiac contractility.',
    mechanismOfActionAr: 'ينشط مستقبلات الجلوكاجون الكبدية، محفزاً تحلل الجليكوجين وتكوين الجلوكوز الجديد لرفع سكر الدم. في تسمم حاصرات بيتا/الكالسيوم، ينشط إنزيم أدينيلات سيكلاز بشكل مستقل عن مستقبلات بيتا، رافعاً cAMP داخل الخلية ومعيداً انقباضية عضلة القلب.',
    halfLife: '~8-18 minutes',
    monitoringParameters: [
      'مستوى سكر الدم (كل 15 دقيقة بعد جرعة هبوط السكر)',
      'مستوى الوعي والاستجابة السريرية',
      'معدل ضربات القلب وضغط الدم (في سياق ترياق تسمم حاصرات بيتا/الكالسيوم)',
      'الغثيان والقيء (أثر جانبي شائع)'
    ],
    pregnancyCategory: 'Compatible',
    lactationSafety: 'Safe',
    foodInteractions: [
      'بعد استعادة الوعي من هبوط السكر، يُعطى كربوهيدرات فموية لتجديد مخازن الجليكوجين ومنع تكرار الهبوط.'
    ],
    adverseEffects: [
      'غثيان وقيء (شائع خاصة بالجرعات العالية)',
      'تسرع قلب عابر',
      'فرط سكر الدم الارتدادي'
    ],
    adverseEffectsAr: [
      'غثيان وقيء (شائع خاصة بالجرعات العالية)',
      'تسرع قلب عابر',
      'فرط سكر الدم الارتدادي'
    ],
    warnings: [
      'غير فعال في المرضى ذوي مخازن الجليكوجين الكبدي المستنزفة (سوء تغذية شديد، صيام مطول، إدمان كحول مزمن)؛ يجب إعطاء جلوكوز وريدي مباشرة في هذه الحالات'
    ],
    warningsAr: [
      'غير فعال في المرضى ذوي مخازن الجليكوجين الكبدي المستنزفة (سوء تغذية شديد، صيام مطول، إدمان كحول مزمن)؛ يجب إعطاء جلوكوز وريدي مباشرة في هذه الحالات'
    ],
    pearls: [
      'في تسمم حاصرات بيتا الشديد، جرعات الجلوكاجون المطلوبة للترياق أعلى بكثير من جرعة هبوط السكر الاعتيادية ويجب توقع غثيان وقيء شديدين يتطلبان مضاداً للقيء.',
      'أقلام ومحاقن الجلوكاجون الجاهزة للاستخدام المنزلي ضرورية لمرضى السكري النوع الأول المعرضين لهبوط سكر شديد، ويجب تدريب أفراد الأسرة على استخدامها.'
    ]
  },
  {
    id: 'nitroprusside',
    genericName: 'Sodium Nitroprusside',
    genericNameAr: 'نتروبروسيد الصوديوم',
    brandNames: [
      'Nitropress',
      'نيتروبريس'
    ],
    drugClass: 'Direct Arterial/Venous Vasodilator',
    drugClassAr: 'موسع وعائي مباشر شرياني ووريدي',
    category: 'Rx',
    route: [
      'IV Continuous Infusion (تسريب وريدي مستمر)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'icu_emergency',
      'cardiology',
      'pharmacy'
    ],
    keyHighlights: [
      'أسرع وأقوى خافض ضغط وريدي متاح، بفعل يبدأ خلال ثوانٍ ويختفي خلال دقائق من إيقافه',
      'يحتاج تخفيفاً وحماية من الضوء (كيس بني) لأنه يتحلل ضوئياً',
      'سمية السيانيد والثيوسيانات خطر حقيقي مع التسريب المطول أو الجرعات العالية أو القصور الكلوي/الكبدي'
    ],
    indications: [
      {
        indication: 'Hypertensive Emergency',
        indicationAr: 'الطوارئ الناتجة عن ارتفاع ضغط الدم الحاد',
        adultDose: 'Initial 0.3-0.5 mcg/kg/min IV infusion, titrated upward every few minutes to desired blood pressure effect; usual range 0.5-10 mcg/kg/min, max 10 mcg/kg/min for no more than 10 minutes.',
        adultDoseAr: 'البداية 0.3-0.5 ميكروجرام/كجم/دقيقة تسريباً وريدياً، تُزاد كل بضع دقائق حتى الوصول للضغط المستهدف؛ النطاق المعتاد 0.5-10 ميكروجرام/كجم/دقيقة، الحد الأقصى 10 ميكروجرام/كجم/دقيقة لمدة لا تتجاوز 10 دقائق.',
        route: 'IV'
      },
      {
        indication: 'Acute Decompensated Heart Failure (Afterload Reduction)',
        indicationAr: 'قصور القلب الحاد اللا معاوض (تقليل الحمل اللاحق)',
        adultDose: '0.1-5 mcg/kg/min IV infusion titrated to hemodynamic response.',
        adultDoseAr: '0.1-5 ميكروجرام/كجم/دقيقة تسريباً وريدياً تُعدل حسب الاستجابة الديناميكية الدموية.',
        route: 'IV'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية مع مراقبة الثيوسيانات في التسريب المطول.',
      crcl10to50: 'يُستخدم بحذر مع مراقبة متكررة لمستوى الثيوسيانات؛ خطر تراكم أعلى.',
      crclBelow10: 'يُتجنب أو يُستخدم بأقل جرعة ممكنة لأقصر مدة ممكنة مع مراقبة دقيقة جداً لمستوى الثيوسيانات لخطر التراكم الشديد.',
      hemodialysis: 'يُزال الثيوسيانات جزئياً بالغسيل؛ يُستخدم بحذر شديد مع مراقبة مكثفة.'
    },
    hepaticAdjustment: 'القصور الكبدي يحد من تحويل السيانيد إلى ثيوسيانات (عبر إنزيم الكبد رودانيز)، مما يزيد خطر تراكم السيانيد السام؛ يُستخدم بحذر شديد مع جرعات أقل ومراقبة دقيقة.',
    contraindications: [
      'ارتفاع ضغط تعويضي (مثل تضيق الأبهر) حيث يكون خطيراً تقليل المقاومة الوعائية',
      'سمية سيانيد معروفة أو مشتبهة',
      'بعض حالات اعتلال الدماغ الكبدي (يُفاقم بتراكم الثيوسيانات)'
    ],
    blackBoxWarning: 'Sodium nitroprusside is capable of lowering blood pressure in all patients; its use requires continuous blood pressure monitoring. Cyanide toxicity can occur, particularly with prolonged infusion, high doses, or renal/hepatic impairment.',
    blackBoxWarningAr: 'نتروبروسيد الصوديوم قادر على خفض ضغط الدم لدى جميع المرضى؛ يتطلب استخدامه مراقبة مستمرة لضغط الدم. قد تحدث سمية السيانيد خاصة مع التسريب المطول أو الجرعات العالية أو القصور الكلوي/الكبدي.',
    mechanismOfAction: 'Releases nitric oxide, which activates guanylate cyclase in vascular smooth muscle, increasing cGMP and causing both arterial and venous vasodilation; metabolized to cyanide, which is then converted to thiocyanate by hepatic rhodanese.',
    mechanismOfActionAr: 'يُطلق أكسيد النيتريك الذي ينشط إنزيم جوانيلات سيكلاز في العضلات الملساء الوعائية، رافعاً cGMP ومسبباً توسعاً شريانياً ووريدياً؛ يُستقلب إلى سيانيد يُحول لاحقاً إلى ثيوسيانات بواسطة إنزيم رودانيز الكبدي.',
    halfLife: '~2 minutes (extremely short, requires continuous infusion with invasive BP monitoring)',
    monitoringParameters: [
      'ضغط الدم المستمر (قسطرة شريانية مفضلة)',
      'علامات سمية السيانيد (حماض استقلابي، تسرع قلب، تشوش ذهني)',
      'مستوى الثيوسيانات في التسريب المطول (>24-48 ساعة) أو القصور الكلوي',
      'غازات الدم الشرياني'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'غير منطبق (تسريب وريدي مستمر في وحدة العناية المركزة).'
    ],
    adverseEffects: [
      'هبوط ضغط مفرط',
      'صداع وغثيان',
      'سمية سيانيد (حماض استقلابي شديد، تشوش)',
      'سمية ثيوسيانات (مع التسريب المطول)'
    ],
    adverseEffectsAr: [
      'هبوط ضغط مفرط',
      'صداع وغثيان',
      'سمية سيانيد (حماض استقلابي شديد، تشوش)',
      'سمية ثيوسيانات (مع التسريب المطول)'
    ],
    warnings: [
      'يُراقب ضغط الدم بشكل مستمر وغزير (يُفضل قسطرة شريانية) طوال فترة التسريب؛ يُحمى المحلول من الضوء ويُستبدل كل 24 ساعة'
    ],
    warningsAr: [
      'يُراقب ضغط الدم بشكل مستمر وغزير (يُفضل قسطرة شريانية) طوال فترة التسريب؛ يُحمى المحلول من الضوء ويُستبدل كل 24 ساعة'
    ],
    pearls: [
      'عند الاشتباه بسمية السيانيد (حماض استقلابي غير مبرر مع تسرع قلب أثناء التسريب)، يُوقف الدواء فوراً ويُعالج بهيدروكسوكوبالامين أو نيتريت الصوديوم/ثيوسلفات الصوديوم حسب التوفر.',
      'يُفضل تجنب الاستخدام لأكثر من 24-48 ساعة بدون مراقبة مستوى الثيوسيانات لتقليل خطر التراكم السام.'
    ]
  },
  {
    id: 'epoetin_alfa',
    genericName: 'Epoetin Alfa',
    genericNameAr: 'إيبوتين ألفا',
    brandNames: [
      'Epogen',
      'Procrit',
      'إيبوجين'
    ],
    drugClass: 'Erythropoiesis-Stimulating Agent (Recombinant Erythropoietin)',
    drugClassAr: 'عامل محفز لتكوين كريات الدم الحمراء (إريثروبويتين مأشوب)',
    category: 'Rx',
    route: [
      'IV / SC (حسب الاستطباب)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'internal_medicine',
      'oncology',
      'pharmacy'
    ],
    keyHighlights: [
      'تحذير صندوق أسود: يزيد خطر الوفاة والجلطات القلبية الوعائية والأورام عند استهداف مستويات هيموغلوبين طبيعية',
      'يحتاج توفر مخازن حديد كافية قبل وأثناء العلاج وإلا فشلت الاستجابة',
      'يُستخدم بحذر شديد في مرضى الأورام النشطين بسبب خطر تسريع نمو الورم المحتمل'
    ],
    indications: [
      {
        indication: 'Anemia of Chronic Kidney Disease',
        indicationAr: 'فقر الدم المصاحب لمرض الكلى المزمن',
        adultDose: 'Initial 50-100 units/kg IV/SC 3 times weekly, titrated to maintain hemoglobin 10-11 g/dL; avoid targeting >11 g/dL.',
        adultDoseAr: 'البداية 50-100 وحدة/كجم وريدياً أو تحت الجلد 3 مرات أسبوعياً، تُعدل للحفاظ على هيموغلوبين 10-11 جم/دل؛ يُتجنب استهداف أكثر من 11 جم/دل.',
        route: 'IV/SC'
      },
      {
        indication: 'Chemotherapy-Induced Anemia (select non-curative settings)',
        indicationAr: 'فقر الدم الناتج عن العلاج الكيميائي (في حالات مختارة غير شافية)',
        adultDose: '150 units/kg SC 3 times weekly, or 40,000 units SC once weekly.',
        adultDoseAr: '150 وحدة/كجم تحت الجلد 3 مرات أسبوعياً، أو 40,000 وحدة تحت الجلد مرة أسبوعياً.',
        route: 'SC'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الاستطباب الأساسي غالباً مرتبط بالقصور الكلوي نفسه؛ الجرعة تُعدل حسب الاستجابة وليس حسب CrCl مباشرة.',
      crcl10to50: 'الجرعة تُعدل حسب مستوى الهيموغلوبين والاستجابة وليس حسب وظائف الكلى مباشرة؛ هذا هو الاستطباب الأساسي الأكثر شيوعاً.',
      crclBelow10: 'الجرعة تُعدل حسب مستوى الهيموغلوبين والاستجابة؛ يُراقب عن قرب في مرضى الغسيل الكلوي.',
      hemodialysis: 'يُعطى عادة بعد جلسة الغسيل الدموي؛ الجرعة تُعدل حسب مستوى الهيموغلوبين المستهدف.'
    },
    hepaticAdjustment: 'لا يلزم تعديل كبير في القصور الكبدي.',
    contraindications: [
      'ارتفاع ضغط دم غير مُتحكم به',
      'فرط حساسية معروف لمنتجات الألبومين البشري أو خلايا الثدييات (حسب التركيبة)',
      'نقص خلايا حمراء نقي ناتج عن أجسام مضادة للإريثروبويتين'
    ],
    blackBoxWarning: 'Erythropoiesis-stimulating agents increased the risk of death, myocardial infarction, stroke, venous thromboembolism, and tumor progression/recurrence when dosed to target a hemoglobin level of greater than 11 g/dL.',
    blackBoxWarningAr: 'عوامل تحفيز تكوين كريات الدم الحمراء زادت خطر الوفاة واحتشاء عضلة القلب والسكتة الدماغية والجلطات الوريدية وتطور/عودة الأورام عند استهداف مستوى هيموغلوبين أعلى من 11 جم/دل.',
    mechanismOfAction: 'Stimulates erythropoiesis by binding erythropoietin receptors on erythroid progenitor cells in the bone marrow, promoting their proliferation and differentiation into mature red blood cells.',
    mechanismOfActionAr: 'يحفز تكوين كريات الدم الحمراء عبر الارتباط بمستقبلات الإريثروبويتين على الخلايا السلفية الحمراء في نخاع العظم، معززاً تكاثرها وتمايزها لكريات دم حمراء ناضجة.',
    halfLife: '~4-13 hours (IV), longer with subcutaneous administration',
    monitoringParameters: [
      'الهيموغلوبين كل 2-4 أسابيع حتى الاستقرار',
      'ضغط الدم',
      'مخازن الحديد (فريتين، تشبع الترانسفيرين)',
      'علامات الجلطات أو الأحداث القلبية الوعائية'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Limited Data',
    foodInteractions: [
      'لا توجد تفاعلات غذائية مهمة؛ يجب ضمان مخازن حديد كافية (قد تحتاج مكملات حديد) لنجاح الاستجابة.'
    ],
    adverseEffects: [
      'ارتفاع ضغط الدم',
      'صداع',
      'آلام مفصلية',
      'خطر جلطات وريدية وشريانية',
      'تشنجات نادرة مع ارتفاع ضغط شديد'
    ],
    adverseEffectsAr: [
      'ارتفاع ضغط الدم',
      'صداع',
      'آلام مفصلية',
      'خطر جلطات وريدية وشريانية',
      'تشنجات نادرة مع ارتفاع ضغط شديد'
    ],
    warnings: [
      'يُستخدم أقل جرعة فعالة ممكنة لتقليل الحاجة لنقل الدم مع تجنب استهداف هيموغلوبين أعلى من 11 جم/دل للتقليل من خطر الجلطات والوفاة'
    ],
    warningsAr: [
      'يُستخدم أقل جرعة فعالة ممكنة لتقليل الحاجة لنقل الدم مع تجنب استهداف هيموغلوبين أعلى من 11 جم/دل للتقليل من خطر الجلطات والوفاة'
    ],
    pearls: [
      'فشل الاستجابة الأشيع سببه نقص الحديد الوظيفي أو المطلق؛ يجب التحقق من مخازن الحديد وتصحيحها قبل زيادة جرعة الإريثروبويتين.',
      'في مرضى الأورام، يُستخدم فقط لفقر الدم الناتج عن العلاج الكيميائي في السياقات غير الشافية وبأقل جرعة ممكنة لتجنب القلق من تسريع نمو الورم.'
    ]
  },
  {
    id: 'clonidine',
    genericName: 'Clonidine',
    genericNameAr: 'كلونيدين',
    brandNames: [
      'Catapres',
      'كاتابريس'
    ],
    drugClass: 'Central Alpha-2 Adrenergic Agonist',
    drugClassAr: 'ناهض مركزي لمستقبلات ألفا-2 الأدرينالية',
    category: 'Rx',
    route: [
      'Oral / Transdermal Patch (فموي/لصقة جلدية)'
    ],
    isFeaturedToday: false,
    dateFeatured: '2027-01-01',
    targetSpecialties: [
      'cardiology',
      'internal_medicine',
      'pharmacy'
    ],
    keyHighlights: [
      'الإيقاف المفاجئ (خاصة بالجرعات العالية) قد يسبب ارتفاع ضغط ارتدادي شديد (rebound hypertension) خطير',
      'يُستخدم أيضاً خارج النشرة لأعراض انسحاب الأفيونيات والنيكوتين ولبعض اضطرابات فرط الحركة عند الأطفال',
      'اللصقة الجلدية توفر مستويات دوائية أكثر ثباتاً وتحسن الالتزام بالعلاج'
    ],
    indications: [
      {
        indication: 'Hypertension',
        indicationAr: 'ارتفاع ضغط الدم',
        adultDose: 'Oral: initial 0.1 mg PO BID, increase by 0.1 mg/day weekly as needed, usual maintenance 0.2-0.6 mg/day divided; Transdermal: 0.1-0.3 mg/24hr patch applied once weekly.',
        adultDoseAr: 'فموي: البداية 0.1 مجم فموياً مرتين يومياً، تُزاد بمقدار 0.1 مجم/يوم أسبوعياً حسب الحاجة، الصيانة المعتادة 0.2-0.6 مجم/يوم مقسمة؛ اللصقة الجلدية: 0.1-0.3 مجم/24 ساعة تُطبق مرة أسبوعياً.',
        route: 'Oral/Transdermal'
      }
    ],
    renalAdjustment: {
      crclAbove50: 'الجرعة القياسية.',
      crcl10to50: 'يُستخدم بحذر مع جرعة بداية أقل؛ الإخراج جزئياً كلوي.',
      crclBelow10: 'يُقلل الجرعة بشكل كبير مع مراقبة دقيقة لتراكم الدواء.',
      hemodialysis: 'يُزال جزئياً بالغسيل؛ لا تلزم جرعة إضافية إلزامية لكن يُراقب ضغط الدم عن قرب.'
    },
    hepaticAdjustment: 'لا يلزم تعديل كبير في القصور الكبدي.',
    contraindications: [
      'فرط حساسية معروف للكلونيدين'
    ],
    mechanismOfAction: 'Stimulates central alpha-2 adrenergic receptors in the brainstem, reducing sympathetic outflow and resulting in decreased peripheral vascular resistance, heart rate, and blood pressure.',
    mechanismOfActionAr: 'ينشط مستقبلات ألفا-2 الأدرينالية المركزية في جذع الدماغ، مقللاً التدفق الودي الخارج، مما ينتج عنه انخفاض المقاومة الوعائية المحيطية ومعدل ضربات القلب وضغط الدم.',
    halfLife: '~12-16 hours',
    monitoringParameters: [
      'ضغط الدم ومعدل ضربات القلب',
      'علامات ارتفاع الضغط الارتدادي عند الإيقاف',
      'مستوى الوعي والتخدير (أثر جانبي شائع)',
      'الالتزام بالعلاج (مهم جداً بسبب خطر الارتداد)'
    ],
    pregnancyCategory: 'Use with Caution',
    lactationSafety: 'Use with Caution',
    foodInteractions: [
      'يمكن تناوله مع أو بدون طعام؛ يتجنب الكحول لتعزيز التخدير وهبوط الضغط.'
    ],
    adverseEffects: [
      'جفاف الفم',
      'تخدير ونعاس',
      'إمساك',
      'هبوط ضغط انتصابي',
      'بطء ضربات القلب'
    ],
    adverseEffectsAr: [
      'جفاف الفم',
      'تخدير ونعاس',
      'إمساك',
      'هبوط ضغط انتصابي',
      'بطء ضربات القلب'
    ],
    warnings: [
      'لا يُوقف الدواء فجأة أبداً، خاصة بالجرعات العالية؛ يجب التخفيض التدريجي على مدى أسبوع أو أكثر لتجنب ارتفاع ضغط ارتدادي حاد قد يهدد الحياة'
    ],
    warningsAr: [
      'لا يُوقف الدواء فجأة أبداً، خاصة بالجرعات العالية؛ يجب التخفيض التدريجي على مدى أسبوع أو أكثر لتجنب ارتفاع ضغط ارتدادي حاد قد يهدد الحياة'
    ],
    pearls: [
      'اللصقة الجلدية خيار جيد للمرضى ذوي ضعف الالتزام بالجرعات الفموية المتكررة، لكن يجب تثقيفهم بعدم إزالتها فجأة لنفس خطر الارتداد.',
      'يُستخدم أحياناً كجزء من اختبار تشخيصي لورم القواتم (clonidine suppression test) لتمييز فرط الكاتيكولامين الحقيقي عن الأسباب الأخرى لارتفاع الضغط.'
    ]
  },
];

export const INITIAL_INTERACTIONS: DrugInteraction[] = [
  {
    id: 'paxlovid-statins',
    drug1Id: 'paxlovid',
    drug1Name: 'Paxlovid (Nirmatrelvir/Ritonavir)',
    drug2Id: 'atorvastatin',
    drug2Name: 'Atorvastatin / Simvastatin (Statins)',
    severity: 'critical',
    title: 'Severe CYP3A4 Inhibition leading to Rhabdomyolysis',
    titleAr: 'تثبيط كبدي شديد لـ CYP3A4 يؤدي لانحلال العضلات المخططة الحاد والفشل الكلوي',
    mechanism: 'Ritonavir is a potent CYP3A4 inhibitor, causing dramatic spikes (up to 400-800%) in serum levels of CYP3A4-metabolized statins.',
    mechanismAr: 'ريتونافير مثبط فائق القوة لإنزيم CYP3A4، مما يرفع تركيز الستاتين في الدم بنسبة هائلة تتجاوز 400% إلى 800%.',
    clinicalEffect: 'Severe myopathy, muscle breakdown (Rhabdomyolysis), acute renal failure, and marked transaminitis.',
    clinicalEffectAr: 'اعتلال عضلي شديد، انحلال العضلات المخططة الحاد، وفشل كلوي حاد.',
    management: 'Simvastatin/Lovastatin are strictly contraindicated. Atorvastatin/Rosuvastatin must be temporarily withheld during the 5-day course and for 3-5 days after completion.',
    managementAr: 'سيمفاستاتين مضاد استطباب قطعي. أتورفاستاتين أو روزوفاستاتين يجب إيقافهما تماماً خلال فترة العلاج بباكسلوفيد (5 أيام) ولمدة 3-5 أيام بعدها ثم استئنافهما بأمان.',
    evidenceLevel: 'Established'
  },
  {
    id: 'clopidogrel-omeprazole',
    drug1Id: 'clopidogrel',
    drug1Name: 'Clopidogrel (Plavix)',
    drug2Id: 'omeprazole',
    drug2Name: 'Omeprazole / Esomeprazole (PPIs)',
    severity: 'major',
    title: 'CYP2C19 Inhibition Decreasing Clopidogrel Bioactivation & Stent Thrombosis Risk',
    titleAr: 'تثبيط تنشيط الكلوبيدوجريل عبر CYP2C19 وزيادة خطر الجلطات وانسداد الدعامات',
    mechanism: 'Omeprazole inhibits CYP2C19, preventing the metabolic conversion of clopidogrel prodrug into its active antiplatelet metabolite.',
    mechanismAr: 'يثبط أوميبرازول إنزيم CYP2C19 الكبدي، مما يمنع تحول كلوبيدوجريل غير النشط إلى مركبه الفعال المضاد للصفائح.',
    clinicalEffect: 'Loss of antiplatelet efficacy, major adverse cardiovascular events (MACE), stent thrombosis.',
    clinicalEffectAr: 'فقدان الفاعلية المضادة للصفائح وارتفاع خطورة انسداد الدعامات القلبية والنوبات القلبية المتكررة.',
    management: 'Switch Omeprazole to Pantoprazole (minimal CYP2C19 inhibition) or Famotidine (H2 blocker) for gastroprotection.',
    managementAr: 'استبدال أوميبرازول بدواء بانتوبرازول (Pantoprazole) ذي التأثير الضئيل جداً على CYP2C19 أو فاموتيدين لحماية المعدة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'warfarin-nsaids',
    drug1Id: 'warfarin',
    drug1Name: 'Warfarin (Coumadin)',
    drug2Id: 'apixaban',
    drug2Name: 'NSAIDs & Other Anticoagulants (Ibuprofen / Apixaban)',
    severity: 'critical',
    title: 'Dangerous Synergistic Gastrointestinal & Intracranial Bleeding',
    titleAr: 'تآزر خطير يؤدي لنزيف هضمي أو دماغي مهدد للحياة',
    mechanism: 'Combination of vitamin K clotting factor inhibition with platelet impairment and mucosal ulceration.',
    mechanismAr: 'تثبيط عوامل التخثر بالتزامن مع تثبيط الصفائح وتقرح الغشاء المخاطي للمعدة.',
    clinicalEffect: 'Life-threatening major hemorrhage, gastrointestinal bleeding, rapid INR spikes.',
    clinicalEffectAr: 'نزيف حاد، قرح نازفة، ارتفاع حاد في الـ INR.',
    management: 'Avoid concurrent NSAIDs; use Paracetamol (Acetaminophen) for pain relief and monitor INR closely.',
    managementAr: 'تجنب الجمع بينهما، واستخدام الباراسيتامول كمسكن آمن مع مراقبة مؤشر INR.',
    evidenceLevel: 'Established'
  },
  {
    id: 'metformin-contrast',
    drug1Id: 'metformin',
    drug1Name: 'Metformin (Glucophage)',
    drug2Id: 'contrast_media',
    drug2Name: 'Iodinated Radiocontrast Media (CT Contrast)',
    severity: 'major',
    title: 'Contrast-Induced Nephropathy with Severe Metformin-Associated Lactic Acidosis (MALA)',
    titleAr: 'اعتلال كلوي بالصبغة يؤدي لتراكم الميتفورمين وحدوث الحماض اللبني القاتل',
    mechanism: 'Iodinated contrast can induce acute renal failure, causing severe accumulation of metformin which inhibits mitochondrial respiration.',
    mechanismAr: 'تسبب الصبغة قصوراً كلوياً حاداً مفاجئاً مما يؤدي لتراكم الميتفورمين وتثبيط تنفس الميتوكوندريا وتراكم حمض اللاكتيك.',
    clinicalEffect: 'Severe lactic acidosis, hemodynamic collapse, multiorgan failure.',
    clinicalEffectAr: 'حماض لبني شديد، هبوط الدورة الدموية، وفشل متعدد الأعضاء.',
    management: 'Discontinue metformin prior to or at time of iodinated contrast in eGFR 30-60; withhold for 48 hours post-procedure until renal stability confirmed.',
    managementAr: 'إيقاف الميتفورمين قبل إجراء الصبغة لمرضى eGFR بين 30 و 60 وعدم استئنافه إلا بعد 48 ساعة والتأكد من سلامة وظائف الكلى.',
    evidenceLevel: 'Established'
  },
  {
    id: 'meropenem-statins',
    drug1Id: 'meropenem',
    drug1Name: 'Meropenem (Meronem)',
    drug2Id: 'simvastatin_atorvastatin',
    drug2Name: 'Simvastatin / Atorvastatin (Statins)',
    severity: 'critical',
    title: 'Severe CYP3A4 Inhibition leading to Rhabdomyolysis',
    titleAr: 'تثبيط كبدي شديد لـ CYP3A4 يؤدي لانحلال العضلات المخططة الحاد والفشل الكلوي',
    mechanism: 'Ritonavir is a potent CYP3A4 inhibitor, causing dramatic spikes (up to 400-800%) in serum levels of CYP3A4-metabolized statins.',
    mechanismAr: 'ريتونافير مثبط فائق القوة لإنزيم CYP3A4، مما يرفع تركيز الستاتين في الدم بنسبة هائلة تتجاوز 400% إلى 800%.',
    clinicalEffect: 'Severe myopathy, muscle breakdown (Rhabdomyolysis), acute renal failure, and marked transaminitis.',
    clinicalEffectAr: 'اعتلال عضلي شديد، انحلال العضلات المخططة الحاد، وفشل كلوي حاد.',
    management: 'Simvastatin/Lovastatin are strictly contraindicated. Atorvastatin/Rosuvastatin must be temporarily withheld during the 5-day course and for 3-5 days after completion.',
    managementAr: 'سيمفاستاتين مضاد استطباب قطعي. أتورفاستاتين أو روزوفاستاتين يجب إيقافهما تماماً خلال فترة العلاج بباكسلوفيد (5 أيام) ولمدة 3-5 أيام بعدها ثم استئنافهما بأمان.',
    evidenceLevel: 'Established'
  },
  {
    id: 'meropenem-valproate',
    drug1Id: 'meropenem',
    drug1Name: 'Meropenem (Meronem)',
    drug2Id: 'valproic_acid',
    drug2Name: 'Valproic Acid / Sodium Valproate (Depakine)',
    severity: 'critical',
    title: 'Precipitous Drop in Valproate Levels with Breakthrough Seizures',
    titleAr: 'هبوط مفاجئ وكارثي في مستوى حمض الفالبرويك (ديباكين) وحدوث نوبات صرع مستمرة',
    mechanism: 'Carbapenems inhibit valproate glucuronide hydrolysis and enhance its clearance, dropping blood levels by 80-90% within 24 hours.',
    mechanismAr: 'تثبط الكاربابينيمات إعادة تدوير الفالبروات وتسرع تصفيتها الكبدية، مما يخفض تركيز الديباكين في الدم بنسبة 80% إلى 90% في غضون 24 ساعة.',
    clinicalEffect: 'Loss of seizure control, status epilepticus, and potential fatal neurological outcomes.',
    clinicalEffectAr: 'فقدان تام للسيطرة على التشنجات، دخول المريض في حالة صرعية مستمرة (Status Epilepticus).',
    management: 'Combination is strictly contraindicated. Switch antibiotic (e.g. Piperacillin/Tazobactam or Cefepime) or switch anticonvulsant (e.g. Levetiracetam). Increasing valproate dose does not overcome this interaction.',
    managementAr: 'الجمع بينهما مضاد استطباب قطعي. يجب استبدال المضاد الحيوي أو استبدال مضاد الصرع (مثل كيبرا / ليفيتيراسيتام). زيادة جرعة الديباكين لا تجدي نفعاً.',
    evidenceLevel: 'Established'
  },
  {
    id: 'entresto-acei',
    drug1Id: 'sacubitril_valsartan',
    drug1Name: 'Entresto (Sacubitril / Valsartan)',
    drug2Id: 'ramipril_enalapril',
    drug2Name: 'ACE Inhibitors (Ramipril, Enalapril, Lisinopril)',
    severity: 'critical',
    title: 'Severe Potentiation of Angioedema Risk',
    titleAr: 'تضاعف خطر حدوث الوذمة الوعائية الحادة المهددة للحياة (Angioedema)',
    mechanism: 'Dual neprilysin and ACE inhibition synergistically elevates bradykinin levels to dangerous thresholds.',
    mechanismAr: 'التثبيط المزدوج لكل من النبريلايسين وإنزيم تحويل الأنجيوتنسين يؤدي لارتفاع تراكمي هائل في مستويات البراديكينين المسبب للوذمة.',
    clinicalEffect: 'Life-threatening laryngeal and facial angioedema with acute airway obstruction.',
    clinicalEffectAr: 'وذمة وعائية شديدة في الوجه والحنجرة وانسداد حاد في مجرى التنفس.',
    management: 'Strict 36-hour washout period mandatory when switching from ACEi to Entresto or vice versa.',
    managementAr: 'فترة غسيل إجبارية (Washout period) مدتها 36 ساعة كاملة قبل بدء إنترستو بعد آخر جرعة من أي ACE inhibitor.',
    evidenceLevel: 'Established'
  },
  {
    id: 'apixaban-nsaids',
    drug1Id: 'apixaban',
    drug1Name: 'Apixaban (Eliquis)',
    drug2Id: 'ibuprofen_ketorolac',
    drug2Name: 'NSAIDs (Ibuprofen, Ketorolac, Naproxen)',
    severity: 'major',
    title: 'Compounded Gastrointestinal Bleeding Risk',
    titleAr: 'تضاعف خطورة النزيف الهضمي الحاد والتقرحات المعدية',
    mechanism: 'NSAIDs cause platelet inhibition and gastric mucosal injury while Apixaban inhibits systemic coagulation.',
    mechanismAr: 'تثبط مضادات الالتهاب غير الستيرويدية الصفائح وتؤذي الغشاء المخاطي للمعدة، بالتزامن مع التثبيط الجهازي للتخثر عبر أبيكسابان.',
    clinicalEffect: 'Substantial increase in upper GI bleeding, mucosal ulceration, and hematuria.',
    clinicalEffectAr: 'ارتفاع كبير في نزيف الجهاز الهضمي العلوي وتقرح المعدة وبيلة دموية.',
    management: 'Avoid concurrent use if possible. If analgesia needed, prefer Paracetamol (Acetaminophen) or topical therapies. If NSAID unavoidable, add PPI gastroprotection.',
    managementAr: 'تجنب الاستخدام المشترك؛ استخدم الباراسيتامول كمسكن آمن. إذا كان المسكن الستيرويدي ضرورياً للغاية، يجب إضافة مثبط مضخة البروتون (PPI) لحماية المعدة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'semaglutide-insulin',
    drug1Id: 'semaglutide',
    drug1Name: 'Semaglutide (Ozempic)',
    drug2Id: 'insulin_glargine',
    drug2Name: 'Insulin (Glargine, Aspart) & Sulfonylureas',
    severity: 'moderate',
    title: 'Increased Risk of Hypoglycemia',
    titleAr: 'زيادة احتمالية هبوط سكر الدم الحاد (Hypoglycemia)',
    mechanism: 'Additive glycemic lowering effects.',
    mechanismAr: 'تأثير تراكمي خافض لسكر الدم عند الجمع مع محفزات إفراز الإنسولين أو الإنسولين الخارجي.',
    clinicalEffect: 'Symptomatic hypoglycemia, diaphoresis, dizziness, neuroglycopenia.',
    clinicalEffectAr: 'تعرق، دوخة، ارتعاش، هبوط سكر الدم لأقل من 70 مجم/ديسيلتر.',
    management: 'Consider reducing baseline insulin dose by 20% or sulfonylurea dose by 50% when initiating Semaglutide, and intensify blood glucose monitoring.',
    managementAr: 'يوصى بخفض جرعة الإنسولين الأساسية بنسبة 20% أو خفض جرعة السلفونيل يوريا بالنصف عند بدء السيماجلوتايد وتكثيف فحص السكر.',
    evidenceLevel: 'Established'
  },
  {
    id: 'empagliflozin-diuretics',
    drug1Id: 'empagliflozin',
    drug1Name: 'Empagliflozin (Jardiance)',
    drug2Id: 'furosemide',
    drug2Name: 'Loop Diuretics (Furosemide / Lasix)',
    severity: 'moderate',
    title: 'Additive Volume Depletion & Orthostatic Hypotension',
    titleAr: 'تراكم إدرار البول وخطر انخفاض الضغط الانتصابي والجفاف',
    mechanism: 'Dual osmotic and loop diuresis accelerates urinary sodium and water loss.',
    mechanismAr: 'إدرار البول الأسموزي المصاحب لإمباجليفلوزين يتضاعف مع مدرات العروة مما يسرع فقدان السوائل.',
    clinicalEffect: 'Postural dizziness, dehydration, transient elevation in serum creatinine.',
    clinicalEffectAr: 'دوخة عند الوقوف، جفاف، ارتفاع عابر في كرياتينين الدم.',
    management: 'Monitor hydration status and blood pressure. Dose reduction of furosemide may be prudent in elderly or frail patients.',
    managementAr: 'مراقبة ترطيب المريض وضغط الدم. قد يلزم تخفيض جرعة اللازكس لدى كبار السن أو المعرضين للجفاف.',
    evidenceLevel: 'Established'
  },
  {
    id: 'linezolid-fluoxetine',
    drug1Id: 'linezolid',
    drug1Name: 'Linezolid (Zyvox)',
    drug2Id: 'fluoxetine',
    drug2Name: 'SSRIs (Fluoxetine, Sertraline, Escitalopram)',
    severity: 'critical',
    title: 'Serotonin Syndrome from Weak MAOI Activity',
    titleAr: 'متلازمة السيروتونين بسبب نشاط لينزوليد الخفيف كمثبط أوكسيداز أحادي الأمين',
    mechanism: 'Linezolid is a reversible, non-selective MAO inhibitor; combined with serotonergic SSRIs this causes excess synaptic serotonin accumulation.',
    mechanismAr: 'لينزوليد مثبط عكوس وغير انتقائي لإنزيم MAO؛ عند الجمع مع مضادات الاكتئاب السيروتونينية يتراكم السيروتونين في المشبك العصبي بشكل خطير.',
    clinicalEffect: 'Agitation, hyperthermia, tremor, clonus, autonomic instability, and potentially fatal serotonin syndrome.',
    clinicalEffectAr: 'تهيج، فرط حرارة، رعشة، تشنجات عضلية، عدم استقرار في الجهاز اللاإرادي، وقد تصل لمتلازمة سيروتونين قاتلة.',
    management: 'Avoid combination when possible; if linezolid is essential for a resistant infection, discontinue the SSRI/SNRI for an appropriate washout period beforehand and monitor closely for serotonergic signs if unavoidable.',
    managementAr: 'يُفضل تجنب الجمع؛ إذا كان لينزوليد ضروريًا لعدوى مقاومة، يُوقف مضاد الاكتئاب لفترة غسيل كافية مسبقًا، ومراقبة علامات السيروتونين الزائد عن كثب إذا تعذر ذلك.',
    evidenceLevel: 'Established'
  },
  {
    id: 'tramadol-escitalopram',
    drug1Id: 'tramadol',
    drug1Name: 'Tramadol',
    drug2Id: 'escitalopram',
    drug2Name: 'SSRIs/SNRIs (Escitalopram, Sertraline, Venlafaxine)',
    severity: 'major',
    title: 'Serotonin Syndrome and Lowered Seizure Threshold',
    titleAr: 'متلازمة السيروتونين وخفض عتبة التشنج',
    mechanism: 'Tramadol inhibits serotonin/norepinephrine reuptake in addition to its opioid activity; combined with other serotonergic agents it increases synaptic serotonin and additively lowers seizure threshold.',
    mechanismAr: 'ترامادول يثبط إعادة امتصاص السيروتونين والنورإبينفرين بالإضافة لنشاطه الأفيوني؛ يزيد السيروتونين المشبكي ويخفض عتبة التشنج بشكل تراكمي مع مضادات الاكتئاب السيروتونينية.',
    clinicalEffect: 'Serotonin syndrome (agitation, hyperreflexia, hyperthermia) and increased seizure risk, especially with higher tramadol doses.',
    clinicalEffectAr: 'متلازمة سيروتونين (تهيج، فرط منعكسات، فرط حرارة) وزيادة خطر التشنج خاصة بجرعات ترامادول العالية.',
    management: 'Use the lowest effective tramadol dose for the shortest duration if combination is unavoidable; counsel on serotonin syndrome warning signs and avoid in patients with a seizure history.',
    managementAr: 'استخدام أقل جرعة فعالة من ترامادول لأقصر مدة إذا تعذر تجنب الجمع؛ توعية المريض بعلامات متلازمة السيروتونين وتجنب الجمع في مرضى الصرع.',
    evidenceLevel: 'Established'
  },
  {
    id: 'methotrexate-tmp_smx',
    drug1Id: 'methotrexate',
    drug1Name: 'Methotrexate',
    drug2Id: 'trimethoprim_sulfamethoxazole',
    drug2Name: 'Trimethoprim-Sulfamethoxazole (Bactrim)',
    severity: 'critical',
    title: 'Dual Antifolate Toxicity Causing Severe Pancytopenia',
    titleAr: 'سمية مزدوجة مضادة لحمض الفوليك تسبب نقص شامل شديد في خلايا الدم',
    mechanism: 'Both drugs inhibit folate metabolism (methotrexate via dihydrofolate reductase inhibition, trimethoprim via the same pathway); TMP-SMX also reduces renal tubular secretion of methotrexate.',
    mechanismAr: 'يثبط كل من الدوائين استقلاب حمض الفوليك (ميثوتريكسات عبر تثبيط إنزيم اختزال ثنائي هيدروفولات، وتريميثوبريم عبر المسار نفسه)؛ كما يقلل Bactrim إفراز الميثوتريكسات الكلوي.',
    clinicalEffect: 'Severe, potentially fatal bone marrow suppression (pancytopenia), megaloblastic anemia, and mucositis.',
    clinicalEffectAr: 'تثبيط شديد وقد يكون قاتلًا لنقي العظام، فقر دم كبير الخلايا، التهاب الأغشية المخاطية.',
    management: 'Avoid concurrent use whenever possible, especially with methotrexate doses used in oncology/rheumatology; if an alternative antibiotic is not feasible, monitor CBC very closely and consider leucovorin rescue.',
    managementAr: 'يُتجنب الاستخدام المصاحب كلما أمكن، خاصة بجرعات الميثوتريكسات العلاجية في الأورام/الروماتيزم؛ إذا تعذر إيجاد مضاد حيوي بديل، تُراقب صورة الدم بدقة ويُنظر في استخدام الفولينيك أسيد (ليوكوفورين) كترياق.',
    evidenceLevel: 'Established'
  },
  {
    id: 'methotrexate-nsaids',
    drug1Id: 'methotrexate',
    drug1Name: 'Methotrexate',
    drug2Id: 'ibuprofen_ketorolac',
    drug2Name: 'NSAIDs (Ibuprofen, Ketorolac, Naproxen)',
    severity: 'major',
    title: 'Reduced Renal Clearance Increasing Methotrexate Toxicity',
    titleAr: 'تقليل التصفية الكلوية للميثوتريكسات وزيادة سميته',
    mechanism: 'NSAIDs reduce renal blood flow and compete for renal tubular secretion, decreasing methotrexate clearance and raising serum levels, particularly significant at high (oncologic) methotrexate doses.',
    mechanismAr: 'تقلل مضادات الالتهاب غير الستيرويدية تدفق الدم الكلوي وتتنافس على الإفراز الأنبوبي الكلوي، مما يخفض تصفية الميثوتريكسات ويرفع تركيزه في الدم، وهذا مهم خاصة بالجرعات العلاجية العالية في الأورام.',
    clinicalEffect: 'Increased methotrexate toxicity — myelosuppression, mucositis, nephrotoxicity, and hepatotoxicity.',
    clinicalEffectAr: 'زيادة سمية الميثوتريكسات - تثبيط نقي العظام، التهاب الأغشية المخاطية، سمية كلوية وكبدية.',
    management: 'Low-dose weekly methotrexate (rheumatology) with occasional NSAID use is generally considered low risk with monitoring; avoid NSAIDs around high-dose oncologic methotrexate administration and ensure adequate hydration/renal monitoring.',
    managementAr: 'الجرعة الأسبوعية المنخفضة في الروماتيزم مع استخدام عرضي لمضاد الالتهاب تُعتبر منخفضة الخطورة نسبيًا مع المراقبة؛ يُتجنب الجمع حول جرعات الأورام العالية من الميثوتريكسات مع ضمان ترطيب كافٍ ومراقبة الكلى.',
    evidenceLevel: 'Established'
  },
  {
    id: 'azathioprine-allopurinol',
    drug1Id: 'azathioprine',
    drug1Name: 'Azathioprine (Imuran)',
    drug2Id: 'allopurinol',
    drug2Name: 'Allopurinol',
    severity: 'critical',
    title: 'Xanthine Oxidase Inhibition Causing Life-Threatening Myelosuppression',
    titleAr: 'تثبيط إنزيم الزانثين أوكسيداز يسبب تثبيطًا شديدًا مهددًا للحياة لنقي العظام',
    mechanism: 'Allopurinol inhibits xanthine oxidase, the enzyme responsible for breaking down the active azathioprine metabolite 6-mercaptopurine, causing dramatic accumulation to toxic levels.',
    mechanismAr: 'يثبط ألوبيورينول إنزيم الزانثين أوكسيداز المسؤول عن تكسير المستقلب الفعال للآزاثيوبرين (6-ميركابتوبورين)، مما يسبب تراكمًا هائلًا يصل لمستويات سامة.',
    clinicalEffect: 'Severe, potentially fatal bone marrow suppression (leukopenia, thrombocytopenia, pancytopenia).',
    clinicalEffectAr: 'تثبيط شديد وقد يكون قاتلًا لنقي العظام (نقص الكريات البيضاء، نقص الصفائح، نقص شامل في خلايا الدم).',
    management: 'If combination is unavoidable, reduce the azathioprine (or mercaptopurine) dose to 25–33% of the original dose and monitor CBC very closely (weekly initially); preferably use febuxostat alternatives are NOT safer — same interaction applies to febuxostat.',
    managementAr: 'إذا تعذر تجنب الجمع، تُخفض جرعة الآزاثيوبرين (أو الميركابتوبورين) إلى 25-33% من الجرعة الأصلية مع مراقبة دقيقة أسبوعية لصورة الدم؛ فيبوكسوستات ليس بديلًا أكثر أمانًا - نفس التفاعل يحدث معه.',
    evidenceLevel: 'Established'
  },
  {
    id: 'digoxin-clarithromycin',
    drug1Id: 'digoxin',
    drug1Name: 'Digoxin',
    drug2Id: 'clarithromycin',
    drug2Name: 'Clarithromycin',
    severity: 'major',
    title: 'P-glycoprotein Inhibition Raising Digoxin to Toxic Levels',
    titleAr: 'تثبيط بروتين P-glycoprotein يرفع مستوى الديجوكسين لمستويات سامة',
    mechanism: 'Clarithromycin inhibits P-glycoprotein-mediated intestinal and renal elimination of digoxin, and also reduces gut flora that normally inactivate some digoxin, raising serum digoxin levels significantly.',
    mechanismAr: 'يثبط كلاريثروميسين طرح الديجوكسين المعتمد على بروتين P-glycoprotein في الأمعاء والكلى، ويقلل البكتيريا المعوية التي تُعطّل الديجوكسين طبيعيًا، مما يرفع مستواه في الدم بشكل ملموس.',
    clinicalEffect: 'Digoxin toxicity — nausea, vomiting, visual disturbances (yellow-green vision), arrhythmias (including life-threatening ventricular arrhythmias).',
    clinicalEffectAr: 'سمية الديجوكسين - غثيان، قيء، اضطرابات بصرية (رؤية صفراء-خضراء)، اضطراب نظم القلب (يشمل اضطرابات بطينية مهددة للحياة).',
    management: 'Check digoxin level before starting clarithromycin if feasible; consider empiric digoxin dose reduction (often by 30–50%) and monitor levels and ECG closely during and after the antibiotic course.',
    managementAr: 'يُفضّل فحص مستوى الديجوكسين قبل بدء كلاريثروميسين إن أمكن؛ يُنظر في خفض جرعة الديجوكسين تجريبيًا (غالبًا 30-50%) مع مراقبة المستوى وتخطيط القلب أثناء وبعد دورة المضاد الحيوي.',
    evidenceLevel: 'Established'
  },
  {
    id: 'digoxin-amiodarone',
    drug1Id: 'digoxin',
    drug1Name: 'Digoxin',
    drug2Id: 'amiodarone',
    drug2Name: 'Amiodarone',
    severity: 'major',
    title: 'P-glycoprotein Inhibition Doubling Digoxin Levels',
    titleAr: 'تثبيط بروتين P-glycoprotein يُضاعف مستوى الديجوكسين في الدم',
    mechanism: 'Amiodarone inhibits P-glycoprotein and reduces both renal and non-renal clearance of digoxin, typically increasing serum digoxin concentration by 70–100%.',
    mechanismAr: 'يثبط أميودارون بروتين P-glycoprotein ويقلل التصفية الكلوية وغير الكلوية للديجوكسين، مما يرفع تركيزه في الدم عادة بنسبة 70-100%.',
    clinicalEffect: 'Digoxin toxicity — nausea, arrhythmias (bradycardia, heart block, ventricular ectopy), confusion.',
    clinicalEffectAr: 'سمية الديجوكسين - غثيان، اضطراب نظم القلب (بطء القلب، إحصار قلبي، نبضات بطينية شاذة)، تشوش.',
    management: 'Empirically reduce the digoxin dose by 30–50% when starting amiodarone, and recheck digoxin level after approximately one week (amiodarone has a long half-life, so the interaction persists for weeks after discontinuation).',
    managementAr: 'تُخفض جرعة الديجوكسين تجريبيًا بنسبة 30-50% عند بدء أميودارون، وتُعاد فحص المستوى بعد أسبوع تقريبًا (نصف عمر أميودارون طويل فيستمر التفاعل لأسابيع بعد التوقف).',
    evidenceLevel: 'Established'
  },
  {
    id: 'warfarin-metronidazole',
    drug1Id: 'warfarin',
    drug1Name: 'Warfarin (Coumadin)',
    drug2Id: 'metronidazole',
    drug2Name: 'Metronidazole (Flagyl)',
    severity: 'major',
    title: 'CYP2C9 Inhibition Causing Marked INR Elevation',
    titleAr: 'تثبيط إنزيم CYP2C9 يسبب ارتفاعًا ملموسًا في INR',
    mechanism: 'Metronidazole inhibits CYP2C9, the primary enzyme responsible for clearance of the more potent S-enantiomer of warfarin, reducing its metabolism.',
    mechanismAr: 'يثبط ميترونيدازول إنزيم CYP2C9 المسؤول عن تصفية صورة S الأكثر فعالية من الوارفارين، مما يقلل استقلابه.',
    clinicalEffect: 'Significant INR elevation, increased bleeding risk, typically within 2–5 days of starting metronidazole.',
    clinicalEffectAr: 'ارتفاع ملموس في INR وزيادة خطر النزيف، عادة خلال 2-5 أيام من بدء ميترونيدازول.',
    management: 'Check INR within 3–5 days of starting metronidazole and consider empiric warfarin dose reduction (~25%); recheck INR again after completing the antibiotic course.',
    managementAr: 'تُفحص INR خلال 3-5 أيام من بدء ميترونيدازول، ويُنظر في خفض جرعة الوارفارين تجريبيًا (حوالي 25%)؛ تُعاد الفحص بعد إكمال دورة المضاد الحيوي.',
    evidenceLevel: 'Established'
  },
  {
    id: 'warfarin-fluconazole',
    drug1Id: 'warfarin',
    drug1Name: 'Warfarin (Coumadin)',
    drug2Id: 'fluconazole',
    drug2Name: 'Fluconazole',
    severity: 'major',
    title: 'CYP2C9/3A4 Inhibition Causing Marked INR Elevation',
    titleAr: 'تثبيط إنزيمي CYP2C9/3A4 يسبب ارتفاعًا ملموسًا في INR',
    mechanism: 'Fluconazole potently inhibits CYP2C9 (and to a lesser extent CYP3A4), significantly reducing warfarin clearance even at standard antifungal doses.',
    mechanismAr: 'يثبط فلوكونازول بقوة إنزيم CYP2C9 (وبدرجة أقل CYP3A4)، مما يقلل تصفية الوارفارين بشكل ملموس حتى بالجرعات القياسية للمضاد الفطري.',
    clinicalEffect: 'Marked INR elevation and major bleeding risk, often evident within the first few days of combined therapy.',
    clinicalEffectAr: 'ارتفاع ملموس في INR وخطورة نزيف كبير، غالبًا يظهر خلال الأيام الأولى من العلاج المشترك.',
    management: 'Reduce warfarin dose empirically by 25–50% when starting fluconazole, monitor INR every 2–3 days during concurrent therapy, and recheck after discontinuation.',
    managementAr: 'تُخفض جرعة الوارفارين تجريبيًا بنسبة 25-50% عند بدء فلوكونازول، وتُراقب INR كل 2-3 أيام أثناء العلاج المشترك، وتُعاد الفحص بعد التوقف.',
    evidenceLevel: 'Established'
  },
  {
    id: 'warfarin-tmp_smx',
    drug1Id: 'warfarin',
    drug1Name: 'Warfarin (Coumadin)',
    drug2Id: 'trimethoprim_sulfamethoxazole',
    drug2Name: 'Trimethoprim-Sulfamethoxazole (Bactrim)',
    severity: 'critical',
    title: 'CYP2C9 Inhibition and Protein Displacement Causing Severe Bleeding',
    titleAr: 'تثبيط CYP2C9 وإزاحة بروتينية يسببان نزيفًا شديدًا',
    mechanism: 'Sulfamethoxazole inhibits CYP2C9-mediated warfarin metabolism and displaces warfarin from plasma protein binding sites, both increasing free active warfarin concentration.',
    mechanismAr: 'يثبط سلفاميثوكسازول استقلاب الوارفارين عبر CYP2C9 ويزيح الوارفارين من مواقع الارتباط البروتيني، مما يزيد التركيز الحر النشط للوارفارين من الآليتين معًا.',
    clinicalEffect: 'Severe INR elevation and major hemorrhage risk — considered one of the most significant antibiotic-warfarin interactions.',
    clinicalEffectAr: 'ارتفاع شديد في INR وخطر نزيف كبير - يُعتبر من أهم تفاعلات المضادات الحيوية مع الوارفارين.',
    management: 'Avoid combination if an alternative antibiotic exists; if unavoidable, reduce warfarin dose by 25–50% empirically and monitor INR every 2–3 days throughout therapy.',
    managementAr: 'يُتجنب الجمع إذا وُجد مضاد حيوي بديل؛ إذا تعذر ذلك، تُخفض جرعة الوارفارين تجريبيًا بنسبة 25-50% مع مراقبة INR كل 2-3 أيام طوال فترة العلاج.',
    evidenceLevel: 'Established'
  },
  {
    id: 'warfarin-rifampin',
    drug1Id: 'warfarin',
    drug1Name: 'Warfarin (Coumadin)',
    drug2Id: 'rifampin',
    drug2Name: 'Rifampin',
    severity: 'major',
    title: 'Potent CYP Induction Causing Subtherapeutic Anticoagulation',
    titleAr: 'تحفيز إنزيمي قوي يسبب عدم كفاية التخثر المضاد',
    mechanism: 'Rifampin is one of the most potent known inducers of CYP2C9, CYP3A4, and CYP1A2, dramatically accelerating warfarin metabolism and reducing its anticoagulant effect, often requiring 2–3x dose increases.',
    mechanismAr: 'ريفامبين من أقوى محفزات إنزيمات CYP2C9 وCYP3A4 وCYP1A2 المعروفة، مما يُسرّع استقلاب الوارفارين بشكل كبير ويقلل تأثيره المضاد للتخثر، وقد يتطلب زيادة الجرعة 2-3 مرات.',
    clinicalEffect: 'Loss of anticoagulation control, subtherapeutic INR, thromboembolic events (DVT, PE, stroke) if dose not adjusted.',
    clinicalEffectAr: 'فقدان السيطرة على التخثر المضاد، INR غير كافٍ، أحداث انسداد خثاري (تخثر وريدي عميق، انسداد رئوي، سكتة) إذا لم تُعدّل الجرعة.',
    management: 'Monitor INR closely (every few days) when starting or stopping rifampin, anticipating substantial warfarin dose increases during co-administration and corresponding decreases after rifampin discontinuation; induction effects persist for 1–2 weeks after stopping rifampin.',
    managementAr: 'تُراقب INR بدقة (كل بضعة أيام) عند بدء أو إيقاف ريفامبين، مع توقع زيادات كبيرة بجرعة الوارفارين أثناء العلاج المشترك وتخفيضات مقابلة بعد إيقاف ريفامبين؛ يستمر تأثير التحفيز لمدة 1-2 أسبوع بعد التوقف.',
    evidenceLevel: 'Established'
  },
  {
    id: 'warfarin-phenytoin',
    drug1Id: 'warfarin',
    drug1Name: 'Warfarin (Coumadin)',
    drug2Id: 'phenytoin',
    drug2Name: 'Phenytoin (Dilantin)',
    severity: 'major',
    title: 'Biphasic Interaction — Initial Bleeding Risk, Later Subtherapeutic Anticoagulation',
    titleAr: 'تفاعل ثنائي الطور - خطر نزيف مبدئي، يليه عدم كفاية تخثر مضاد لاحقًا',
    mechanism: 'Phenytoin initially displaces warfarin from plasma proteins and inhibits its metabolism (increasing effect), but with chronic co-administration phenytoin induces CYP2C9, ultimately accelerating warfarin clearance.',
    mechanismAr: 'يزيح فينيتوين الوارفارين مبدئيًا من البروتينات البلازمية ويثبط استقلابه (يزيد التأثير)، لكن مع الاستخدام المزمن يُحفّز فينيتوين إنزيم CYP2C9 مما يُسرّع تصفية الوارفارين في النهاية.',
    clinicalEffect: 'Early: increased INR and bleeding risk. Late (after 1–2 weeks of concurrent use): decreased INR and thrombosis risk. Warfarin also increases phenytoin levels, risking phenytoin toxicity (nystagmus, ataxia).',
    clinicalEffectAr: 'مبدئيًا: ارتفاع INR وخطر نزيف. لاحقًا (بعد 1-2 أسبوع من الاستخدام المشترك): انخفاض INR وخطر تخثر. كما يرفع الوارفارين مستوى فينيتوين، مما يُخطر بسمية فينيتوين.',
    management: 'Monitor INR frequently (at least weekly) throughout the co-administration period and for 2 weeks after any change, anticipating a biphasic dose-response; also monitor phenytoin levels.',
    managementAr: 'تُراقب INR بشكل متكرر (أسبوعيًا على الأقل) طوال فترة الاستخدام المشترك ولمدة أسبوعين بعد أي تغيير، مع توقع استجابة ثنائية الطور للجرعة؛ تُراقب أيضًا مستويات فينيتوين.',
    evidenceLevel: 'Established'
  },
  {
    id: 'tacrolimus-voriconazole',
    drug1Id: 'tacrolimus',
    drug1Name: 'Tacrolimus (Prograf)',
    drug2Id: 'voriconazole',
    drug2Name: 'Voriconazole',
    severity: 'critical',
    title: 'Severe CYP3A4 Inhibition Causing Tacrolimus Toxicity',
    titleAr: 'تثبيط شديد لـ CYP3A4 يسبب سمية التاكروليمس',
    mechanism: 'Voriconazole is a potent CYP3A4 inhibitor, increasing tacrolimus serum concentration by up to 5-fold through reduced hepatic and intestinal first-pass metabolism.',
    mechanismAr: 'فوريكونازول مثبط قوي لإنزيم CYP3A4، يرفع تركيز التاكروليمس في الدم حتى 5 أضعاف من خلال تقليل الاستقلاب الكبدي والمعوي الأولي.',
    clinicalEffect: 'Tacrolimus toxicity — nephrotoxicity, neurotoxicity (tremor, seizures), hyperkalemia, and QT prolongation (additive with voriconazole\'s own QT effect).',
    clinicalEffectAr: 'سمية التاكروليمس - سمية كلوية، سمية عصبية (رعشة، تشنجات)، فرط بوتاسيوم، وتطاول فترة QT (تراكمي مع تأثير فوريكونازول نفسه).',
    management: 'Empirically reduce tacrolimus dose by 66–75% when starting voriconazole and monitor trough levels closely (every 2–3 days initially); adjust back up gradually after discontinuing voriconazole.',
    managementAr: 'تُخفض جرعة التاكروليمس تجريبيًا بنسبة 66-75% عند بدء فوريكونازول مع مراقبة دقيقة للمستويات (كل 2-3 أيام مبدئيًا)؛ تُعدّل تصاعديًا بعد إيقاف فوريكونازول.',
    evidenceLevel: 'Established'
  },
  {
    id: 'tacrolimus-diltiazem',
    drug1Id: 'tacrolimus',
    drug1Name: 'Tacrolimus (Prograf)',
    drug2Id: 'diltiazem',
    drug2Name: 'Diltiazem',
    severity: 'moderate',
    title: 'CYP3A4 Inhibition Raising Tacrolimus Levels',
    titleAr: 'تثبيط CYP3A4 يرفع مستويات التاكروليمس',
    mechanism: 'Diltiazem inhibits CYP3A4, reducing tacrolimus first-pass metabolism and increasing its serum concentration; this interaction is sometimes used intentionally in transplant protocols to reduce tacrolimus dose requirements and cost.',
    mechanismAr: 'يثبط ديلتيازيم إنزيم CYP3A4، مما يقلل الاستقلاب الأولي للتاكروليمس ويرفع تركيزه في الدم؛ يُستخدم هذا التفاعل أحيانًا عمدًا في بروتوكولات الزرع لتقليل جرعة التاكروليمس المطلوبة والتكلفة.',
    clinicalEffect: 'Increased tacrolimus levels, risking nephrotoxicity and neurotoxicity if dose is not adjusted.',
    clinicalEffectAr: 'ارتفاع مستويات التاكروليمس، مما يُخطر بالسمية الكلوية والعصبية إذا لم تُعدّل الجرعة.',
    management: 'When adding or stopping diltiazem, monitor tacrolimus trough levels closely and adjust dose accordingly; this is a well-recognized, sometimes intentional interaction that still requires careful monitoring.',
    managementAr: 'عند إضافة أو إيقاف ديلتيازيم، تُراقب مستويات التاكروليمس بدقة وتُعدّل الجرعة وفقًا لذلك؛ هذا تفاعل معروف جيدًا، يُستخدم أحيانًا عمدًا لكنه يتطلب مراقبة دقيقة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'theophylline-ciprofloxacin',
    drug1Id: 'theophylline',
    drug1Name: 'Theophylline',
    drug2Id: 'ciprofloxacin',
    drug2Name: 'Ciprofloxacin',
    severity: 'major',
    title: 'CYP1A2 Inhibition Causing Theophylline Toxicity',
    titleAr: 'تثبيط CYP1A2 يسبب سمية الثيوفيلين',
    mechanism: 'Ciprofloxacin inhibits CYP1A2, the primary enzyme responsible for theophylline clearance, raising serum theophylline levels by up to 30–50% or more.',
    mechanismAr: 'يثبط سيبروفلوكساسين إنزيم CYP1A2 المسؤول الأساسي عن تصفية الثيوفيلين، مما يرفع مستواه في الدم بنسبة 30-50% أو أكثر.',
    clinicalEffect: 'Theophylline toxicity — nausea, tremor, tachycardia, and potentially life-threatening seizures or arrhythmias.',
    clinicalEffectAr: 'سمية الثيوفيلين - غثيان، رعشة، تسرع قلب، وقد تصل لنوبات تشنج أو اضطراب نظم قلب مهدد للحياة.',
    management: 'Avoid combination if possible; if ciprofloxacin must be used, reduce theophylline dose empirically (~50%) and monitor serum theophylline levels closely.',
    managementAr: 'يُتجنب الجمع إن أمكن؛ إذا كان استخدام سيبروفلوكساسين ضروريًا، تُخفض جرعة الثيوفيلين تجريبيًا (حوالي 50%) مع مراقبة دقيقة لمستواه في الدم.',
    evidenceLevel: 'Established'
  },
  {
    id: 'clarithromycin-colchicine',
    drug1Id: 'clarithromycin',
    drug1Name: 'Clarithromycin',
    drug2Id: 'colchicine',
    drug2Name: 'Colchicine',
    severity: 'critical',
    title: 'CYP3A4/P-glycoprotein Inhibition Causing Fatal Colchicine Toxicity',
    titleAr: 'تثبيط CYP3A4/P-glycoprotein يسبب سمية قولشيسين قاتلة',
    mechanism: 'Clarithromycin potently inhibits both CYP3A4 and P-glycoprotein, the main pathways for colchicine clearance, causing dramatic accumulation especially in patients with renal or hepatic impairment.',
    mechanismAr: 'يثبط كلاريثروميسين بقوة كلا من CYP3A4 وP-glycoprotein، المسارين الأساسيين لتصفية قولشيسين، مما يسبب تراكمًا هائلًا خاصة عند مرضى القصور الكلوي أو الكبدي.',
    clinicalEffect: 'Colchicine toxicity — severe diarrhea, multi-organ failure, myelosuppression, and reported fatalities, particularly in renal/hepatic impairment or elderly patients.',
    clinicalEffectAr: 'سمية قولشيسين - إسهال شديد، فشل متعدد الأعضاء، تثبيط نقي العظام، وحالات وفاة مسجلة خاصة عند القصور الكلوي/الكبدي أو كبار السن.',
    management: 'Contraindicated in patients with renal or hepatic impairment; in patients with normal renal/hepatic function, reduce colchicine dose significantly or interrupt colchicine therapy during the clarithromycin course.',
    managementAr: 'ممنوع الجمع عند مرضى القصور الكلوي أو الكبدي؛ عند المرضى بوظائف كلوية/كبدية سليمة، تُخفض جرعة قولشيسين بشكل كبير أو يُوقف مؤقتًا أثناء دورة كلاريثروميسين.',
    evidenceLevel: 'Established'
  },
  {
    id: 'clarithromycin-statins',
    drug1Id: 'clarithromycin',
    drug1Name: 'Clarithromycin',
    drug2Id: 'simvastatin_atorvastatin',
    drug2Name: 'Simvastatin / Atorvastatin (Statins)',
    severity: 'critical',
    title: 'CYP3A4 Inhibition Causing Rhabdomyolysis',
    titleAr: 'تثبيط CYP3A4 يسبب انحلال العضلات المخططة',
    mechanism: 'Clarithromycin strongly inhibits CYP3A4, the primary metabolic pathway for simvastatin and atorvastatin, causing marked increases in serum statin concentration.',
    mechanismAr: 'يثبط كلاريثروميسين بقوة إنزيم CYP3A4، المسار الاستقلابي الأساسي لسيمفاستاتين وأتورفاستاتين، مما يرفع تركيزهما في الدم بشكل ملموس.',
    clinicalEffect: 'Severe myopathy and rhabdomyolysis, with risk of acute kidney injury from myoglobinuria.',
    clinicalEffectAr: 'اعتلال عضلي شديد وانحلال عضلات مخططة، مع خطر إصابة كلوية حادة بسبب تصبّغ عضلي في البول.',
    management: 'Simvastatin should be temporarily discontinued during a clarithromycin course; if a statin is essential, switch temporarily to pravastatin or rosuvastatin (minimal CYP3A4 dependence) or reduce atorvastatin dose with close monitoring.',
    managementAr: 'يُوقف سيمفاستاتين مؤقتًا أثناء دورة كلاريثروميسين؛ إذا كان الستاتين ضروريًا، يُستبدل مؤقتًا ببرافاستاتين أو روزوفاستاتين (أقل اعتمادًا على CYP3A4) أو تُخفض جرعة أتورفاستاتين مع مراقبة دقيقة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'amiodarone-statins',
    drug1Id: 'amiodarone',
    drug1Name: 'Amiodarone',
    drug2Id: 'simvastatin_atorvastatin',
    drug2Name: 'Simvastatin / Atorvastatin (Statins)',
    severity: 'major',
    title: 'CYP3A4 Inhibition Increasing Myopathy Risk',
    titleAr: 'تثبيط CYP3A4 يزيد خطر الاعتلال العضلي',
    mechanism: 'Amiodarone moderately inhibits CYP3A4, increasing serum statin concentrations and myopathy risk, particularly with higher statin doses.',
    mechanismAr: 'يثبط أميودارون إنزيم CYP3A4 بشكل متوسط، مما يرفع تركيز الستاتين في الدم ويزيد خطر الاعتلال العضلي، خاصة بجرعات الستاتين الأعلى.',
    clinicalEffect: 'Increased risk of myopathy and, less commonly, rhabdomyolysis, especially with simvastatin doses above 20 mg/day.',
    clinicalEffectAr: 'زيادة خطر الاعتلال العضلي، وأقل شيوعًا انحلال العضلات المخططة، خاصة بجرعات سيمفاستاتين أعلى من 20 ملجم/يوم.',
    management: 'Limit simvastatin dose to a maximum of 20 mg/day when combined with amiodarone (per FDA guidance); monitor for muscle pain/weakness and check creatine kinase if symptomatic.',
    managementAr: 'يُحدّد جرعة سيمفاستاتين بحد أقصى 20 ملجم/يوم عند الجمع مع أميودارون (وفق إرشادات FDA)؛ تُراقب آلام أو ضعف العضلات وتُفحص إنزيم الكرياتين كيناز عند ظهور الأعراض.',
    evidenceLevel: 'Established'
  },
  {
    id: 'verapamil-metoprolol',
    drug1Id: 'verapamil',
    drug1Name: 'Verapamil',
    drug2Id: 'metoprolol',
    drug2Name: 'Beta-Blockers (Metoprolol, Bisoprolol)',
    severity: 'major',
    title: 'Additive AV Nodal Blockade Causing Severe Bradycardia/Heart Block',
    titleAr: 'حصار إضافي للعقدة الأذينية البطينية يسبب بطء قلب شديد/إحصار قلبي',
    mechanism: 'Both verapamil and beta-blockers independently slow AV nodal conduction and depress myocardial contractility; combined use produces additive negative chronotropic and inotropic effects.',
    mechanismAr: 'يُبطئ كل من فيراباميل وحاصرات بيتا بشكل مستقل التوصيل عبر العقدة الأذينية البطينية ويُثبطان قوة تقلص عضلة القلب؛ الاستخدام المشترك يُحدث تأثيرًا تراكميًا على معدل ضربات القلب وقوة التقلص.',
    clinicalEffect: 'Severe bradycardia, high-grade AV block, hypotension, and acute decompensated heart failure.',
    clinicalEffectAr: 'بطء قلب شديد، إحصار أذيني بطيني من درجة عالية، انخفاض ضغط، وقصور قلب حاد لا معاوض.',
    management: 'Avoid combining verapamil (or diltiazem) with beta-blockers, especially IV formulations or in patients with baseline conduction disease or reduced ejection fraction; if combination is clinically necessary, use with extreme caution and close cardiac monitoring.',
    managementAr: 'يُتجنب الجمع بين فيراباميل (أو ديلتيازيم) وحاصرات بيتا، خاصة الأشكال الوريدية أو عند مرضى اضطراب التوصيل الأساسي أو انخفاض الكسر القذفي؛ إذا كان الجمع ضروريًا سريريًا، يُستخدم بحذر شديد مع مراقبة قلبية دقيقة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'spironolactone-acei',
    drug1Id: 'spironolactone',
    drug1Name: 'Spironolactone',
    drug2Id: 'ramipril_enalapril',
    drug2Name: 'ACE Inhibitors (Ramipril, Enalapril, Lisinopril)',
    severity: 'major',
    title: 'Additive Hyperkalemia Risk',
    titleAr: 'خطر إضافي لفرط بوتاسيوم الدم',
    mechanism: 'Spironolactone directly antagonizes aldosterone, reducing renal potassium excretion, while ACE inhibitors reduce aldosterone synthesis — both mechanisms additively impair potassium elimination.',
    mechanismAr: 'يُضاد سبيرونولاكتون الألدوستيرون مباشرة مما يقلل طرح البوتاسيوم الكلوي، بينما تُقلل مثبطات الإنزيم المحول للأنجيوتنسين تخليق الألدوستيرون - كلا الآليتين تُضعفان طرح البوتاسيوم بشكل تراكمي.',
    clinicalEffect: 'Hyperkalemia, which can be severe and cause life-threatening cardiac arrhythmias, especially in renal impairment or with additional risk factors.',
    clinicalEffectAr: 'فرط بوتاسيوم الدم، قد يكون شديدًا ويسبب اضطراب نظم قلب مهدد للحياة، خاصة في القصور الكلوي أو مع عوامل خطورة إضافية.',
    management: 'This combination is used intentionally and beneficially in heart failure with reduced ejection fraction (RALES trial) but requires close potassium and renal function monitoring, especially within the first few weeks and with any dose change.',
    managementAr: 'يُستخدم هذا المزيج عمدًا وبفائدة سريرية في قصور القلب بانخفاض الكسر القذفي، لكنه يتطلب مراقبة دقيقة للبوتاسيوم ووظائف الكلى، خاصة خلال الأسابيع الأولى وعند أي تغيير بالجرعة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'lithium-hydrochlorothiazide',
    drug1Id: 'lithium',
    drug1Name: 'Lithium',
    drug2Id: 'hydrochlorothiazide',
    drug2Name: 'Thiazide Diuretics (Hydrochlorothiazide)',
    severity: 'major',
    title: 'Reduced Renal Lithium Clearance Causing Toxicity',
    titleAr: 'تقليل التصفية الكلوية لليثيوم يسبب سميته',
    mechanism: 'Thiazide diuretics cause sodium depletion, leading to compensatory increased proximal tubular reabsorption of sodium and lithium (which is handled similarly to sodium), raising serum lithium levels by up to 40%.',
    mechanismAr: 'تسبب مدرات الثيازيد نقص الصوديوم، مما يؤدي لزيادة تعويضية في إعادة الامتصاص الأنبوبي القريب للصوديوم والليثيوم (الذي يُعالج كلويًا مثل الصوديوم)، مما يرفع مستوى الليثيوم في الدم بنسبة تصل إلى 40%.',
    clinicalEffect: 'Lithium toxicity — tremor, confusion, ataxia, and at higher levels, seizures, arrhythmias, and renal failure.',
    clinicalEffectAr: 'سمية الليثيوم - رعشة، تشوش، عدم تناسق حركي، وبمستويات أعلى تشنجات واضطراب نظم قلب وفشل كلوي.',
    management: 'Avoid combination if possible; if a diuretic is needed, consider a loop diuretic (lower interaction risk) and reduce the lithium dose by approximately 25–40% if thiazides must be used, with close level monitoring.',
    managementAr: 'يُتجنب الجمع إن أمكن؛ إذا لزم مدر للبول، يُنظر في مدر عروة (خطر تفاعل أقل)، وتُخفض جرعة الليثيوم بنسبة 25-40% تقريبًا إذا تعذر تجنب الثيازيد مع مراقبة دقيقة للمستوى.',
    evidenceLevel: 'Established'
  },
  {
    id: 'lithium-nsaids',
    drug1Id: 'lithium',
    drug1Name: 'Lithium',
    drug2Id: 'ibuprofen_ketorolac',
    drug2Name: 'NSAIDs (Ibuprofen, Ketorolac, Naproxen)',
    severity: 'major',
    title: 'Reduced Renal Lithium Clearance Causing Toxicity',
    titleAr: 'تقليل التصفية الكلوية لليثيوم يسبب سميته',
    mechanism: 'NSAIDs inhibit renal prostaglandin synthesis, reducing renal blood flow and glomerular filtration rate, which decreases lithium clearance and raises serum levels by 15–60%.',
    mechanismAr: 'تثبط مضادات الالتهاب غير الستيرويدية تخليق البروستاغلاندين الكلوي، مما يقلل تدفق الدم الكلوي ومعدل الترشيح الكبيبي، ويخفض تصفية الليثيوم ويرفع مستواه بنسبة 15-60%.',
    clinicalEffect: 'Lithium toxicity — tremor, GI upset, confusion, and at higher levels, seizures and arrhythmias; acute kidney injury can also occur.',
    clinicalEffectAr: 'سمية الليثيوم - رعشة، اضطراب هضمي، تشوش، وبمستويات أعلى تشنجات واضطراب نظم؛ قد تحدث إصابة كلوية حادة أيضًا.',
    management: 'Avoid chronic NSAID use in patients on lithium when possible; recommend acetaminophen for analgesia instead, and if NSAID use is unavoidable, monitor lithium level and renal function closely.',
    managementAr: 'يُتجنب الاستخدام المزمن لمضادات الالتهاب عند مرضى الليثيوم إن أمكن؛ يُنصح بالباراسيتامول كمسكن بديل، وإذا تعذر تجنب مضاد الالتهاب تُراقب مستوى الليثيوم ووظائف الكلى بدقة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'clozapine-carbamazepine',
    drug1Id: 'clozapine',
    drug1Name: 'Clozapine',
    drug2Id: 'carbamazepine',
    drug2Name: 'Carbamazepine',
    severity: 'major',
    title: 'Additive Bone Marrow Suppression Risk (Dual Agranulocytosis Potential)',
    titleAr: 'خطر إضافي لتثبيط نقي العظام (احتمال مزدوج لندرة المحببات)',
    mechanism: 'Both clozapine and carbamazepine independently carry a risk of agranulocytosis/bone marrow suppression; combined use increases the cumulative hematologic risk. Carbamazepine also induces CYP enzymes, potentially lowering clozapine levels and efficacy.',
    mechanismAr: 'يحمل كل من كلوزابين وكاربامازيبين بشكل مستقل خطر ندرة المحببات/تثبيط نقي العظام؛ الاستخدام المشترك يزيد الخطورة الدموية التراكمية. كما يُحفز كاربامازيبين إنزيمات CYP، مما قد يخفض مستوى كلوزابين وفعاليته.',
    clinicalEffect: 'Increased risk of agranulocytosis and bone marrow suppression; potential loss of antipsychotic efficacy due to reduced clozapine levels.',
    clinicalEffectAr: 'زيادة خطر ندرة المحببات وتثبيط نقي العظام؛ احتمال فقدان الفعالية المضادة للذهان بسبب انخفاض مستوى كلوزابين.',
    management: 'This combination is generally avoided — use an alternative mood stabilizer/anticonvulsant (e.g., valproate or lamotrigine, with their own monitoring) instead of carbamazepine in patients on clozapine.',
    managementAr: 'يُتجنب هذا الجمع بشكل عام - يُستخدم مضاد صرع/مثبت مزاج بديل (مثل فالبروات أو لاموتريجين، مع مراقبتهما الخاصة) بدلًا من كاربامازيبين عند مرضى كلوزابين.',
    evidenceLevel: 'Established'
  },
  {
    id: 'azithromycin-amiodarone',
    drug1Id: 'azithromycin',
    drug1Name: 'Azithromycin',
    drug2Id: 'amiodarone',
    drug2Name: 'Amiodarone',
    severity: 'major',
    title: 'Additive QT Prolongation Risking Torsades de Pointes',
    titleAr: 'تطاول إضافي لفترة QT يُخطر بحدوث عدم انتظام ضربات القلب الخطير',
    mechanism: 'Both azithromycin and amiodarone independently prolong the QT interval by blocking cardiac potassium channels; combined use produces additive QT prolongation.',
    mechanismAr: 'يُطوّل كل من أزيثروميسين وأميودارون فترة QT بشكل مستقل عبر حصر قنوات البوتاسيوم القلبية؛ الاستخدام المشترك يُحدث تطاولًا تراكميًا في فترة QT.',
    clinicalEffect: 'Torsades de pointes, a potentially fatal polymorphic ventricular tachycardia, particularly in patients with other QT-prolonging risk factors (hypokalemia, hypomagnesemia, underlying long QT).',
    clinicalEffectAr: 'عدم انتظام ضربات القلب البطيني متعدد الأشكال (torsades de pointes)، قد يكون قاتلًا، خاصة عند وجود عوامل خطورة أخرى لتطاول QT (نقص بوتاسيوم، نقص مغنيسيوم، تطاول QT الأساسي).',
    management: 'Obtain baseline ECG and correct electrolyte abnormalities (potassium, magnesium) before co-administration; monitor QTc closely, and avoid combination entirely if baseline QTc is already prolonged.',
    managementAr: 'يُجرى تخطيط قلب أساسي وتُصحح اضطرابات الكهارل (بوتاسيوم، مغنيسيوم) قبل الاستخدام المشترك؛ تُراقب QTc بدقة، ويُتجنب الجمع كليًا إذا كان QTc الأساسي متطاولًا بالفعل.',
    evidenceLevel: 'Established'
  },
  {
    id: 'haloperidol-ondansetron',
    drug1Id: 'haloperidol',
    drug1Name: 'Haloperidol',
    drug2Id: 'ondansetron',
    drug2Name: 'Ondansetron',
    severity: 'moderate',
    title: 'Additive QT Prolongation',
    titleAr: 'تطاول إضافي لفترة QT',
    mechanism: 'Both haloperidol and ondansetron block cardiac potassium (hERG) channels, independently prolonging the QT interval; combined use is additive.',
    mechanismAr: 'يحجب كل من هالوبيريدول وأوندانسيترون قنوات البوتاسيوم القلبية (hERG)، مما يُطوّل فترة QT بشكل مستقل؛ الاستخدام المشترك تراكمي.',
    clinicalEffect: 'Increased risk of QT prolongation and torsades de pointes, particularly in patients with other cardiac risk factors or electrolyte abnormalities.',
    clinicalEffectAr: 'زيادة خطر تطاول QT وعدم انتظام ضربات القلب الخطير، خاصة مع عوامل خطورة قلبية أخرى أو اضطرابات كهارل.',
    management: 'Use the lowest effective doses of both agents, correct electrolyte abnormalities, and obtain a baseline/follow-up ECG in patients with cardiac risk factors or receiving IV haloperidol.',
    managementAr: 'تُستخدم أقل الجرعات الفعالة لكل الدوائين، تُصحح اضطرابات الكهارل، ويُجرى تخطيط قلب أساسي/متابعة عند مرضى عوامل الخطورة القلبية أو مع هالوبيريدول الوريدي.',
    evidenceLevel: 'Established'
  },
  {
    id: 'fluoxetine-tamoxifen',
    drug1Id: 'fluoxetine',
    drug1Name: 'Fluoxetine',
    drug2Id: 'tamoxifen',
    drug2Name: 'Tamoxifen',
    severity: 'major',
    title: 'CYP2D6 Inhibition Reducing Tamoxifen Efficacy',
    titleAr: 'تثبيط CYP2D6 يقلل فعالية تاموكسيفين',
    mechanism: 'Fluoxetine is a potent CYP2D6 inhibitor, blocking conversion of tamoxifen to its active metabolite endoxifen, substantially reducing anti-estrogenic efficacy.',
    mechanismAr: 'فلوكسيتين مثبط قوي لإنزيم CYP2D6، يحجب تحويل تاموكسيفين إلى مستقلبه الفعال إندوكسيفين، مما يقلل الفعالية المضادة للإستروجين بشكل ملموس.',
    clinicalEffect: 'Reduced tamoxifen efficacy with potential for increased breast cancer recurrence risk over long-term use.',
    clinicalEffectAr: 'انخفاض فعالية تاموكسيفين مع احتمال زيادة خطر تكرار سرطان الثدي على المدى الطويل.',
    management: 'Avoid potent CYP2D6 inhibitors (fluoxetine, paroxetine, bupropion) in patients on tamoxifen; prefer venlafaxine, escitalopram, or citalopram (weak/minimal CYP2D6 inhibition) for depression or vasomotor symptom management instead.',
    managementAr: 'يُتجنب مثبطات CYP2D6 القوية (فلوكسيتين، باروكستين، بوبروبيون) عند مرضى تاموكسيفين؛ يُفضّل فينلافاكسين أو إسيتالوبرام أو سيتالوبرام (تثبيط ضعيف أو ضئيل لـ CYP2D6) لعلاج الاكتئاب أو الأعراض الوعائية الحركية بدلًا منها.',
    evidenceLevel: 'Established'
  },
  {
    id: 'rifampin-paxlovid',
    drug1Id: 'rifampin',
    drug1Name: 'Rifampin',
    drug2Id: 'paxlovid',
    drug2Name: 'Paxlovid (Nirmatrelvir/Ritonavir)',
    severity: 'critical',
    title: 'Potent CYP3A4 Induction Causing Loss of Antiviral Efficacy',
    titleAr: 'تحفيز قوي لـ CYP3A4 يسبب فقدان الفعالية المضادة للفيروس',
    mechanism: 'Rifampin is a potent CYP3A4 inducer, dramatically accelerating the metabolism of nirmatrelvir and especially ritonavir (which relies on CYP3A4 inhibition for its boosting effect), eliminating adequate antiviral drug exposure.',
    mechanismAr: 'ريفامبين محفز قوي لإنزيم CYP3A4، يُسرّع بشكل كبير استقلاب نيرماتريلفير وخاصة ريتونافير (الذي يعتمد على تثبيط CYP3A4 لتأثيره المعزز)، مما يُلغي التعرض الدوائي الكافي للمضاد الفيروسي.',
    clinicalEffect: 'Subtherapeutic Paxlovid exposure, loss of antiviral efficacy against COVID-19, and theoretical risk of promoting antiviral resistance.',
    clinicalEffectAr: 'تعرض غير كافٍ لباكسلوفيد، فقدان الفعالية المضادة لكوفيد-19، وخطر نظري لتعزيز مقاومة الفيروس.',
    management: 'Combination is contraindicated. Use an alternative COVID-19 treatment (e.g., remdesivir) in patients who require ongoing rifampin therapy (e.g., active tuberculosis).',
    managementAr: 'الجمع ممنوع. يُستخدم علاج بديل لكوفيد-19 (مثل ريمديسيفير) عند المرضى الذين يحتاجون ريفامبين المستمر (مثل مرض السل النشط).',
    evidenceLevel: 'Established'
  },
  {
    id: 'vancomycin-piperacillin_tazobactam',
    drug1Id: 'vancomycin',
    drug1Name: 'Vancomycin (IV)',
    drug2Id: 'piperacillin_tazobactam',
    drug2Name: 'Piperacillin-Tazobactam (Zosyn)',
    severity: 'major',
    title: 'Synergistic Nephrotoxicity (Acute Kidney Injury)',
    titleAr: 'سمية كلوية تآزرية (إصابة كلوية حادة)',
    mechanism: 'The combination of vancomycin and piperacillin-tazobactam has been consistently associated with significantly higher rates of acute kidney injury than either drug alone or vancomycin combined with other beta-lactams, through a mechanism not yet fully elucidated (possibly related to altered renal tubular injury marker excretion or synergistic direct tubular toxicity).',
    mechanismAr: 'ارتبط الجمع بين فانكومايسين وبيبيراسيلين-تازوباكتام باستمرار بمعدلات أعلى بشكل ملموس من الإصابة الكلوية الحادة مقارنة بكل دواء منفردًا أو فانكومايسين مع بيتا لاكتامات أخرى، من خلال آلية لم تُحدد بالكامل بعد.',
    clinicalEffect: 'Significantly increased risk of acute kidney injury compared to vancomycin combined with cefepime or meropenem.',
    clinicalEffectAr: 'زيادة ملموسة في خطر الإصابة الكلوية الحادة مقارنة بفانكومايسين مع سيفيبيم أو ميروبينيم.',
    management: 'Where clinically appropriate and local susceptibility patterns allow, consider vancomycin plus cefepime or meropenem as an alternative empiric combination; if vancomycin plus piperacillin-tazobactam is used, monitor renal function (daily creatinine) closely, especially beyond 3–4 days of combined therapy.',
    managementAr: 'حيثما كان ذلك ملائمًا سريريًا ونمط الحساسية المحلي يسمح، يُنظر في فانكومايسين مع سيفيبيم أو ميروبينيم كبديل تجريبي؛ إذا استُخدم فانكومايسين مع بيبيراسيلين-تازوباكتام، تُراقب وظائف الكلى (كرياتينين يومي) بدقة، خاصة بعد 3-4 أيام من العلاج المشترك.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'gentamicin-furosemide',
    drug1Id: 'gentamicin',
    drug1Name: 'Gentamicin',
    drug2Id: 'furosemide',
    drug2Name: 'Loop Diuretics (Furosemide / Lasix)',
    severity: 'major',
    title: 'Additive Ototoxicity and Nephrotoxicity',
    titleAr: 'سمية سمعية وكلوية إضافية',
    mechanism: 'Aminoglycosides and loop diuretics both independently damage the cochlear hair cells and renal tubules; combined use produces additive or synergistic toxicity, with loop diuretics also potentially increasing aminoglycoside penetration into the inner ear.',
    mechanismAr: 'تُلحق الأمينوغليكوزيدات ومدرات العروة الضرر بخلايا القوقعة الشعرية والأنابيب الكلوية بشكل مستقل؛ الاستخدام المشترك يُحدث سمية تراكمية أو تآزرية، وقد تزيد مدرات العروة أيضًا نفاذية الأمينوغليكوزيد إلى الأذن الداخلية.',
    clinicalEffect: 'Increased risk of irreversible hearing loss/tinnitus and acute kidney injury, particularly with prolonged aminoglycoside courses or high doses.',
    clinicalEffectAr: 'زيادة خطر فقدان السمع/طنين الأذن غير القابل للعكس والإصابة الكلوية الحادة، خاصة مع دورات الأمينوغليكوزيد المطولة أو الجرعات العالية.',
    management: 'Avoid combination when possible; if necessary, use the shortest effective aminoglycoside course, monitor serum levels (peak/trough), renal function, and consider baseline/serial audiometry for prolonged courses.',
    managementAr: 'يُتجنب الجمع إن أمكن؛ إذا لزم الأمر، تُستخدم أقصر دورة فعالة من الأمينوغليكوزيد، تُراقب المستويات في الدم (قمة/قاعدة) ووظائف الكلى، ويُنظر في قياس السمع الأساسي والمتسلسل للدورات المطولة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'acei-tmp_smx',
    drug1Id: 'ramipril_enalapril',
    drug1Name: 'ACE Inhibitors (Ramipril, Enalapril, Lisinopril)',
    drug2Id: 'trimethoprim_sulfamethoxazole',
    drug2Name: 'Trimethoprim-Sulfamethoxazole (Bactrim)',
    severity: 'major',
    title: 'Trimethoprim\'s Amiloride-like Effect Causing Severe Hyperkalemia',
    titleAr: 'تأثير تريميثوبريم المشابه للأميلورايد يسبب فرط بوتاسيوم شديد',
    mechanism: 'Trimethoprim blocks epithelial sodium channels in the distal nephron similarly to amiloride, reducing potassium excretion; combined with the reduced aldosterone-mediated potassium excretion from ACE inhibitors, this significantly increases hyperkalemia risk, especially in elderly patients.',
    mechanismAr: 'يحجب تريميثوبريم قنوات الصوديوم الطلائية في الأنبوب الكلوي البعيد بشكل مشابه للأميلورايد، مما يقلل طرح البوتاسيوم؛ مع انخفاض طرح البوتاسيوم المعتمد على الألدوستيرون من مثبطات الإنزيم المحول، يزيد هذا خطر فرط البوتاسيوم بشكل ملموس خاصة عند كبار السن.',
    clinicalEffect: 'Hyperkalemia, which can be severe and cause life-threatening cardiac arrhythmias; this combination has been associated with sudden death in retrospective studies, particularly in elderly patients.',
    clinicalEffectAr: 'فرط بوتاسيوم الدم، قد يكون شديدًا ويسبب اضطراب نظم قلب مهدد للحياة؛ ارتبط هذا المزيج بحالات وفاة مفاجئة في دراسات رجعية، خاصة عند كبار السن.',
    management: 'Use an alternative antibiotic when feasible, particularly in elderly patients or those with renal impairment already on ACE inhibitors/ARBs/potassium-sparing diuretics; if TMP-SMX is necessary, check potassium within a few days of starting therapy.',
    managementAr: 'يُستخدم مضاد حيوي بديل كلما أمكن، خاصة عند كبار السن أو مرضى القصور الكلوي الذين يستخدمون مثبطات الإنزيم المحول/حاصرات مستقبلات الأنجيوتنسين/مدرات موفرة للبوتاسيوم؛ إذا كان Bactrim ضروريًا، يُفحص البوتاسيوم خلال أيام قليلة من بدء العلاج.',
    evidenceLevel: 'Established'
  },
  {
    id: 'sucralfate-levothyroxine',
    drug1Id: 'sucralfate',
    drug1Name: 'Sucralfate',
    drug2Id: 'levothyroxine',
    drug2Name: 'Levothyroxine',
    severity: 'moderate',
    title: 'Reduced Levothyroxine Absorption',
    titleAr: 'تقليل امتصاص الليفوثيروكسين',
    mechanism: 'Sucralfate binds levothyroxine in the gastrointestinal tract, physically reducing its absorption when administered concurrently or in close temporal proximity.',
    mechanismAr: 'يرتبط سوكرالفات بالليفوثيروكسين في الجهاز الهضمي، مما يقلل امتصاصه فعليًا عند إعطائهما معًا أو بفاصل زمني قريب.',
    clinicalEffect: 'Reduced levothyroxine absorption leading to subclinical or clinical hypothyroidism despite seemingly adequate dosing.',
    clinicalEffectAr: 'تقليل امتصاص الليفوثيروكسين مما يؤدي لقصور درقي تحت إكلينيكي أو إكلينيكي رغم الجرعة التي تبدو كافية.',
    management: 'Separate administration by at least 4 hours; take levothyroxine on an empty stomach in the morning and schedule sucralfate doses accordingly, with TSH monitoring to confirm adequate absorption.',
    managementAr: 'يُفصل بين الجرعتين بمدة 4 ساعات على الأقل؛ يُعطى الليفوثيروكسين على معدة فارغة صباحًا وتُجدول جرعات سوكرالفات وفقًا لذلك، مع مراقبة TSH للتأكد من كفاية الامتصاص.',
    evidenceLevel: 'Established'
  },
  {
    id: 'dabigatran-verapamil',
    drug1Id: 'dabigatran',
    drug1Name: 'Dabigatran (Pradaxa)',
    drug2Id: 'verapamil',
    drug2Name: 'Verapamil',
    severity: 'major',
    title: 'P-glycoprotein Inhibition Increasing Dabigatran Exposure & Bleeding Risk',
    titleAr: 'تثبيط بروتين P-gp يرفع تركيز الدابيجاتران في الدم ويزيد خطر النزيف',
    mechanism: 'Dabigatran is a substrate of the P-glycoprotein (P-gp) efflux transporter. Verapamil is a potent P-gp inhibitor, reducing dabigatran efflux from enterocytes and increasing its systemic absorption and plasma concentration.',
    mechanismAr: 'الدابيجاتران ركيزة لناقل الإفراغ P-gp. الفيراباميل مثبط قوي لـ P-gp، مما يقلل إفراغ الدابيجاتران من الخلايا المعوية ويزيد امتصاصه وتركيزه في الدم.',
    clinicalEffect: 'Significantly increased dabigatran plasma levels (up to 150%), raising the risk of major bleeding, especially gastrointestinal and intracranial hemorrhage.',
    clinicalEffectAr: 'ارتفاع كبير في تركيز الدابيجاتران (حتى 150%)، مما يزيد خطر النزيف الكبير وخاصة نزيف الجهاز الهضمي والنزيف داخل المخ.',
    management: 'Reduce dabigatran dose (e.g., to 110 mg BID) when co-administered with verapamil, and separate dosing by 2 hours when possible. Avoid combination in patients with renal impairment (CrCl 30-50 mL/min). Monitor for bleeding signs.',
    managementAr: 'تقليل جرعة الدابيجاتران عند الدمج مع الفيراباميل، والفصل بينهما بساعتين إن أمكن. تجنب الدمج في مرضى القصور الكلوي. مراقبة علامات النزيف.',
    evidenceLevel: 'Established'
  },
  {
    id: 'dabigatran-amiodarone',
    drug1Id: 'dabigatran',
    drug1Name: 'Dabigatran (Pradaxa)',
    drug2Id: 'amiodarone',
    drug2Name: 'Amiodarone',
    severity: 'major',
    title: 'P-glycoprotein Inhibition Increasing Dabigatran Bleeding Risk',
    titleAr: 'تثبيط P-gp بواسطة الأميودارون يرفع خطر نزيف الدابيجاتران',
    mechanism: 'Amiodarone inhibits P-glycoprotein, reducing dabigatran clearance and increasing its plasma concentration by up to 60%.',
    mechanismAr: 'الأميودارون يثبط P-gp، مما يقلل إفراز الدابيجاتران ويرفع تركيزه في الدم بنسبة تصل إلى 60%.',
    clinicalEffect: 'Increased risk of major bleeding, particularly in elderly patients or those with reduced renal function.',
    clinicalEffectAr: 'زيادة خطر النزيف الكبير، خاصة في كبار السن أو مرضى القصور الكلوي.',
    management: 'Consider dabigatran dose reduction in renally impaired patients. Monitor renal function and bleeding signs closely. No dose adjustment typically needed if renal function is normal, but caution is warranted.',
    managementAr: 'فكر في تقليل جرعة الدابيجاتران لمرضى القصور الكلوي. مراقبة وظائف الكلى وعلامات النزيف عن قرب.',
    evidenceLevel: 'Established'
  },
  {
    id: 'prasugrel-warfarin',
    drug1Id: 'prasugrel',
    drug1Name: 'Prasugrel (Effient)',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'major',
    title: 'Combined Antiplatelet and Anticoagulant Therapy Increasing Bleeding Risk',
    titleAr: 'الجمع بين مضاد الصفائح ومضاد التخثر يزيد خطر النزيف بشكل كبير',
    mechanism: 'Prasugrel irreversibly inhibits platelet P2Y12 receptors while warfarin inhibits vitamin K-dependent clotting factor synthesis; the two mechanisms act on separate hemostatic pathways with additive bleeding risk.',
    mechanismAr: 'البراسوجريل يثبط مستقبلات P2Y12 في الصفائح بشكل لا رجعة فيه، بينما الوارفارين يثبط تخليق عوامل التخثر المعتمدة على فيتامين ك، والجمع بينهما يزيد خطر النزيف بشكل تراكمي.',
    clinicalEffect: 'Substantially increased risk of major and fatal bleeding, including intracranial hemorrhage.',
    clinicalEffectAr: 'زيادة كبيرة في خطر النزيف الكبير والقاتل بما في ذلك النزيف داخل المخ.',
    management: 'Avoid combination unless clearly indicated (e.g., mechanical valve with recent stent). If unavoidable, use the lowest effective doses, target lower INR range, use PPI co-therapy, and minimize duration of triple therapy.',
    managementAr: 'تجنب الدمج إلا لضرورة واضحة. إذا لزم الأمر، استخدم أقل جرعة فعالة، استهدف نطاق INR أقل، واستخدم مثبطات مضخة البروتون وقلل مدة العلاج الثلاثي.',
    evidenceLevel: 'Established'
  },
  {
    id: 'cocp-rifampin',
    drug1Id: 'ethinyl_estradiol_levonorgestrel',
    drug1Name: 'Ethinyl Estradiol/Levonorgestrel (Combined Oral Contraceptive)',
    drug2Id: 'rifampin',
    drug2Name: 'Rifampin',
    severity: 'major',
    title: 'CYP3A4 Induction Causing Contraceptive Failure',
    titleAr: 'تحريض إنزيم CYP3A4 يسبب فشل موانع الحمل الفموية',
    mechanism: 'Rifampin is a potent inducer of CYP3A4 and other hepatic enzymes, markedly accelerating the metabolism of ethinyl estradiol and progestins.',
    mechanismAr: 'الريفامبين محرض قوي لإنزيم CYP3A4 والإنزيمات الكبدية الأخرى، مما يسرع بشكل كبير استقلاب الإيثينيل إستراديول والبروجستين.',
    clinicalEffect: 'Significantly reduced contraceptive efficacy, breakthrough bleeding, and risk of unintended pregnancy.',
    clinicalEffectAr: 'انخفاض كبير في فعالية منع الحمل، نزيف اختراقي، وخطر الحمل غير المقصود.',
    management: 'Advise a non-hormonal backup contraceptive method (e.g., condoms) during rifampin therapy and for 28 days after discontinuation. Consider alternative contraception (IUD, depot medroxyprogesterone) for patients on prolonged rifampin/anti-TB therapy.',
    managementAr: 'ينصح باستخدام وسيلة منع حمل غير هرمونية احتياطية أثناء العلاج بالريفامبين ولمدة 28 يومًا بعد إيقافه. يفضل اللولب أو الحقن طويلة المفعول لمرضى علاج السل المطول.',
    evidenceLevel: 'Established'
  },
  {
    id: 'cocp-lamotrigine',
    drug1Id: 'ethinyl_estradiol_levonorgestrel',
    drug1Name: 'Ethinyl Estradiol/Levonorgestrel (Combined Oral Contraceptive)',
    drug2Id: 'lamotrigine',
    drug2Name: 'Lamotrigine',
    severity: 'major',
    title: 'Estrogen-Induced Glucuronidation Reducing Lamotrigine Levels',
    titleAr: 'الإستروجين يحفز تحلل اللاموتريجين ويقلل تركيزه مع خطر عودة النوبات',
    mechanism: 'Ethinyl estradiol induces UGT1A4-mediated glucuronidation of lamotrigine, reducing lamotrigine plasma concentrations by up to 50% during the active pill weeks, with a rebound rise during the pill-free week.',
    mechanismAr: 'الإيثينيل إستراديول يحفز تحلل اللاموتريجين عبر إنزيم UGT1A4، مما يقلل تركيزه في الدم بنسبة تصل إلى 50% أثناء أسابيع تناول الحبوب الفعالة، مع ارتفاع مرتد أثناء أسبوع التوقف.',
    clinicalEffect: 'Loss of seizure control during active pill use, and potential lamotrigine toxicity (dizziness, diplopia, ataxia) during the pill-free interval as levels rebound.',
    clinicalEffectAr: 'فقدان السيطرة على النوبات أثناء تناول الحبوب الفعالة، وسمية محتملة للاموتريجين أثناء أسبوع التوقف مع ارتفاع التركيز المرتد.',
    management: 'Monitor lamotrigine levels and seizure frequency closely when starting or stopping combined contraceptives; lamotrigine dose may need to be increased by up to 2-fold during active pill weeks and reduced during the pill-free week, or consider a non-hormonal/progestin-only method.',
    managementAr: 'مراقبة تركيز اللاموتريجين وتكرار النوبات عن قرب عند بدء أو إيقاف موانع الحمل المركبة؛ قد يحتاج الأمر لمضاعفة جرعة اللاموتريجين أثناء الحبوب الفعالة وتقليلها أثناء أسبوع التوقف، أو التحول لوسيلة غير هرمونية.',
    evidenceLevel: 'Established'
  },
  {
    id: 'efavirenz-cocp',
    drug1Id: 'efavirenz',
    drug1Name: 'Efavirenz',
    drug2Id: 'ethinyl_estradiol_levonorgestrel',
    drug2Name: 'Ethinyl Estradiol/Levonorgestrel (Combined Oral Contraceptive)',
    severity: 'moderate',
    title: 'CYP3A4 Induction Reducing Hormonal Contraceptive Efficacy',
    titleAr: 'إيفافيرينز يحفز CYP3A4 ويقلل فعالية موانع الحمل الهرمونية',
    mechanism: 'Efavirenz induces CYP3A4, accelerating metabolism of ethinyl estradiol and progestins and reducing their plasma levels.',
    mechanismAr: 'الإيفافيرينز يحفز إنزيم CYP3A4، مما يسرع استقلاب الإيثينيل إستراديول والبروجستين ويقلل تركيزهما في الدم.',
    clinicalEffect: 'Reduced contraceptive reliability and increased risk of unintended pregnancy.',
    clinicalEffectAr: 'انخفاض موثوقية منع الحمل وزيادة خطر الحمل غير المقصود.',
    management: 'Recommend dual contraceptive methods (barrier method plus hormonal) or an alternative non-CYP3A4-dependent method (copper IUD, depot medroxyprogesterone) for women on efavirenz-based ART.',
    managementAr: 'ينصح باستخدام وسيلتين لمنع الحمل (حاجزة مع هرمونية) أو وسيلة بديلة لا تعتمد على CYP3A4 (لولب نحاسي، حقن طويلة المفعول) للنساء على علاج يحتوي إيفافيرينز.',
    evidenceLevel: 'Established'
  },
  {
    id: 'topiramate-valproic_acid',
    drug1Id: 'topiramate',
    drug1Name: 'Topiramate',
    drug2Id: 'valproic_acid',
    drug2Name: 'Valproic Acid / Divalproex',
    severity: 'major',
    title: 'Combined Use Precipitating Hyperammonemic Encephalopathy',
    titleAr: 'الجمع بينهما قد يسبب اعتلال دماغي بسبب فرط الأمونيا في الدم',
    mechanism: 'The combination can impair hepatic mitochondrial urea cycle function and increase ammonia production/decrease clearance, even with therapeutic valproate levels and normal liver enzymes.',
    mechanismAr: 'الجمع بينهما قد يضعف وظيفة دورة اليوريا الميتوكوندرية الكبدية ويزيد إنتاج الأمونيا أو يقلل إخراجها، حتى مع مستويات فالبروات طبيعية وإنزيمات كبد سليمة.',
    clinicalEffect: 'Hyperammonemic encephalopathy presenting as acute alteration in consciousness, lethargy, vomiting, and cognitive decline; can mimic worsening seizures.',
    clinicalEffectAr: 'اعتلال دماغي بفرط الأمونيا يظهر كتغير حاد في الوعي، خمول، قيء، وتدهور إدراكي؛ قد يحاكي تفاقم النوبات.',
    management: 'Check serum ammonia level in any patient on this combination who develops altered mental status, even with normal valproate levels. Discontinue one or both agents if hyperammonemic encephalopathy is confirmed.',
    managementAr: 'افحص مستوى الأمونيا في الدم لأي مريض على هذا الدمج يصاب بتغير في الحالة الذهنية، حتى مع مستويات فالبروات طبيعية. أوقف أحد الدوائين أو كليهما عند تأكيد التشخيص.',
    evidenceLevel: 'Established'
  },
  {
    id: 'lamotrigine-valproic_acid',
    drug1Id: 'lamotrigine',
    drug1Name: 'Lamotrigine',
    drug2Id: 'valproic_acid',
    drug2Name: 'Valproic Acid / Divalproex',
    severity: 'major',
    title: 'Glucuronidation Inhibition Increasing Lamotrigine Levels and Severe Rash Risk',
    titleAr: 'فالبروات يثبط تحلل اللاموتريجين ويرفع تركيزه مع زيادة خطر الطفح الجلدي الخطير',
    mechanism: 'Valproic acid inhibits glucuronidation (UGT) of lamotrigine, approximately doubling its half-life and plasma concentration.',
    mechanismAr: 'فالبروات يثبط تحلل اللاموتريجين عبر إنزيمات UGT، مما يضاعف تقريبًا عمر النصف وتركيزه في الدم.',
    clinicalEffect: 'Markedly increased risk of serious skin reactions including Stevens-Johnson syndrome and toxic epidermal necrolysis, especially if lamotrigine is titrated too quickly.',
    clinicalEffectAr: 'زيادة كبيرة في خطر التفاعلات الجلدية الخطيرة بما في ذلك متلازمة ستيفنز جونسون والانحلال البشروي السمي، خاصة مع تسريع جرعة اللاموتريجين.',
    management: 'Use a significantly slower lamotrigine titration schedule and lower target maintenance dose (roughly half of standard) when co-administered with valproate. Educate the patient to report any new rash immediately.',
    managementAr: 'استخدم جدول تسريع أبطأ بكثير لجرعة اللاموتريجين وجرعة صيانة مستهدفة أقل (حوالي نصف الجرعة القياسية) عند الدمج مع فالبروات. يجب تثقيف المريض بالإبلاغ الفوري عن أي طفح جديد.',
    evidenceLevel: 'Established'
  },
  {
    id: 'alendronate-nsaids',
    drug1Id: 'alendronate',
    drug1Name: 'Alendronate',
    drug2Id: 'ibuprofen_ketorolac',
    drug2Name: 'Ibuprofen / Ketorolac (NSAIDs)',
    severity: 'moderate',
    title: 'Additive Gastrointestinal Mucosal Injury',
    titleAr: 'تأثير تراكمي على الغشاء المخاطي للجهاز الهضمي يزيد خطر التقرح',
    mechanism: 'Oral bisphosphonates can cause local esophageal and gastric mucosal irritation; concurrent NSAID use adds independent, systemic prostaglandin-mediated mucosal injury.',
    mechanismAr: 'البيسفوسفونات الفموية قد تسبب تهيجًا موضعيًا لبطانة المريء والمعدة؛ واستخدام مضادات الالتهاب غير الستيرويدية يضيف أذى تراكمي مستقل عبر تثبيط البروستاجلاندين.',
    clinicalEffect: 'Increased risk of gastric and esophageal ulceration, erosive esophagitis, and upper GI bleeding.',
    clinicalEffectAr: 'زيادة خطر تقرح المعدة والمريء، التهاب المريء التآكلي، ونزيف الجهاز الهضمي العلوي.',
    management: 'Use the lowest effective NSAID dose for the shortest duration; ensure correct alendronate administration (empty stomach, full glass of water, remain upright 30-60 minutes); consider a PPI for GI protection if NSAID use is prolonged.',
    managementAr: 'استخدم أقل جرعة فعالة من مضاد الالتهاب لأقصر مدة؛ تأكد من الطريقة الصحيحة لتناول الأليندرونات (على معدة فارغة، مع كوب ماء كامل، والبقاء منتصبًا 30-60 دقيقة)؛ يفكر في مثبط مضخة البروتون للحماية إذا طال استخدام مضاد الالتهاب.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'pembrolizumab-dexamethasone',
    drug1Id: 'pembrolizumab',
    drug1Name: 'Pembrolizumab (Keytruda)',
    drug2Id: 'dexamethasone',
    drug2Name: 'Dexamethasone',
    severity: 'moderate',
    title: 'Corticosteroid-Induced Blunting of Immune Checkpoint Inhibitor Efficacy',
    titleAr: 'الكورتيزون قد يقلل فعالية مثبطات نقاط التفتيش المناعية',
    mechanism: 'Pembrolizumab works by reactivating T-cell mediated anti-tumor immunity; chronic high-dose systemic corticosteroids are broadly immunosuppressive and may blunt this T-cell activation, reducing therapeutic efficacy.',
    mechanismAr: 'البيمبروليزوماب يعمل عبر إعادة تنشيط مناعة الخلايا التائية ضد الورم؛ الكورتيزون الجهازي عالي الجرعة المزمن مثبط مناعي واسع وقد يقلل تنشيط الخلايا التائية، مما يقلل الفعالية العلاجية.',
    clinicalEffect: 'Potentially reduced anti-tumor response when chronic high-dose steroids (>10 mg/day prednisone equivalent) are used for reasons unrelated to managing immune-related adverse events.',
    clinicalEffectAr: 'استجابة محتمل أن تقل ضد الورم عند استخدام جرعات عالية مزمنة من الكورتيزون لأسباب غير متعلقة بالتحكم في الأعراض المناعية الجانبية.',
    management: 'Reserve corticosteroids for managing immune-related adverse events or physiologic replacement; avoid chronic high-dose steroid use for unrelated indications if possible, and use the lowest effective dose when steroids are necessary.',
    managementAr: 'يُحفظ الكورتيزون للتحكم في الأعراض المناعية الجانبية أو كبديل فسيولوجي؛ تجنب الاستخدام المزمن عالي الجرعة لأسباب غير متعلقة إن أمكن، واستخدم أقل جرعة فعالة عند الضرورة.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'dolutegravir-calcium',
    drug1Id: 'dolutegravir',
    drug1Name: 'Dolutegravir',
    drug2Id: 'calcium_gluconate',
    drug2Name: 'Calcium / Polyvalent Cation Supplements',
    severity: 'major',
    title: 'Polyvalent Cation Chelation Reducing Dolutegravir Absorption',
    titleAr: 'الكالسيوم والكاتيونات متعددة التكافؤ تثبط امتصاص الدولوتيجرافير',
    mechanism: 'Dolutegravir chelates with polyvalent cations (calcium, magnesium, iron, aluminum, zinc) in the gastrointestinal tract, forming insoluble complexes that markedly reduce its oral absorption.',
    mechanismAr: 'الدولوتيجرافير يتشيلط مع الكاتيونات متعددة التكافؤ (كالسيوم، مغنيسيوم، حديد، ألمنيوم، زنك) في الجهاز الهضمي، مكونًا مركبات غير قابلة للذوبان تقلل امتصاصه الفموي بشكل كبير.',
    clinicalEffect: 'Subtherapeutic dolutegravir levels, risking virologic failure and development of HIV integrase inhibitor resistance.',
    clinicalEffectAr: 'مستويات دواء غير فعالة، مما يهدد بفشل علاج الفيروس وتطور مقاومة لمثبطات الإنتغراز.',
    management: 'Administer dolutegravir 2 hours before or 6 hours after calcium/mineral supplements, or give together with food if a simultaneous dose is unavoidable. Counsel patients explicitly on supplement timing.',
    managementAr: 'يُعطى الدولوتيجرافير قبل مكملات الكالسيوم/المعادن بساعتين أو بعدها بـ6 ساعات، أو يُعطى معها مع الطعام إذا تعذر الفصل الزمني. يجب تثقيف المريض بدقة حول توقيت المكملات.',
    evidenceLevel: 'Established'
  },
  {
    id: 'pregabalin-morphine',
    drug1Id: 'pregabalin',
    drug1Name: 'Pregabalin',
    drug2Id: 'morphine',
    drug2Name: 'Morphine',
    severity: 'major',
    title: 'Additive CNS and Respiratory Depression',
    titleAr: 'تأثير تراكمي على الجهاز العصبي المركزي ويسبب تثبيطًا تنفسيًا',
    mechanism: 'Pregabalin and opioids both depress the central nervous system through independent mechanisms (calcium channel modulation vs. mu-opioid receptor agonism), producing additive sedation and respiratory depression.',
    mechanismAr: 'البريجابالين والأفيونيات كلاهما يثبط الجهاز العصبي المركزي عبر آليات منفصلة، مما ينتج تثبيطًا تراكميًا للتخدير والتنفس.',
    clinicalEffect: 'Profound sedation, respiratory depression, coma, and death, particularly in opioid-naive patients or at higher doses of either drug.',
    clinicalEffectAr: 'تخدير شديد، تثبيط تنفسي، غيبوبة، وقد يؤدي للوفاة، خاصة في المرضى غير المعتادين على الأفيونيات أو بجرعات عالية.',
    management: 'Use the lowest effective doses of both agents, start opioids at reduced doses when adding to existing pregabalin therapy, and monitor closely for sedation and respiratory status, especially during initiation and dose titration.',
    managementAr: 'استخدم أقل جرعة فعالة من كلا الدوائين، ابدأ الأفيونيات بجرعة مخفضة عند إضافتها لعلاج بريجابالين قائم، وراقب التخدير والحالة التنفسية عن قرب خاصة عند البدء وتعديل الجرعة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'sofosbuvir_velpatasvir-amiodarone',
    drug1Id: 'sofosbuvir_velpatasvir',
    drug1Name: 'Sofosbuvir/Velpatasvir (Epclusa)',
    drug2Id: 'amiodarone',
    drug2Name: 'Amiodarone',
    severity: 'critical',
    title: 'Severe Symptomatic Bradycardia (FDA Boxed Warning)',
    titleAr: 'بطء شديد في ضربات القلب مع أعراض (تحذير FDA الصارم)',
    mechanism: 'The mechanism is not fully established but is believed to involve an unidentified pharmacodynamic interaction affecting cardiac conduction when sofosbuvir-containing regimens are combined with amiodarone.',
    mechanismAr: 'الآلية غير مفهومة بالكامل، لكن يُعتقد أنها تفاعل دوائي ديناميكي غير محدد يؤثر على التوصيل القلبي عند الجمع بين أنظمة تحتوي سوفوسبوفير والأميودارون.',
    clinicalEffect: 'Severe, potentially fatal symptomatic bradycardia, including cases requiring pacemaker insertion; onset can occur within hours to days or up to 2 weeks after starting therapy, and even longer after stopping amiodarone given its long half-life.',
    clinicalEffectAr: 'بطء شديد في ضربات القلب مصحوب بأعراض وقد يكون قاتلاً، في بعض الحالات تطلب تركيب جهاز تنظيم ضربات القلب؛ قد يحدث خلال ساعات إلى أسبوعين من بدء العلاج أو حتى بعد إيقاف الأميودارون لطول عمره النصفي.',
    management: 'Coadministration is contraindicated. If no alternative antiarrhythmic exists and the combination is unavoidable, perform cardiac monitoring in an inpatient setting for the first 48 hours, then continue outpatient heart rate monitoring for at least 2 weeks.',
    managementAr: 'الجمع بينهما مضاد استطباب. إذا تعذر وجود بديل، يجب المراقبة القلبية داخل المستشفى أول 48 ساعة، ثم متابعة معدل ضربات القلب خارجيًا لمدة أسبوعين على الأقل.',
    evidenceLevel: 'Established'
  },
  {
    id: 'tolvaptan-clarithromycin',
    drug1Id: 'tolvaptan',
    drug1Name: 'Tolvaptan',
    drug2Id: 'clarithromycin',
    drug2Name: 'Clarithromycin',
    severity: 'critical',
    title: 'CYP3A4 Inhibition Causing Severe Tolvaptan Toxicity',
    titleAr: 'كلاريثروميسين يثبط CYP3A4 ويسبب سمية شديدة للتولفابتان',
    mechanism: 'Tolvaptan is extensively metabolized by CYP3A4. Clarithromycin, a potent CYP3A4 inhibitor, can increase tolvaptan exposure several-fold.',
    mechanismAr: 'التولفابتان يتم استقلابه بشكل واسع عبر CYP3A4. الكلاريثروميسين مثبط قوي لهذا الإنزيم، ويمكن أن يرفع تركيز التولفابتان عدة أضعاف.',
    clinicalEffect: 'Excessive aquaresis leading to severe dehydration, hypotension, and dangerously rapid correction of hyponatremia with risk of osmotic demyelination syndrome.',
    clinicalEffectAr: 'إفراز مائي مفرط يؤدي لجفاف شديد، هبوط ضغط، وتصحيح سريع خطير لنقص الصوديوم مع خطر متلازمة إزالة الميالين الأسموزي.',
    management: 'Coadministration with strong CYP3A4 inhibitors is contraindicated. Use an alternative non-interacting antibiotic (e.g., azithromycin with caution or a non-macrolide) if infection treatment is needed during tolvaptan therapy.',
    managementAr: 'الجمع مع مثبطات CYP3A4 القوية مضاد استطباب. استخدم مضادًا حيويًا بديلاً لا يتفاعل إذا لزم علاج عدوى أثناء العلاج بالتولفابتان.',
    evidenceLevel: 'Established'
  },
  {
    id: 'ivabradine-diltiazem',
    drug1Id: 'ivabradine',
    drug1Name: 'Ivabradine',
    drug2Id: 'diltiazem',
    drug2Name: 'Diltiazem',
    severity: 'major',
    title: 'Additive Bradycardia with Contraindicated Combination',
    titleAr: 'تأثير تراكمي لبطء ضربات القلب مع دمج مضاد استطباب',
    mechanism: 'Ivabradine reduces heart rate by inhibiting the If current in the sinoatrial node; diltiazem is a non-dihydropyridine calcium channel blocker with independent negative chronotropic effects, and also moderately inhibits CYP3A4, increasing ivabradine exposure.',
    mechanismAr: 'الإيفابرادين يقلل معدل ضربات القلب عبر تثبيط تيار If في العقدة الجيبية الأذينية؛ الديلتيازيم حاصر قنوات كالسيوم له تأثير مستقل مبطئ لضربات القلب، ويثبط أيضًا CYP3A4 معتدلًا مما يرفع تركيز الإيفابرادين.',
    clinicalEffect: 'Severe bradycardia, heart block, and hemodynamic compromise.',
    clinicalEffectAr: 'بطء شديد في ضربات القلب، حصار قلبي، وتدهور في الديناميكا الدموية.',
    management: 'Coadministration is contraindicated. Use an alternative rate-control or antianginal agent that does not combine CYP3A4 inhibition with negative chronotropy.',
    managementAr: 'الجمع بينهما مضاد استطباب. استخدم دواءً بديلاً للتحكم في معدل ضربات القلب لا يجمع بين تثبيط CYP3A4 وتأثير إبطاء القلب.',
    evidenceLevel: 'Established'
  },
  {
    id: 'ivabradine-verapamil',
    drug1Id: 'ivabradine',
    drug1Name: 'Ivabradine',
    drug2Id: 'verapamil',
    drug2Name: 'Verapamil',
    severity: 'major',
    title: 'Additive Bradycardia with Contraindicated Combination',
    titleAr: 'تأثير تراكمي لبطء ضربات القلب مع دمج مضاد استطباب',
    mechanism: 'Verapamil combines independent negative chronotropic activity with moderate CYP3A4 inhibition, which increases ivabradine plasma concentration and further potentiates heart-rate-lowering effects.',
    mechanismAr: 'الفيراباميل يجمع بين تأثير مستقل مبطئ لضربات القلب وتثبيط معتدل لـ CYP3A4، مما يرفع تركيز الإيفابرادين ويعزز تأثيره المبطئ لضربات القلب.',
    clinicalEffect: 'Severe bradycardia and conduction block.',
    clinicalEffectAr: 'بطء شديد في ضربات القلب وحصار في التوصيل القلبي.',
    management: 'Coadministration is contraindicated; select an alternative agent for rate or blood pressure control.',
    managementAr: 'الجمع بينهما مضاد استطباب؛ يُختار دواء بديل للتحكم في معدل ضربات القلب أو ضغط الدم.',
    evidenceLevel: 'Established'
  },
  {
    id: 'isotretinoin-doxycycline',
    drug1Id: 'isotretinoin',
    drug1Name: 'Isotretinoin',
    drug2Id: 'doxycycline',
    drug2Name: 'Doxycycline',
    severity: 'major',
    title: 'Combined Risk of Pseudotumor Cerebri (Idiopathic Intracranial Hypertension)',
    titleAr: 'الجمع بينهما يزيد خطر ورم المخ الكاذب (ارتفاع ضغط المخ الحميد)',
    mechanism: 'Both isotretinoin and tetracyclines (including doxycycline) are independently associated with increased intracranial pressure; the mechanism is not fully elucidated but the combined risk is well documented and considered additive/synergistic.',
    mechanismAr: 'كل من الآيزوتريتينوين والتتراسيكلينات (بما فيها الدوكسيسيكلين) مرتبطان بشكل مستقل بزيادة ضغط المخ؛ الآلية غير مفهومة بالكامل لكن الخطر المشترك موثق جيدًا ويعتبر تراكميًا.',
    clinicalEffect: 'Pseudotumor cerebri presenting with severe headache, papilledema, visual disturbances, nausea, and vomiting; can cause permanent vision loss if untreated.',
    clinicalEffectAr: 'ورم المخ الكاذب يظهر بصداع شديد، وذمة حليمية، اضطرابات بصرية، غثيان وقيء؛ قد يسبب فقدان بصر دائم إن لم يعالج.',
    management: 'Coadministration is contraindicated. Use an alternative antibiotic class (e.g., a macrolide if appropriate) for any infection requiring treatment during isotretinoin therapy, and educate patients to report headache or visual changes immediately.',
    managementAr: 'الجمع بينهما مضاد استطباب. استخدم فئة مضاد حيوي بديلة لأي عدوى تتطلب علاجًا أثناء العلاج بالآيزوتريتينوين، وتثقيف المريض بالإبلاغ الفوري عن الصداع أو تغيرات الرؤية.',
    evidenceLevel: 'Established'
  },
  {
    id: 'daptomycin-statins',
    drug1Id: 'daptomycin',
    drug1Name: 'Daptomycin',
    drug2Id: 'atorvastatin',
    drug2Name: 'Atorvastatin / Simvastatin (Statins)',
    severity: 'moderate',
    title: 'Additive Risk of Myopathy and Rhabdomyolysis',
    titleAr: 'تأثير تراكمي يزيد خطر اعتلال العضلات وانحلالها',
    mechanism: 'Daptomycin itself carries a risk of skeletal muscle toxicity (elevated CPK, myopathy) independent of statins; concurrent statin use, which also causes dose-dependent myopathy, produces additive musculoskeletal toxicity risk.',
    mechanismAr: 'الدابتوميسين بذاته يحمل خطر سمية للعضلات الهيكلية (ارتفاع إنزيم CPK، اعتلال عضلي) بشكل مستقل عن الستاتينات؛ استخدام الستاتينات المصاحب الذي يسبب أيضًا اعتلالاً عضليًا يضيف خطرًا تراكميًا.',
    clinicalEffect: 'Increased risk of myopathy, markedly elevated creatine phosphokinase (CPK), and rhabdomyolysis.',
    clinicalEffectAr: 'زيادة خطر اعتلال العضلات، ارتفاع كبير في إنزيم CPK، وانحلال العضلات المخططة.',
    management: 'Consider temporarily withholding the statin during daptomycin therapy if clinically feasible. Monitor baseline and weekly CPK levels throughout daptomycin treatment, and discontinue daptomycin if CPK rises significantly with muscle symptoms.',
    managementAr: 'يُفكر في إيقاف الستاتين مؤقتًا أثناء العلاج بالدابتوميسين إن أمكن سريريًا. مراقبة إنزيم CPK الأساسي والأسبوعي طوال فترة العلاج، وإيقاف الدابتوميسين إذا ارتفع الإنزيم بشكل كبير مع أعراض عضلية.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'alteplase-heparin',
    drug1Id: 'alteplase',
    drug1Name: 'Alteplase (tPA)',
    drug2Id: 'heparin_unfractionated',
    drug2Name: 'Heparin (Unfractionated)',
    severity: 'critical',
    title: 'Combined Thrombolytic and Anticoagulant Therapy Markedly Increasing Bleeding Risk',
    titleAr: 'الجمع بين الحال للخثرة والهيبارين يزيد خطر النزيف بشكل كبير',
    mechanism: 'Alteplase lyses existing fibrin clots while heparin independently prevents new clot formation by inhibiting thrombin and factor Xa; concurrent use removes two independent layers of hemostatic protection simultaneously.',
    mechanismAr: 'الألتيبلاز يحلل الخثرات الموجودة بينما الهيبارين يمنع بشكل مستقل تكوين خثرات جديدة عبر تثبيط الثرومبين والعامل Xa؛ الاستخدام المتزامن يزيل طبقتين مستقلتين من الحماية الدموية في آن واحد.',
    clinicalEffect: 'Significantly increased risk of major hemorrhage, including intracranial hemorrhage, particularly in the first 24 hours after thrombolysis for acute ischemic stroke.',
    clinicalEffectAr: 'زيادة كبيرة في خطر النزيف الكبير، بما في ذلك النزيف داخل المخ، خاصة في أول 24 ساعة بعد إذابة الخثرة لجلطة دماغية حادة.',
    management: 'Avoid anticoagulants (including heparin and antiplatelets) for at least 24 hours after alteplase administration for ischemic stroke, and confirm a repeat CT scan showing no hemorrhage before initiating them. In acute MI/PE protocols where concurrent heparin is indicated, follow strict weight-based dosing and aPTT monitoring.',
    managementAr: 'تجنب مضادات التخثر (بما فيها الهيبارين ومضادات الصفائح) لمدة 24 ساعة على الأقل بعد إعطاء الألتيبلاز للسكتة الدماغية الإقفارية، والتأكد من أشعة مقطعية متكررة لا تظهر نزيفًا قبل بدئها. في بروتوكولات احتشاء القلب الحاد حيث يُشار للهيبارين المتزامن، يجب اتباع جرعات دقيقة حسب الوزن ومراقبة aPTT.',
    evidenceLevel: 'Established'
  },
  {
    id: 'digoxin-verapamil',
    drug1Id: 'digoxin',
    drug1Name: 'Digoxin',
    drug2Id: 'verapamil',
    drug2Name: 'Verapamil',
    severity: 'major',
    title: 'P-glycoprotein Inhibition Increasing Digoxin Levels and Toxicity Risk',
    titleAr: 'فيراباميل يثبط P-gp ويرفع تركيز الديجوكسين مع خطر التسمم',
    mechanism: 'Verapamil inhibits P-glycoprotein-mediated renal and biliary excretion of digoxin and also reduces its volume of distribution, increasing serum digoxin concentration by 50-75%. Verapamil also independently slows AV nodal conduction, additive to digoxin.',
    mechanismAr: 'الفيراباميل يثبط إفراز الديجوكسين الكلوي والصفراوي عبر P-gp ويقلل أيضًا حجم توزيعه، مما يرفع تركيزه في الدم بنسبة 50-75%. كما يبطئ الفيراباميل التوصيل الأذيني البطيني بشكل مستقل ومضاف لتأثير الديجوكسين.',
    clinicalEffect: 'Digoxin toxicity (nausea, visual disturbances, arrhythmias) and severe bradycardia or AV block from additive nodal blockade.',
    clinicalEffectAr: 'تسمم بالديجوكسين (غثيان، اضطرابات بصرية، اضطرابات نظم) وبطء شديد في ضربات القلب أو حصار أذيني بطيني من التأثير التراكمي.',
    management: 'Reduce digoxin dose by approximately 50% when starting verapamil, and monitor digoxin levels, heart rate, and for signs of toxicity. Adjust further based on levels and clinical response.',
    managementAr: 'تقليل جرعة الديجوكسين بنحو 50% عند بدء الفيراباميل، ومراقبة مستوى الديجوكسين ومعدل ضربات القلب وعلامات التسمم. التعديل بناءً على المستويات والاستجابة السريرية.',
    evidenceLevel: 'Established'
  },
  {
    id: 'digoxin-spironolactone',
    drug1Id: 'digoxin',
    drug1Name: 'Digoxin',
    drug2Id: 'spironolactone',
    drug2Name: 'Spironolactone',
    severity: 'moderate',
    title: 'Increased Digoxin Levels and Laboratory Assay Interference',
    titleAr: 'سبيرونولاكتون يرفع تركيز الديجوكسين ويتداخل مع الفحص المخبري',
    mechanism: 'Spironolactone and its metabolite canrenone can reduce the renal tubular secretion of digoxin, increasing its serum concentration; canrenone can also cross-react with some digoxin radioimmunoassays, causing a spuriously elevated reported level.',
    mechanismAr: 'سبيرونولاكتون ومستقلبه كانرينون قد يقللان إفراز الديجوكسين الأنبوبي الكلوي، مما يرفع تركيزه في الدم؛ وقد يتفاعل الكانرينون مع بعض فحوصات الديجوكسين المناعية الإشعاعية مسببًا قراءة مرتفعة زائفة.',
    clinicalEffect: 'Risk of true digoxin toxicity as well as potential confusion from a falsely elevated assay result not reflecting true clinical toxicity.',
    clinicalEffectAr: 'خطر تسمم حقيقي بالديجوكسين بالإضافة لاحتمال التباس بسبب نتيجة فحص مرتفعة زائفة لا تعكس التسمم الحقيقي الفعلي.',
    management: 'Monitor digoxin levels and clinical signs of toxicity; interpret unexpectedly high digoxin levels in the context of the patient\'s actual clinical picture, and confirm with an alternate assay method if toxicity is suspected but clinical findings are inconsistent.',
    managementAr: 'مراقبة مستوى الديجوكسين والعلامات السريرية للتسمم؛ تفسير أي ارتفاع غير متوقع في الفحص في سياق الصورة السريرية الفعلية للمريض، والتأكد بفحص بديل إذا اشتبه بالتسمم مع عدم تطابق السريريات.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'carbamazepine-warfarin',
    drug1Id: 'carbamazepine',
    drug1Name: 'Carbamazepine',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'major',
    title: 'CYP450 Induction Reducing Warfarin Anticoagulant Effect',
    titleAr: 'كاربامازيبين يحفز إنزيمات الكبد ويقلل تأثير الوارفارين المضاد للتخثر',
    mechanism: 'Carbamazepine is a potent inducer of CYP3A4, CYP1A2, and CYP2C9, accelerating warfarin metabolism and substantially reducing its anticoagulant effect.',
    mechanismAr: 'كاربامازيبين محرض قوي لإنزيمات CYP3A4 وCYP1A2 وCYP2C9، مما يسرع استقلاب الوارفارين ويقلل تأثيره المضاد للتخثر بشكل كبير.',
    clinicalEffect: 'Subtherapeutic INR and loss of anticoagulation, risking thromboembolic events (stroke, DVT, PE) in patients who need anticoagulation.',
    clinicalEffectAr: 'انخفاض INR دون المستوى العلاجي وفقدان تأثير مضاد التخثر، مما يهدد بأحداث جلطية (سكتة، جلطة وريدية، انسداد رئوي).',
    management: 'Monitor INR closely (weekly initially) when starting or stopping carbamazepine in a patient on warfarin; anticipate the need for a substantially higher warfarin dose during concurrent carbamazepine therapy, with dose reduction needed if carbamazepine is discontinued.',
    managementAr: 'مراقبة INR عن قرب (أسبوعيًا في البداية) عند بدء أو إيقاف كاربامازيبين لمريض على وارفارين؛ توقع الحاجة لجرعة وارفارين أعلى بكثير أثناء العلاج المتزامن، مع تقليل الجرعة إذا أوقف الكاربامازيبين.',
    evidenceLevel: 'Established'
  },
  {
    id: 'allopurinol-warfarin',
    drug1Id: 'allopurinol',
    drug1Name: 'Allopurinol',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'moderate',
    title: 'CYP450 Inhibition Potentiating Warfarin Anticoagulant Effect',
    titleAr: 'ألوبورينول يثبط إنزيمات الكبد ويعزز تأثير الوارفارين المضاد للتخثر',
    mechanism: 'Allopurinol and its active metabolite oxypurinol inhibit hepatic microsomal enzymes involved in warfarin metabolism, slowing its clearance.',
    mechanismAr: 'ألوبورينول ومستقلبه النشط أوكسيبورينول يثبطان إنزيمات الكبد الميكروسومية المشاركة في استقلاب الوارفارين، مما يبطئ إخراجه.',
    clinicalEffect: 'Elevated INR and increased bleeding risk.',
    clinicalEffectAr: 'ارتفاع INR وزيادة خطر النزيف.',
    management: 'Monitor INR more frequently when starting or adjusting allopurinol dose in a patient on warfarin, and adjust warfarin dose accordingly.',
    managementAr: 'مراقبة INR بشكل أكثر تكرارًا عند بدء أو تعديل جرعة ألوبورينول لمريض على وارفارين، وتعديل جرعة الوارفارين تبعًا لذلك.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'fluoxetine-tramadol',
    drug1Id: 'fluoxetine',
    drug1Name: 'Fluoxetine',
    drug2Id: 'tramadol',
    drug2Name: 'Tramadol',
    severity: 'major',
    title: 'Serotonin Syndrome Risk with Additional CYP2D6 Interaction',
    titleAr: 'خطر متلازمة السيروتونين مع تفاعل إضافي عبر CYP2D6',
    mechanism: 'Tramadol inhibits serotonin and norepinephrine reuptake in addition to weak mu-opioid agonism; fluoxetine is both a potent serotonin reuptake inhibitor and a strong CYP2D6 inhibitor that blocks tramadol conversion to its active opioid metabolite, increasing parent drug levels with serotonergic activity.',
    mechanismAr: 'الترامادول يثبط إعادة امتصاص السيروتونين والنورأدرينالين بالإضافة لتأثير أفيوني ضعيف؛ الفلوكستين مثبط قوي لإعادة امتصاص السيروتونين ومثبط قوي لإنزيم CYP2D6 الذي يمنع تحويل الترامادول لمستقلبه الأفيوني النشط، مما يرفع مستوى الدواء الأصلي ذو النشاط السيروتونيني.',
    clinicalEffect: 'Serotonin syndrome (agitation, hyperthermia, tremor, clonus, autonomic instability) and increased seizure risk from both agents lowering seizure threshold.',
    clinicalEffectAr: 'متلازمة السيروتونين (هياج، ارتفاع حرارة، رعشة، رمع عضلي، عدم استقرار الجهاز العصبي اللاإرادي) وزيادة خطر النوبات من كلا الدوائين لخفض عتبة التشنج.',
    management: 'Avoid combination when possible; if necessary, use the lowest effective tramadol dose, educate the patient on serotonin syndrome symptoms, and monitor closely, particularly during initiation or dose increases.',
    managementAr: 'تجنب الدمج إن أمكن؛ إذا لزم الأمر، استخدم أقل جرعة فعالة من الترامادول، وتثقيف المريض بأعراض متلازمة السيروتونين، والمراقبة عن قرب خاصة عند البدء أو زيادة الجرعة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'ondansetron-amiodarone',
    drug1Id: 'ondansetron',
    drug1Name: 'Ondansetron',
    drug2Id: 'amiodarone',
    drug2Name: 'Amiodarone',
    severity: 'major',
    title: 'Additive QT Interval Prolongation',
    titleAr: 'تأثير تراكمي لإطالة فترة QT',
    mechanism: 'Both ondansetron and amiodarone independently block cardiac potassium channels (IKr) and prolong the QT interval; concurrent use produces additive QT prolongation.',
    mechanismAr: 'كل من الأوندانسيترون والأميودارون يثبطان قنوات البوتاسيوم القلبية بشكل مستقل ويطيلان فترة QT؛ الاستخدام المتزامن ينتج إطالة تراكمية.',
    clinicalEffect: 'Increased risk of Torsades de Pointes and other life-threatening ventricular arrhythmias, particularly with additional risk factors (hypokalemia, hypomagnesemia, bradycardia).',
    clinicalEffectAr: 'زيادة خطر تسرع القلب البطيني من نوع تورساد دي بوينت واضطرابات نظم بطينية أخرى مهددة للحياة، خاصة مع عوامل خطر إضافية.',
    management: 'Obtain a baseline ECG and correct electrolyte abnormalities (potassium, magnesium) before and during concurrent use; consider an alternative antiemetic (e.g., metoclopramide, dexamethasone) in patients with baseline QT prolongation or other risk factors.',
    managementAr: 'إجراء تخطيط قلب أساسي وتصحيح اضطرابات الكهارل قبل وأثناء الاستخدام المتزامن؛ يُفكر في مضاد قيء بديل للمرضى ذوي إطالة QT أساسية أو عوامل خطر أخرى.',
    evidenceLevel: 'Established'
  },
  {
    id: 'hydroxychloroquine-azithromycin',
    drug1Id: 'hydroxychloroquine',
    drug1Name: 'Hydroxychloroquine',
    drug2Id: 'azithromycin',
    drug2Name: 'Azithromycin',
    severity: 'major',
    title: 'Additive QT Interval Prolongation',
    titleAr: 'تأثير تراكمي لإطالة فترة QT',
    mechanism: 'Both hydroxychloroquine and azithromycin independently prolong the QT interval via cardiac potassium channel blockade; concurrent use has additive effects on ventricular repolarization.',
    mechanismAr: 'كل من هيدروكسي كلوروكين والأزيثروميسين يطيلان فترة QT بشكل مستقل عبر تثبيط قنوات البوتاسيوم القلبية؛ الاستخدام المتزامن له تأثير تراكمي على إعادة استقطاب البطينين.',
    clinicalEffect: 'Increased risk of Torsades de Pointes, particularly in patients with structural heart disease, electrolyte abnormalities, or other QT-prolonging comorbidities/medications.',
    clinicalEffectAr: 'زيادة خطر تسرع القلب البطيني تورساد دي بوينت، خاصة في مرضى أمراض القلب البنيوية أو اضطرابات الكهارل أو أدوية أخرى مطيلة لـQT.',
    management: 'Obtain baseline ECG before starting the combination in patients with cardiac risk factors; avoid in patients with known baseline QT prolongation; correct electrolyte abnormalities and monitor ECG during treatment if the combination is necessary.',
    managementAr: 'إجراء تخطيط قلب أساسي قبل بدء الدمج في مرضى عوامل الخطر القلبية؛ تجنب في مرضى إطالة QT المعروفة؛ تصحيح اضطرابات الكهارل ومراقبة تخطيط القلب أثناء العلاج إذا لزم الدمج.',
    evidenceLevel: 'Established'
  },
  {
    id: 'losartan-ramipril',
    drug1Id: 'losartan',
    drug1Name: 'Losartan',
    drug2Id: 'ramipril_enalapril',
    drug2Name: 'Ramipril / Enalapril (ACE Inhibitors)',
    severity: 'major',
    title: 'Dual RAAS Blockade Increasing Hyperkalemia and Renal Failure Risk',
    titleAr: 'الحصار المزدوج لمحور الرينين أنجيوتنسين يزيد خطر فرط البوتاسيوم والفشل الكلوي',
    mechanism: 'Combining an ARB with an ACE inhibitor produces more complete blockade of the renin-angiotensin-aldosterone system than either agent alone, without proven added cardiovascular benefit in most populations, while compounding the risk of hyperkalemia and reduced renal perfusion.',
    mechanismAr: 'الجمع بين حاصر مستقبلات الأنجيوتنسين ومثبط الإنزيم المحول يعطي حصارًا أكثر اكتمالاً لمحور الرينين أنجيوتنسين ألدوستيرون من أي دواء بمفرده، دون فائدة قلبية وعائية مثبتة إضافية في معظم الحالات، مع زيادة خطر فرط البوتاسيوم وانخفاض التروية الكلوية.',
    clinicalEffect: 'Hyperkalemia, acute kidney injury, and symptomatic hypotension; the ONTARGET trial demonstrated increased adverse renal outcomes with dual therapy.',
    clinicalEffectAr: 'فرط بوتاسيوم الدم، إصابة كلوية حادة، وهبوط ضغط مصحوب بأعراض؛ أظهرت دراسة ONTARGET زيادة النتائج الكلوية الضارة مع العلاج المزدوج.',
    management: 'Avoid routine dual ACE inhibitor/ARB therapy; reserve combination only for select refractory proteinuric renal disease under close specialist supervision with frequent potassium and creatinine monitoring. Generally use one RAAS blocker at a time.',
    managementAr: 'تجنب العلاج المزدوج الروتيني؛ يُحفظ الدمج فقط لحالات مختارة من أمراض الكلى البروتينية المقاومة تحت إشراف دقيق من أخصائي مع مراقبة متكررة للبوتاسيوم والكرياتينين. يُفضل استخدام دواء واحد من هذا المحور في كل مرة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'etanercept-azathioprine',
    drug1Id: 'etanercept',
    drug1Name: 'Etanercept',
    drug2Id: 'azathioprine',
    drug2Name: 'Azathioprine',
    severity: 'major',
    title: 'Combined Immunosuppression Increasing Serious Infection and Malignancy Risk',
    titleAr: 'الجمع بين مثبطين مناعيين يزيد خطر العدوى الخطيرة والأورام',
    mechanism: 'Etanercept (TNF-alpha inhibition) and azathioprine (purine synthesis inhibition affecting lymphocyte proliferation) suppress immune function through independent pathways, and their combination produces more profound immunosuppression than either agent alone.',
    mechanismAr: 'إيتانرسبت (تثبيط عامل نخر الورم ألفا) وآزاثيوبرين (تثبيط تخليق البيورين المؤثر على تكاثر الخلايا الليمفاوية) يثبطان المناعة عبر مسارات مستقلة، والجمع بينهما ينتج تثبيطًا مناعيًا أعمق من أي دواء بمفرده.',
    clinicalEffect: 'Increased risk of serious and opportunistic infections, reactivation of latent tuberculosis or hepatitis B, and a possible increased risk of lymphoma, particularly hepatosplenic T-cell lymphoma.',
    clinicalEffectAr: 'زيادة خطر العدوى الخطيرة والانتهازية، إعادة تنشيط السل الكامن أو التهاب الكبد B، وخطر محتمل متزايد لللمفوما خاصة لمفوما الخلايا التائية الكبدية الطحالية.',
    management: 'This combination is generally not recommended; avoid combining TNF inhibitors with azathioprine outside of specific specialist-directed protocols. Screen for latent TB and viral hepatitis before starting either agent, and monitor closely for infection.',
    managementAr: 'هذا الدمج غير موصى به عمومًا؛ تجنب الجمع بين مثبطات TNF والآزاثيوبرين خارج بروتوكولات محددة بإشراف أخصائي. فحص السل الكامن والتهاب الكبد الفيروسي قبل بدء أي دواء، والمراقبة الدقيقة للعدوى.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'methotrexate-omeprazole',
    drug1Id: 'methotrexate',
    drug1Name: 'Methotrexate',
    drug2Id: 'omeprazole',
    drug2Name: 'Omeprazole / Esomeprazole (PPIs)',
    severity: 'moderate',
    title: 'Reduced Renal Clearance of High-Dose Methotrexate',
    titleAr: 'مثبطات مضخة البروتون تقلل إخراج الميثوتريكسيت عالي الجرعة من الكلى',
    mechanism: 'Proton pump inhibitors can inhibit renal tubular transport of methotrexate (via organic anion transporters), delaying its elimination, particularly relevant with high-dose methotrexate used in oncology.',
    mechanismAr: 'مثبطات مضخة البروتون قد تثبط النقل الأنبوبي الكلوي للميثوتريكسيت، مما يؤخر إخراجه، وهو مهم بشكل خاص مع جرعات الميثوتريكسيت العالية المستخدمة في الأورام.',
    clinicalEffect: 'Delayed methotrexate clearance, prolonged elevated serum levels, and increased risk of methotrexate toxicity (myelosuppression, mucositis, nephrotoxicity).',
    clinicalEffectAr: 'تأخر إخراج الميثوتريكسيت، ارتفاع مستمر لمستواه في الدم، وزيادة خطر سميته (تثبيط نخاع العظم، التهاب الغشاء المخاطي، سمية كلوية).',
    management: 'Consider temporarily withholding the PPI during high-dose methotrexate cycles, or switch to an H2-receptor antagonist. For low-dose weekly methotrexate (e.g., rheumatoid arthritis), the interaction is less clinically significant but renal function should still be monitored.',
    managementAr: 'يُفكر في إيقاف مثبط مضخة البروتون مؤقتًا أثناء دورات الميثوتريكسيت عالي الجرعة، أو التحول لحاصر مستقبلات H2. مع الجرعة الأسبوعية المنخفضة، التفاعل أقل أهمية سريريًا لكن يجب متابعة وظائف الكلى.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'imatinib-warfarin',
    drug1Id: 'imatinib',
    drug1Name: 'Imatinib',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'major',
    title: 'CYP3A4/CYP2C9 Inhibition Potentiating Warfarin Effect',
    titleAr: 'إيماتينيب يثبط إنزيمات الكبد ويعزز تأثير الوارفارين',
    mechanism: 'Imatinib inhibits CYP3A4 and CYP2C9, the primary enzymes responsible for warfarin metabolism, reducing its clearance and increasing anticoagulant effect.',
    mechanismAr: 'إيماتينيب يثبط إنزيمي CYP3A4 وCYP2C9، المسؤولين الرئيسيين عن استقلاب الوارفارين، مما يقلل إخراجه ويزيد تأثيره المضاد للتخثر.',
    clinicalEffect: 'Elevated INR and increased bleeding risk.',
    clinicalEffectAr: 'ارتفاع INR وزيادة خطر النزيف.',
    management: 'Consider switching to a low-molecular-weight heparin as an alternative anticoagulant when starting imatinib, or monitor INR very closely with warfarin dose adjustment as needed.',
    managementAr: 'يُفكر في التحول لهيبارين منخفض الوزن الجزيئي كبديل عند بدء إيماتينيب، أو مراقبة INR عن قرب شديد مع تعديل جرعة الوارفارين حسب الحاجة.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'cinacalcet-metoprolol',
    drug1Id: 'cinacalcet',
    drug1Name: 'Cinacalcet',
    drug2Id: 'metoprolol',
    drug2Name: 'Metoprolol',
    severity: 'moderate',
    title: 'CYP2D6 Inhibition Increasing Beta-Blocker Exposure',
    titleAr: 'سيناكالست يثبط CYP2D6 ويرفع تركيز حاصرات البيتا',
    mechanism: 'Cinacalcet is a moderate-to-strong CYP2D6 inhibitor, and metoprolol is extensively metabolized by CYP2D6; coadministration can substantially increase metoprolol plasma concentrations.',
    mechanismAr: 'سيناكالست مثبط معتدل إلى قوي لإنزيم CYP2D6، والميتوبرولول يتم استقلابه بشكل واسع عبر هذا الإنزيم؛ الدمج قد يرفع تركيز الميتوبرولول في الدم بشكل كبير.',
    clinicalEffect: 'Excessive beta-blockade causing symptomatic bradycardia and hypotension.',
    clinicalEffectAr: 'حصار بيتا مفرط يسبب بطء ضربات القلب وهبوط ضغط مصحوبين بأعراض.',
    management: 'Monitor heart rate and blood pressure closely when starting or stopping cinacalcet in a patient on a CYP2D6-metabolized beta-blocker; dose reduction of the beta-blocker may be required.',
    managementAr: 'مراقبة معدل ضربات القلب وضغط الدم عن قرب عند بدء أو إيقاف سيناكالست لمريض على حاصر بيتا يُستقلب عبر CYP2D6؛ قد تلزم تقليل جرعة حاصر البيتا.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'itraconazole-statins',
    drug1Id: 'itraconazole',
    drug1Name: 'Itraconazole',
    drug2Id: 'simvastatin_atorvastatin',
    drug2Name: 'Simvastatin / Atorvastatin (Statins)',
    severity: 'critical',
    title: 'CYP3A4 Inhibition Leading to Rhabdomyolysis',
    titleAr: 'تثبيط CYP3A4 يؤدي لانحلال العضلات المخططة',
    mechanism: 'Itraconazole is a potent CYP3A4 inhibitor, markedly increasing plasma levels of CYP3A4-metabolized statins (particularly simvastatin and lovastatin).',
    mechanismAr: 'الإيتراكونازول مثبط قوي لإنزيم CYP3A4، مما يرفع بشكل كبير تركيز الستاتينات المستقلبة عبر هذا الإنزيم (خاصة سيمفاستاتين ولوفاستاتين).',
    clinicalEffect: 'Severe myopathy, rhabdomyolysis, and acute kidney injury.',
    clinicalEffectAr: 'اعتلال عضلي شديد، انحلال عضلات مخططة، وإصابة كلوية حادة.',
    management: 'Simvastatin and lovastatin are contraindicated with itraconazole. Temporarily withhold atorvastatin during itraconazole therapy, or use a non-CYP3A4-dependent statin (pravastatin, rosuvastatin) at the lowest effective dose with close monitoring.',
    managementAr: 'سيمفاستاتين ولوفاستاتين مضادا استطباب مع الإيتراكونازول. يُوقف أتورفاستاتين مؤقتاً أثناء العلاج، أو يُستخدم ستاتين لا يعتمد على CYP3A4 (برافاستاتين، روزوفاستاتين) بأقل جرعة فعالة مع مراقبة دقيقة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'itraconazole-digoxin',
    drug1Id: 'itraconazole',
    drug1Name: 'Itraconazole',
    drug2Id: 'digoxin',
    drug2Name: 'Digoxin',
    severity: 'major',
    title: 'P-glycoprotein Inhibition Increasing Digoxin Levels',
    titleAr: 'تثبيط P-gp يرفع تركيز الديجوكسين',
    mechanism: 'Itraconazole inhibits P-glycoprotein-mediated efflux of digoxin, reducing its clearance and increasing plasma concentration.',
    mechanismAr: 'الإيتراكونازول يثبط إفراغ الديجوكسين عبر P-gp، مما يقلل إخراجه ويرفع تركيزه في الدم.',
    clinicalEffect: 'Digoxin toxicity, including nausea, visual disturbances, and cardiac arrhythmias.',
    clinicalEffectAr: 'تسمم بالديجوكسين يشمل غثيان، اضطرابات بصرية، واضطرابات نظم قلبي.',
    management: 'Monitor digoxin levels when starting or stopping itraconazole, and reduce digoxin dose empirically if clinically indicated.',
    managementAr: 'مراقبة مستوى الديجوكسين عند بدء أو إيقاف الإيتراكونازول، وتقليل جرعة الديجوكسين تجريبياً إذا استدعى الأمر سريرياً.',
    evidenceLevel: 'Established'
  },
  {
    id: 'itraconazole-warfarin',
    drug1Id: 'itraconazole',
    drug1Name: 'Itraconazole',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'major',
    title: 'CYP450 Inhibition Potentiating Warfarin Effect',
    titleAr: 'تثبيط إنزيمات الكبد يعزز تأثير الوارفارين',
    mechanism: 'Itraconazole inhibits hepatic CYP enzymes involved in warfarin metabolism, slowing its clearance and increasing anticoagulant effect.',
    mechanismAr: 'الإيتراكونازول يثبط إنزيمات الكبد المشاركة في استقلاب الوارفارين، مما يبطئ إخراجه ويزيد تأثيره المضاد للتخثر.',
    clinicalEffect: 'Elevated INR and increased bleeding risk.',
    clinicalEffectAr: 'ارتفاع INR وزيادة خطر النزيف.',
    management: 'Monitor INR closely when starting or stopping itraconazole in a patient on warfarin, and adjust the warfarin dose accordingly.',
    managementAr: 'مراقبة INR عن قرب عند بدء أو إيقاف الإيتراكونازول لمريض على وارفارين، وتعديل جرعة الوارفارين تبعاً لذلك.',
    evidenceLevel: 'Established'
  },
  {
    id: 'clonidine-metoprolol',
    drug1Id: 'clonidine',
    drug1Name: 'Clonidine',
    drug2Id: 'metoprolol',
    drug2Name: 'Metoprolol',
    severity: 'major',
    title: 'Risk of Severe Rebound Hypertension with Combined Withdrawal',
    titleAr: 'خطر ارتفاع ضغط ارتدادي شديد عند إيقاف الدواءين معاً',
    mechanism: 'Beta-blockers can mask the early warning signs of clonidine-withdrawal rebound hypertension (tachycardia) and may potentiate the rebound surge in catecholamines if both agents are stopped simultaneously or if the beta-blocker is withdrawn before clonidine.',
    mechanismAr: 'حاصرات بيتا قد تخفي العلامات التحذيرية المبكرة لارتفاع الضغط الارتدادي الناتج عن إيقاف الكلونيدين (تسرع القلب)، وقد تعزز ارتفاع الكاتيكولامينات الارتدادي إذا أوقف الدواءان معاً أو أوقف حاصر البيتا قبل الكلونيدين.',
    clinicalEffect: 'Severe, potentially life-threatening rebound hypertensive crisis with unopposed alpha-adrenergic vasoconstriction.',
    clinicalEffectAr: 'أزمة ارتفاع ضغط ارتدادية شديدة قد تهدد الحياة مع تضيق وعائي ألفا أدريناليني غير معارض.',
    management: 'When discontinuing both agents, taper the beta-blocker first over several days while continuing clonidine, then taper clonidine gradually. Never stop either agent abruptly, especially the beta-blocker before clonidine.',
    managementAr: 'عند إيقاف الدواءين، يُخفض حاصر البيتا أولاً تدريجياً على مدى عدة أيام مع الاستمرار في الكلونيدين، ثم يُخفض الكلونيدين تدريجياً. لا يُوقف أي من الدواءين فجأة، خاصة حاصر البيتا قبل الكلونيدين.',
    evidenceLevel: 'Established'
  },
  {
    id: 'trazodone-sertraline',
    drug1Id: 'trazodone',
    drug1Name: 'Trazodone',
    drug2Id: 'sertraline',
    drug2Name: 'Sertraline',
    severity: 'major',
    title: 'Serotonin Syndrome Risk with Combined Serotonergic Agents',
    titleAr: 'خطر متلازمة السيروتونين عند الجمع بين دوائين سيروتونينيين',
    mechanism: 'Trazodone weakly inhibits serotonin reuptake and sertraline is a potent SSRI; combined serotonergic activity can produce additive or synergistic increases in synaptic serotonin.',
    mechanismAr: 'الترازودون يثبط إعادة امتصاص السيروتونين بشكل ضعيف، والسيرترالين مثبط قوي لإعادة امتصاصه؛ النشاط السيروتونيني المشترك قد ينتج زيادة تراكمية أو تآزرية في السيروتونين المشبكي.',
    clinicalEffect: 'Serotonin syndrome (agitation, hyperthermia, tremor, diaphoresis, clonus); this combination is also commonly used therapeutically at low trazodone doses for insomnia with generally low overall risk.',
    clinicalEffectAr: 'متلازمة السيروتونين (هياج، ارتفاع حرارة، رعشة، تعرق، رمع عضلي)؛ هذا الدمج شائع الاستخدام علاجياً بجرعات منخفضة من الترازودون للأرق مع خطر عام منخفض.',
    management: 'This combination is frequently used safely at low trazodone doses (25-100 mg) for insomnia in patients on SSRIs; educate the patient on serotonin syndrome symptoms and monitor at higher doses or with additional serotonergic agents.',
    managementAr: 'هذا الدمج يُستخدم بأمان غالباً بجرعات منخفضة من الترازودون للأرق في مرضى على SSRI؛ يُثقف المريض بأعراض متلازمة السيروتونين والمراقبة مع الجرعات الأعلى أو إضافة عوامل سيروتونينية أخرى.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'mirtazapine-tramadol',
    drug1Id: 'mirtazapine',
    drug1Name: 'Mirtazapine',
    drug2Id: 'tramadol',
    drug2Name: 'Tramadol',
    severity: 'moderate',
    title: 'Additive Serotonergic Activity and Seizure Risk',
    titleAr: 'نشاط سيروتونيني تراكمي وزيادة خطر النوبات',
    mechanism: 'Mirtazapine increases serotonergic and noradrenergic neurotransmission while tramadol inhibits serotonin/norepinephrine reuptake; both independently lower seizure threshold.',
    mechanismAr: 'الميرتازابين يزيد النقل العصبي السيروتونيني والنورأدريناليني بينما الترامادول يثبط إعادة امتصاص السيروتونين والنورأدرينالين؛ كلاهما يخفض عتبة التشنج بشكل مستقل.',
    clinicalEffect: 'Increased risk of serotonin syndrome and seizures, particularly at higher doses of either agent.',
    clinicalEffectAr: 'زيادة خطر متلازمة السيروتونين والنوبات، خاصة بالجرعات العالية من أي من الدوائين.',
    management: 'Use the lowest effective doses, monitor for serotonergic symptoms, and use caution in patients with a seizure history.',
    managementAr: 'استخدام أقل جرعة فعالة، مراقبة الأعراض السيروتونينية، والحذر في مرضى تاريخ النوبات.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'buspirone-linezolid',
    drug1Id: 'buspirone',
    drug1Name: 'Buspirone',
    drug2Id: 'linezolid',
    drug2Name: 'Linezolid',
    severity: 'major',
    title: 'Serotonin Syndrome Risk via MAOI-like Activity of Linezolid',
    titleAr: 'خطر متلازمة السيروتونين بسبب نشاط لينزوليد الشبيه بمثبطات MAO',
    mechanism: 'Linezolid is a weak, reversible, non-selective MAO inhibitor; combined with buspirone\'s serotonergic activity (5-HT1A partial agonism), this can precipitate excess serotonergic activity.',
    mechanismAr: 'اللينزوليد مثبط ضعيف وعكسي وغير انتقائي لإنزيم MAO؛ بالجمع مع النشاط السيروتونيني للبسبيرون (ناهض جزئي لـ5-HT1A)، قد يستثير نشاطاً سيروتونينياً مفرطاً.',
    clinicalEffect: 'Serotonin syndrome, presenting with agitation, hyperthermia, tremor, and autonomic instability.',
    clinicalEffectAr: 'متلازمة السيروتونين، تظهر بهياج، ارتفاع حرارة، رعشة، وعدم استقرار الجهاز العصبي اللاإرادي.',
    management: 'Avoid combination when possible; if linezolid is required for a resistant infection, discontinue buspirone or use with heightened monitoring for serotonin syndrome symptoms.',
    managementAr: 'تجنب الدمج إن أمكن؛ إذا تطلب الأمر اللينزوليد لعدوى مقاومة، يُوقف البسبيرون أو يُستخدم مع مراقبة مكثفة لأعراض متلازمة السيروتونين.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'epoetin-acei',
    drug1Id: 'epoetin_alfa',
    drug1Name: 'Epoetin Alfa',
    drug2Id: 'ramipril_enalapril',
    drug2Name: 'Ramipril / Enalapril (ACE Inhibitors)',
    severity: 'moderate',
    title: 'ACE Inhibitors May Blunt the Erythropoietic Response',
    titleAr: 'مثبطات الإنزيم المحول قد تقلل الاستجابة المحفزة لتكوين كريات الدم',
    mechanism: 'ACE inhibitors reduce circulating levels of erythropoiesis-stimulating peptides and may directly inhibit erythroid progenitor proliferation, attenuating the hematopoietic response to epoetin alfa.',
    mechanismAr: 'مثبطات الإنزيم المحول تقلل مستوى الببتيدات المحفزة لتكوين كريات الدم المنتشرة في الدم وقد تثبط مباشرة تكاثر الخلايا السلفية الحمراء، مما يضعف الاستجابة الدموية للإيبوتين ألفا.',
    clinicalEffect: 'Reduced or delayed hemoglobin response to epoetin alfa therapy, potentially requiring higher epoetin doses.',
    clinicalEffectAr: 'استجابة هيموغلوبين أضعف أو متأخرة للعلاج بالإيبوتين ألفا، قد تتطلب جرعات أعلى من الإيبوتين.',
    management: 'Monitor hemoglobin response closely; if response is inadequate, evaluate for iron deficiency first, then consider that concurrent ACE inhibitor therapy may be contributing and adjust epoetin dose accordingly rather than discontinuing a clinically indicated ACE inhibitor.',
    managementAr: 'مراقبة استجابة الهيموغلوبين عن قرب؛ إذا كانت الاستجابة غير كافية، يُقيّم نقص الحديد أولاً، ثم يُؤخذ في الاعتبار أن مثبط الإنزيم المحول المتزامن قد يساهم في ذلك وتُعدل جرعة الإيبوتين تبعاً لذلك بدلاً من إيقاف مثبط الإنزيم المحول المُستطب سريرياً.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'methimazole-warfarin',
    drug1Id: 'methimazole',
    drug1Name: 'Methimazole',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'moderate',
    title: 'Altered Warfarin Sensitivity with Changing Thyroid Status',
    titleAr: 'تغير حساسية الوارفارين مع تغير حالة الغدة الدرقية',
    mechanism: 'Hyperthyroidism increases the catabolism of vitamin K-dependent clotting factors, increasing warfarin sensitivity; as methimazole successfully treats hyperthyroidism and the patient becomes euthyroid, warfarin sensitivity decreases, requiring dose adjustment.',
    mechanismAr: 'فرط نشاط الغدة الدرقية يزيد تكسير عوامل التخثر المعتمدة على فيتامين ك، مما يزيد حساسية الوارفارين؛ ومع نجاح الميثيمازول في علاج فرط النشاط وعودة المريض لحالة درقية طبيعية، تقل حساسية الوارفارين وتحتاج الجرعة تعديلاً.',
    clinicalEffect: 'As thyroid function normalizes with methimazole treatment, warfarin requirements typically increase; failure to adjust can result in subtherapeutic anticoagulation and thromboembolic risk.',
    clinicalEffectAr: 'مع تطبيع وظيفة الغدة الدرقية بالعلاج بالميثيمازول، تزيد احتياجات الوارفارين عادة؛ عدم التعديل قد يسبب مضاد تخثر دون المستوى العلاجي وخطر جلطات.',
    management: 'Monitor INR closely during initiation of methimazole and as thyroid status changes, anticipating the need for warfarin dose adjustments as the patient moves toward euthyroidism.',
    managementAr: 'مراقبة INR عن قرب أثناء بدء الميثيمازول ومع تغير حالة الغدة الدرقية، مع توقع الحاجة لتعديل جرعة الوارفارين مع تحرك المريض نحو الحالة الدرقية الطبيعية.',
    evidenceLevel: 'Established'
  },
  {
    id: 'caffeine-theophylline',
    drug1Id: 'caffeine_citrate',
    drug1Name: 'Caffeine Citrate',
    drug2Id: 'theophylline',
    drug2Name: 'Theophylline',
    severity: 'moderate',
    title: 'Additive Methylxanthine Toxicity',
    titleAr: 'تأثير تراكمي لسمية الميثيل زانثين',
    mechanism: 'Both caffeine and theophylline are methylxanthines sharing the same mechanism (adenosine receptor antagonism and phosphodiesterase inhibition); caffeine is also a minor metabolite of theophylline, and concurrent use produces additive CNS and cardiac stimulation.',
    mechanismAr: 'كل من الكافيين والثيوفيلين ميثيل زانثين يشتركان في نفس الآلية (مضادة لمستقبلات الأدينوزين ومثبطة لإنزيم الفوسفوديستراز)؛ الكافيين أيضاً مستقلب ثانوي للثيوفيلين، والاستخدام المتزامن ينتج تحفيزاً تراكمياً للجهاز العصبي المركزي والقلب.',
    clinicalEffect: 'Additive toxicity including tachycardia, jitteriness, irritability, and in severe cases seizures, particularly relevant in neonates where both agents may be considered for apnea of prematurity.',
    clinicalEffectAr: 'سمية تراكمية تشمل تسرع القلب، توتر، تهيج، وفي الحالات الشديدة نوبات، وهو مهم بشكل خاص عند حديثي الولادة حيث قد يُنظر لكلا الدوائين لعلاج توقف التنفس عند الخدج.',
    management: 'Avoid concurrent use of both methylxanthines; choose one agent (caffeine citrate is generally preferred for apnea of prematurity due to its wider therapeutic margin) rather than combining them.',
    managementAr: 'تجنب الاستخدام المتزامن لكلا الميثيل زانثين؛ يُختار دواء واحد (يُفضل عادة الكافيين سترات لتوقف التنفس عند الخدج بسبب هامشه العلاجي الأوسع) بدلاً من الجمع بينهما.',
    evidenceLevel: 'Established'
  },
  {
    id: 'betamethasone-nsaids',
    drug1Id: 'betamethasone',
    drug1Name: 'Betamethasone',
    drug2Id: 'ibuprofen_ketorolac',
    drug2Name: 'Ibuprofen / Ketorolac (NSAIDs)',
    severity: 'moderate',
    title: 'Additive Gastrointestinal Mucosal Injury',
    titleAr: 'تأثير تراكمي على الغشاء المخاطي للجهاز الهضمي',
    mechanism: 'Corticosteroids impair gastric mucosal defense and prostaglandin-mediated protection; combined with NSAID inhibition of protective prostaglandins, mucosal injury risk is compounded.',
    mechanismAr: 'الكورتيزون يضعف دفاعات الغشاء المخاطي المعدي والحماية المعتمدة على البروستاجلاندين؛ بالجمع مع تثبيط مضادات الالتهاب للبروستاجلاندينات الواقية، يتضاعف خطر إصابة الغشاء المخاطي.',
    clinicalEffect: 'Increased risk of peptic ulceration and gastrointestinal bleeding.',
    clinicalEffectAr: 'زيادة خطر تقرح المعدة والنزيف الهضمي.',
    management: 'Use the lowest effective NSAID dose for the shortest duration when corticosteroid therapy is necessary concurrently; consider gastroprotection (PPI) for patients requiring prolonged combined therapy.',
    managementAr: 'استخدام أقل جرعة فعالة من مضاد الالتهاب لأقصر مدة عند الحاجة للعلاج المتزامن بالكورتيزون؛ يُفكر في الحماية المعدية (مثبط مضخة البروتون) للمرضى المحتاجين لعلاج مشترك مطول.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'fluorouracil-warfarin',
    drug1Id: 'fluorouracil',
    drug1Name: 'Fluorouracil (5-FU)',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'major',
    title: 'CYP2C9 Inhibition Potentiating Warfarin Effect',
    titleAr: 'تثبيط CYP2C9 يعزز تأثير الوارفارين',
    mechanism: 'Fluorouracil inhibits CYP2C9, the primary enzyme responsible for metabolizing the more potent S-warfarin enantiomer, significantly reducing warfarin clearance.',
    mechanismAr: 'الفلورويوراسيل يثبط إنزيم CYP2C9، المسؤول الرئيسي عن استقلاب الصورة الأقوى من الوارفارين (S-warfarin)، مما يقلل إخراجه بشكل كبير.',
    clinicalEffect: 'Markedly elevated INR and significant bleeding risk, which can occur rapidly after starting a 5-FU-based chemotherapy regimen.',
    clinicalEffectAr: 'ارتفاع كبير في INR وخطر نزيف كبير، قد يحدث بسرعة بعد بدء نظام علاج كيميائي يحتوي 5-FU.',
    management: 'Monitor INR very closely (consider checking 3-5 days after each chemotherapy cycle) in patients on warfarin starting fluorouracil-based chemotherapy; anticipate substantial warfarin dose reduction, or consider switching to a low-molecular-weight heparin during active chemotherapy.',
    managementAr: 'مراقبة INR عن قرب شديد (يُفكر في الفحص بعد 3-5 أيام من كل دورة علاج كيميائي) في مرضى على الوارفارين يبدأون علاجاً كيميائياً يحتوي 5-FU؛ توقع تقليلاً كبيراً لجرعة الوارفارين، أو يُفكر في التحول لهيبارين منخفض الوزن الجزيئي أثناء العلاج الكيميائي النشط.',
    evidenceLevel: 'Established'
  },
  {
    id: 'leucovorin-phenytoin',
    drug1Id: 'leucovorin',
    drug1Name: 'Leucovorin (Folinic Acid)',
    drug2Id: 'phenytoin',
    drug2Name: 'Phenytoin',
    severity: 'moderate',
    title: 'Enhanced Phenytoin Metabolism Reducing Seizure Control',
    titleAr: 'تعزيز استقلاب الفينيتوين يقلل السيطرة على النوبات',
    mechanism: 'Folate and folate analogs like leucovorin can enhance hepatic metabolism of phenytoin, reducing its plasma concentration.',
    mechanismAr: 'حمض الفوليك ونظائره مثل اللوكوفورين قد تعزز استقلاب الفينيتوين الكبدي، مما يقلل تركيزه في الدم.',
    clinicalEffect: 'Reduced phenytoin levels and potential breakthrough seizures.',
    clinicalEffectAr: 'انخفاض مستوى الفينيتوين واحتمال عودة النوبات.',
    management: 'Monitor phenytoin levels and seizure control when initiating or adjusting leucovorin doses in a patient on phenytoin, particularly during high-dose methotrexate rescue protocols.',
    managementAr: 'مراقبة مستوى الفينيتوين والسيطرة على النوبات عند بدء أو تعديل جرعات اللوكوفورين لمريض على فينيتوين، خاصة أثناء بروتوكولات إنقاذ الميثوتريكسيت عالي الجرعة.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'carboplatin-gentamicin',
    drug1Id: 'carboplatin',
    drug1Name: 'Carboplatin',
    drug2Id: 'gentamicin',
    drug2Name: 'Gentamicin',
    severity: 'major',
    title: 'Additive Nephrotoxicity and Ototoxicity',
    titleAr: 'تأثير تراكمي للسمية الكلوية والسمعية',
    mechanism: 'Both carboplatin (particularly at high doses) and gentamicin cause dose-related nephrotoxicity and ototoxicity through independent mechanisms affecting renal tubular cells and cochlear hair cells respectively.',
    mechanismAr: 'كل من الكاربوبلاتين (خاصة بالجرعات العالية) والجنتاميسين يسببان سمية كلوية وسمعية معتمدة على الجرعة عبر آليات مستقلة تؤثر على الخلايا الأنبوبية الكلوية وخلايا الشعر القوقعية على التوالي.',
    clinicalEffect: 'Increased risk of acute kidney injury and irreversible hearing loss.',
    clinicalEffectAr: 'زيادة خطر الإصابة الكلوية الحادة وفقدان السمع الذي قد يكون دائماً.',
    management: 'Avoid concurrent use when possible; if unavoidable, monitor renal function and audiometry closely, use the lowest effective aminoglycoside dose and duration, and ensure adequate hydration.',
    managementAr: 'تجنب الاستخدام المتزامن إن أمكن؛ إذا تعذر، مراقبة وظائف الكلى وقياس السمع عن قرب، واستخدام أقل جرعة ومدة فعالة من الأمينوجلايكوزيد مع ضمان ترطيب كافٍ.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'tacrolimus-fluconazole',
    drug1Id: 'tacrolimus',
    drug1Name: 'Tacrolimus',
    drug2Id: 'fluconazole',
    drug2Name: 'Fluconazole',
    severity: 'major',
    title: 'CYP3A4 Inhibition Increasing Tacrolimus Nephrotoxicity',
    titleAr: 'تثبيط CYP3A4 يرفع تركيز التاكروليمس وسميته الكلوية',
    mechanism: 'Fluconazole inhibits CYP3A4, substantially increasing tacrolimus blood concentrations.',
    mechanismAr: 'الفلوكونازول يثبط إنزيم CYP3A4، مما يرفع بشكل كبير تركيز التاكروليمس في الدم.',
    clinicalEffect: 'Tacrolimus toxicity including nephrotoxicity, neurotoxicity (tremor, seizures), and hyperkalemia.',
    clinicalEffectAr: 'سمية التاكروليمس تشمل السمية الكلوية، السمية العصبية (رعشة، نوبات)، وفرط البوتاسيوم.',
    management: 'Reduce tacrolimus dose empirically (often by 50% or more) when starting fluconazole, and monitor tacrolimus trough levels closely with dose titration.',
    managementAr: 'تقليل جرعة التاكروليمس تجريبياً (غالباً بمقدار 50% أو أكثر) عند بدء الفلوكونازول، ومراقبة مستوى التاكروليمس القاعي عن قرب مع تعديل الجرعة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'clozapine-ciprofloxacin',
    drug1Id: 'clozapine',
    drug1Name: 'Clozapine',
    drug2Id: 'ciprofloxacin',
    drug2Name: 'Ciprofloxacin',
    severity: 'major',
    title: 'CYP1A2 Inhibition Increasing Clozapine Levels and Seizure Risk',
    titleAr: 'تثبيط CYP1A2 يرفع تركيز الكلوزابين ويزيد خطر النوبات',
    mechanism: 'Ciprofloxacin is a potent CYP1A2 inhibitor, and clozapine is extensively metabolized by this enzyme; coadministration can increase clozapine levels substantially (up to 2-fold or more).',
    mechanismAr: 'السيبروفلوكساسين مثبط قوي لإنزيم CYP1A2، والكلوزابين يُستقلب بشكل واسع عبر هذا الإنزيم؛ الدمج قد يرفع تركيز الكلوزابين بشكل كبير (حتى ضعفين أو أكثر).',
    clinicalEffect: 'Increased risk of clozapine toxicity including sedation, hypotension, seizures, and agranulocytosis risk monitoring confounding.',
    clinicalEffectAr: 'زيادة خطر سمية الكلوزابين تشمل التخدير، هبوط الضغط، النوبات، وتعقيد مراقبة خطر ندرة المحببات.',
    management: 'Avoid combination when possible; if a fluoroquinolone is needed, consider one with less CYP1A2 inhibition (e.g., levofloxacin), or reduce clozapine dose with close clinical monitoring if ciprofloxacin is unavoidable.',
    managementAr: 'تجنب الدمج إن أمكن؛ إذا لزمت فلوروكينولون، يُفكر في واحد أقل تثبيطاً لـCYP1A2 (مثل ليفوفلوكساسين)، أو تقليل جرعة الكلوزابين مع مراقبة سريرية دقيقة إذا تعذر تجنب السيبروفلوكساسين.',
    evidenceLevel: 'Established'
  },
  {
    id: 'sertraline-nsaids',
    drug1Id: 'sertraline',
    drug1Name: 'Sertraline',
    drug2Id: 'ibuprofen_ketorolac',
    drug2Name: 'Ibuprofen / Ketorolac (NSAIDs)',
    severity: 'moderate',
    title: 'Additive Gastrointestinal Bleeding Risk',
    titleAr: 'خطر تراكمي للنزيف الهضمي',
    mechanism: 'SSRIs deplete serotonin from platelets, impairing platelet aggregation; combined with NSAID inhibition of protective gastric prostaglandins and independent antiplatelet-like effects, the risk of GI bleeding is substantially increased.',
    mechanismAr: 'مثبطات استرداد السيروتونين الانتقائية تستنزف السيروتونين من الصفائح، مما يضعف تراصها؛ بالجمع مع تثبيط مضادات الالتهاب للبروستاجلاندينات المعدية الواقية والتأثير المضاد للصفائح المستقل، يزيد خطر النزيف الهضمي بشكل كبير.',
    clinicalEffect: 'Significantly increased risk of upper gastrointestinal bleeding, higher than with either drug class alone.',
    clinicalEffectAr: 'زيادة كبيرة في خطر نزيف الجهاز الهضمي العلوي، أعلى من استخدام أي من فئتي الدواء بمفردها.',
    management: 'Avoid chronic concurrent use when possible; if combination is necessary, consider gastroprotection with a PPI, and use the lowest effective NSAID dose for the shortest duration.',
    managementAr: 'تجنب الاستخدام المزمن المتزامن إن أمكن؛ إذا لزم الدمج، يُفكر في الحماية المعدية بمثبط مضخة البروتون، واستخدام أقل جرعة فعالة من مضاد الالتهاب لأقصر مدة.',
    evidenceLevel: 'Established'
  },
  {
    id: 'amiodarone-warfarin',
    drug1Id: 'amiodarone',
    drug1Name: 'Amiodarone',
    drug2Id: 'warfarin',
    drug2Name: 'Warfarin',
    severity: 'major',
    title: 'CYP2C9/CYP3A4 Inhibition Markedly Potentiating Warfarin Effect',
    titleAr: 'تثبيط إنزيمات الكبد يعزز بشكل كبير تأثير الوارفارين',
    mechanism: 'Amiodarone inhibits both CYP2C9 (responsible for S-warfarin metabolism) and CYP3A4 (R-warfarin), producing one of the most clinically significant and predictable anticoagulant-potentiating interactions.',
    mechanismAr: 'الأميودارون يثبط كلاً من CYP2C9 (المسؤول عن استقلاب S-warfarin) وCYP3A4 (المسؤول عن R-warfarin)، منتجاً أحد أكثر التفاعلات الدوائية المعززة لمضاد التخثر أهمية ويمكن التنبؤ بها سريرياً.',
    clinicalEffect: 'Significant, often gradual rise in INR over days to weeks (due to amiodarone\'s long half-life and slow onset of enzyme inhibition), increasing bleeding risk if not anticipated.',
    clinicalEffectAr: 'ارتفاع كبير، غالباً تدريجي على مدى أيام لأسابيع (بسبب طول عمر الأميودارون النصفي وبطء بدء تثبيط الإنزيم)، في INR، مما يزيد خطر النزيف إذا لم يُتوقع.',
    management: 'Empirically reduce warfarin dose by 30-50% when starting amiodarone, and monitor INR weekly for several weeks, continuing periodic monitoring given amiodarone\'s very long half-life and the fact the interaction can persist for weeks to months after amiodarone discontinuation.',
    managementAr: 'تقليل جرعة الوارفارين تجريبياً بنسبة 30-50% عند بدء الأميودارون، ومراقبة INR أسبوعياً لعدة أسابيع، مع الاستمرار في المراقبة الدورية نظراً لطول عمر الأميودارون النصفي الشديد واستمرار التفاعل لأسابيع إلى أشهر بعد إيقافه.',
    evidenceLevel: 'Established'
  },
  {
    id: 'fluconazole-phenytoin',
    drug1Id: 'fluconazole',
    drug1Name: 'Fluconazole',
    drug2Id: 'phenytoin',
    drug2Name: 'Phenytoin',
    severity: 'major',
    title: 'CYP2C9 Inhibition Increasing Phenytoin Levels',
    titleAr: 'تثبيط CYP2C9 يرفع تركيز الفينيتوين',
    mechanism: 'Fluconazole inhibits CYP2C9, the primary enzyme responsible for phenytoin metabolism, increasing phenytoin plasma concentration.',
    mechanismAr: 'الفلوكونازول يثبط إنزيم CYP2C9، المسؤول الرئيسي عن استقلاب الفينيتوين، مما يرفع تركيزه في الدم.',
    clinicalEffect: 'Phenytoin toxicity including nystagmus, ataxia, sedation, and at very high levels, confusion and cardiac effects.',
    clinicalEffectAr: 'سمية الفينيتوين تشمل رأرأة، ترنح، تخدير، وفي المستويات العالية جداً تشوش ذهني وتأثيرات قلبية.',
    management: 'Monitor phenytoin levels closely when starting fluconazole, and anticipate the need for phenytoin dose reduction.',
    managementAr: 'مراقبة مستوى الفينيتوين عن قرب عند بدء الفلوكونازول، وتوقع الحاجة لتقليل جرعة الفينيتوين.',
    evidenceLevel: 'Established'
  },
  {
    id: 'isoniazid-phenytoin',
    drug1Id: 'isoniazid',
    drug1Name: 'Isoniazid',
    drug2Id: 'phenytoin',
    drug2Name: 'Phenytoin',
    severity: 'major',
    title: 'CYP2C19 Inhibition Increasing Phenytoin Toxicity Risk',
    titleAr: 'تثبيط CYP2C19 يزيد خطر سمية الفينيتوين',
    mechanism: 'Isoniazid inhibits CYP2C19 (and to a lesser extent CYP2C9), impairing phenytoin metabolism; the effect is most pronounced in slow isoniazid acetylators.',
    mechanismAr: 'الإيزونيازيد يثبط إنزيم CYP2C19 (وبدرجة أقل CYP2C9)، معيقاً استقلاب الفينيتوين؛ التأثير أكثر وضوحاً في المرضى بطيئي الأسيتلة للإيزونيازيد.',
    clinicalEffect: 'Phenytoin toxicity (ataxia, nystagmus, sedation, confusion) due to elevated plasma levels.',
    clinicalEffectAr: 'سمية الفينيتوين (ترنح، رأرأة، تخدير، تشوش ذهني) بسبب ارتفاع مستواه في الدم.',
    management: 'Monitor phenytoin levels when starting or stopping isoniazid, and adjust phenytoin dose accordingly, particularly during the initial weeks of concurrent TB therapy.',
    managementAr: 'مراقبة مستوى الفينيتوين عند بدء أو إيقاف الإيزونيازيد، وتعديل جرعة الفينيتوين تبعاً لذلك، خاصة في الأسابيع الأولى من العلاج المتزامن للسل.',
    evidenceLevel: 'Established'
  },
  {
    id: 'escitalopram-aspirin',
    drug1Id: 'escitalopram',
    drug1Name: 'Escitalopram',
    drug2Id: 'aspirin',
    drug2Name: 'Aspirin',
    severity: 'moderate',
    title: 'Additive Antiplatelet Effect Increasing Bleeding Risk',
    titleAr: 'تأثير تراكمي مضاد للصفائح يزيد خطر النزيف',
    mechanism: 'SSRIs like escitalopram impair platelet aggregation by depleting platelet serotonin stores; combined with aspirin\'s irreversible COX-1 inhibition and antiplatelet effect, bleeding risk is compounded.',
    mechanismAr: 'مثبطات استرداد السيروتونين الانتقائية مثل إسيتالوبرام تضعف تراص الصفائح عبر استنزاف مخازن السيروتونين فيها؛ بالجمع مع تثبيط الأسبرين اللا رجعي لإنزيم COX-1 وتأثيره المضاد للصفائح، يتضاعف خطر النزيف.',
    clinicalEffect: 'Increased risk of gastrointestinal bleeding and bruising/epistaxis.',
    clinicalEffectAr: 'زيادة خطر النزيف الهضمي والكدمات/نزيف الأنف.',
    management: 'Monitor for bleeding signs when the combination is used; consider gastroprotection with a PPI if chronic concurrent use is necessary, particularly in patients with other bleeding risk factors.',
    managementAr: 'مراقبة علامات النزيف عند استخدام الدمج؛ يُفكر في الحماية المعدية بمثبط مضخة البروتون إذا لزم الاستخدام المزمن المتزامن، خاصة في مرضى عوامل خطر نزيف أخرى.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'quetiapine-fluconazole',
    drug1Id: 'quetiapine',
    drug1Name: 'Quetiapine',
    drug2Id: 'fluconazole',
    drug2Name: 'Fluconazole',
    severity: 'moderate',
    title: 'CYP3A4 Inhibition Increasing Quetiapine Levels and QT Prolongation Risk',
    titleAr: 'تثبيط CYP3A4 يرفع تركيز الكويتيابين ويزيد خطر إطالة QT',
    mechanism: 'Fluconazole moderately inhibits CYP3A4, the primary enzyme metabolizing quetiapine, increasing its plasma concentration; quetiapine also independently prolongs the QT interval, an effect additive to fluconazole\'s own mild QT effect.',
    mechanismAr: 'الفلوكونازول يثبط باعتدال إنزيم CYP3A4، الإنزيم الرئيسي لاستقلاب الكويتيابين، مما يرفع تركيزه في الدم؛ الكويتيابين أيضاً يطيل فترة QT بشكل مستقل، وهو تأثير تراكمي مع تأثير الفلوكونازول الخفيف على QT.',
    clinicalEffect: 'Increased sedation, hypotension, and QT prolongation with risk of Torsades de Pointes.',
    clinicalEffectAr: 'زيادة التخدير، هبوط الضغط، وإطالة QT مع خطر تسرع القلب البطيني تورساد دي بوينت.',
    management: 'Consider quetiapine dose reduction when starting fluconazole; obtain a baseline ECG in patients with cardiac risk factors and monitor QTc during concurrent use.',
    managementAr: 'يُفكر في تقليل جرعة الكويتيابين عند بدء الفلوكونازول؛ إجراء تخطيط قلب أساسي في مرضى عوامل الخطر القلبية ومراقبة QTc أثناء الاستخدام المتزامن.',
    evidenceLevel: 'Probable'
  },
  {
    id: 'rivaroxaban-fluconazole',
    drug1Id: 'rivaroxaban',
    drug1Name: 'Rivaroxaban',
    drug2Id: 'fluconazole',
    drug2Name: 'Fluconazole',
    severity: 'major',
    title: 'CYP3A4/P-glycoprotein Inhibition Increasing Rivaroxaban Bleeding Risk',
    titleAr: 'تثبيط CYP3A4 وP-gp يزيد تركيز الريفاروكسابان وخطر النزيف',
    mechanism: 'Rivaroxaban is metabolized by CYP3A4 and is a P-glycoprotein substrate; fluconazole moderately inhibits both pathways, increasing rivaroxaban plasma exposure.',
    mechanismAr: 'الريفاروكسابان يُستقلب عبر CYP3A4 وهو ركيزة لـP-gp؛ الفلوكونازول يثبط باعتدال كلا المسارين، مما يرفع تركيز الريفاروكسابان في الدم.',
    clinicalEffect: 'Increased risk of major bleeding, particularly in patients with additional risk factors such as renal impairment.',
    clinicalEffectAr: 'زيادة خطر النزيف الكبير، خاصة في مرضى عوامل خطر إضافية مثل القصور الكلوي.',
    management: 'Use caution with concurrent use; consider an alternative anticoagulant (e.g., apixaban, which has somewhat less pronounced interaction, or a vitamin K antagonist with INR monitoring) in patients requiring prolonged antifungal therapy, or monitor closely for bleeding.',
    managementAr: 'استخدام الحذر مع الاستخدام المتزامن؛ يُفكر في مضاد تخثر بديل (مثل أبيكسابان ذو التفاعل الأقل وضوحاً نسبياً، أو مضاد فيتامين ك مع مراقبة INR) في مرضى يحتاجون علاجاً مطولاً مضاداً للفطريات، أو المراقبة الدقيقة للنزيف.',
    evidenceLevel: 'Probable'
  }
];
