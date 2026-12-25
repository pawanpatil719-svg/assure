शौर्य – GitHub Pages वर ठेवण्याच्या सूचना (सोप्या पायऱ्या)

फाईल्स (या फोल्डरमध्ये):
  index.html, config.js, sw.js, manifest.webmanifest, icons/icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png

पायरी 1 – Apps Script (आधी):
  a) Code.gs च्या अगदी शेवटी "Code_gs_doPost_jodava.txt" मधील कोड चिकटवा. Save.
  b) Deploy → Manage deployments → पेन्सिल → New version → Deploy (तीच /exec लिंक).
  c) /exec लिंक पूर्ण कॉपी करा (Web app URL).

पायरी 2 – config.js:
  config.js उघडा. 'PASTE_EXEC_URL_HERE' च्या जागी वरील /exec लिंक चिकटवा (अवतरण चिन्हांमध्येच).

पायरी 3 – GitHub:
  assure repository मध्ये "shaurya" नावाचा नवा फोल्डर तयार करा.
  वरील सर्व फाईल्स (icons फोल्डरसह) त्या फोल्डरमध्ये अपलोड करा.
  पत्ता असा असेल: https://pawanpatil719-svg.github.io/assure/shaurya/

पायरी 4 – चाचणी:
  वरील पत्ता उघडा → लोगो येतो का, लॉगिन होते का ते पाहा.
  लॉगिन न झाल्यास config.js मधील लिंक तपासा.

अपडेट करताना:
  sw.js मधील 'shaurya-1' चा क्रमांक वाढवा (shaurya-2 ...), नाहीतर जुने पान दिसू शकते.

लक्षात ठेवा:
  • Code.gs कधीही GitHub वर टाकू नका.
  • icons मध्ये खरा SHAURYA आयकॉन आहे.
  • config.js मध्ये फक्त सर्व्हरचा पत्ता असतो; पासवर्ड किंवा टोकन कधीही नाही.
