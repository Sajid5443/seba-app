// Wards of Dhaka North (DNCC) and Dhaka South (DSCC) City Corporations.
// DNCC areas: dncc.gov.bd "লোকেশন ও আয়তন" ward list. DNCC ward secretary numbers: dncc.gov.bd
// "ওয়ার্ড সচিব" page (wards 1–36 published). DSCC zones: dscc.gov.bd "জরুরী যোগাযোগ".
// Thanas per ward: Bangladesh Bureau of Statistics census 2022 (via citypopulation.de).
// All checked 11 December 2026.

// [ward, zone, thanas, bnAreas, enAreas, secretaryPhone]
const dncc = [
  [1, 1, ['Uttara Paschim', 'Uttara Purba', 'Biman Bandar'], 'উত্তরা মডেল টাউন সেক্টর ১–১০, আব্দুল্লাপুর (আংশিক), ফায়দাবাদ (আংশিক), রানাভোলা (আংশিক)', 'Uttara Model Town sectors 1–10, Abdullahpur (part), Faydabad (part)', '01719076646'],
  [2, 2, ['Pallabi'], 'মিরপুর সেকশন-১২, উত্তর কালশী, সেকশন-৯ ব্লক-খ, বুড়ির টেক, কালশী সরকার বাড়ী', 'Mirpur Section 12, North Kalshi, Section 9 Block Kha, Burir Tek', '01670767034'],
  [3, 2, ['Pallabi'], 'মিরপুর সেকশন-১০, সেকশন-১১ ব্লক-সি, মদিনা নগর', 'Mirpur Section 10, Section 11 Block C, Madina Nagar', '01751298492'],
  [4, 2, ['Kafrul'], 'মিরপুর সেকশন-১৩, ১৩/এ, ১৩/বি, ১৩/সি, সেকশন-১৪, বাইশটেকী, সেকশন-১৫', 'Mirpur Sections 13, 14 and 15, Baishteki', '01914539564'],
  [5, 2, ['Pallabi'], 'মিরপুর সেকশন-১১ (ব্লক এ–এফ), পলাশনগর', 'Mirpur Section 11 (Blocks A–F), Palashnagar', '01670767034'],
  [6, 2, ['Pallabi', 'Rupnagar'], 'পল্লবী, বর্ধিত পল্লবী, সেকশন-৭, সেকশন-৬, মিল্কভিটা রোড, সুজাতনগর, আরামবাগ, দুয়ারীপাড়া, রূপনগর টিনশেড, ইস্টার্ন হাউজিং', 'Pallabi, Extended Pallabi, Mirpur Sections 6 and 7, Milk Vita Road, Duaripara, Rupnagar Tinshed, Eastern Housing', '01737890973'],
  [7, 2, ['Mirpur', 'Rupnagar', 'Shah Ali'], 'মিরপুর সেকশন-২, রূপনগর আবাসিক এলাকা, সেকশন-৭ ব্লক-এ, দুয়ারীপাড়া', 'Mirpur Section 2, Rupnagar Residential Area, Section 7 Block A, Duaripara', '01859445480'],
  [8, 2, ['Shah Ali'], 'মিরপুর সেকশন-১, চিড়িয়াখানা আবাসিক এলাকা, নবাবের বাগ, বক্স নগর, বোটানিক্যাল গার্ডেন আবাসিক এলাকা', 'Mirpur Section 1, Zoo Residential Area, Nababer Bagh, Box Nagar, Botanical Garden area', '01859445480'],
  [9, 4, ['Darus Salam'], 'গোলারটেক, দিয়াবাড়ী, আনন্দনগর, বাগবাড়ী, হরিরামপুর, গাবতলী বাস টার্মিনাল', 'Golartek, Diabari, Anandanagar, Baghbari, Harirampur, Gabtoli Bus Terminal', '01721313561'],
  [10, 4, ['Darus Salam'], 'মাজার রোড, মিরপুর রোড (আংশিক), ১ম–৩য় কলোনী, দারুস সালাম, গৈদারটেক, লালকুঠী', 'Mazar Road, Mirpur Road (part), 1st–3rd Colony, Darus Salam, Goidartek, Lalkuthi', '01861503394'],
  [11, 4, ['Mirpur'], 'কল্যাণপুর, পাইকপাড়া, মধ্য পাইকপাড়া, দারুস সালাম রোড (আংশিক)', 'Kalyanpur, Paikpara, Middle Paikpara, Darus Salam Road (part)', '01571236487'],
  [12, 4, ['Mirpur', 'Darus Salam'], 'আহম্মদনগর (আংশিক), শাহআলীবাগ, দক্ষিণ বিশিল, পাইকপাড়া, টোলারবাগ', 'Ahmednagar (part), Shah Ali Bagh, South Bishil, Paikpara, Tolarbagh', '01723688862'],
  [13, 4, ['Mirpur'], 'বড়বাগ, মনিপুর, পীরেরবাগ, শেওড়াপাড়া (পশ্চিম ও মধ্য)', 'Barobagh, Monipur, Pirerbagh, Shewrapara (west and middle)', '01723688862'],
  [14, 4, ['Kafrul', 'Mirpur'], 'রোকেয়া সরণি, সেনপাড়া পর্বতা, কাজীপাড়া, শেওড়াপাড়া', 'Rokeya Sarani, Senpara Parbata, Kazipara, Shewrapara', '01813015857'],
  [15, 2, ['Pallabi', 'Bhasantek', 'Cantonment'], 'বাইগারটেক, বারনটেক, মানিকদী, মাটিকাটা, ভাষানটেক, লালাসরাই, ধামালকোট', 'Baigartek, Barontek, Manikdi, Matikata, Bhasantek, Lalasarai, Dhamalkot', '01303209201'],
  [16, 4, ['Kafrul'], 'কাফরুল, উত্তর কাফরুল, দক্ষিণ কাফরুল, পশ্চিম কাফরুল (তালতলা), ইব্রাহিমপুর, কচুক্ষেত রোড', 'Kafrul (north, south and west), Taltola, Ibrahimpur, Kachukhet Road', '01761762981'],
  [17, 1, ['Khilkhet', 'Bhatara'], 'খিলক্ষেত, কুড়িল, কুড়াতলী, জোয়ারসাহারা, অলিপাড়া (আংশিক), জগন্নাথপুর, নিকুঞ্জ-১ ও ২, টানপাড়া', 'Khilkhet, Kuril, Kuratoli, Joar Sahara, Jagannathpur, Nikunja 1 and 2, Tanpara', '01931324930'],
  [18, 3, ['Gulshan'], 'বারিধারা আবাসিক এলাকা (ব্লক আই, কে, জে), কালাচাঁদপুর, নর্দ্দা, শাহজাদপুর', 'Baridhara R/A (Blocks I, K, J), Kalachandpur, Nadda, Shahjadpur', '01307527601'],
  [19, 3, ['Gulshan', 'Banani'], 'বনানী, গুলশান ১ ও ২, কড়াইল', 'Banani, Gulshan 1 and 2, Korail', '01715338071'],
  [20, 3, ['Gulshan', 'Banani', 'Tejgaon I/A'], 'মহাখালী, মহাখালী–গুলশান ১ লিংক রোড, জনস্বাস্থ্য ইনস্টিটিউট, নিকেতন', 'Mohakhali, Mohakhali–Gulshan 1 Link Road, Public Health Institute, Niketan', '01711207495'],
  [21, 3, ['Badda'], 'উত্তর, দক্ষিণ ও মধ্য বাড্ডা, মেরুল বাড্ডা, গুপিপাড়া', 'North, South and Middle Badda, Merul Badda, Gupipara', '01814241020'],
  [22, 3, ['Rampura', 'Hatirjheel'], 'রামপুরা, উলন, বাগিচার টেক, নাছিরের টেক, পশ্চিম হাজীপাড়া', 'Rampura, Ulon, Bagichar Tek, Nasirer Tek, West Hajipara', '01721244973'],
  [23, 3, ['Rampura'], 'খিলগাঁও বি জোন, পূর্ব হাজীপাড়া, মালিবাগ চৌধুরী পাড়া, মালিবাগ বাজার রোড', 'Khilgaon B Zone, East Hajipara, Malibagh Chowdhury Para, Malibagh Bazar Road', '01307527601'],
  [24, 3, ['Tejgaon I/A'], 'তেজগাঁও শিল্প এলাকা, বেগুনবাড়ী, কুনিপাড়া', 'Tejgaon Industrial Area, Begunbari, Kunipara', '01741413861'],
  [25, 3, ['Tejgaon', 'Tejgaon I/A'], 'নাখালপাড়া, আরজতপাড়া, সিভিল এভিয়েশন স্টাফ কোয়ার্টার', 'Nakhalpara, Arjatpara, Civil Aviation Staff Quarters', '01716222226'],
  [26, 5, ['Tejgaon'], 'কারওয়ান বাজার, গ্রীন রোড, তেজতুরী বাজার, তেজকুনীপাড়া, বসুন্ধরা সিটি এলাকা', 'Karwan Bazar, Green Road, Tejturi Bazar, Tejkunipara, Bashundhara City area', '01937035814'],
  [27, 5, ['Sher-e-Bangla Nagar'], 'তেজতুরী বাজার চক, গ্রীন রোড, মনিপুরী পাড়া, রাজাবাজার, ইন্দিরা রোড', 'Tejturi Bazar Chak, Green Road, Monipuripara, Rajabazar, Indira Road', '01610347049'],
  [28, 5, ['Sher-e-Bangla Nagar'], 'শ্যামলী বাগ, পশ্চিম আগারগাঁও, আগারগাঁও প্রশাসনিক এলাকা', 'Shyamoli Bagh, West Agargaon, Agargaon administrative area', '01711009767'],
  [29, 5, ['Mohammadpur'], 'মোহাম্মদপুর ব্লক-সি ও এফ, তাজমহল রোড, শাহজাহান রোড, জহুরী মহল্লা', 'Mohammadpur Blocks C and F, Tajmahal Road, Shahjahan Road, Johuri Moholla', '01711731980'],
  [30, 5, ['Adabor'], 'আদাবর, শেখেরটেক, বায়তুল আমান হাউজিং, শ্যামলী হাউজিং, রিং রোড এলাকা', 'Adabor, Shekhertek, Baitul Aman Housing, Shyamoli Housing, Ring Road area', '01978817774'],
  [31, 5, ['Mohammadpur'], 'আজম রোড, আসাদ এভিনিউ, তাজমহল রোড, নূরজাহান রোড, জাকির হোসেন রোড, কাজী নজরুল ইসলাম রোড', 'Azam Road, Asad Avenue, Tajmahal Road, Nurjahan Road, Zakir Hossain Road, Kazi Nazrul Islam Road', '01711731980'],
  [32, 5, ['Mohammadpur'], 'লালমাটিয়া (ব্লক এ–জি), স্যার সৈয়দ রোড, হুমায়ুন রোড, বাবর রোড, ইকবাল রোড', 'Lalmatia (Blocks A–G), Sir Syed Road, Humayun Road, Babor Road, Iqbal Road', '01712531204'],
  [33, 5, ['Mohammadpur', 'Adabor'], 'মোহাম্মদীয়া হাউজিং, কাদেরাবাদ হাউজিং, কাটাসুর, বছিলা, চাঁদ উদ্যান, ঢাকা উদ্যান', 'Mohammadia Housing, Kaderabad Housing, Katasur, Bosila, Chand Uddan, Dhaka Uddan', '01751388815'],
  [34, 5, ['Mohammadpur', 'Dhanmondi'], 'পশ্চিম ধানমন্ডি, সুলতানগঞ্জ, পূর্ব রায়ের বাজার, জাফরাবাদ, মেট্রো হাউজিং', 'West Dhanmondi, Sultanganj, East Rayer Bazar, Jafrabad, Metro Housing', '01751388815'],
  [35, 3, ['Hatirjheel'], 'বড় মগবাজার, দিলু রোড, নিউ ইস্কাটন রোড, পশ্চিম মগবাজার, পেয়ারাবাগ, উত্তর নয়াটোলা ১ম ভাগ', 'Boro Moghbazar, Dilu Road, New Eskaton Road, West Moghbazar, Peyarabagh, North Nayatola part 1', '01741202374'],
  [36, 3, ['Hatirjheel'], 'মীরেরটেক, মীরবাগ, মধুবাগ, নয়াটোলা, মগবাজার ওয়্যারলেস কলোনী', 'Mirertek, Mirbagh, Modhubagh, Nayatola, Moghbazar Wireless Colony', '01716120090'],
  [37, 10, ['Badda'], 'দাওকান্দি, টেকপাড়া বাড্ডা, সোনা কাটরা, সেকান্দারবাগ, মধ্য বাড্ডা, মোল্লাপাড়া, লৌহেরটেক', 'Daokandi, Tekpara Badda, Sona Katra, Sekandarbagh, Middle Badda, Mollapara, Louhertek'],
  [38, 10, ['Badda'], 'মধ্যপাড়া, মোল্লাপাড়া আদর্শ নগর, উত্তর বাড্ডা পূর্বপাড়া, ময়নারটেক, হাজীপাড়া', 'Moddhopara, Mollapara Adarsha Nagar, North Badda Purbopara, Moynartek, Hajipara'],
  [39, 9, ['Bhatara'], 'নূরেরচালা (পূর্ব ও পশ্চিম), খিলবাড়িরটেক (পূর্ব ও পশ্চিম)', 'Nurerchala (east and west), Khilbarirtek (east and west)'],
  [40, 9, ['Bhatara'], 'ভাটারা (আংশিক), ছোলমাইদ, নয়ানগর উত্তর ও দক্ষিণ', 'Bhatara (part), Cholmaid, Nayanagar north and south'],
  [41, 10, ['Badda'], 'পুকুরপাড়া, দক্ষিণপাড়া, তালতলা, উত্তরপাড়া, পাঁচখোলা, মেরুলখোলা, পদরদিয়া', 'Pukurpara, Dakshinpara, Taltola, Uttarpara, Panchkhola, Merulkhola, Podordia'],
  [42, 10, ['Badda'], 'বড় বেরাইদ, ছোট বেরাইদ, আশকারটেক, চান্দারটেক, হারারদিয়া, ফকিরখালী', 'Boro Beraid, Choto Beraid, Ashkartek, Chandartek, Harardia, Fakirkhali'],
  [43, 9, ['Khilkhet'], 'তলনা, ঢেলনা, নকুনী, মস্তুল, পাতিরা, ডুমনি, কাঁঠালদিয়া, বাগদিয়া, আমদিয়া', 'Tolna, Dhelna, Nokuni, Mostul, Patira, Dumni, Kathaldia, Bagdia, Amdia'],
  [44, 8, ['Uttar Khan'], 'আমাইয়া, বড়বাড়ী, চামুরখান, কাঁচকুড়া, ভাটুরিয়া, পলাশিয়া, বেতুলী, দোবাদিয়া', 'Amaiya, Borobari, Chamurkhan, Kanchkura, Bhaturia, Palashia, Betuli, Dobadia'],
  [45, 8, ['Uttar Khan'], 'উত্তরখান (দক্ষিণ ও উত্তর অংশ)', 'Uttarkhan (south and north parts)'],
  [46, 8, ['Uttar Khan'], 'বাবুর পাড়া, ওজা পাড়া, মুন্ডা, ভাটুলিয়া, মাউছাইদ, গোবিন্দপুর, উজানপুর', 'Baburpara, Ojapara, Munda, Bhatulia, Mausaid, Gobindapur, Ujanpur'],
  [47, 7, ['Dakshinkhan'], 'ফায়দাবাদ, কোটবাড়ী, মৌশাইর, চালাবন', 'Faydabad, Kotbari, Moushair, Chalabon'],
  [48, 7, ['Dakshinkhan', 'Khilkhet'], 'দক্ষিণখান, সোনার খোলা, হলান, আনল, বরুয়া, জামুন', 'Dakshinkhan, Sonar Khola, Holan, Anol, Barua, Jamun'],
  [49, 7, ['Dakshinkhan'], 'কাওলার, আশকোনা, গাওয়াইর', 'Kawla, Ashkona, Gawair'],
  [50, 7, ['Dakshinkhan', 'Biman Bandar'], 'মোল্লারটেক, ইরশাল, আজমপুর', 'Mollartek, Irshal, Azampur'],
  [51, 6, ['Uttara Paschim'], 'উত্তরা মডেল টাউন সেক্টর ১১–১৪, বাইলজুড়ী (আংশিক)', 'Uttara Model Town sectors 11–14, Bailjuri (part)'],
  [52, 6, ['Turag'], 'বাইলজুড়ী (আংশিক), বাউনিয়া (আংশিক), দলিপাড়া, আহালিয়া, পাকুড়িয়া, উলুদাহা, ষোলাহাটি', 'Bailjuri (part), Bauniya (part), Dolipara, Ahalia, Pakuria, Uludaha, Sholahati'],
  [53, 6, ['Turag'], 'নলভোগ, নয়ানগর, দিয়াবাড়ী, তারারটেক, চন্ডালভোগ, রানাভোলা (আংশিক), ফুলবাড়িয়া, ধউর (আংশিক)', 'Nolbhog, Nayanagar, Diabari, Tarartek, Chandalbhog, Ranavola (part), Fulbaria, Dhour (part)'],
  [54, 6, ['Turag'], 'রোশাদিয়া (আংশিক), কামারপাড়া, কালিয়ারটেক, খায়েরটেক, ভাটুলিয়া, রাজাবাড়ী, আশুতিয়া', 'Roshadia (part), Kamarpara, Kaliartek, Khayertek, Bhatulia, Rajabari, Ashutia'],
]

