// Source: Andre's 5 Google Maps lists (read 21 Dec 2026) plus suggested places (s:1). Coordinates from Google Maps.
// t = food | cafe | sight | night. r = Google rating (null = not shown). s = 1 means suggested by Claude, not from the lists.
const HOTEL = { n: "NiK Hotel Nguyen Trai", lat: 10.7705113, lng: 106.6929362 };
const PLACES = [
  // Saigon Local Food
  { n: "Delicious Banh Mi Ngon (Charm Bakery)", t: "food", lat: 10.7714437, lng: 106.6926695, r: 4.8, k: "Banh mi" },
  { n: "Bánh Mì Huynh Hoa", t: "food", lat: 10.7715226, lng: 106.6923968, r: 4.0, k: "Banh mi", note: "Famous, so expect a queue." },
  { n: "Bánh Mì Hồng Hoa", t: "food", lat: 10.7709405, lng: 106.6916982, r: 4.5, k: "Banh mi" },
  { n: "Xưởng SX bánh mì Hồng Hoa (shop 2)", t: "food", lat: 10.7708061, lng: 106.6919821, r: 3.8, k: "Bakery", note: "Only 5 reviews. Looks like a workshop, so check before you go." },
  { n: "Hủ Tiếu Mực Ông Già Cali", t: "food", lat: 10.7708219, lng: 106.6934413, r: 4.8, k: "Noodles (squid hu tieu)" },
  { n: "Bò Né Bà Nũi", t: "food", lat: 10.7685479, lng: 106.6988593, r: 4.2, k: "Bo ne (sizzling beef)" },
  { n: "Quán Ăn Cô Liêng", t: "food", lat: 10.7715869, lng: 106.6857985, r: 4.1, k: "Local restaurant" },
  { n: "Bánh Mì Tuấn Mập", t: "food", lat: 10.7819871, lng: 106.694491, r: 4.3, k: "Banh mi" },
  { n: "Bánh Canh Cua 87", t: "food", lat: 10.7947157, lng: 106.6908364, r: 4.4, k: "Crab noodle soup" },
  // Saigon Restaurant
  { n: "Bò Né Thanh Tuyền", t: "food", lat: 10.7655807, lng: 106.7041502, r: 4.5, k: "Bo ne (sizzling beef)" },
  { n: "Hoa Túc Saigon", t: "food", lat: 10.7785004, lng: 106.7037745, r: 4.5, k: "Vietnamese, nicer dinner" },
  { n: "The Refinery Restaurant", t: "food", lat: 10.778299, lng: 106.703618, r: 4.3, k: "French" },
  { n: "Le Corto", t: "food", lat: 10.7778086, lng: 106.7046515, r: 4.5, k: "Modern French" },
  { n: "L'Entrecote - Social Meating", t: "food", lat: 10.7754419, lng: 106.7041782, r: 4.9, k: "Steak house" },
  { n: "Anan Saigon", t: "food", lat: 10.771729, lng: 106.702893, r: 4.1, k: "Vietnamese" },
  { n: "A Taste Of Saigon (Ben Thanh)", t: "food", lat: 10.7738947, lng: 106.6966626, r: 4.9, k: "Vietnamese and vegetarian" },
  { n: "Bếp Mẹ Ỉn", t: "food", lat: 10.7738567, lng: 106.6980798, r: 4.6, k: "Vietnamese" },
  { n: "Pizza 4P's Ben Thanh", t: "food", lat: 10.773361, lng: 106.6976173, r: 4.9, k: "Pizza", note: "Very popular. Book ahead." },
  { n: "Xôi Gà Number One", t: "food", lat: 10.7728178, lng: 106.698672, r: 2.8, k: "Chicken sticky rice", note: "Low rating (2.8)." },
  { n: "Phở Việt Nam", t: "food", lat: 10.771386, lng: 106.6961339, r: 4.5, k: "Pho" },
  { n: "Hủ Tiếu Hồng Phát (Ben Thanh)", t: "food", lat: 10.7717554, lng: 106.6942312, r: 4.9, k: "Hu tieu noodles" },
  { n: "Quince Saigon", t: "food", lat: 10.766199, lng: 106.6992167, r: 4.7, k: "Modern European" },
  { n: "Hủ Tiếu Nam Vang Thành Đạt", t: "food", lat: 10.7656609, lng: 106.6956346, r: 4.0, k: "Hu tieu noodles" },
  { n: "Bánh Canh Cua 14", t: "food", lat: 10.759495, lng: 106.68017, r: 4.6, k: "Crab noodle soup" },
  { n: "The Street - Ben Thanh", t: "food", lat: 10.7714601, lng: 106.6889938, r: 4.9, k: "Vietnamese" },
  { n: "Bếp Cuốn Sài Gòn", t: "food", lat: 10.7765904, lng: 106.6900581, r: 4.9, k: "Vietnamese rolls" },
  { n: "Pizza 4P's Hai Ba Trung", t: "food", lat: 10.783116, lng: 106.6970677, r: 4.9, k: "Pizza", note: "Very popular. Book ahead." },
  // Saigon Cafe
  { n: "Lacàph Coffee Bar", t: "cafe", lat: 10.7757628, lng: 106.7031707, r: 4.9, k: "Coffee" },
  { n: "Cafe Linh", t: "cafe", lat: 10.7705469, lng: 106.7037214, r: 4.2, k: "Coffee" },
  { n: "Hoo Gelato Saigon", t: "cafe", lat: 10.772382, lng: 106.702282, r: 4.9, k: "Gelato" },
  { n: "Eggyolk Coffee", t: "cafe", lat: 10.772642, lng: 106.6966163, r: 4.8, k: "Egg coffee" },
  { n: "Cà phê Linh", t: "cafe", lat: 10.7713482, lng: 106.6964333, r: 4.5, k: "Coffee" },
  { n: "Tonkin Egg Coffee", t: "cafe", lat: 10.7712935, lng: 106.6926222, r: 4.9, k: "Egg coffee" },
  { n: "Katinat Saigon Cafe", t: "cafe", lat: 10.7710831, lng: 106.6933333, r: 4.0, k: "Coffee" },
  { n: "Little HaNoi Egg Coffee (Yersin)", t: "cafe", lat: 10.7694043, lng: 106.6960112, r: 4.8, k: "Egg coffee" },
  { n: "Ngọc Thạch Quán (chè Hà Nội)", t: "cafe", lat: 10.7691953, lng: 106.69679, r: 4.8, k: "Dessert (che)" },
  { n: "Maison Marou Flagship", t: "cafe", lat: 10.769494, lng: 106.697821, r: 4.6, k: "Chocolate cafe" },
  { n: "Cộng Cà Phê (Q1)", t: "cafe", lat: 10.7680879, lng: 106.6968232, r: 4.5, k: "Coconut coffee" },
  { n: "Lacàph Coffee Experiences Space", t: "cafe", lat: 10.7679694, lng: 106.7004814, r: 5.0, k: "Coffee" },
  { n: "Little HaNoi Egg Coffee", t: "cafe", lat: 10.7686648, lng: 106.6900895, r: 4.8, k: "Egg coffee" },
  { n: "Katinat Bùi Thị Xuân", t: "cafe", lat: 10.7699689, lng: 106.6883676, r: 4.0, k: "Coffee" },
  { n: "Linh Coffee", t: "cafe", lat: 10.7702392, lng: 106.6885677, r: 4.4, k: "Coffee" },
  { n: "Kocha Matcha Spot", t: "cafe", lat: 10.784559, lng: 106.692965, r: 4.5, k: "Matcha" },
  { n: "Ola Hale - Restaurant & Bar", t: "cafe", lat: 10.7888889, lng: 106.6910065, r: 4.3, k: "Asian fusion" },
  { n: "The Hummingbird Café & Roastery", t: "cafe", lat: 10.7864174, lng: 106.6910119, r: 4.6, k: "Coffee" },
  { n: "Cộng Coffee (north)", t: "cafe", lat: 10.7890403, lng: 106.6908921, r: 4.3, k: "Coconut coffee" },
  { n: "Nhà Ba Teria - Craft Matcha & Coffee", t: "cafe", lat: 10.7874978, lng: 106.6872779, r: 4.4, k: "Matcha and coffee" },
  { n: "ngâm CAFE", t: "cafe", lat: 10.7864405, lng: 106.6861926, r: 4.2, k: "Coffee" },
  { n: "Oasis Cafe", t: "cafe", lat: 10.7927268, lng: 106.6710981, r: 4.5, k: "Coffee", note: "About 3 km from the hotel." },
  { n: "OasisCafe - Koi Fish Cafe", t: "cafe", lat: 10.8141574, lng: 106.6803299, r: null, k: "Coffee", note: "About 5 km from the hotel." },
  // Saigon Attractions (Book Street merged with the one in Nightlife)
  { n: "Ho Chi Minh City Book Street", t: "sight", lat: 10.780963, lng: 106.7000734, r: 4.6, k: "Street with bookshops and cafes" },
  { n: "Notre Dame Cathedral of Saigon", t: "sight", lat: 10.7797855, lng: 106.6990189, r: 4.4, k: "Cathedral", note: "Google shows it as temporarily closed (21 Dec 2026). You can still see it from outside." },
  { n: "Saigon Central Post Office", t: "sight", lat: 10.7799129, lng: 106.699902, r: 4.4, k: "Historic post office" },
  { n: "Saigon Opera House", t: "sight", lat: 10.7766128, lng: 106.7031715, r: null, k: "Landmark" },
  { n: "People's Committee Building", t: "sight", lat: 10.7765431, lng: 106.700916, r: null, k: "Landmark, nice at night" },
  { n: "The Cafe Apartment (42 Nguyen Hue)", t: "sight", lat: 10.7740888, lng: 106.7040596, r: null, k: "Building full of cafes" },
  { n: "Ben Thanh Market", t: "sight", lat: 10.7725168, lng: 106.6980208, r: null, k: "Market" },
  { n: "HCMC Fine Arts Museum", t: "sight", lat: 10.7699472, lng: 106.6992162, r: null, k: "Museum" },
  { n: "Tân Định Parish Church", t: "sight", lat: 10.7883359, lng: 106.6906789, r: null, k: "Pink church" },
  // Saigon Nightlife
  { n: "Bui Vien Walking Street", t: "night", lat: 10.767351, lng: 106.6938836, r: 4.4, k: "Bars and street party", note: "Very close to the hotel. Watch your bag and phone." },
  { n: "Blank Lounge (Landmark 81)", t: "night", lat: 10.7949104, lng: 106.7219238, r: 4.4, k: "Rooftop lounge bar", note: "About 4 km from the hotel. Take a Grab." },
  // Suggested by Claude (s:1). Not checked for opening hours.
  { n: "War Remnants Museum", t: "sight", lat: 10.7793647, lng: 106.6922806, r: null, k: "Museum", s: 1, note: "Heavy but worth it. Go in the morning." },
  { n: "Independence Palace", t: "sight", lat: 10.7770348, lng: 106.695488, r: null, k: "Historic palace", s: 1 },
  { n: "Bitexco Skydeck", t: "sight", lat: 10.7718634, lng: 106.7044633, r: null, k: "City view tower", s: 1, note: "Go near sunset." },
  { n: "Nguyen Hue Walking Street", t: "night", lat: 10.7737196, lng: 106.7040457, r: null, k: "New Year's Eve crowd", s: 1, note: "Where the countdown crowd gathers. Go early. Roads close." },
  { n: "Binh Tay Market (Cho Lon)", t: "sight", lat: 10.7492965, lng: 106.650728, r: null, k: "Chinatown market", s: 1, note: "About 5 km from the hotel." },
  { n: "Thien Hau Pagoda (Cho Lon)", t: "sight", lat: 10.7532496, lng: 106.6611735, r: 4.6, k: "Chinese temple", s: 1 },
  { n: "Jade Emperor Pagoda", t: "sight", lat: 10.7915282, lng: 106.6976869, r: null, k: "Temple", s: 1 },
  { n: "Vinh Khanh Food Street (District 4)", t: "food", lat: 10.7618585, lng: 106.7022361, r: 4.3, k: "Snails and seafood street", s: 1, note: "Very local. Go in the evening." },
  { n: "Bánh Xèo 46A", t: "food", lat: 10.7896047, lng: 106.6912995, k: "Crispy pancake (banh xeo)", s: 1, note: "Pork and shrimp pancakes cooked on charcoal. Reported open 10am to 2pm and 4pm to 9pm. Check on Google Maps." },
  { n: "Nhà Hàng Ngon", t: "food", lat: 10.7773442, lng: 106.6996559, k: "Vietnamese street food in one place", s: 1, note: "Many dishes under one roof, easy for a group. Reported open from about 7am to 10:30pm. Make sure it is 160 Pasteur, as another restaurant copies the name." },
  { n: "Bún Thịt Nướng Chị Tuyền", t: "food", lat: 10.7619455, lng: 106.6935584, k: "Grilled pork noodles", s: 1, note: "Pork, so fine for you. A small place, so go early or at off hours. Reported open about 6am to 8 or 9pm." },
  { n: "Cơm Tấm Mộc", t: "food", lat: 10.7745395, lng: 106.6978834, k: "Broken rice with grilled pork chop", s: 1, note: "Pork chop with rice, a Saigon classic. Near Ben Thanh. Reported open about 9am to 8:30pm." },
  { n: "The Workshop Coffee", t: "cafe", lat: 10.7734061, lng: 106.7055391, k: "Specialty coffee", s: 1, note: "On the 3rd floor of an old building, up wooden stairs and no lift. Opens at 8am. Closing time is reported between 8:30 and 9pm." }
];
// Shopping ideas (list only, not map pins). Descriptions are general knowledge: check hours on Google Maps.
const SHOPS = [
  { n: "Saigon Square", note: "Many small stalls with clothes, bags, shoes and souvenirs. Bargain: start at about half the first price, and check quality before you pay. About 1 km from the hotel, right next to Takashimaya." },
  { n: "Takashimaya (Saigon Centre)", note: "Japanese department store with fixed prices and air-conditioning. Good for gifts, snacks and a food hall. About 1 km from the hotel." },
  { n: "Vincom Center Dong Khoi", note: "Mall on Le Thanh Ton with international brands, cafes and restaurants. Close to the Opera House and Dong Khoi street, so it fits Day 2. About 1.7 km from the hotel." },
  { n: "Diamond Plaza", note: "Mall close to the Post Office and Notre Dame, so it fits Day 3. Brands, cafes and a cool place to rest from the heat. About 1.7 km from the hotel." }
];
// Tips per place: o = what to order, b = what to buy, t = good to know. Claude's general knowledge: check hours and menus on Google Maps.
const TIPS = {
  "Bánh Mì Hồng Hoa": { o: "Bánh mì thịt (mixed cold cuts and pâté). Add a cà phê sữa đá (iced milk coffee) on the side.", t: "Cheap and quick, usually eaten standing." },
  "Ben Thanh Market": { o: "Eat at the food stalls inside: fresh fruit shakes, chè (sweet dessert soup), a bowl of bún (noodles).", b: "Dried mango and other dried fruit, Vietnamese coffee beans, cashews, lacquerware, light T-shirts.", t: "Start bargaining at about half the first price and smile. Go in the morning for lower heat and fewer crowds." },
  "Tonkin Egg Coffee": { o: "Cà phê trứng (egg coffee). Sweet and creamy, like a coffee tiramisu. Drink it with the small spoon.", t: "Egg coffee started in Hanoi. This cafe serves it in Saigon." },
  "Jade Emperor Pagoda": { t: "A dark, smoky Taoist temple with carved wooden figures and a turtle pond. About 1 hour. Cover shoulders and knees. It is a bit north of the centre, so take a Grab." },
  "Saigon Opera House": { t: "French colonial theatre from around 1900. Mostly a photo stop from outside, as the inside is for ticketed shows. Dong Khoi street and the Hotel Continental are right beside it." },
  "Bánh Xèo 46A": { o: "Bánh xèo: a big crispy pancake with pork, shrimp and bean sprouts. Wrap pieces in lettuce and herbs and dip in the sauce.", t: "Cooked on charcoal, so it takes a little time. A few km from the hotel, so take a Grab." },
  "Nhà Hàng Ngon": { o: "Pick a few dishes to share, such as fresh spring rolls, grilled pork dishes and a bánh xèo. Ask which dishes have no beef.", t: "The menu is large, so it works for sharing. Prices are higher than a street stall." },
  "Bún Thịt Nướng Chị Tuyền": { o: "Bún thịt nướng: cold rice noodles with grilled pork, herbs, peanuts and sauce. Add a spring roll on top.", t: "Go early or off-peak to avoid the crowd." },
  "Cơm Tấm Mộc": { o: "Cơm tấm sườn: broken rice with a grilled pork chop. Add an egg or pork-skin strips if you like.", t: "A filling lunch, easy to reach from Ben Thanh." },
  "The Workshop Coffee": { o: "A pour-over or flat white. Vietnamese beans, roasted nearby.", t: "Up a few flights of wooden stairs in an old building, so the entrance is easy to miss." },
  "Hủ Tiếu Mực Ông Già Cali": { o: "Hủ tiếu mực (squid noodles). Try the soup, or ask for khô (dry, with the sauce on the side).", t: "Squeeze lime and add chilli a little at a time." },
  "Bui Vien Walking Street": { o: "Cold bia hơi or a local beer on a plastic stool. Street skewers if you are hungry.", t: "Ask the price before you order drinks. Keep your phone and bag in front of you. Loud and busy, best after 9pm." },
  "Bánh Mì Huynh Hoa": { o: "The special (thập cẩm): a big roll with pâté, butter and many cold cuts. One is enough to share.", t: "The queue moves fast. Opening hours differ between sources: some say from early morning, older ones say from about 2:30pm. Check Google Maps first." },
  "War Remnants Museum": { b: "Postcards and books in the small shop by the exit.", t: "Allow about 2 hours. Some photos are graphic. Go in the morning, when it is cooler and quieter." },
  "Independence Palace": { t: "Also called Reunification Palace. See the basement war rooms and the rooftop helipad. About 1 hour. Recent guides say open 7:00 to 18:00, but parts can close for official events, so check before you go." },
  "Cộng Cà Phê (Q1)": { o: "Cà phê cốt dừa (coconut coffee slush) or bạc xỉu (milky coffee).", b: "Cộng-branded tote bags, T-shirts and coffee packs make easy gifts.", t: "Army-green style. Sit down here in the afternoon heat." },
  "Hoa Túc Saigon": { o: "Vietnamese dishes to share, such as spring rolls and grilled or caramelised pork. Ask the staff which dishes have no beef.", t: "A nicer dinner, only about 500 m from Nguyen Hue. Book a table for New Year's Eve and ask if there is a special menu or a set price that night." },
  "Nguyen Hue Walking Street": { o: "Take a drink from one of the cafes in the Cafe Apartment (42 Nguyen Hue) and watch the street from above.", t: "Countdown crowd. Get there early and stay with your group. Phones in front pockets. Roads around it close." },
  "Ho Chi Minh City Book Street": { o: "A coffee at one of the cafes along the street.", b: "Second-hand English books, Vietnam postcards, notebooks and old maps.", t: "Next to the Post Office, so do the two together." },
  "Saigon Central Post Office": { b: "Postcards and stamps. It is a working post office, so you can send one home from inside.", t: "Look up at the arched ceiling and the old maps on the walls. Free to enter." },
  "Notre Dame Cathedral of Saigon": { t: "Google shows it as temporarily closed, so enjoy it from outside. The Post Office is right across the square, so you can photograph both from there." },
  "Bếp Mẹ Ỉn": { o: "Vietnamese home cooking, shared: caramelised pork with egg (thịt kho), sour soup (canh chua), clay-pot fish. Order a few dishes and share rice.", t: "Dishes are for sharing, so four people can order a few and split. Go a little before or after the lunch rush." },
  "Bitexco Skydeck": { t: "Arrive about 45 minutes before sunset to see the city in daylight, then the lights. Buy the ticket on arrival or online. Clear days give the best view." },
  "Bò Né Thanh Tuyền": { o: "Bò né: beef, egg and pâté served sizzling on a hot plate, with bread to dip in the juices.", t: "The plate is very hot. Let it cool a bit before you eat." },
  "Bếp Cuốn Sài Gòn": { o: "Roll-your-own Vietnamese wraps. Pick the pork or seafood options.", t: "Ask the staff if a dish has beef before you order. Dishes are for sharing." },
  "Bánh Canh Cua 87": { o: "Bánh canh cua: thick, chewy noodles in a crab soup. Add extra crab or egg if you are hungry.", t: "About 1 km from the pink church, so do the two together. Check opening hours on Google Maps." },
  "Bánh Canh Cua 14": { o: "Bánh canh cua: thick, chewy noodles in a crab soup. Add extra crab or egg if you are hungry.", t: "A filling breakfast before a day of walking." },
  "Tân Định Parish Church": { t: "Bright pink Catholic church, built in the 1870s and popular for photos. Tan Dinh Market is close by. If a service is on, look from outside." },
  "The Cafe Apartment (42 Nguyen Hue)": { o: "A drink in any cafe on the upper floors. Pick one with a balcony view of Nguyen Hue.", t: "Old apartment block with a cafe or shop on almost every floor. Walk up the stairs and look around." },
  "Binh Tay Market (Cho Lon)": { b: "Dried goods, tea, herbs, spices and ceramics. It is a wholesale market, so things are often cheaper than Ben Thanh.", t: "Fewer tourists. Go in the morning. Photo spots: the big courtyard and the clock tower." },
  "Thien Hau Pagoda (Cho Lon)": { t: "Look up at the huge incense coils hanging from the roof. Free to enter. Dress modestly and be quiet inside. It is a sea goddess temple, so you may see locals making offerings." },
  "Maison Marou Flagship": { o: "A hot chocolate (thick, not very sweet) and a chocolate dessert.", b: "Marou chocolate bars: Vietnamese single-origin chocolate. The easiest gift to take back.", t: "A place to sit and rest in the afternoon." },
  "Vinh Khanh Food Street (District 4)": { o: "Ốc (snails and shellfish): garlic butter, salt-and-chilli or grilled. Try scallops and clams.", t: "Check the price per plate or per kg before you order. Sit on a stool and share lots of small plates. Skip if anyone has a shellfish allergy. Take a Grab there and back." },
  "Delicious Banh Mi Ngon (Charm Bakery)": { o: "A bánh mì with grilled pork or cold cuts. Buy one extra for the road.", t: "Day 5 is your last day, so keep this one easy." },
  "HCMC Fine Arts Museum": { b: "Lacquer paintings and prints in the gallery shop, if you want something special from Vietnam.", t: "An old colonial house with lacquer and silk art. About 1 hour. Quiet." },
  "Hoo Gelato Saigon": { o: "Ask for the local flavours such as coconut, pandan or coffee.", t: "A cool last stop before you go." }
};

