export type Language = 'ta' | 'en' | 'hi' | 'te' | 'ur';

export interface LangText {
  ta: string;
  en: string;
  hi: string;
  te: string;
  ur: string;
}

export interface Chapter {
  number: number;
  name: LangText;
  book: 'aram' | 'porul' | 'inbam';
}

export interface Kural {
  number: number;
  chapter: number;
  tamil: { line1: string; line2: string };
  translations: Omit<LangText, 'ta'>;
}

export interface Book {
  id: 'aram' | 'porul' | 'inbam';
  name: LangText;
  description: LangText;
  chapters: number;
  kurals: number;
  chapterRange: [number, number];
}

export const books: Book[] = [
  {
    id: 'aram',
    name: { ta: 'அறத்துப்பால்', en: 'Virtue (Aram)', hi: 'धर्म (अरम)', te: 'ధర్మం (అరం)', ur: 'نیکی (ارم)' },
    description: {
      ta: 'அறம் என்பது ஒழுக்கம், நீதி, கடமை ஆகியவற்றைப் பற்றியது. இது வாழ்க்கையின் அடிப்படை நெறிமுறைகளை கற்பிக்கிறது.',
      en: 'The Book of Virtue explores morality, ethics, and the foundational principles of righteous living. It teaches the essence of a dharmic life.',
      hi: 'सद्गुण की पुस्तक नैतिकता, आचार और धार्मिक जीवन के मूल सिद्धांतों की खोज करती है।',
      te: 'ధర్మ గ్రంథం నైతికత, నీతి మరియు ధర్మబద్ధమైన జీవన సూత్రాలను అన్వేషిస్తుంది.',
      ur: 'نیکی کی کتاب اخلاقیات اور نیک زندگی کے بنیادی اصولوں کی کھوج کرتی ہے۔'
    },
    chapters: 38,
    kurals: 380,
    chapterRange: [1, 38],
  },
  {
    id: 'porul',
    name: { ta: 'பொருட்பால்', en: 'Wealth (Porul)', hi: 'धन (पोरुल)', te: 'సంపద (పొరుళ్)', ur: 'دولت (پورول)' },
    description: {
      ta: 'பொருள் என்பது அரசியல், பொருளாதாரம், ஆட்சி ஆகியவற்றைப் பற்றியது. இது சமுதாய நிர்வாகத்தின் கலையை கற்பிக்கிறது.',
      en: 'The Book of Wealth covers governance, politics, economics, and the art of statecraft. It teaches leadership and societal management.',
      hi: 'धन की पुस्तक शासन, राजनीति, अर्थशास्त्र और राजकला की कला को शामिल करती है।',
      te: 'సంపద గ్రంథం పాలన, రాజకీయాలు, ఆర్థిక శాస్త్రం మరియు రాజ్య నిర్వహణ కళను కవర్ చేస్తుంది.',
      ur: 'دولت کی کتاب حکمرانی، سیاست، معاشیات اور ریاستی فن کا احاطہ کرتی ہے۔'
    },
    chapters: 70,
    kurals: 700,
    chapterRange: [39, 108],
  },
  {
    id: 'inbam',
    name: { ta: 'காமத்துப்பால்', en: 'Love (Inbam)', hi: 'प्रेम (इन्बम)', te: 'ప్రేమ (ఇన్బం)', ur: 'محبت (انبم)' },
    description: {
      ta: 'இன்பம் என்பது காதல், அன்பு, உறவு ஆகியவற்றைப் பற்றியது. இது மனித உணர்வுகளின் நுட்பங்களை அழகாக வெளிப்படுத்துகிறது.',
      en: 'The Book of Love explores romance, desire, and the tender emotions of human relationships. It beautifully captures the nuances of love.',
      hi: 'प्रेम की पुस्तक रोमांस, इच्छा और मानवीय संबंधों की कोमल भावनाओं की खोज करती है।',
      te: 'ప్రేమ గ్రంథం ప్రణయం, కోరిక మరియు మానవ సంబంధాల సున్నితమైన భావాలను అన్వేషిస్తుంది.',
      ur: 'محبت کی کتاب رومانس، خواہش اور انسانی رشتوں کے نرم جذبات کی کھوج کرتی ہے۔'
    },
    chapters: 25,
    kurals: 250,
    chapterRange: [109, 133],
  },
];

