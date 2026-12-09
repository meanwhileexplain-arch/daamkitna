// daamkitna language + country/currency selector.
// Main UI strings translated via dictionary; prices converted approx from INR.
(function(){
// [code, native name, English name, flag] — English = English (India).
const LANGS=[
 ['en','English','English','🇮🇳'],['hi','हिन्दी','Hindi','🇮🇳'],['hinglish','Hinglish','Hinglish','🇮🇳'],
 ['bn','বাংলা','Bengali','🇧🇩'],['ta','தமிழ்','Tamil','🇮🇳'],['te','తెలుగు','Telugu','🇮🇳'],
 ['mr','मराठी','Marathi','🇮🇳'],['gu','ગુજરાતી','Gujarati','🇮🇳'],['kn','ಕನ್ನಡ','Kannada','🇮🇳'],
 ['ml','മലയാളം','Malayalam','🇮🇳'],['pa','ਪੰਜਾਬੀ','Punjabi','🇮🇳'],['ur','اردو','Urdu','🇵🇰']];
// key: English UI string -> translations [hi,hinglish,bn,ta,te,mr,gu,kn,ml,pa,ur]
const T={
'Login':['लॉगिन','Login','লগইন','உள்நுழை','లాగిన్','लॉगिन','લોગિન','ಲಾಗಿನ್','ലോഗിൻ','ਲੌਗਿਨ','لاگ ان'],
'Logout':['लॉगआउट','Logout','লগআউট','வெளியேறு','లాగౌట్','लॉगआउट','લોગઆઉટ','ಲಾಗ್ಔಟ್','ലോഗൗട്ട്','ਲੌਗਆਉਟ','لاگ آؤٹ'],
'Deals':['डील्स','Deals','ডিল','சலுகைகள்','డీల్స్','डील्स','ડીલ્સ','ಡೀಲ್ಸ್','ഡീലുകൾ','ਡੀਲਾਂ','ڈیلز'],
'Compare':['तुलना करें','Compare karo','তুলনা','ஒப்பிடு','పోల్చండి','तुलना','સરખામણી','ಹೋಲಿಸಿ','താരതമ്യം','ਤੁਲਨਾ','موازنہ'],
'Compare Flights':['फ्लाइट तुलना','Flight compare','ফ্লাইট তুলনা','விமான ஒப்பீடு','విమాన పోలిక','फ्लाइट तुलना','ફ્લાઇટ સરખામણી','ವಿಮಾನ ಹೋಲಿಕೆ','വിമാന താരതമ്യം','ਫਲਾਈਟ ਤੁਲਨਾ','فلائٹ موازنہ'],
'Lens':['लेंस','Lens','লেন্স','லென்ஸ்','లెన్స్','लेन्स','લેન્સ','ಲೆನ್ಸ್','ലെൻസ്','ਲੈਂਸ','لینس'],
'Gift Card':['गिफ्ट कार्ड','Gift Card','গিফট কার্ড','பரிசு அட்டை','గిఫ్ట్ కార్డ్','गिफ्ट कार्ड','ગિફ્ટ કાર્ડ','ಗಿಫ್ಟ್ ಕಾರ್ಡ್','ഗിഫ്റ്റ് കാർഡ്','ਗਿਫਟ ਕਾਰਡ','گفٹ کارڈ'],
'Gift Cards':['गिफ्ट कार्ड','Gift Cards','গিফট কার্ড','பரிசு அட்டைகள்','గిఫ్ట్ కార్డులు','गिफ्ट कार्ड','ગિફ્ટ કાર્ડ','ಗಿಫ್ಟ್ ಕಾರ್ಡ್‌ಗಳು','ഗിഫ്റ്റ് കാർഡുകൾ','ਗਿਫਟ ਕਾਰਡ','گفٹ کارڈز'],
'Alerts':['अलर्ट','Alerts','অ্যালার্ট','எச்சரிக்கைகள்','అలర్ట్‌లు','अलर्ट','એલર્ટ','ಎಚ್ಚರಿಕೆಗಳು','അലേർട്ടുകൾ','ਅਲਰਟ','الرٹس'],
'Refer & Win':['रेफर और जीतें','Refer karo, jeeto','রেফার ও জিতুন','பரிந்துரை & வெல்லுங்கள்','రెఫర్ & గెలవండి','रेफर आणि जिंका','રેફર અને જીતો','ರೆಫರ್ & ಗೆಲ್ಲಿ','റഫർ & ജയിക്കൂ','ਰੈਫਰ ਤੇ ਜਿੱਤੋ','ریفریں اور جیتیں'],
'Country / region':['देश / क्षेत्र','Country / region','দেশ / অঞ্চল','நாடு / பகுதி','దేశం / ప్రాంతం','देश / प्रदेश','દેશ / પ્રદેશ','ದೇಶ / ಪ್ರದೇಶ','രാജ്യം / പ്രദേശം','ਦੇਸ਼ / ਖੇਤਰ','ملک / علاقہ'],
'Language':['भाषा','Language','ভাষা','மொழி','భాష','भाषा','ભાષા','ಭಾಷೆ','ഭാഷ','ਭਾਸ਼ਾ','زبان'],
'Download App':['ऐप डाउनलोड करें','App download karo','অ্যাপ ডাউনলোড','ஆப் பதிவிறக்கம்','యాప్ డౌన్‌లోడ్','अ‍ॅप डाउनलोड','એપ ડાઉનલોડ','ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್','ആപ്പ് ഡൗൺലോഡ്','ਐਪ ਡਾਊਨਲੋਡ','ایپ ڈاؤن لوڈ'],
'Welcome!':['स्वागत है!','Welcome!','স্বাগতম!','வரவேற்கிறோம்!','స్వాగతం!','स्वागत आहे!','સ્વાગત છે!','ಸ್ವಾಗತ!','സ്വാഗതം!','ਸੁਆਗਤ ਹੈ!','خوش آمدید!'],
'View all':['सभी देखें','Sab dekho','সব দেখুন','அனைத்தும் காண்க','అన్నీ చూడండి','सर्व पहा','બધું જુઓ','ಎಲ್ಲಾ ನೋಡಿ','എല്ലാം കാണുക','ਸਭ ਦੇਖੋ','سب دیکھیں'],
'View All':['सभी देखें','Sab dekho','সব দেখুন','அனைத்தும் காண்க','అన్నీ చూడండి','सर्व पहा','બધું જુઓ','ಎಲ್ಲಾ ನೋಡಿ','എല്ലാം കാണുക','ਸਭ ਦੇਖੋ','سب دیکھیں'],
'Buy Now':['अभी खरीदें','Abhi kharido','এখন কিনুন','இப்போது வாங்கு','ఇప్పుడే కొనండి','आता खरेदी करा','હમણાં ખરીદો','ಈಗ ಖರೀದಿಸಿ','ഇപ്പോൾ വാങ്ങുക','ਹੁਣ ਖਰੀਦੋ','ابھی خریدیں'],
'Home':['होम','Home','হোম','முகப்பு','హోమ్','होम','હોમ','ಹೋಮ್','ഹോം','ਹੋਮ','ہوم'],
'Support':['सपोर्ट','Support','সাপোর্ট','ஆதரவு','మద్దతు','सपोर्ट','સપોર્ટ','ಬೆಂಬಲ','പിന്തുണ','ਸਪੋਰਟ','سپورٹ'],
'Contact Us':['संपर्क करें','Contact karo','যোগাযোগ করুন','தொடர்பு கொள்ளவும்','మమ్మల్ని సంప్రదించండి','संपर्क साधा','સંપર્ક કરો','ಸಂಪರ್ಕಿಸಿ','ബന്ധപ്പെടുക','ਸੰਪਰਕ ਕਰੋ','رابطہ کریں'],
'About':['हमारे बारे में','About','সম্পর্কে','பற்றி','గురించి','आमच्याबद्दल','વિશે','ಬಗ್ಗೆ','കുറിച്ച്','ਬਾਰੇ','بارے میں'],
'How We Earn':['हम कैसे कमाते हैं','Hum kaise kamate hain','আমরা কীভাবে আয় করি','நாங்கள் எப்படி சம்பாதிக்கிறோம்','మేము ఎలా సంపాదిస్తాము','आम्ही कसे कमावतो','અમે કેવી રીતે કમાઈએ છીએ','ನಾವು ಹೇಗೆ ಗಳಿಸುತ್ತೇವೆ','ഞങ്ങൾ എങ്ങനെ സമ്പാദിക്കുന്നു','ਅਸੀਂ ਕਿਵੇਂ ਕਮਾਉਂਦੇ ਹਾਂ','ہم کیسے کماتے ہیں'],
'Price History':['कीमत इतिहास','Price history','দামের ইতিহাস','விலை வரலாறு','ధర చరిత్ర','किंमत इतिहास','ભાવ ઇતિહાસ','ಬೆಲೆ ಇತಿಹಾಸ','വില ചരിത്രം','ਕੀਮਤ ਇਤਿਹਾਸ','قیمت کی تاریخ'],
'Compare Prices':['कीमत तुलना','Price compare','দাম তুলনা','விலை ஒப்பீடு','ధర పోలిక','किंमत तुलना','ભાવ સરખામણી','ಬೆಲೆ ಹೋಲಿಕೆ','വില താരതമ്യം','ਕੀਮਤ ਤੁਲਨਾ','قیمتوں کا موازنہ'],
'Price alerts':['प्राइस अलर्ट','Price alerts','প্রাইস অ্যালার্ট','விலை எச்சரிக்கை','ధర అలర్ట్‌లు','प्राइस अलर्ट','પ્રાઇસ એલર્ટ','ಬೆಲೆ ಎಚ್ಚರಿಕೆ','വില അലേർട്ട്','ਪ੍ਰਾਈਸ ਅਲਰਟ','پرائس الرٹ'],
'Set a Price Drop Alert':['प्राइस ड्रॉप अलर्ट लगाएं','Price drop alert lagao','প্রাইস ড্রপ অ্যালার্ট সেট করুন','விலை குறைவு எச்சரிக்கை','ధర తగ్గుదల అలర్ట్','प्राइस ड्रॉप अलर्ट लावा','પ્રાઇસ ડ્રોપ એલર્ટ','ಬೆಲೆ ಇಳಿಕೆ ಎಚ್ಚರಿಕೆ','വില കുറവ് അലേർട്ട്','ਪ੍ਰਾਈਸ ਡ੍ਰੌਪ ਅਲਰਟ','پرائس ڈراپ الرٹ'],
'My Alerts':['मेरे अलर्ट','Mere alerts','আমার অ্যালার্ট','என் எச்சரிக்கைகள்','నా అలర్ట్‌లు','माझे अलर्ट','મારા એલર્ટ','ನನ್ನ ಎಚ್ಚರಿಕೆಗಳು','എന്റെ അലേർട്ടുകൾ','ਮੇਰੇ ਅਲਰਟ','میرے الرٹس'],
'Products':['प्रोडक्ट','Products','পণ্য','தயாரிப்புகள்','ఉత్పత్తులు','प्रोडक्ट','પ્રોડક્ટ્સ','ಉತ್ಪನ್ನಗಳು','ഉൽപ്പന്നങ്ങൾ','ਪ੍ਰੋਡਕਟ','مصنوعات'],
'Flights':['फ्लाइट','Flights','ফ্লাইট','விமானங்கள்','విమానాలు','फ्लाइट','ફ્લાઇટ','ವಿಮಾನಗಳು','വിമാനങ്ങൾ','ਫਲਾਈਟਾਂ','فلائٹس'],
'Hotels':['होटल','Hotels','হোটেল','ஹோட்டல்கள்','హోటళ్లు','हॉटेल','હોટેલ','ಹೋಟೆಲ್‌ಗಳು','ഹോട്ടലുകൾ','ਹੋਟਲ','ہوٹل'],
'Grocery':['किराना','Grocery','মুদি','மளிகை','కిరాణా','किराणा','કરિયાણું','ದಿನಸಿ','പലചരക്ക്','ਕਰਿਆਨਾ','کریانہ'],
'Food':['खाना','Food','খাবার','உணவு','ఆహారం','जेवण','ખોરાક','ಆಹಾರ','ഭക്ഷണം','ਖਾਣਾ','کھانا'],
'Cabs':['कैब','Cabs','ক্যাব','கேப்','క్యాబ్‌లు','कॅब','કેબ','ಕ್ಯಾಬ್','ക്യാബ്','ਕੈਬ','کیب'],
'Watch Demo':['डेमो देखें','Demo dekho','ডেমো দেখুন','டெமோ காண்க','డెమో చూడండి','डेमो पहा','ડેમો જુઓ','ಡೆಮೋ ನೋಡಿ','ഡെമോ കാണുക','ਡੈਮੋ ਦੇਖੋ','ڈیمو دیکھیں'],
'Features':['फीचर्स','Features','বৈশিষ্ট্য','அம்சங்கள்','ఫీచర్లు','फीचर्स','ફીચર્સ','ವೈಶಿಷ್ಟ್ಯಗಳು','ഫീച്ചറുകൾ','ਫੀਚਰ','فیچرز'],
'All deals':['सभी डील','Sab deals','সব ডিল','அனைத்து சலுகைகள்','అన్ని డీల్స్','सर्व डील','બધી ડીલ','ಎಲ್ಲಾ ಡೀಲ್‌ಗಳು','എല്ലാ ഡീലുകളും','ਸਾਰੀਆਂ ਡੀਲਾਂ','تمام ڈیلز'],
'Continue with Google':['Google से जारी रखें','Google se login karo','Google দিয়ে চালিয়ে যান','Google உடன் தொடரவும்','Google తో కొనసాగించండి','Google सह सुरू ठेवा','Google સાથે ચાલુ રાખો','Google ನೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ','Google ഉപയോഗിച്ച് തുടരുക','Google ਨਾਲ ਜਾਰੀ ਰੱਖੋ','Google کے ساتھ جاری رکھیں'],
'Send OTP':['OTP भेजें','OTP bhejo','OTP পাঠান','OTP அனுப்பு','OTP పంపండి','OTP पाठवा','OTP મોકલો','OTP ಕಳುಹಿಸಿ','OTP അയയ്ക്കുക','OTP ਭੇਜੋ','OTP بھیجیں'],
'Login to Continue':['जारी रखने के लिए लॉगिन करें','Login karo aage badhne ke liye','চালিয়ে যেতে লগইন করুন','தொடர உள்நுழைக','కొనసాగించడానికి లాగిన్','सुरू ठेवण्यासाठी लॉगिन','ચાલુ રાખવા લોગિન કરો','ಮುಂದುವರಿಯಲು ಲಾಗಿನ್','തുടരാൻ ലോഗിൻ ചെയ്യുക','ਜਾਰੀ ਰੱਖਣ ਲਈ ਲੌਗਿਨ','جاری رکھنے کے لیے لاگ ان'],
'Search for any product or paste any link':['कोई प्रोडक्ट खोजें या लिंक पेस्ट करें','Product search karo ya link paste karo','পণ্য খুঁজুন বা লিংক পেস্ট করুন','தயாரிப்பைத் தேடுங்கள் அல்லது இணைப்பை ஒட்டுங்கள்','ఉత్పత్తిని వెతకండి లేదా లింక్ అతికించండి','प्रोडक्ट शोधा किंवा लिंक पेस्ट करा','પ્રોડક્ટ શોધો અથવા લિંક પેસ્ટ કરો','ಉತ್ಪನ್ನ ಹುಡುಕಿ ಅಥವಾ ಲಿಂಕ್ ಅಂಟಿಸಿ','ഉൽപ്പന്നം തിരയുക അല്ലെങ്കിൽ ലിങ്ക് ഒട്ടിക്കുക','ਪ੍ਰੋਡਕਟ ਲੱਭੋ ਜਾਂ ਲਿੰਕ ਪੇਸਟ ਕਰੋ','پروڈکٹ تلاش کریں یا لنک پیسٹ کریں'],
'Free for everyone':['सबके लिए मुफ़्त','Sabke liye free','সবার জন্য ফ্রি','அனைவருக்கும் இலவசம்','అందరికీ ఉచితం','सर्वांसाठी मोफत','બધા માટે મફત','ಎಲ್ಲರಿಗೂ ಉಚಿತ','എല്ലാവർക്കും സൗജന്യം','ਸਭ ਲਈ ਮੁਫ਼ਤ','سب کے لیے مفت'],
'Before You Buy':['खरीदने से पहले','Kharidne se pehle','কেনার আগে','வாங்குவதற்கு முன்','కొనడానికి ముందు','खरेदीपूर्वी','ખરીદતા પહેલાં','ಖರೀದಿಸುವ ಮೊದಲು','വാങ്ങുന്നതിന് മുമ്പ്','ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ','خریدنے سے پہلے'],
'Smartphones':['स्मार्टफोन','Smartphones','স্মার্টফোন','ஸ்மார்ட்போன்கள்','స్మార్ట్‌ఫోన్‌లు','स्मार्टफोन','સ્માર્ટફોન','ಸ್ಮಾರ್ಟ್‌ಫೋನ್‌ಗಳು','സ്മാർട്ട്ഫോണുകൾ','ਸਮਾਰਟਫੋਨ','اسمارٹ فون'],
"Today's deals":['आज की डील','Aaj ki deals','আজকের ডিল','இன்றைய சலுகைகள்','నేటి డీల్స్','आजच्या डील','આજની ડીલ','ಇಂದಿನ ಡೀಲ್‌ಗಳು','ഇന്നത്തെ ഡീലുകൾ','ਅੱਜ ਦੀਆਂ ਡੀਲਾਂ','آج کی ڈیلز'],
'Company':['कंपनी','Company','কোম্পানি','நிறுவனம்','కంపెనీ','कंपनी','કંપની','ಕಂಪನಿ','കമ്പനി','ਕੰਪਨੀ','کمپنی'],
'Deals & Tools':['डील और टूल','Deals aur tools','ডিল ও টুল','சலுகைகள் & கருவிகள்','డీల్స్ & టూల్స్','डील आणि टूल','ડીલ અને ટૂલ','ಡೀಲ್‌ಗಳು & ಟೂಲ್‌ಗಳು','ഡീലുകൾ & ടൂളുകൾ','ਡੀਲਾਂ ਤੇ ਟੂਲ','ڈیلز اور ٹولز'],
'Load more':['और देखें','Aur dekho','আরও দেখুন','மேலும் காண்க','మరిన్ని చూడండి','आणखी पहा','વધુ જુઓ','ಇನ್ನಷ್ಟು ನೋಡಿ','കൂടുതൽ കാണുക','ਹੋਰ ਦੇਖੋ','مزید دیکھیں'],
};
const ORDER=['hi','hinglish','bn','ta','te','mr','gu','kn','ml','pa','ur'];
// [flag, name, code, symbol, approx units per ₹1] — approx rates, Dec 2026
const COUNTRIES=[
 ['🇮🇳','India','INR','₹',1],['🇺🇸','United States','USD','$',0.0112],['🇬🇧','United Kingdom','GBP','£',0.0088],
 ['🇦🇪','UAE','AED','د.إ ',0.041],['🇸🇦','Saudi Arabia','SAR','ر.س ',0.042],['🇧🇩','Bangladesh','BDT','৳',1.36],
 ['🇵🇰','Pakistan','PKR','Rs ',3.13],['🇳🇵','Nepal','NPR','Rs ',1.60],['🇱🇰','Sri Lanka','LKR','Rs ',3.35],
 ['🇶🇦','Qatar','QAR','ر.ق ',0.041],['🇰🇼','Kuwait','KWD','د.ك ',0.0034],['🇴🇲','Oman','OMR','ر.ع. ',0.0043],
 ['🇧🇭','Bahrain','BHD','ب.د ',0.0042],['🇪🇺','Europe','EUR','€',0.0103],['🇨🇦','Canada','CAD','CA$',0.0157],
 ['🇦🇺','Australia','AUD','A$',0.0172],['🇸🇬','Singapore','SGD','S$',0.0144],['🇲🇾','Malaysia','MYR','RM',0.047],
 ['🇮🇩','Indonesia','IDR','Rp ',186],['🇹🇭','Thailand','THB','฿',0.36],['🇵🇭','Philippines','PHP','₱',0.66],
 ['🇻🇳','Vietnam','VND','₫',295],['🇯🇵','Japan','JPY','¥',1.75],['🇰🇷','South Korea','KRW','₩',16.4],
 ['🇨🇳','China','CNY','¥',0.081],['🇭🇰','Hong Kong','HKD','HK$',0.087],['🇳🇿','New Zealand','NZD','NZ$',0.019],
 ['🇿🇦','South Africa','ZAR','R ',0.20],['🇳🇬','Nigeria','NGN','₦',16.5],['🇰🇪','Kenya','KES','KSh ',1.45],
 ['🇪🇬','Egypt','EGP','ج.م ',0.54],['🇹🇷','Turkey','TRY','₺',0.48],['🇧🇷','Brazil','BRL','R$',0.068],
 ['🇲🇽','Mexico','MXN','MX$',0.20],['🇨🇭','Switzerland','CHF','CHF ',0.0099],['🇸🇪','Sweden','SEK','kr ',0.118],
 ['🇳🇴','Norway','NOK','kr ',0.124],['🇩🇰','Denmark','DKK','kr ',0.077],['🇵🇱','Poland','PLN','zł ',0.044],
 ['🇷🇺','Russia','RUB','₽',0.92]];
let lang='en',country=COUNTRIES[0];
try{lang=localStorage.getItem('dkLang')||'en';
 const cc=localStorage.getItem('dkCountry');
 if(cc)country=COUNTRIES.find(c=>c[2]===cc)||country;}catch(e){}
const orig=new WeakMap();
function tr(s){if(lang==='en')return s;const row=T[s];if(!row)return s;
 return row[ORDER.indexOf(lang)]||s;}
function convText(s){
 if(country[2]==='INR')return s;
 return s.replace(/₹\s?([\d,]+(?:\.\d+)?)/g,(m,n)=>{
  const v=parseFloat(n.replace(/,/g,''))*country[4];
  const out=v>=100?Math.round(v).toLocaleString('en-US'):v>=10?v.toFixed(1):v.toFixed(2);
  return country[3]+out;});
}
function apply(root){
 root=root||document.body;if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
  acceptNode:n=>{const p=n.parentElement;
   if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.tagName))return NodeFilter.FILTER_REJECT;
   return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const n of nodes){
  if(!orig.has(n))orig.set(n,n.nodeValue);
  let s=orig.get(n);
  const key=s.trim();
  if(T[key])s=s.replace(key,tr(key));
  n.nodeValue=convText(s);
 }
 document.querySelectorAll('input[placeholder]').forEach(i=>{
  if(!i.dataset.dkPh)i.dataset.dkPh=i.placeholder;
  i.placeholder=tr(i.dataset.dkPh);});
 document.documentElement.lang=lang==='hinglish'?'en':lang;
 document.documentElement.dir=lang==='ur'?'rtl':'ltr';
 // labels
 const curLang=LANGS.find(l=>l[0]===lang)||LANGS[0];
 const rl=document.getElementById('regionLabel');
 if(rl)rl.textContent=country[0]+' '+country[1]+' ('+country[2]+' '+country[3].trim()+')';
 document.querySelectorAll('.mf-pill').forEach((p,i)=>{
  p.style.cursor='pointer';
  if(i===0)p.textContent=country[0]+' '+country[1]+' ('+country[2]+' '+country[3].trim()+')';
  if(i===1)p.textContent=curLang[3]+' '+curLang[1];});
 const langLabel=document.getElementById('dkLangLabel');
 if(langLabel)langLabel.textContent=curLang[3]+' '+curLang[1];
 let note=document.getElementById('dkFxNote');
 if(country[2]!=='INR'){
  if(!note){note=document.createElement('div');note.id='dkFxNote';
   note.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9998;background:#171238;color:#fff;border-radius:14px;padding:12px 16px;font:600 13px system-ui;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)';
   document.body.appendChild(note);}
  note.textContent='Prices converted approx from ₹ to '+country[2]+' (approx rate, Dec 2026). Stores charge in ₹ (INR) — confirm final price on the store page.';
  note.style.display='block';
 }else if(note)note.style.display='none';
}
let sheetWrap=null;
function sheet(html){
 if(!sheetWrap){sheetWrap=document.createElement('div');
  sheetWrap.style.cssText='position:fixed;inset:0;background:rgba(9,10,30,.5);z-index:10001;display:none';
  sheetWrap.innerHTML='<div id="dkI18nSheet" style="position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#fff;border-radius:26px 26px 0 0;padding:22px;font-family:system-ui;color:#171238"></div>';
  document.body.appendChild(sheetWrap);
  sheetWrap.onclick=e=>{if(e.target===sheetWrap)sheetWrap.style.display='none';};}
 document.getElementById('dkI18nSheet').innerHTML=html;
 sheetWrap.style.display='block';
}
const rowCss='display:flex;gap:14px;align-items:center;width:100%;background:none;border:0;border-bottom:1px solid #eef0f7;padding:14px 2px;font:inherit;text-align:left;cursor:pointer;color:#171238';
window.dkOpenCountry=function(){
 sheet('<h2 style="margin:0 0 6px">'+tr('Country / region')+'</h2>'
 +'<p style="color:#7a7f9c;margin:0 0 10px">Prices convert approx from ₹ (rate: Dec 2026). Stores charge in ₹.</p>'
 +COUNTRIES.map(c=>'<button type="button" data-cc="'+c[2]+'" style="'+rowCss+'"><span style="font-size:1.55rem;width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;background:#f1f3f9;border:1px solid #e6e8f2">'+c[0]+'</span><span><b>'+c[1]+'</b><small style="display:block;color:#7a7f9c">'+c[2]+' '+c[3].trim()+(c[2]===country[2]?' · ✓':'')+'</small></span></button>').join(''));
 document.querySelectorAll('#dkI18nSheet [data-cc]').forEach(b=>b.onclick=()=>{
  country=COUNTRIES.find(c=>c[2]===b.dataset.cc)||COUNTRIES[0];
  try{localStorage.setItem('dkCountry',country[2]);
      localStorage.setItem('dkRegion',country[0]+' '+country[1]+' ('+country[2]+' '+country[3].trim()+')');}catch(e){}
  sheetWrap.style.display='none';apply();});
};
window.dkOpenLang=function(){
 sheet('<h2 style="margin:0 0 10px">'+tr('Language')+'</h2>'
 +LANGS.map(l=>'<button type="button" data-lang="'+l[0]+'" style="'+rowCss+'"><span style="font-size:1.55rem;width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;background:#f1f3f9;border:1px solid #e6e8f2">'+l[3]+'</span><span><b>'+l[1]+'</b><small style="display:block;color:#7a7f9c">'+l[2]+(l[0]===lang?' · ✓':'')+'</small></span></button>').join(''));
 document.querySelectorAll('#dkI18nSheet [data-lang]').forEach(b=>b.onclick=()=>{
  lang=b.dataset.lang;
  try{localStorage.setItem('dkLang',lang);}catch(e){}
  sheetWrap.style.display='none';apply();});
};
window.dkI18nApply=apply;
document.addEventListener('click',e=>{
 const pill=e.target.closest&&e.target.closest('.mf-pill');
 if(pill){const pills=[...document.querySelectorAll('.mf-pill')];
  if(pills.indexOf(pill)===0)window.dkOpenCountry();else window.dkOpenLang();}
});
let deb=null;
new MutationObserver(()=>{clearTimeout(deb);deb=setTimeout(()=>apply(),250);})
 .observe(document.body,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>apply());
else apply();
})();