// DSCC: [ward, zone, thanas, extra bn, extra en]
// DSCC's own ward-by-ward area list is a scanned PDF, so the app shows the thana for every ward
// and extra area names where a reliable source lists them.
const dsccZone = {}
;[[1, [15, 16, 17, 18, 19, 20, 21]], [2, [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13]], [3, [14, 22, 23, 24, 25, 26, 27, 28, 29, 55, 56, 57]],
  [4, [30, 31, 32, 33, 34, 35, 36, 37, 38, 42, 43]], [5, [7, 39, 40, 41, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54]],
  [6, [70, 74, 75]], [7, [71, 72, 73]], [8, [66, 67, 68, 69]], [9, [62, 63, 64, 65]], [10, [58, 59, 60, 61]]]
  .forEach(([z, ws]) => ws.forEach((w) => { dsccZone[w] = z }))

const dsccThanas = {
  Bangshal: [27, 30, 31, 32, 33, 34, 35], Chawkbazar: [27, 28, 29, 30, 31], Demra: [64, 65, 66, 67, 68, 69, 70],
  Dhanmondi: [15], Gendaria: [40, 44, 45, 46], Hazaribagh: [14, 22], Jatrabari: [40, 48, 49, 50, 61, 62, 63, 64, 65],
  Kadamtali: [52, 53, 58, 59, 60, 61, 65], Kalabagan: [16, 17], Kamrangirchar: [55, 56, 57], Khilgaon: [1, 2, 3, 74, 75],
  Kotwali: [32, 36, 37], Lalbagh: [23, 24, 25, 26], Motijheel: [8, 9, 10], Mugda: [6, 7, 71, 72], 'New Market': [18],
  Paltan: [13, 19, 20], Ramna: [19], Sabujbagh: [4, 5, 73, 74], Shahbagh: [20, 21], Shahjahanpur: [11, 12],
  'Sher-e-Bangla Nagar': [17], Shyampur: [47, 51, 54], Sutrapur: [42, 43, 44], Wari: [38, 39, 41],
}