export const chapters: Chapter[] = [
  // ARAM - Chapters 1-38
  { number: 1, name: { ta: 'கடவுள் வாழ்த்து', en: 'The Praise of God', hi: 'ईश्वर की स्तुति', te: 'దేవుని స్తుతి', ur: 'خدا کی حمد' }, book: 'aram' },
  { number: 2, name: { ta: 'வான் சிறப்பு', en: 'The Blessing of Rain', hi: 'वर्षा का महत्व', te: 'వర్షం యొక్క మహిమ', ur: 'بارش کی عظمت' }, book: 'aram' },
  { number: 3, name: { ta: 'நீத்தார் பெருமை', en: 'The Greatness of Ascetics', hi: 'संन्यासियों की महानता', te: 'సన్యాసుల గొప్పతనం', ur: 'سنیاسیوں کی عظمت' }, book: 'aram' },
  { number: 4, name: { ta: 'அறன் வலியுறுத்தல்', en: 'Assertion of Virtue', hi: 'धर्म का बल', te: 'ధర్మం యొక్క బలం', ur: 'نیکی کا زور' }, book: 'aram' },
  { number: 5, name: { ta: 'இல்வாழ்க்கை', en: 'Domestic Life', hi: 'गृहस्थ जीवन', te: 'గృహస్థ జీవితం', ur: 'گھریلو زندگی' }, book: 'aram' },
  { number: 6, name: { ta: 'வாழ்க்கைத் துணைநலம்', en: 'The Worth of a Wife', hi: 'पत्नी का महत्व', te: 'భార్య విలువ', ur: 'بیوی کی قدر' }, book: 'aram' },
  { number: 7, name: { ta: 'மக்கள்பேறு', en: 'The Blessing of Children', hi: 'संतान का सुख', te: 'సంతానం యొక్క ఆనందం', ur: 'اولاد کی نعمت' }, book: 'aram' },
  { number: 8, name: { ta: 'அன்புடைமை', en: 'The Possession of Love', hi: 'प्रेम का अधिकार', te: 'ప్రేమ కలిగి ఉండటం', ur: 'محبت رکھنا' }, book: 'aram' },
  { number: 9, name: { ta: 'விருந்தோம்பல்', en: 'Hospitality', hi: 'आतिथ्य', te: 'ఆతిథ్యం', ur: 'مہمان نوازی' }, book: 'aram' },
  { number: 10, name: { ta: 'இனியவைகூறல்', en: 'The Utterance of Pleasant Words', hi: 'मधुर वचन', te: 'మధుర వాక్కులు', ur: 'میٹھے بول' }, book: 'aram' },
  { number: 11, name: { ta: 'செய்ந்நன்றியறிதல்', en: 'Gratitude', hi: 'कृतज्ञता', te: 'కృతజ్ఞత', ur: 'شکرگزاری' }, book: 'aram' },
  { number: 12, name: { ta: 'நடுவு நிலைமை', en: 'Impartiality', hi: 'निष्पक्षता', te: 'నిష్పక్షపాతం', ur: 'غیر جانبداری' }, book: 'aram' },
  { number: 13, name: { ta: 'அடக்கமுடைமை', en: 'Self-restraint', hi: 'आत्मसंयम', te: 'ఆత్మ నిగ్రహం', ur: 'ضبط نفس' }, book: 'aram' },
  { number: 14, name: { ta: 'ஒழுக்கமுடைமை', en: 'The Possession of Decorum', hi: 'शिष्टाचार', te: 'మర్యాద', ur: 'آداب' }, book: 'aram' },
  { number: 15, name: { ta: 'பிறனில் விழையாமை', en: "Not Coveting Another's Wife", hi: 'परस्त्री से दूरी', te: 'పరస్త్రీ వ్యామోహం లేకుండుట', ur: 'غیر عورت سے پرہیز' }, book: 'aram' },
  { number: 16, name: { ta: 'பொறையுடைமை', en: 'The Possession of Patience', hi: 'धैर्य', te: 'ఓర్పు', ur: 'صبر' }, book: 'aram' },
  { number: 17, name: { ta: 'அழுக்காறாமை', en: 'Not Envying', hi: 'ईर्ष्या न करना', te: 'అసూయ లేకుండుట', ur: 'حسد نہ کرنا' }, book: 'aram' },
  { number: 18, name: { ta: 'வெஃகாமை', en: 'Not Coveting', hi: 'लोभ न करना', te: 'దురాశ లేకుండుట', ur: 'لالچ نہ کرنا' }, book: 'aram' },
  { number: 19, name: { ta: 'புறங்கூறாமை', en: 'Not Backbiting', hi: 'पीठ पीछे बुराई न करना', te: 'వెన్నుపోటు లేకుండుట', ur: 'غیبت نہ کرنا' }, book: 'aram' },
  { number: 20, name: { ta: 'பயனிலசொல்லாமை', en: 'Against Vain Speaking', hi: 'व्यर्थ बोलना', te: 'వ్యర్థ మాటలు', ur: 'فضول بات سے پرہیز' }, book: 'aram' },
  { number: 21, name: { ta: 'தீவினையச்சம்', en: 'Dread of Evil Deeds', hi: 'पाप का भय', te: 'పాపభీతి', ur: 'برے کاموں کا خوف' }, book: 'aram' },
  { number: 22, name: { ta: 'ஒப்புரவறிதல்', en: 'Duty to Society', hi: 'समाज के प्रति कर्तव्य', te: 'సమాజ బాధ్యత', ur: 'سماج کی ذمہ داری' }, book: 'aram' },
  { number: 23, name: { ta: 'ஈகை', en: 'Giving', hi: 'दान', te: 'దానం', ur: 'دینا' }, book: 'aram' },
  { number: 24, name: { ta: 'புகழ்', en: 'Renown', hi: 'प्रसिद्धि', te: 'కీర్తి', ur: 'شہرت' }, book: 'aram' },
  { number: 25, name: { ta: 'அருளுடைமை', en: 'Compassion', hi: 'दया', te: 'కరుణ', ur: 'رحم' }, book: 'aram' },
  { number: 26, name: { ta: 'புலால் மறுத்தல்', en: 'Abstinence from Flesh', hi: 'मांस का त्याग', te: 'మాంసం తినకుండుట', ur: 'گوشت سے پرہیز' }, book: 'aram' },
  { number: 27, name: { ta: 'தவம்', en: 'Penance', hi: 'तपस्या', te: 'తపస్సు', ur: 'توبہ' }, book: 'aram' },
  { number: 28, name: { ta: 'கூடாவொழுக்கம்', en: 'Hypocrisy', hi: 'पाखंड', te: 'కపటం', ur: 'منافقت' }, book: 'aram' },
  { number: 29, name: { ta: 'கள்ளாமை', en: 'The Absence of Fraud', hi: 'धोखा न देना', te: 'మోసం లేకుండుట', ur: 'دھوکہ نہ دینا' }, book: 'aram' },
  { number: 30, name: { ta: 'வாய்மை', en: 'Truthfulness', hi: 'सत्यवादिता', te: 'సత్యం', ur: 'سچائی' }, book: 'aram' },
  { number: 31, name: { ta: 'வெகுளாமை', en: 'The Avoidance of Anger', hi: 'क्रोध न करना', te: 'కోపం లేకుండుట', ur: 'غصہ نہ کرنا' }, book: 'aram' },
  { number: 32, name: { ta: 'இன்னாசெய்யாமை', en: 'Not Doing Evil', hi: 'बुराई न करना', te: 'చెడు చేయకుండుట', ur: 'برائی نہ کرنا' }, book: 'aram' },
  { number: 33, name: { ta: 'கொல்லாமை', en: 'Not Killing', hi: 'अहिंसा', te: 'హింస చేయకుండుట', ur: 'قتل نہ کرنا' }, book: 'aram' },
  { number: 34, name: { ta: 'நிலையாமை', en: 'Instability', hi: 'अनित्यता', te: 'అశాశ్వతత్వం', ur: 'بے ثباتی' }, book: 'aram' },
  { number: 35, name: { ta: 'துறவு', en: 'Renunciation', hi: 'त्याग', te: 'త్యాగం', ur: 'ترک دنیا' }, book: 'aram' },
  { number: 36, name: { ta: 'மெய்யுணர்தல்', en: 'Knowledge of the True', hi: 'सत्य का ज्ञान', te: 'సత్య జ్ఞానం', ur: 'سچ کا علم' }, book: 'aram' },
  { number: 37, name: { ta: 'அவாவறுத்தல்', en: 'Desire Extinguished', hi: 'इच्छा का त्याग', te: 'కోరిక విడిచిపెట్టుట', ur: 'خواہش ختم کرنا' }, book: 'aram' },
  { number: 38, name: { ta: 'ஊழ்', en: 'Fate', hi: 'भाग्य', te: 'విధి', ur: 'تقدیر' }, book: 'aram' },
  // PORUL - Chapters 39-108
  { number: 39, name: { ta: 'இறைமாட்சி', en: 'The Greatness of a King', hi: 'राजा की महानता', te: 'రాజు గొప్పతనం', ur: 'بادشاہ کی عظمت' }, book: 'porul' },
  { number: 40, name: { ta: 'கல்வி', en: 'Learning', hi: 'शिक्षा', te: 'విద్య', ur: 'تعلیم' }, book: 'porul' },
  { number: 41, name: { ta: 'கல்லாமை', en: 'Ignorance', hi: 'अज्ञानता', te: 'అజ్ఞానం', ur: 'جہالت' }, book: 'porul' },
  { number: 42, name: { ta: 'கேள்வி', en: 'Hearing', hi: 'सुनना', te: 'వినడం', ur: 'سننا' }, book: 'porul' },
  { number: 43, name: { ta: 'அறிவுடைமை', en: 'The Possession of Knowledge', hi: 'ज्ञान', te: 'జ్ఞానం', ur: 'علم' }, book: 'porul' },
  { number: 44, name: { ta: 'குற்றங்கடிதல்', en: 'The Correction of Faults', hi: 'दोष सुधार', te: 'దోషాలను సరిదిద్దుట', ur: 'خرابیوں کی اصلاح' }, book: 'porul' },
  { number: 45, name: { ta: 'பெரியாரைத் துணைக்கோடல்', en: 'Seeking Great Men', hi: 'महापुरुषों का साथ', te: 'గొప్పవారి సహాయం', ur: 'بزرگوں کی صحبت' }, book: 'porul' },
  { number: 46, name: { ta: 'சிற்றினம் சேராமை', en: 'Avoiding Mean Company', hi: 'नीच संगति से बचना', te: 'నీచ సాంగత్యం విడుచుట', ur: 'بری صحبت سے بچنا' }, book: 'porul' },
  { number: 47, name: { ta: 'தெரிந்து செயல்வகை', en: 'Acting After Deliberation', hi: 'विचारपूर्वक कार्य', te: 'ఆలోచించి చేయుట', ur: 'سوچ سمجھ کر عمل' }, book: 'porul' },
  { number: 48, name: { ta: 'வலியறிதல்', en: 'Knowing One\'s Strength', hi: 'अपनी शक्ति जानना', te: 'తన బలం తెలుసుకొనుట', ur: 'اپنی طاقت جاننا' }, book: 'porul' },
  { number: 49, name: { ta: 'காலமறிதல்', en: 'Knowing the Right Time', hi: 'सही समय जानना', te: 'సరైన సమయం తెలుసుకొనుట', ur: 'صحیح وقت جاننا' }, book: 'porul' },
  { number: 50, name: { ta: 'இடனறிதல்', en: 'Knowing the Place', hi: 'स्थान जानना', te: 'స్థలం తెలుసుకొనుట', ur: 'جگہ جاننا' }, book: 'porul' },
  { number: 51, name: { ta: 'தெரிந்து தெளிதல்', en: 'Selection and Trust', hi: 'परख और विश्वास', te: 'పరిశీలన మరియు నమ్మకం', ur: 'جانچ اور اعتماد' }, book: 'porul' },
  { number: 52, name: { ta: 'தெரிந்து வினையாடல்', en: 'Selection and Employment', hi: 'परख और नियुक्ति', te: 'పరిశీలన మరియు నియామకం', ur: 'جانچ اور تقرری' }, book: 'porul' },
  { number: 53, name: { ta: 'சுற்றந்தழால்', en: 'Cherishing Kinsmen', hi: 'परिजनों का ध्यान', te: 'బంధువులను ఆదరించుట', ur: 'رشتہ داروں کی دیکھ بھال' }, book: 'porul' },
  { number: 54, name: { ta: 'பொச்சாவாமை', en: 'Unforgetting', hi: 'सतर्कता', te: 'అప్రమత్తత', ur: 'ہوشیاری' }, book: 'porul' },
  { number: 55, name: { ta: 'செங்கோன்மை', en: 'Just Rule', hi: 'न्यायपूर्ण शासन', te: 'న్యాయ పాలన', ur: 'عادلانہ حکمرانی' }, book: 'porul' },
  { number: 56, name: { ta: 'கொடுங்கோன்மை', en: 'Cruel Rule', hi: 'क्रूर शासन', te: 'క్రూర పాలన', ur: 'ظالمانہ حکمرانی' }, book: 'porul' },
  { number: 57, name: { ta: 'வெருவந்த செய்யாமை', en: 'Absence of Terrorism', hi: 'आतंक न करना', te: 'భయపెట్టకుండుట', ur: 'دہشت نہ پھیلانا' }, book: 'porul' },
  { number: 58, name: { ta: 'கண்ணோட்டம்', en: 'Benignity', hi: 'उदारता', te: 'ఉదారత', ur: 'فراخدلی' }, book: 'porul' },
  { number: 59, name: { ta: 'ஒற்றாடல்', en: 'Spies', hi: 'गुप्तचर', te: 'గూఢచారులు', ur: 'جاسوس' }, book: 'porul' },
  { number: 60, name: { ta: 'ஊக்கமுடைமை', en: 'Energy', hi: 'उत्साह', te: 'ఉత్సాహం', ur: 'جوش' }, book: 'porul' },
  { number: 61, name: { ta: 'மடியின்மை', en: 'Unsluggishness', hi: 'आलस्यहीनता', te: 'సోమరితనం లేకుండుట', ur: 'سستی نہ ہونا' }, book: 'porul' },
  { number: 62, name: { ta: 'ஆள்வினையுடைமை', en: 'Manly Effort', hi: 'पुरुषार्थ', te: 'పురుషార్థం', ur: 'مردانہ کوشش' }, book: 'porul' },
  { number: 63, name: { ta: 'இடுக்கண் அழியாமை', en: 'Not Sinking Under Troubles', hi: 'कठिनाई में न डूबना', te: 'కష్టాలలో కుంగకుండుట', ur: 'مصیبت میں نہ ڈوبنا' }, book: 'porul' },
  { number: 64, name: { ta: 'அமைச்சு', en: 'The Office of Minister', hi: 'मंत्री पद', te: 'మంత్రి పదవి', ur: 'وزارت' }, book: 'porul' },
  { number: 65, name: { ta: 'சொல்வன்மை', en: 'Power of Speech', hi: 'वाक्शक्ति', te: 'వాక్ శక్తి', ur: 'تقریر کی طاقت' }, book: 'porul' },
  { number: 66, name: { ta: 'வினைத்தூய்மை', en: 'Purity of Action', hi: 'कर्म की शुद्धता', te: 'కర్మ శుద్ధి', ur: 'عمل کی پاکیزگی' }, book: 'porul' },
  { number: 67, name: { ta: 'வினைத்திட்பம்', en: 'Firmness in Action', hi: 'कर्म में दृढ़ता', te: 'కర్మలో దృఢత్వం', ur: 'عمل میں مضبوطی' }, book: 'porul' },
  { number: 68, name: { ta: 'வினைசெயல்வகை', en: 'Mode of Action', hi: 'कर्म का तरीका', te: 'కర్మ విధానం', ur: 'عمل کا طریقہ' }, book: 'porul' },
  { number: 69, name: { ta: 'தூது', en: 'The Envoy', hi: 'दूत', te: 'రాయబారి', ur: 'سفیر' }, book: 'porul' },
  { number: 70, name: { ta: 'மன்னரைச் சேர்ந்தொழுதல்', en: 'Conduct in the Presence of the King', hi: 'राजा के सामने आचरण', te: 'రాజు సమక్షంలో ప్రవర్తన', ur: 'بادشاہ کے سامنے برتاؤ' }, book: 'porul' },
  { number: 71, name: { ta: 'குறிப்பறிதல்', en: 'Reading the Signs', hi: 'संकेत पढ़ना', te: 'సంకేతాలు చదువుట', ur: 'اشارے پڑھنا' }, book: 'porul' },
  { number: 72, name: { ta: 'அவையறிதல்', en: 'Knowing the Assembly', hi: 'सभा जानना', te: 'సభ తెలుసుకొనుట', ur: 'مجلس جاننا' }, book: 'porul' },
  { number: 73, name: { ta: 'அவையஞ்சாமை', en: 'Not Fearing the Assembly', hi: 'सभा से न डरना', te: 'సభకు భయపడకుండుట', ur: 'مجلس سے نہ ڈرنا' }, book: 'porul' },
  { number: 74, name: { ta: 'நாடு', en: 'The Country', hi: 'देश', te: 'దేశం', ur: 'ملک' }, book: 'porul' },
  { number: 75, name: { ta: 'அரண்', en: 'The Fortress', hi: 'दुर्ग', te: 'కోట', ur: 'قلعہ' }, book: 'porul' },
  { number: 76, name: { ta: 'பொருள்செயல்வகை', en: 'Way of Accumulating Wealth', hi: 'धन संचय का तरीका', te: 'సంపద సంపాదన మార్గం', ur: 'دولت جمع کرنے کا طریقہ' }, book: 'porul' },
  { number: 77, name: { ta: 'படைமாட்சி', en: 'The Glory of the Army', hi: 'सेना की महिमा', te: 'సైన్యం యొక్క మహిమ', ur: 'فوج کی شان' }, book: 'porul' },
  { number: 78, name: { ta: 'படைச்செருக்கு', en: 'Military Spirit', hi: 'सैन्य उत्साह', te: 'సైనిక ఉత్సాహం', ur: 'فوجی جوش' }, book: 'porul' },
  { number: 79, name: { ta: 'நட்பு', en: 'Friendship', hi: 'मित्रता', te: 'స్నేహం', ur: 'دوستی' }, book: 'porul' },
  { number: 80, name: { ta: 'நட்பாராய்தல்', en: 'Investigation in Friendship', hi: 'मित्रता की परख', te: 'స్నేహం పరిశీలన', ur: 'دوستی کی جانچ' }, book: 'porul' },
  { number: 81, name: { ta: 'பழைமை', en: 'Old Friendship', hi: 'पुरानी मित्रता', te: 'పాత స్నేహం', ur: 'پرانی دوستی' }, book: 'porul' },
  { number: 82, name: { ta: 'தீ நட்பு', en: 'Evil Friendship', hi: 'बुरी मित्रता', te: 'చెడు స్నేహం', ur: 'بری دوستی' }, book: 'porul' },
  { number: 83, name: { ta: 'கூடாநட்பு', en: 'Unreal Friendship', hi: 'झूठी मित्रता', te: 'నకిలీ స్నేహం', ur: 'جھوٹی دوستی' }, book: 'porul' },
  { number: 84, name: { ta: 'பேதைமை', en: 'Folly', hi: 'मूर्खता', te: 'మూర్ఖత్వం', ur: 'بے وقوفی' }, book: 'porul' },
  { number: 85, name: { ta: 'புல்லறிவாண்மை', en: 'Ignorance', hi: 'अल्पज्ञान', te: 'అల్పజ్ఞానం', ur: 'کم علمی' }, book: 'porul' },
  { number: 86, name: { ta: 'இகல்', en: 'Hostility', hi: 'शत्रुता', te: 'శత్రుత్వం', ur: 'دشمنی' }, book: 'porul' },
  { number: 87, name: { ta: 'பகைமாட்சி', en: 'The Might of Hatred', hi: 'शत्रु का बल', te: 'శత్రువు బలం', ur: 'دشمن کی طاقت' }, book: 'porul' },
  { number: 88, name: { ta: 'பகைத்திறந்தெரிதல்', en: 'Knowing the Quality of Hate', hi: 'शत्रुता की परख', te: 'శత్రుత్వం పరిశీలన', ur: 'دشمنی کی جانچ' }, book: 'porul' },
  { number: 89, name: { ta: 'உட்பகை', en: 'Enmity Within', hi: 'आंतरिक शत्रु', te: 'అంతర్గత శత్రుత్వం', ur: 'اندرونی دشمنی' }, book: 'porul' },
  { number: 90, name: { ta: 'பெரியாரைப் பிழையாமை', en: 'Not Offending the Great', hi: 'बड़ों का अपमान न करना', te: 'పెద్దలను అవమానించకుండుట', ur: 'بزرگوں کی توہین نہ کرنا' }, book: 'porul' },
  { number: 91, name: { ta: 'பெண்வழிச் சேறல்', en: 'Being Led by Women', hi: 'स्त्री के वश में होना', te: 'స్త్రీ వశం అవుట', ur: 'عورت کے تابع ہونا' }, book: 'porul' },
  { number: 92, name: { ta: 'வரைவின் மகளிர்', en: 'Wanton Women', hi: 'वेश्याएं', te: 'వారాంగనలు', ur: 'بدکار عورتیں' }, book: 'porul' },
  { number: 93, name: { ta: 'கள்ளுண்ணாமை', en: 'Not Drinking Palm-Wine', hi: 'मदिरापान न करना', te: 'మద్యపానం చేయకుండుట', ur: 'شراب نہ پینا' }, book: 'porul' },
  { number: 94, name: { ta: 'சூது', en: 'Gambling', hi: 'जुआ', te: 'జూదం', ur: 'جوا' }, book: 'porul' },
  { number: 95, name: { ta: 'மருந்து', en: 'Medicine', hi: 'औषधि', te: 'ఔషధం', ur: 'دوا' }, book: 'porul' },
  { number: 96, name: { ta: 'குடிமை', en: 'Nobility', hi: 'कुलीनता', te: 'కులీనత', ur: 'شرافت' }, book: 'porul' },
  { number: 97, name: { ta: 'மானம்', en: 'Honour', hi: 'सम्मान', te: 'గౌరవం', ur: 'عزت' }, book: 'porul' },
  { number: 98, name: { ta: 'பெருமை', en: 'Greatness', hi: 'महानता', te: 'గొప్పతనం', ur: 'عظمت' }, book: 'porul' },
  { number: 99, name: { ta: 'சான்றாண்மை', en: 'Perfection', hi: 'पूर्णता', te: 'పరిపూర్ణత', ur: 'کمال' }, book: 'porul' },
  { number: 100, name: { ta: 'பண்புடைமை', en: 'Courtesy', hi: 'शिष्टाचार', te: 'మర్యాద', ur: 'شائستگی' }, book: 'porul' },
  { number: 101, name: { ta: 'நன்றியில்செல்வம்', en: 'Wealth Without Benefaction', hi: 'दान रहित धन', te: 'దానం లేని సంపద', ur: 'بے فائدہ دولت' }, book: 'porul' },
  { number: 102, name: { ta: 'நாணுடைமை', en: 'Shame', hi: 'लज्जा', te: 'సిగ్గు', ur: 'شرم' }, book: 'porul' },
  { number: 103, name: { ta: 'குடிசெயல்வகை', en: 'Way of Advancement', hi: 'उन्नति का मार्ग', te: 'ఉన్నతి మార్గం', ur: 'ترقی کا راستہ' }, book: 'porul' },
  { number: 104, name: { ta: 'உழவு', en: 'Agriculture', hi: 'कृषि', te: 'వ్యవసాయం', ur: 'کاشتکاری' }, book: 'porul' },
  { number: 105, name: { ta: 'நல்குரவு', en: 'Poverty', hi: 'गरीबी', te: 'పేదరికం', ur: 'غریبی' }, book: 'porul' },
  { number: 106, name: { ta: 'இரவு', en: 'Begging', hi: 'भिक्षा', te: 'భిక్ష', ur: 'بھیک' }, book: 'porul' },
  { number: 107, name: { ta: 'இரவச்சம்', en: 'The Dread of Begging', hi: 'भिक्षा का भय', te: 'భిక్ష భయం', ur: 'بھیک کا خوف' }, book: 'porul' },
  { number: 108, name: { ta: 'கயமை', en: 'Baseness', hi: 'नीचता', te: 'నీచత్వం', ur: 'کمینگی' }, book: 'porul' },
  // INBAM - Chapters 109-133
  { number: 109, name: { ta: 'தகையணங்குறுத்தல்', en: 'Mental Disturbance', hi: 'मानसिक व्याकुलता', te: 'మానసిక వ్యాకులత', ur: 'ذہنی پریشانی' }, book: 'inbam' },
  { number: 110, name: { ta: 'குறிப்பறிதல்', en: 'Recognition of the Signs', hi: 'संकेतों की पहचान', te: 'సంకేతాల గుర్తింపు', ur: 'اشاروں کی پہچان' }, book: 'inbam' },
  { number: 111, name: { ta: 'புணர்ச்சி மகிழ்தல்', en: 'Rejoicing in the Embrace', hi: 'मिलन का आनंद', te: 'కలయిక ఆనందం', ur: 'ملاپ کی خوشی' }, book: 'inbam' },
  { number: 112, name: { ta: 'நலம்புனைந்துரைத்தல்', en: "Praising Her Beauty", hi: 'सौंदर्य की प्रशंसा', te: 'అందం ప్రశంస', ur: 'حسن کی تعریف' }, book: 'inbam' },
  { number: 113, name: { ta: 'காதற்சிறப்புரைத்தல்', en: 'Declaration of Love', hi: 'प्रेम की घोषणा', te: 'ప్రేమ ప్రకటన', ur: 'محبت کا اعلان' }, book: 'inbam' },
  { number: 114, name: { ta: 'நாணுத்துறவுரைத்தல்', en: 'Abandoning Reserve', hi: 'संकोच का त्याग', te: 'సిగ్గు విడుచుట', ur: 'شرم چھوڑنا' }, book: 'inbam' },
  { number: 115, name: { ta: 'அலரறிவுறுத்தல்', en: 'The Announcement of the Rumour', hi: 'अफवाह की घोषणा', te: 'అపవాదం ప్రకటన', ur: 'افواہ کا اعلان' }, book: 'inbam' },
  { number: 116, name: { ta: 'பிரிவாற்றாமை', en: 'Separation Unendurable', hi: 'विरह असहनीय', te: 'విరహం భరించలేకపోవుట', ur: 'جدائی ناقابل برداشت' }, book: 'inbam' },
  { number: 117, name: { ta: 'படர்மெலிந்திரங்கல்', en: 'Pining', hi: 'तड़प', te: 'తపన', ur: 'تڑپ' }, book: 'inbam' },
  { number: 118, name: { ta: 'கண்விதுப்பழிதல்', en: 'Eyes Consumed with Grief', hi: 'दुखी नेत्र', te: 'దుఃఖపు కళ్ళు', ur: 'غمگین آنکھیں' }, book: 'inbam' },
  { number: 119, name: { ta: 'பசப்புறுபருவரல்', en: 'The Pallid Hue', hi: 'पीलापन', te: 'పాలిపోవుట', ur: 'زردی' }, book: 'inbam' },
  { number: 120, name: { ta: 'தனிப்படர்மிகுதி', en: 'The Solitary Sorrow', hi: 'एकांत का दुख', te: 'ఏకాంత దుఃఖం', ur: 'تنہائی کا غم' }, book: 'inbam' },
  { number: 121, name: { ta: 'நினைந்தவர்புலம்பல்', en: 'Sad Memories', hi: 'दुखद स्मृतियां', te: 'దుఃఖద జ్ఞాపకాలు', ur: 'دکھ بھری یادیں' }, book: 'inbam' },
  { number: 122, name: { ta: 'கனவுநிலையுரைத்தல்', en: 'The Visions of the Night', hi: 'रात के सपने', te: 'రాత్రి కలలు', ur: 'رات کے خواب' }, book: 'inbam' },
  { number: 123, name: { ta: 'பொழுதுகண்டிரங்கல்', en: 'Lament at Eventide', hi: 'संध्या का विलाप', te: 'సాయంత్రం విలాపం', ur: 'شام کا نوحہ' }, book: 'inbam' },
  { number: 124, name: { ta: 'உறுப்புநலனழிதல்', en: 'Wasting Away', hi: 'क्षीण होना', te: 'కృశించిపోవుట', ur: 'کمزور ہونا' }, book: 'inbam' },
  { number: 125, name: { ta: 'நெஞ்சோடுகிளத்தல்', en: 'Soliloquy', hi: 'आत्मभाषण', te: 'ఆత్మ సంభాషణ', ur: 'خود کلامی' }, book: 'inbam' },
  { number: 126, name: { ta: 'நிறையழிதல்', en: 'Reserve Overcome', hi: 'संयम का टूटना', te: 'సంయమం కోల్పోవుట', ur: 'ضبط ٹوٹنا' }, book: 'inbam' },
  { number: 127, name: { ta: 'அவர்வயின்விதும்பல்', en: 'Mutual Longing', hi: 'परस्पर लालसा', te: 'పరస్పర ఆకాంక్ష', ur: 'باہمی آرزو' }, book: 'inbam' },
  { number: 128, name: { ta: 'குறிப்பறிவுறுத்தல்', en: 'Reading the Signs of Desire', hi: 'इच्छा के संकेत', te: 'కోరిక సంకేతాలు', ur: 'خواہش کے اشارے' }, book: 'inbam' },
  { number: 129, name: { ta: 'புணர்ச்சிவிதும்பல்', en: 'Desire for Reunion', hi: 'पुनर्मिलन की इच्छा', te: 'పునర్మిలనం కోరిక', ur: 'دوبارہ ملنے کی خواہش' }, book: 'inbam' },
  { number: 130, name: { ta: 'நெஞ்சொடுபுலத்தல்', en: 'Expostulation with the Heart', hi: 'हृदय से शिकायत', te: 'హృదయంతో ఫిర్యాదు', ur: 'دل سے شکایت' }, book: 'inbam' },
  { number: 131, name: { ta: 'புலவி', en: 'Pouting', hi: 'रूठना', te: 'అలకించుట', ur: 'روٹھنا' }, book: 'inbam' },
  { number: 132, name: { ta: 'புலவிநுணுக்கம்', en: 'Feigned Anger', hi: 'नकली गुस्सा', te: 'నటన కోపం', ur: 'بناوٹی غصہ' }, book: 'inbam' },
  { number: 133, name: { ta: 'ஊடலுவகை', en: 'The Pleasures of Sulking', hi: 'रूठने का आनंद', te: 'అలక ఆనందం', ur: 'روٹھنے کی خوشی' }, book: 'inbam' },
];