// When in the day each place fits best (shown as a small tag on the Days tab).
const WHEN = {
  "Bánh Mì Hồng Hoa": "Morning", "Ben Thanh Market": "Morning", "Tonkin Egg Coffee": "Afternoon", "Hủ Tiếu Mực Ông Già Cali": "Evening", "Bui Vien Walking Street": "Night",
  "War Remnants Museum": "Morning", "Jade Emperor Pagoda": "Morning", "Saigon Opera House": "Morning", "Independence Palace": "Morning", "Bánh Mì Huynh Hoa": "Afternoon", "Cộng Cà Phê (Q1)": "Afternoon", "Hoa Túc Saigon": "Evening", "Nguyen Hue Walking Street": "Night",
  "Ho Chi Minh City Book Street": "Morning", "Saigon Central Post Office": "Morning", "Notre Dame Cathedral of Saigon": "Morning", "Bếp Mẹ Ỉn": "Lunch", "Bitexco Skydeck": "Evening", "Bếp Cuốn Sài Gòn": "Evening",
  "Bánh Canh Cua 87": "Morning", "Bún Thịt Nướng Chị Tuyền": "Lunch", "Nhà Hàng Ngon": "Lunch", "The Workshop Coffee": "Afternoon", "Bánh Xèo 46A": "Lunch", "Cơm Tấm Mộc": "Lunch", "Bánh Canh Cua 14": "Morning", "Tân Định Parish Church": "Morning", "The Cafe Apartment (42 Nguyen Hue)": "Afternoon", "Binh Tay Market (Cho Lon)": "Morning", "Thien Hau Pagoda (Cho Lon)": "Afternoon", "Maison Marou Flagship": "Afternoon", "Vinh Khanh Food Street (District 4)": "Night",
  "Delicious Banh Mi Ngon (Charm Bakery)": "Morning", "HCMC Fine Arts Museum": "Morning", "Hoo Gelato Saigon": "Afternoon"
};
// Extra things to do on each day. Cross-checked against web sources on 22 Dec (hours still differ between sources): check Google Maps.
const IDEAS = {
  1: [
    { n: "Ben Thanh evening stalls", t: "After dark, food and souvenir stalls set up on Phan Boi Chau and Phan Chu Trinh streets beside Ben Thanh Market. Busiest about 7 to 10pm. Ask the price before you order, especially seafood sold by weight." },
    { n: "Keep it light", t: "First day, so leave time to check in and rest before the big New Year's Eve." }
  ],
  2: [
    { n: "People's Committee Building", t: "At the top of Nguyen Hue. A reported city plan has light shows on it, the Opera House and the Rex Hotel on 31 Dec and 1 Jan. Take photos early, before the crowd." },
    { n: "Dong Khoi street", t: "Runs from the river to Notre Dame, with the Opera House on it. Boutiques, galleries and the Hotel Continental (opened 1880), which has a terrace cafe. Most shops have fixed prices. About 2 hours is enough." },
    { n: "Rest in the afternoon", t: "Go back to the hotel from about 4 to 6pm for a nap. The countdown night is long." }
  ],
  3: [
    { n: "Independence Palace", t: "About 600 m from Notre Dame. See the basement war rooms and the rooftop helipad. Recent guides say open 7:00 to 18:00 every day. Allow 1.5 to 2 hours. Day 3 is already full, so swap it for another stop." },
    { n: "War Remnants Museum", t: "About 1 km from the Post Office. Some photos are graphic. Check hours on Google Maps." },
    { n: "1 January hours", t: "It is a public holiday. Independence Palace is reported open as usual, but some shops and sights may change hours. Check before you go." }
  ],
  4: [
    { n: "Tan Dinh Market", t: "A two-minute walk from the pink church. A fabric hall (silk and cotton by the metre) and a small food area. Most indoor stalls close by about 6pm." },
    { n: "Jade Emperor Pagoda", t: "73 Mai Thi Luu, about 1 km from the church and Bánh Canh Cua 87. A dark, smoky Taoist temple with carved wooden figures. Free. Open about 7:00 to 17:30, though sources differ. About 1 hour. Cover shoulders and knees." },
    { n: "Or a day trip: Cu Chi Tunnels", t: "A half-day tour is about 5 to 7 hours door to door: 1.5 to 2 hours each way plus 2 to 3 hours there. Open about 7:00 to 17:00. It would replace the whole morning and lunch of this day. Go early, as tour buses crowd it from about 9:30." }
  ],
  5: [
    { n: "Last-minute gifts", t: "Ben Thanh Market for dried fruit and coffee, or Maison Marou for chocolate bars." },
    { n: "Airport timing", t: "Be at the airport about 3 hours before an international flight. The Grab ride is 25 to 45 minutes, and an hour or more at rush hour (4:30 to 7pm) or in heavy rain, so leave 3.5 to 4 hours before." }
  ]
};