const dsccExtra = {
  1: ['খিলগাঁও ব্লক-এ ও ব্লক-সি', 'Khilgaon Blocks A and C'],
  8: ['মতিঝিল, কমলাপুর, গোপীবাগ, আর কে মিশন রোড', 'Motijheel, Kamalapur, Gopibagh, R K Mission Road'],
  11: ['শাহজাহানপুর, দক্ষিণ খিলগাঁও, খিলগাঁও বাগিচা, শহীদবাগ, মোমেনবাগ', 'Shahjahanpur, South Khilgaon, Khilgaon Bagicha, Shahidbagh, Momenbagh'],
  15: ['ধানমন্ডি আবাসিক এলাকা, পূর্ব রায়ের বাজার, ঈদগাহ রোড, হাতেমবাগ', 'Dhanmondi R/A, East Rayer Bazar, Eidgah Road, Hatembagh'],
  17: ['কলাবাগান এলাকা', 'Kalabagan area'],
  19: ['কাকরাইল, মগবাজার (দক্ষিণ অংশ)', 'Kakrail, Moghbazar (south part)'],
  62: ['উত্তর কুতুবখালী, দক্ষিণ কাজলা, চনটেক, শেখদী, গোবিন্দপুর, উত্তর রায়েরবাগ', 'North Kutubkhali, South Kazla, Chontek, Sheikhdi, Gobindapur, North Rayerbagh'],
  63: ['কাজলারপাড়, ভাঙ্গাপ্রেস, কাজিরগাঁও, মাতুয়াইল', 'Kazlarpar, Vangapress, Kazirgaon, Matuail'],
  64: ['কোনাপাড়া, পুরাতন এয়ারপাড়া, মল্লিক পাড়া, ডগাইর পাড়া', 'Konapara, Puraton Airpara, Mallik Para, Dogair Para'],
  65: ['মোমেনবাগ, আদর্শবাগ, রহমতপুর, মধুবাগ, মুসলিমনগর, রায়েরবাগ, মাতুয়াইল মেডিকেল', 'Momenbagh, Adorshobagh, Rohmotpur, Modhubagh, Muslimnagar, Rayerbagh, Matuail Medical'],
}

function bnNum(n) {
  return String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])
}

export const wards = []

dncc.forEach(([n, zone, thanas, bn, en, sec]) => {
  wards.push({ id: `DNCC-${n}`, corp: 'DNCC', n, zone, thanas, areas: { bn, en }, secretary: sec || null })
})

for (let n = 1; n <= 75; n++) {
  const thanas = Object.keys(dsccThanas).filter((t) => dsccThanas[t].includes(n))
  const ex = dsccExtra[n]
  const thanaBnList = thanas
  wards.push({
    id: `DSCC-${n}`, corp: 'DSCC', n, zone: dsccZone[n] || null, thanas: thanaBnList,
    areas: ex ? { bn: ex[0], en: ex[1] } : null,
    secretary: null,
  })
}

export const corpNames = {
  DNCC: { en: 'Dhaka North City Corporation', bn: 'ঢাকা উত্তর সিটি কর্পোরেশন', short: { en: 'Dhaka North', bn: 'ঢাকা উত্তর' } },
  DSCC: { en: 'Dhaka South City Corporation', bn: 'ঢাকা দক্ষিণ সিটি কর্পোরেশন', short: { en: 'Dhaka South', bn: 'ঢাকা দক্ষিণ' } },
}

export { bnNum }