export const kurals: Kural[] = [
  // Chapter 1: கடவுள் வாழ்த்து (The Praise of God)
  { number: 1, chapter: 1, tamil: { line1: 'அகர முதல எழுத்தெல்லாம் ஆதி', line2: 'பகவன் முதற்றே உலகு' }, translations: { en: 'As the letter A is the first of all letters, so the eternal God is first in the world.', hi: 'जैसे अक्षर "अ" सभी अक्षरों में पहला है, वैसे ही भगवान इस संसार में प्रथम हैं।', te: 'అక్షరాలన్నింటికీ "అ" ఆది అయినట్లు, ప్రపంచానికి భగవంతుడు ఆది.', ur: 'جیسے حرف "الف" تمام حروف میں پہلا ہے، ویسے ہی خدا اس دنیا میں اول ہے۔' } },
  { number: 2, chapter: 1, tamil: { line1: 'கற்றதனால் ஆய பயனென்கொல் வாலறிவன்', line2: 'நற்றாள் தொழாஅர் எனின்' }, translations: { en: 'What is the use of learning if one does not worship the feet of the Pure Intelligence?', hi: 'यदि शुद्ध ज्ञान के चरणों की पूजा नहीं करते तो सीखने का क्या लाभ?', te: 'పరిశుద్ధ జ్ఞాని పాదాలను పూజించకపోతే చదువు వల్ల ఏమి ప్రయోజనం?', ur: 'اگر خالص علم والے کے قدموں کی عبادت نہیں کرتے تو پڑھنے کا کیا فائدہ؟' } },
  { number: 3, chapter: 1, tamil: { line1: 'மலர்மிசை ஏகினான் மாணடி சேர்ந்தார்', line2: 'நிலமிசை நீடுவாழ் வார்' }, translations: { en: 'Those who worship the feet of Him who walks upon flowers shall long flourish upon the earth.', hi: 'जो फूलों पर चलने वाले के चरणों की पूजा करते हैं वे पृथ्वी पर दीर्घकाल तक फलेंगे।', te: 'పూలపై నడిచే వాని పాదాలను పూజించేవారు భూమిపై దీర్ఘకాలం వర్ధిల్లుతారు.', ur: 'جو پھولوں پر چلنے والے کے قدموں کی عبادت کرتے ہیں وہ زمین پر طویل عرصے تک پھلیں فولیں گے۔' } },
  { number: 4, chapter: 1, tamil: { line1: 'வேண்டுதல் வேண்டாமை இலானடி சேர்ந்தார்க்கு', line2: 'யாண்டும் இடும்பை இல' }, translations: { en: 'To those who reach the feet of Him who is free from desire and aversion, no evil shall come.', hi: 'जो इच्छा और द्वेष से मुक्त के चरणों तक पहुँचते हैं, उन्हें कोई बुराई नहीं होगी।', te: 'కోరిక, ద్వేషం లేని వాని పాదాలను చేరినవారికి ఎటువంటి కష్టం రాదు.', ur: 'جو خواہش اور نفرت سے آزاد ذات کے قدموں تک پہنچتے ہیں، انہیں کوئی برائی نہیں آئے گی۔' } },
  { number: 5, chapter: 1, tamil: { line1: 'இருள்சேர் இருவினையும் சேரா இறைவன்', line2: 'பொருள்சேர் புகழ்புரிந்தார் மாட்டு' }, translations: { en: 'The two deeds of darkness shall not approach those who delight in the true praise of God.', hi: 'अंधकार के दो कर्म उनके पास नहीं आएंगे जो ईश्वर की सच्ची स्तुति में आनंद लेते हैं।', te: 'భగవంతుని సత్యమైన స్తుతిలో ఆనందించేవారిని అంధకార కర్మలు చేరవు.', ur: 'اندھیرے کے دو اعمال ان کے قریب نہیں آئیں گے جو خدا کی سچی حمد میں خوشی مناتے ہیں۔' } },
  { number: 6, chapter: 1, tamil: { line1: 'பொறிவாயில் ஐந்தவித்தான் பொய்தீர் ஒழுக்க', line2: 'நெறிநின்றார் நீடுவாழ் வார்' }, translations: { en: 'Those who stand in the faultless path of Him who has subdued the five senses shall long prosper.', hi: 'जो पाँच इंद्रियों को वश में करने वाले के निर्दोष मार्ग पर चलते हैं वे दीर्घकाल तक समृद्ध होंगे।', te: 'పంచేంద్రియాలను జయించిన వాని నిర్దోష మార్గంలో నిలిచేవారు దీర్ఘకాలం వర్ధిల్లుతారు.', ur: 'جو پانچ حواس پر قابو پانے والے کے بے عیب راستے پر چلتے ہیں وہ طویل عرصے تک ترقی کریں گے۔' } },
  { number: 7, chapter: 1, tamil: { line1: 'தனக்குவமை இல்லாதான் தாள்சேர்ந்தார்க் கல்லால்', line2: 'மனக்கவலை மாற்றல் அரிது' }, translations: { en: 'Unless one takes refuge at the feet of the Incomparable One, it is impossible to dispel mental anxiety.', hi: 'जब तक अतुलनीय के चरणों की शरण नहीं लेते, मानसिक चिंता दूर करना असंभव है।', te: 'సాటిలేని వాని పాదాల శరణు చేరకపోతే మానసిక ఆందోళన తొలగించడం కష్టం.', ur: 'جب تک بے مثال ذات کے قدموں کی پناہ نہیں لیتے، ذہنی پریشانی دور کرنا ناممکن ہے۔' } },
  { number: 8, chapter: 1, tamil: { line1: 'அறவாழி அந்தணன் தாள்சேர்ந்தார்க் கல்லால்', line2: 'பிறவாழி நீந்தல் அரிது' }, translations: { en: 'Unless one clings to the feet of the Ocean of Righteousness, it is hard to swim across the ocean of birth.', hi: 'जब तक धर्म के सागर के चरणों को नहीं पकड़ते, जन्म के सागर को पार करना कठिन है।', te: 'ధర్మ సాగరుని పాదాలను పట్టుకోకపోతే జన్మ సాగరాన్ని దాటడం కష్టం.', ur: 'جب تک نیکی کے سمندر کے قدموں کو نہیں پکڑتے، پیدائش کے سمندر کو پار کرنا مشکل ہے۔' } },
  { number: 9, chapter: 1, tamil: { line1: 'கோளில் பொறியின் குணமிலவே எண்குணத்தான்', line2: 'தாளை வணங்காத் தலை' }, translations: { en: 'The head that does not bow before the eight-virtued One is as useless as a sense organ without function.', hi: 'जो सिर आठ गुणों वाले के सामने नहीं झुकता वह बिना कार्य की इंद्रिय जैसा व्यर्थ है।', te: 'అష్ట గుణాల వాని ముందు వంగని శిరస్సు పనిచేయని ఇంద్రియం వంటిది.', ur: 'جو سر آٹھ خوبیوں والے کے سامنے نہیں جھکتا وہ بے کار حس کی طرح بے فائدہ ہے۔' } },
  { number: 10, chapter: 1, tamil: { line1: 'பிறவிப் பெருங்கடல் நீந்துவர் நீந்தார்', line2: 'இறைவன் அடிசேரா தார்' }, translations: { en: 'Those who take refuge at His feet shall cross the great sea of birth; others shall not cross it.', hi: 'जो उनके चरणों की शरण लेते हैं वे जन्म के महासागर को पार करेंगे; अन्य नहीं करेंगे।', te: 'ఆయన పాదాల శరణు చేరినవారు జన్మ మహాసాగరాన్ని దాటుతారు; ఇతరులు దాటరు.', ur: 'جو اس کے قدموں کی پناہ لیتے ہیں وہ پیدائش کے عظیم سمندر کو پار کریں گے؛ باقی نہیں کریں گے۔' } },
  // Chapter 2: வான் சிறப்பு (The Blessing of Rain)
  { number: 11, chapter: 2, tamil: { line1: 'வான்நின்று உலகம் வழங்கி வருதலால்', line2: 'தான்அமிழ்தம் என்றுணரற் பாற்று' }, translations: { en: 'As the world goes on because of rain, rain may be truly called the nectar of life.', hi: 'चूंकि वर्षा से संसार चलता है, वर्षा को जीवन का अमृत कहा जा सकता है।', te: 'వర్షం వల్ల ప్రపంచం నడుస్తుంది కాబట్టి వర్షాన్ని అమృతం అనవచ్చు.', ur: 'چونکہ بارش سے دنیا چلتی ہے، بارش کو زندگی کا امرت کہا جا سکتا ہے۔' } },
  { number: 12, chapter: 2, tamil: { line1: 'துப்பார்க்குத் துப்பாய துப்பாக்கித் துப்பார்க்குத்', line2: 'துப்பாய தூஉம் மழை' }, translations: { en: 'Rain produces food and is itself food for those who eat.', hi: 'वर्षा भोजन उत्पन्न करती है और स्वयं खाने वालों के लिए भोजन है।', te: 'వర్షం ఆహారాన్ని ఉత్పత్తి చేస్తుంది మరియు తినేవారికి తానే ఆహారం.', ur: 'بارش خوراک پیدا کرتی ہے اور خود کھانے والوں کے لیے خوراک ہے۔' } },
  { number: 13, chapter: 2, tamil: { line1: 'விண்இன்று பொய்ப்பின் விரிநீர் வியனுலகத்து', line2: 'உள்நின்று உடற்றும் பசி' }, translations: { en: 'If rain fails, famine will stalk the wide world surrounded by the sea.', hi: 'यदि वर्षा नहीं होती तो समुद्र से घिरे विस्तृत संसार में अकाल पड़ेगा।', te: 'వర్షం కురవకపోతే సముద్రంతో చుట్టబడిన విశాల ప్రపంచంలో కరువు వస్తుంది.', ur: 'اگر بارش نہ ہو تو سمندر سے گھری وسیع دنیا میں قحط آئے گا۔' } },
  { number: 14, chapter: 2, tamil: { line1: 'ஏரின் உழாஅர் உழவர் புயல்என்னும்', line2: 'வாரி வளங்குன்றிக் கால்' }, translations: { en: 'If the abundance of rain diminishes, even the ploughmen will cease to plough.', hi: 'यदि वर्षा की प्रचुरता कम हो जाए तो किसान भी हल चलाना बंद कर देंगे।', te: 'వర్షం తగ్గిపోతే రైతులు కూడా దున్నడం మానేస్తారు.', ur: 'اگر بارش کی فراوانی کم ہو جائے تو کسان بھی ہل چلانا بند کر دیں گے۔' } },
  { number: 15, chapter: 2, tamil: { line1: 'கெடுப்பதூஉம் கெட்டார்க்குச் சார்வாய்மற் றாங்கே', line2: 'எடுப்பதூஉம் எல்லாம் மழை' }, translations: { en: 'Rain destroys and also restores those who are destroyed by it.', hi: 'वर्षा नष्ट करती है और उन्हें पुनर्स्थापित भी करती है जो इससे नष्ट होते हैं।', te: 'వర్షం నాశనం చేస్తుంది మరియు నాశనమైనవారిని పునరుద్ధరిస్తుంది.', ur: 'بارش تباہ کرتی ہے اور ان کو بحال بھی کرتی ہے جو اس سے تباہ ہوتے ہیں۔' } },
  { number: 16, chapter: 2, tamil: { line1: 'விசும்பின் துளிவீழின் அல்லால் மற்றாங்கே', line2: 'பசும்புல் தலைகாண்பது அரிது' }, translations: { en: 'Unless drops fall from the sky, not even a blade of green grass will be seen.', hi: 'जब तक आकाश से बूंदें नहीं गिरतीं, हरी घास का एक तिनका भी नहीं दिखेगा।', te: 'ఆకాశం నుండి చుక్కలు పడకపోతే పచ్చ గడ్డి పోచ కూడా కనిపించదు.', ur: 'جب تک آسمان سے بوندیں نہ گریں، ہری گھاس کا ایک تنکا بھی نظر نہیں آئے گا۔' } },
  { number: 17, chapter: 2, tamil: { line1: 'நெடுங்கடலும் தன்நீர்மை குன்றும் தடிந்தெழிலி', line2: 'தான்நல்கா தாகி விடின்' }, translations: { en: 'Even the vast sea will diminish if the clouds that drew water from it fail to return it.', hi: 'यदि बादल समुद्र से लिया पानी वापस न करें तो विशाल समुद्र भी सूख जाएगा।', te: 'మేఘాలు సముద్రం నుండి తీసుకున్న నీరు తిరిగి ఇవ్వకపోతే సముద్రం కూడా తగ్గిపోతుంది.', ur: 'اگر بادل سمندر سے لیا ہوا پانی واپس نہ کریں تو وسیع سمندر بھی سکڑ جائے گا۔' } },
  { number: 18, chapter: 2, tamil: { line1: 'சிறப்பொடு பூசனை செல்லாது வானம்', line2: 'வறக்குமேல் வானோர்க்கும் ஈண்டு' }, translations: { en: 'If rain ceases, worship and festivals will not be observed even for the celestials.', hi: 'यदि वर्षा बंद हो जाए तो देवताओं के लिए भी पूजा और उत्सव नहीं होंगे।', te: 'వర్షం ఆగిపోతే దేవతలకు కూడా పూజలు, పండుగలు జరగవు.', ur: 'اگر بارش بند ہو جائے تو دیوتاؤں کے لیے بھی پوجا اور تہوار نہیں ہوں گے۔' } },
  { number: 19, chapter: 2, tamil: { line1: 'தானம் தவம்இரண்டும் தங்கா வியன்உலகம்', line2: 'வானம் வழங்கா தெனின்' }, translations: { en: 'If rain fails, charity and penance will not exist in the wide world.', hi: 'यदि वर्षा न हो तो विस्तृत संसार में दान और तपस्या नहीं रहेंगे।', te: 'వర్షం లేకపోతే విశాల ప్రపంచంలో దానం, తపస్సు ఉండవు.', ur: 'اگر بارش نہ ہو تو وسیع دنیا میں خیرات اور تپسیا نہیں رہیں گے۔' } },
  { number: 20, chapter: 2, tamil: { line1: 'நீர்இன்று அமையாது உலகெனின் யார்யார்க்கும்', line2: 'வான்இன்று அமையாது ஒழுக்கு' }, translations: { en: 'If the world cannot exist without water, then moral life cannot exist without rain.', hi: 'यदि पानी के बिना संसार नहीं चल सकता तो वर्षा के बिना नैतिक जीवन नहीं चल सकता।', te: 'నీరు లేకుండా ప్రపంచం నడవనట్లు వర్షం లేకుండా నైతిక జీవితం నడవదు.', ur: 'اگر پانی کے بغیر دنیا نہیں چل سکتی تو بارش کے بغیر اخلاقی زندگی نہیں چل سکتی۔' } },
  // Chapter 3: நீத்தார் பெருமை (The Greatness of Ascetics)
  { number: 21, chapter: 3, tamil: { line1: 'ஒழுக்கத்து நீத்தார் பெருமை விழுப்பத்து', line2: 'வேண்டும் பனுவல் துணிவு' }, translations: { en: 'The scriptures clearly establish the greatness of ascetics who have renounced worldly life.', hi: 'शास्त्र स्पष्ट रूप से सांसारिक जीवन त्यागने वाले तपस्वियों की महानता स्थापित करते हैं।', te: 'లౌకిక జీవితం త్యజించిన తపస్వుల గొప్పతనాన్ని శాస్త్రాలు స్పష్టంగా నిర్ధారిస్తాయి.', ur: 'صحیفے واضح طور پر دنیاوی زندگی ترک کرنے والے تپسویوں کی عظمت قائم کرتے ہیں۔' } },
  { number: 22, chapter: 3, tamil: { line1: 'துறந்தார் பெருமை துணைக்கூறின் வையத்து', line2: 'இறந்தாரை எண்ணிக்கொண் டற்று' }, translations: { en: 'To describe the greatness of ascetics is like trying to count the dead of this world.', hi: 'तपस्वियों की महानता का वर्णन करना इस संसार के मृतकों को गिनने जैसा है।', te: 'తపస్వుల గొప్పతనం వర్ణించడం ఈ ప్రపంచంలో చనిపోయినవారిని లెక్కించడం వంటిది.', ur: 'تپسویوں کی عظمت بیان کرنا اس دنیا کے مردوں کو گننے جیسا ہے۔' } },
  { number: 23, chapter: 3, tamil: { line1: 'இருமை வகைதெரிந்து ஈண்டுஅறம் பூண்டார்', line2: 'பெருமை பிறங்கிற்று உலகு' }, translations: { en: 'The greatness of those who have known the two states and practiced virtue here shines in the world.', hi: 'जिन्होंने दो अवस्थाओं को जाना और यहाँ धर्म का पालन किया उनकी महानता संसार में चमकती है।', te: 'రెండు స్థితులను తెలుసుకుని ఇక్కడ ధర్మం ఆచరించినవారి గొప్పతనం ప్రపంచంలో ప్రకాశిస్తుంది.', ur: 'جنہوں نے دو حالتوں کو جانا اور یہاں نیکی کی ان کی عظمت دنیا میں چمکتی ہے۔' } },
  { number: 24, chapter: 3, tamil: { line1: 'உரனென்னும் தோட்டியான் ஓர்ஐந்தும் காப்பான்', line2: 'வரனென்னும் வைப்பிற்கோர் வித்து' }, translations: { en: 'He who guards the five senses with the hook of wisdom is a seed for the field of heaven.', hi: 'जो ज्ञान के अंकुश से पाँच इंद्रियों की रक्षा करता है वह स्वर्ग के क्षेत्र का बीज है।', te: 'జ్ఞానం అనే అంకుశంతో పంచేంద్రియాలను కాపాడేవాడు స్వర్గ క్షేత్రానికి విత్తనం.', ur: 'جو حکمت کے ہک سے پانچ حواس کی حفاظت کرتا ہے وہ جنت کے کھیت کا بیج ہے۔' } },
  { number: 25, chapter: 3, tamil: { line1: 'ஐந்தவித்தான் ஆற்றல் அகல்விசும்பு ளார்கோமான்', line2: 'இந்திரனே சாலுங் கரி' }, translations: { en: 'Indra himself is proof of the power of him who has subdued the five senses.', hi: 'इंद्र स्वयं उसकी शक्ति का प्रमाण है जिसने पाँच इंद्रियों को वश में किया है।', te: 'పంచేంద్రియాలను జయించినవాని శక్తికి ఇంద్రుడే సాక్ష్యం.', ur: 'اندر خود اس کی طاقت کا ثبوت ہے جس نے پانچ حواس پر قابو پا لیا ہے۔' } },
  { number: 26, chapter: 3, tamil: { line1: 'செயற்கரிய செய்வார் பெரியர் சிறியர்', line2: 'செயற்கரிய செய்கலா தார்' }, translations: { en: 'Those who do what is difficult are great; those who cannot are small.', hi: 'जो कठिन कार्य करते हैं वे महान हैं; जो नहीं कर सकते वे छोटे हैं।', te: 'కష్టమైన పనులు చేసేవారు గొప్పవారు; చేయలేనివారు చిన్నవారు.', ur: 'جو مشکل کام کرتے ہیں وہ عظیم ہیں؛ جو نہیں کر سکتے وہ چھوٹے ہیں۔' } },
  { number: 27, chapter: 3, tamil: { line1: 'சுவையொளி ஊறுஓசை நாற்றமென்று ஐந்தின்', line2: 'வகைதெரிவான் கட்டே உலகு' }, translations: { en: 'The world belongs to him who knows the nature of the five senses - taste, sight, touch, sound, smell.', hi: 'संसार उसका है जो पाँच इंद्रियों - स्वाद, दृष्टि, स्पर्श, ध्वनि, गंध की प्रकृति को जानता है।', te: 'రుచి, చూపు, స్పర్శ, శబ్దం, వాసన - ఈ ఐదు ఇంద్రియాల స్వభావం తెలిసినవానిదే ప్రపంచం.', ur: 'دنیا اس کی ہے جو پانچ حواس - ذائقہ، بصارت، چھونا، آواز، بو کی فطرت کو جانتا ہے۔' } },
  { number: 28, chapter: 3, tamil: { line1: 'நிறைமொழி மாந்தர் பெருமை நிலத்து', line2: 'மறைமொழி காட்டி விடும்' }, translations: { en: 'The greatness of those whose words are full of wisdom is revealed by the sacred texts.', hi: 'जिनके शब्द ज्ञान से परिपूर्ण हैं उनकी महानता पवित्र ग्रंथों से प्रकट होती है।', te: 'జ్ఞాన సంపూర్ణ వచనాలు కలవారి గొప్పతనం పవిత్ర గ్రంథాలు వెల్లడిస్తాయి.', ur: 'جن کے الفاظ حکمت سے بھرے ہیں ان کی عظمت مقدس کتابیں ظاہر کرتی ہیں۔' } },
  { number: 29, chapter: 3, tamil: { line1: 'குணமென்னும் குன்றேறி நின்றார் வெகுளி', line2: 'கணமேயும் காத்தல் அரிது' }, translations: { en: 'It is hard for even a moment\'s anger to stand against those who have climbed the mountain of virtue.', hi: 'जो गुण के पर्वत पर चढ़े हैं उनके विरुद्ध एक क्षण का क्रोध भी टिक नहीं सकता।', te: 'గుణ పర్వతం ఎక్కినవారి ముందు ఒక్క క్షణం కోపం కూడా నిలబడదు.', ur: 'جو نیکی کے پہاڑ پر چڑھے ہیں ان کے خلاف ایک لمحے کا غصہ بھی نہیں ٹک سکتا۔' } },
  { number: 30, chapter: 3, tamil: { line1: 'அந்தணர் என்போர் அறவோர் மற்றெவ்வுயிர்க்கும்', line2: 'செந்தண்மை பூண்டொழுக லான்' }, translations: { en: 'Those who practice kindness to all living beings are the truly virtuous ones.', hi: 'जो सभी जीवों के प्रति दया का अभ्यास करते हैं वे सच्चे धार्मिक हैं।', te: 'అన్ని జీవుల పట్ల దయ చూపేవారే నిజమైన ధర్మాత్ములు.', ur: 'جو تمام جانداروں کے ساتھ مہربانی کرتے ہیں وہ سچے نیک ہیں۔' } },
  // Chapter 4: அறன் வலியுறுத்தல் (Assertion of Virtue)
  { number: 31, chapter: 4, tamil: { line1: 'சிறப்பீனும் செல்வமும் ஈனும் அறத்தினூஉங்கு', line2: 'ஆக்கம் எவனோ உயிர்க்கு' }, translations: { en: 'Virtue gives fame and wealth; what greater gain can there be for the soul?', hi: 'धर्म यश और धन देता है; आत्मा के लिए इससे बड़ा लाभ क्या हो सकता है?', te: 'ధర్మం కీర్తి, సంపద ఇస్తుంది; ఆత్మకు ఇంతకంటే గొప్ప లాభం ఏమి?', ur: 'نیکی شہرت اور دولت دیتی ہے؛ روح کے لیے اس سے بڑا فائدہ کیا ہو سکتا ہے؟' } },
  { number: 32, chapter: 4, tamil: { line1: 'அறத்தினூஉங்கு ஆக்கமும் இல்லை அதனை', line2: 'மறத்தலின் ஊங்கில்லை கேடு' }, translations: { en: 'There is no greater gain than virtue; no greater loss than forgetting it.', hi: 'धर्म से बड़ा कोई लाभ नहीं; उसे भूलने से बड़ी कोई हानि नहीं।', te: 'ధర్మం కంటే గొప్ప లాభం లేదు; దాన్ని మరచిపోవడం కంటే గొప్ప నష్టం లేదు.', ur: 'نیکی سے بڑا کوئی فائدہ نہیں؛ اسے بھولنے سے بڑا کوئی نقصان نہیں۔' } },
  { number: 33, chapter: 4, tamil: { line1: 'ஒல்லும் வகையான் அறவினை ஓவாதே', line2: 'செல்லும்வாய் எல்லாம் செயல்' }, translations: { en: 'Do virtuous deeds unceasingly, in every possible way, wherever you go.', hi: 'हर संभव तरीके से, जहाँ भी जाओ, निरंतर पुण्य कर्म करो।', te: 'సాధ్యమైన ప్రతి విధంగా, ఎక్కడికి వెళ్ళినా, నిరంతరం పుణ్య కర్మలు చేయండి.', ur: 'ہر ممکن طریقے سے، جہاں بھی جاؤ، مسلسل نیک کام کرو۔' } },
  { number: 34, chapter: 4, tamil: { line1: 'மனத்துக்கண் மாசிலன் ஆதல் அனைத்தறன்', line2: 'ஆகுல நீர பிற' }, translations: { en: 'True virtue is to keep the mind free from impurity; all else is mere show.', hi: 'सच्चा धर्म मन को अशुद्धता से मुक्त रखना है; बाकी सब दिखावा है।', te: 'నిజమైన ధర్మం మనసును అశుద్ధత నుండి విముక్తం చేయడం; మిగతాదంతా ప్రదర్శన మాత్రమే.', ur: 'سچی نیکی دل کو ناپاکی سے آزاد رکھنا ہے؛ باقی سب دکھاوا ہے۔' } },
  { number: 35, chapter: 4, tamil: { line1: 'அழுக்காறு அவாவெகுளி இன்னாச்சொல் நான்கும்', line2: 'இழுக்கா இயன்றது அறம்' }, translations: { en: 'Virtue is conduct free from envy, desire, anger, and harsh words.', hi: 'धर्म ईर्ष्या, इच्छा, क्रोध और कठोर शब्दों से मुक्त आचरण है।', te: 'అసూయ, కోరిక, కోపం, కఠిన మాటలు లేని ప్రవర్తనే ధర్మం.', ur: 'نیکی حسد، خواہش، غصہ اور سخت الفاظ سے آزاد برتاؤ ہے۔' } },
  { number: 36, chapter: 4, tamil: { line1: 'அன்றறிவாம் என்னாது அறஞ்செய்க மற்றது', line2: 'பொன்றுங்கால் பொன்றாத் துணை' }, translations: { en: 'Do virtue now, without saying "we will do it tomorrow"; it will be your unfailing companion in death.', hi: '"कल करेंगे" कहे बिना अभी धर्म करो; यह मृत्यु में तुम्हारा अटल साथी होगा।', te: '"రేపు చేస్తాం" అనకుండా ఇప్పుడే ధర్మం చేయండి; మరణంలో అది మీ శాశ్వత తోడు.', ur: '"کل کریں گے" کہے بغیر ابھی نیکی کرو؛ یہ موت میں تمہارا مستقل ساتھی ہوگا۔' } },
  { number: 37, chapter: 4, tamil: { line1: 'அறத்தாறு இதுவென வேண்டா சிவிகை', line2: 'பொறுத்தானோடு ஊர்ந்தான் இடை' }, translations: { en: 'No need to say which is the path of virtue - compare the one who rides in a palanquin with the one who carries it.', hi: 'धर्म का मार्ग बताने की जरूरत नहीं - पालकी में बैठने वाले और उठाने वाले की तुलना करो।', te: 'ధర్మ మార్గం చెప్పనవసరం లేదు - పల్లకీలో కూర్చున్నవాడిని మోసేవాడిని పోల్చండి.', ur: 'نیکی کا راستہ بتانے کی ضرورت نہیں - پالکی میں بیٹھنے والے اور اٹھانے والے کا موازنہ کرو۔' } },
  { number: 38, chapter: 4, tamil: { line1: 'வீழ்நாள் படாஅமை நன்றாற்றின் அஃதொருவன்', line2: 'வாழ்நாள் வழியடைக்கும் கல்' }, translations: { en: 'If one does good without delay, it will be a stone to block the path of future births.', hi: 'यदि कोई बिना देरी के अच्छा करे तो यह भविष्य के जन्मों का मार्ग रोकने वाला पत्थर होगा।', te: 'ఆలస్యం చేయకుండా మంచి చేస్తే అది భవిష్యత్ జన్మల మార్గాన్ని అడ్డుకునే రాయి అవుతుంది.', ur: 'اگر کوئی بغیر تاخیر کے نیکی کرے تو یہ مستقبل کی پیدائشوں کا راستہ روکنے والا پتھر ہوگا۔' } },
  { number: 39, chapter: 4, tamil: { line1: 'அறத்தான் வருவதே இன்பம் மற் றெல்லாம்', line2: 'புறத்த புகழும் இல' }, translations: { en: 'Only the joy that comes from virtue is true happiness; all else is without glory.', hi: 'केवल धर्म से आने वाला आनंद ही सच्चा सुख है; बाकी सब महिमाहीन है।', te: 'ధర్మం నుండి వచ్చే ఆనందమే నిజమైన సుఖం; మిగతాదంతా కీర్తిలేనిది.', ur: 'صرف نیکی سے آنے والی خوشی ہی حقیقی سعادت ہے؛ باقی سب بے وقعت ہے۔' } },
  { number: 40, chapter: 4, tamil: { line1: 'செயற்பால தோரும் அறனே ஒருவற்கு', line2: 'உயற்பால தோரும் பழி' }, translations: { en: 'Virtue alone should be done; vice alone should be avoided.', hi: 'केवल धर्म करना चाहिए; केवल पाप से बचना चाहिए।', te: 'ధర్మమే చేయాలి; పాపాన్నే విడవాలి.', ur: 'صرف نیکی کرنی چاہیے؛ صرف برائی سے بچنا چاہیے۔' } },
  // Chapter 5: இல்வாழ்க்கை (Domestic Life)
  { number: 41, chapter: 5, tamil: { line1: 'இல்வாழ்வான் என்பான் இயல்புடைய மூவர்க்கும்', line2: 'நல்லாற்றின் நின்ற துணை' }, translations: { en: 'The true householder is one who supports the three orders of life in the right path.', hi: 'सच्चा गृहस्थ वह है जो जीवन के तीन आश्रमों को सही मार्ग पर सहारा देता है।', te: 'నిజమైన గృహస్థుడు మూడు ఆశ్రమాలవారికి సరైన మార్గంలో ఆధారం ఇచ్చేవాడు.', ur: 'سچا گھر والا وہ ہے جو زندگی کے تین مراحل کو صحیح راستے پر سہارا دے۔' } },
  { number: 42, chapter: 5, tamil: { line1: 'துறந்தார்க்கும் துவ்வா தவர்க்கும் இறந்தார்க்கும்', line2: 'இல்வாழ்வான் என்பான் துணை' }, translations: { en: 'The householder supports ascetics, the poor, and the departed.', hi: 'गृहस्थ संन्यासियों, गरीबों और मृतकों का सहारा है।', te: 'గృహస్థుడు సన్యాసులకు, పేదలకు, మరణించినవారికి ఆధారం.', ur: 'گھر والا سنیاسیوں، غریبوں اور مرنے والوں کا سہارا ہے۔' } },
  { number: 43, chapter: 5, tamil: { line1: 'தென்புலத்தார் தெய்வம் விருந்தொக்கல் தானென்றாங்கு', line2: 'ஐம்புலத்தாறு ஓம்பல் தலை' }, translations: { en: 'The chief duty of a householder is to serve ancestors, gods, guests, relatives, and self.', hi: 'गृहस्थ का मुख्य कर्तव्य पूर्वजों, देवताओं, अतिथियों, रिश्तेदारों और स्वयं की सेवा करना है।', te: 'గృహస్థుని ప్రధాన కర్తవ్యం పూర్వీకులు, దేవతలు, అతిథులు, బంధువులు, తనను సేవించడం.', ur: 'گھر والے کا اہم فرض اجداد، دیوتاؤں، مہمانوں، رشتہ داروں اور خود کی خدمت کرنا ہے۔' } },
  { number: 44, chapter: 5, tamil: { line1: 'பழியஞ்சிப் பாத்தூண் உடைத்தாயின் வாழ்க்கை', line2: 'வழியெஞ்சல் எஞ்ஞான்றும் இல' }, translations: { en: 'If one lives fearing blame and sharing food, their family line will never end.', hi: 'यदि कोई निंदा से डरकर और भोजन बाँटकर जीता है तो उसका वंश कभी समाप्त नहीं होगा।', te: 'నింద భయపడి ఆహారం పంచుకుని జీవిస్తే వంశం ఎప్పటికీ అంతం కాదు.', ur: 'اگر کوئی بدنامی سے ڈر کر اور کھانا بانٹ کر رہے تو اس کا خاندان کبھی ختم نہیں ہوگا۔' } },
  { number: 45, chapter: 5, tamil: { line1: 'அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை', line2: 'பண்பும் பயனும் அது' }, translations: { en: 'If domestic life has love and virtue, it has both beauty and purpose.', hi: 'यदि गृहस्थ जीवन में प्रेम और धर्म है तो उसमें सौंदर्य और उद्देश्य दोनों हैं।', te: 'గృహస్థ జీవితంలో ప్రేమ, ధర్మం ఉంటే అందం, ప్రయోజనం రెండూ ఉన్నట్టే.', ur: 'اگر گھریلو زندگی میں محبت اور نیکی ہے تو اس میں خوبصورتی اور مقصد دونوں ہیں۔' } },
  { number: 46, chapter: 5, tamil: { line1: 'அறத்தாற்றின் இல்வாழ்க்கை ஆற்றின் புறத்தாற்றில்', line2: 'போஒய்ப் பெறுவ தெவன்' }, translations: { en: 'If domestic life is led virtuously, what is gained by going to the path of renunciation?', hi: 'यदि गृहस्थ जीवन धार्मिक ढंग से जिया जाए तो त्याग के मार्ग पर जाने से क्या मिलेगा?', te: 'గృహస్థ జీవితం ధర్మబద్ధంగా నడిపిస్తే సన్యాస మార్గానికి వెళ్ళడం వల్ల ఏమి లాభం?', ur: 'اگر گھریلو زندگی نیکی سے گزاری جائے تو ترک دنیا کے راستے سے کیا حاصل ہوگا؟' } },
  { number: 47, chapter: 5, tamil: { line1: 'இயல்பினான் இல்வாழ்க்கை வாழ்பவன் என்பான்', line2: 'முயல்வாருள் எல்லாம் தலை' }, translations: { en: 'He who lives domestic life as it should be lived is the greatest among all who strive.', hi: 'जो गृहस्थ जीवन को जैसा जीना चाहिए वैसा जीता है वह सभी प्रयास करने वालों में श्रेष्ठ है।', te: 'గృహస్థ జీవితాన్ని ఉన్నట్లుగా జీవించేవాడు ప్రయత్నించేవారందరిలో గొప్పవాడు.', ur: 'جو گھریلو زندگی کو جیسے گزارنی چاہیے ویسے گزارتا ہے وہ تمام کوشش کرنے والوں میں سب سے بڑا ہے۔' } },
  { number: 48, chapter: 5, tamil: { line1: 'ஆற்றின் ஒழுக்கி அறனிழுக்கா இல்வாழ்க்கை', line2: 'நோற்பாரின் நோன்மை உடைத்து' }, translations: { en: 'Domestic life lived without swerving from virtue has more power than asceticism.', hi: 'धर्म से विचलित हुए बिना जीया गया गृहस्थ जीवन तपस्या से अधिक शक्तिशाली है।', te: 'ధర్మం నుండి తప్పకుండా జీవించే గృహస్థ జీవితం తపస్సు కంటే శక్తివంతం.', ur: 'نیکی سے ہٹے بغیر گزاری گئی گھریلو زندگی تپسیا سے زیادہ طاقتور ہے۔' } },
  { number: 49, chapter: 5, tamil: { line1: 'அறனென்று வீட்டின்கண் கொள்ளும் உலகம்', line2: 'பிறன்பழிப்ப தில்லின் பெறின்' }, translations: { en: 'The world will consider the householder virtuous if no one can blame his domestic life.', hi: 'संसार गृहस्थ को धार्मिक मानेगा यदि कोई उसके गृहस्थ जीवन की निंदा नहीं कर सकता।', te: 'ఎవరూ గృహస్థ జీవితాన్ని నిందించకపోతే ప్రపంచం గృహస్థుణ్ణి ధార్మికుడిగా భావిస్తుంది.', ur: 'دنیا گھر والے کو نیک سمجھے گی اگر کوئی اس کی گھریلو زندگی کی مذمت نہ کر سکے۔' } },
  { number: 50, chapter: 5, tamil: { line1: 'வையத்துள் வாழ்வாங்கு வாழ்பவன் வான்உறையும்', line2: 'தெய்வத்துள் வைக்கப் படும்' }, translations: { en: 'He who lives as he should live in this world will be placed among the gods in heaven.', hi: 'जो इस संसार में जैसा जीना चाहिए वैसा जीता है उसे स्वर्ग में देवताओं में स्थान मिलेगा।', te: 'ఈ ప్రపంచంలో జీవించాల్సిన విధంగా జీవించేవాడు స్వర్గంలో దేవతలలో చేర్చబడతాడు.', ur: 'جو اس دنیا میں جیسے رہنا چاہیے ویسے رہتا ہے اسے جنت میں دیوتاؤں میں شامل کیا جائے گا۔' } },
  // Chapter 39: இறைமாட்சி (Porul - first chapter)
  { number: 381, chapter: 39, tamil: { line1: 'படைகுடி கூழ்அமைச்சு நட்பரண் ஆறும்', line2: 'உடையான் அரசருள் ஏறு' }, translations: { en: 'He who possesses army, people, wealth, ministers, friends, and fortress is a lion among kings.', hi: 'जिसके पास सेना, प्रजा, धन, मंत्री, मित्र और दुर्ग हैं वह राजाओं में सिंह है।', te: 'సైన్యం, ప్రజలు, సంపద, మంత్రులు, మిత్రులు, కోట ఉన్నవాడు రాజులలో సింహం.', ur: 'جس کے پاس فوج، رعایا، دولت، وزیر، دوست اور قلعہ ہے وہ بادشاہوں میں شیر ہے۔' } },
  { number: 382, chapter: 39, tamil: { line1: 'அஞ்சாமை ஈகை அறிவூக்கம் இந்நான்கும்', line2: 'எஞ்சாமை வேந்தர்க் கியல்பு' }, translations: { en: 'Courage, charity, wisdom, and energy - these four unfailing qualities are the nature of a king.', hi: 'साहस, दान, ज्ञान और ऊर्जा - ये चार अटल गुण राजा के स्वभाव हैं।', te: 'ధైర్యం, దానం, జ్ఞానం, శక్తి - ఈ నాలుగు స్థిర గుణాలు రాజు స్వభావం.', ur: 'ہمت، سخاوت، حکمت اور توانائی - یہ چار مستقل خوبیاں بادشاہ کی فطرت ہیں۔' } },
  { number: 383, chapter: 39, tamil: { line1: 'இயற்றலும் ஈட்டலும் காத்தலும் காத்த', line2: 'வகுத்தலும் வல்ல தரசு' }, translations: { en: 'A true king is skilled in creating, collecting, protecting, and distributing wealth.', hi: 'सच्चा राजा धन बनाने, एकत्र करने, रक्षा करने और वितरित करने में कुशल होता है।', te: 'నిజమైన రాజు సంపద సృష్టించడం, సేకరించడం, రక్షించడం, పంచడంలో నైపుణ్యం కలవాడు.', ur: 'سچا بادشاہ دولت بنانے، جمع کرنے، حفاظت کرنے اور تقسیم کرنے میں ماہر ہوتا ہے۔' } },
  // Chapter 109: தகையணங்குறுத்தல் (Inbam - first chapter)
  { number: 1081, chapter: 109, tamil: { line1: 'அணங்குகொல் ஆய்மயில் கொல்லோ கனங்குழை', line2: 'மாதர்கொல் மாலும்என் நெஞ்சு' }, translations: { en: 'Is she a celestial maiden, a peacock, or a woman? My bewildered heart knows not.', hi: 'क्या वह अप्सरा है, मोर है, या स्त्री? मेरा भ्रमित हृदय नहीं जानता।', te: 'ఆమె అప్సరసా, నెమలా, లేక స్త్రీయా? నా మోహిత హృదయానికి తెలియదు.', ur: 'کیا وہ آسمانی حسینہ ہے، مور ہے، یا عورت؟ میرا حیران دل نہیں جانتا۔' } },
  { number: 1082, chapter: 109, tamil: { line1: 'நோக்கினாள் நோக்கெதிர் நோக்குதல் தாக்கணங்கு', line2: 'தானைக்கொண் டன்ன துடைத்து' }, translations: { en: 'Her returning my gaze was like an army of celestial maidens attacking me.', hi: 'उसकी नज़र का मेरी ओर लौटना अप्सराओं की सेना के आक्रमण जैसा था।', te: 'ఆమె చూపు తిరిగి నన్ను చూడటం అప్సరసల సైన్యం దాడి చేసినట్లుంది.', ur: 'اس کی نظر کا میری طرف لوٹنا آسمانی حسیناؤں کی فوج کے حملے جیسا تھا۔' } },
  { number: 1083, chapter: 109, tamil: { line1: 'பண்டறியேன் கூற்றென் பதனை இனிஅறிந்தேன்', line2: 'பெண்டகையால் பேரமர்க் கட்டு' }, translations: { en: 'I never knew death before; now I know it wears a woman\'s form with large warlike eyes.', hi: 'मैंने पहले मृत्यु नहीं जानी; अब जाना कि वह स्त्री रूप में बड़ी योद्धा आँखों वाली है।', te: 'నేను ఇంతకు ముందు మృత్యువు తెలియదు; ఇప్పుడు తెలిసింది అది స్త్రీ రూపంలో పెద్ద యోధ కళ్ళతో ఉంటుందని.', ur: 'مجھے پہلے موت نہیں معلوم تھی؛ اب جانا کہ یہ عورت کی شکل میں بڑی جنگجو آنکھوں والی ہے۔' } },
];

export const languageNames: Record<Language, LangText> = {
  ta: { ta: 'தமிழ்', en: 'Tamil', hi: 'तमिल', te: 'తమిళం', ur: 'تامل' },
  en: { ta: 'ஆங்கிலம்', en: 'English', hi: 'अंग्रेज़ी', te: 'ఆంగ్లం', ur: 'انگریزی' },
  hi: { ta: 'இந்தி', en: 'Hindi', hi: 'हिन्दी', te: 'హిందీ', ur: 'ہندی' },
  te: { ta: 'தெலுங்கு', en: 'Telugu', hi: 'तेलुगु', te: 'తెలుగు', ur: 'تیلگو' },
  ur: { ta: 'உருது', en: 'Urdu', hi: 'उर्दू', te: 'ఉర్దూ', ur: 'اردو' },
};

export const uiText: Record<string, LangText> = {
  home: { ta: 'முகப்பு', en: 'Home', hi: 'होम', te: 'హోమ్', ur: 'ہوم' },
  chapters: { ta: 'அதிகாரங்கள்', en: 'Chapters', hi: 'अध्याय', te: 'అధ్యాయాలు', ur: 'ابواب' },
  kurals: { ta: 'குறள்கள்', en: 'Kurals', hi: 'कुरल', te: 'కురళ్ళు', ur: 'کرل' },
  back: { ta: 'பின்னே', en: 'Back', hi: 'वापस', te: 'వెనుకకు', ur: 'واپس' },
  previous: { ta: 'முந்தைய', en: 'Previous', hi: 'पिछला', te: 'మునుపటి', ur: 'پچھلا' },
  next: { ta: 'அடுத்த', en: 'Next', hi: 'अगला', te: 'తదుపరి', ur: 'اگلا' },
  listen: { ta: 'கேளுங்கள்', en: 'Listen', hi: 'सुनें', te: 'వినండి', ur: 'سنیں' },
  kural: { ta: 'குறள்', en: 'Kural', hi: 'कुरल', te: 'కురళ్', ur: 'کرل' },
  chapter: { ta: 'அதிகாரம்', en: 'Chapter', hi: 'अध्याय', te: 'అధ్యాయం', ur: 'باب' },
  selectLanguage: { ta: 'மொழியைத் தேர்ந்தெடுக்கவும்', en: 'Select Language', hi: 'भाषा चुनें', te: 'భాష ఎంచుకోండి', ur: 'زبان منتخب کریں' },
  subtitle: { ta: 'நித்திய வாழ்வு வழிகாட்டி', en: 'The Eternal Guide to Virtuous Living', hi: 'सदाचारी जीवन का शाश्वत मार्गदर्शक', te: 'సదాచార జీవనానికి శాశ్వత మార్గదర్శి', ur: 'نیک زندگی کا ابدی رہنما' },
  byThiruvalluvar: { ta: 'திருவள்ளுவர் அருளியது', en: 'By Thiruvalluvar', hi: 'तिरुवल्लुवर द्वारा', te: 'తిరువళ్ళువర్ రచన', ur: 'تیروولور کی تصنیف' },
  chaptersCount: { ta: 'அதிகாரங்கள்', en: 'Chapters', hi: 'अध्याय', te: 'అధ్యాయాలు', ur: 'ابواب' },
  kuralsCount: { ta: 'குறள்கள்', en: 'Kurals', hi: 'कुरल', te: 'కురళ్ళు', ur: 'کرل' },
  explore: { ta: 'ஆராயுங்கள்', en: 'Explore', hi: 'अन्वेषण करें', te: 'అన్వేషించండి', ur: 'دریافت کریں' },
  noDataAvailable: { ta: 'தரவு கிடைக்கவில்லை', en: 'Data coming soon', hi: 'डेटा जल्द आ रहा है', te: 'డేటా త్వరలో', ur: 'ڈیٹا جلد آ رہا ہے' },
};

export function getChaptersByBook(bookId: string): Chapter[] {
  return chapters.filter(c => c.book === bookId);
}

export function getKuralsByChapter(chapterNumber: number): Kural[] {
  return kurals.filter(k => k.chapter === chapterNumber);
}

export function getKuralByNumber(number: number): Kural | undefined {
  return kurals.find(k => k.number === number);
}

export function getChapterByNumber(number: number): Chapter | undefined {
  return chapters.find(c => c.number === number);
}

export function getBookById(id: string): Book | undefined {
  return books.find(b => b.id === id);
}
