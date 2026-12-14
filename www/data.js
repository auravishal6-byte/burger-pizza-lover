/* Burger Pizza Lover - menu data, offers and UI strings */
(function () {

  const A = {
    extraCheese: { id: 'xcheese', en: 'Extra cheese', hi: 'एक्स्ट्रा चीज़', price: 30 },
    extraPatty: { id: 'xpatty', en: 'Extra patty', hi: 'एक्स्ट्रा पैटी', price: 70 },
    spicy: { id: 'spicy', en: 'Make it spicy', hi: 'तीखा बनाओ', price: 0 },
    noOnion: { id: 'nooni', en: 'No onion', hi: 'प्याज़ नहीं', price: 0 },
    xPizzaCheese: { id: 'xpchz', en: 'Extra cheese', hi: 'एक्स्ट्रा चीज़', price: 60 },
    xTopping: { id: 'xtop', en: 'Extra toppings', hi: 'एक्स्ट्रा टॉपिंग', price: 80 },
    wheat: { id: 'wheat', en: 'Wheat base', hi: 'गेहूँ का बेस', price: 40 },
    dip: { id: 'dip', en: 'Cheese dip', hi: 'चीज़ डिप', price: 35 },
    lessIce: { id: 'lice', en: 'Less ice', hi: 'कम बर्फ़', price: 0 },
    chocoSauce: { id: 'chs', en: 'Chocolate sauce', hi: 'चॉकलेट सॉस', price: 30 },
    addDessert: { id: 'ades', en: 'Add gulab jamun (2 pc)', hi: 'गुलाब जामुन जोड़ो (2)', price: 69 },
    addDrink: { id: 'adrk', en: 'Add cola (500 ml)', hi: 'कोला जोड़ो (500 ml)', price: 59 }
  };

  const ADDONS = {
    burger: [A.extraCheese, A.extraPatty, A.spicy, A.noOnion],
    pizza: [A.xPizzaCheese, A.xTopping, A.spicy, A.wheat],
    sides: [A.dip, A.spicy],
    drinks: [A.lessIce],
    desserts: [A.chocoSauce],
    combos: [A.addDessert, A.addDrink]
  };

  const M = [];
  const add = (o) => { M.push(o); };

  /* ---------------- BURGERS ---------------- */
  add({ id: 'b1', cat: 'burgers', en: 'Classic Veg Burger', hi: 'क्लासिक वेज बर्गर', price: 99, mrp: 129, veg: 1, rating: 4.4, votes: 1280, desc: 'Crispy veg patty, lettuce, tomato and our house mayo in a toasted bun.', art: { k: 'burger', o: { veg: 1 } }, tags: ['bestseller'] });
  add({ id: 'b2', cat: 'burgers', en: 'Aloo Tikki Burger', hi: 'आलू टिक्की बर्गर', price: 119, veg: 1, rating: 4.5, votes: 2140, desc: 'Spiced potato tikki, onion, tangy tamarind sauce. Desi favourite.', art: { k: 'burger', o: { veg: 1, cheese: false } }, tags: ['bestseller'] });
  add({ id: 'b3', cat: 'burgers', en: 'Paneer Makhani Burger', hi: 'पनीर मखनी बर्गर', price: 179, veg: 1, rating: 4.6, votes: 860, desc: 'Grilled paneer slab in creamy makhani sauce with crunchy onions.', art: { k: 'burger', o: { veg: 1 } } });
  add({ id: 'b4', cat: 'burgers', en: 'Crispy Chicken Burger', hi: 'क्रिस्पी चिकन बर्गर', price: 169, veg: 0, rating: 4.7, votes: 3120, desc: 'Crunchy fried chicken fillet, jalapeno mayo, fresh lettuce.', art: { k: 'burger', o: { crispy: 1 } }, tags: ['bestseller'] });
  add({ id: 'b5', cat: 'burgers', en: 'Chicken Cheese Burst', hi: 'चिकन चीज़ बर्स्ट', price: 199, veg: 0, rating: 4.6, votes: 1740, desc: 'Chicken patty with a molten cheese core that spills on the first bite.', art: { k: 'burger', o: { crispy: 1 } }, tags: ['hot'] });
  add({ id: 'b6', cat: 'burgers', en: 'Double Patty Monster', hi: 'डबल पैटी मॉन्स्टर', price: 249, veg: 0, rating: 4.8, votes: 990, desc: 'Two chicken patties, double cheese, smoky sauce. Built for real hunger.', art: { k: 'burger', o: { double: 1, crispy: 1 } }, tags: ['hot'] });
  add({ id: 'b7', cat: 'burgers', en: 'Peri Peri Chicken Burger', hi: 'पेरी पेरी चिकन बर्गर', price: 189, veg: 0, rating: 4.5, votes: 1320, desc: 'Fiery peri peri chicken with cool mayo to balance the heat.', art: { k: 'burger', o: { crispy: 1 } } });
  add({ id: 'b8', cat: 'burgers', en: 'Veg Cheese Blast', hi: 'वेज चीज़ ब्लास्ट', price: 159, veg: 1, rating: 4.4, votes: 760, desc: 'Veg patty loaded with a cheese slice and cheese sauce.', art: { k: 'burger', o: { veg: 1 } } });
  add({ id: 'b9', cat: 'burgers', en: 'Mushroom Swiss Burger', hi: 'मशरूम स्विस बर्गर', price: 209, veg: 1, rating: 4.3, votes: 410, desc: 'Sauteed mushrooms and mild Swiss-style cheese over a veg patty.', art: { k: 'burger', o: { veg: 1 } }, tags: ['new'] });
  add({ id: 'b10', cat: 'burgers', en: 'Egg & Cheese Burger', hi: 'एग एंड चीज़ बर्गर', price: 139, veg: 0, rating: 4.3, votes: 640, desc: 'Fried egg, cheese slice and pepper mayo. Breakfast, anytime.', art: { k: 'burger', o: { cheese: true } } });
  add({ id: 'b11', cat: 'burgers', en: 'Tandoori Paneer Burger', hi: 'तंदूरी पनीर बर्गर', price: 189, veg: 1, rating: 4.5, votes: 690, desc: 'Char-grilled paneer with tandoori masala and mint mayo.', art: { k: 'burger', o: { veg: 1 } } });
  add({ id: 'b12', cat: 'burgers', en: 'BBQ Chicken Tower', hi: 'बीबीक्यू चिकन टावर', price: 229, veg: 0, rating: 4.7, votes: 830, desc: 'Stacked chicken patty, crispy onion rings and sweet BBQ sauce.', art: { k: 'burger', o: { double: 1, crispy: 1 } } });

  /* ---------------- PIZZAS ---------------- */
  add({ id: 'p1', cat: 'pizzas', en: 'Margherita Pizza', hi: 'मार्गरीटा पिज़्ज़ा', price: 149, veg: 1, rating: 4.5, votes: 3400, desc: 'Classic cheese and tomato on a hand-stretched base. 7 inch.', art: { k: 'pizza', o: { tops: ['tomato'] } }, tags: ['bestseller'] });
  add({ id: 'p2', cat: 'pizzas', en: 'Farmhouse Pizza', hi: 'फार्महाउस पिज़्ज़ा', price: 249, veg: 1, rating: 4.6, votes: 2210, desc: 'Onion, capsicum, tomato and mushroom on a cheesy base. 7 inch.', art: { k: 'pizza', o: { tops: ['capsicum', 'onion', 'tomato', 'mushroom'] } } });
  add({ id: 'p3', cat: 'pizzas', en: 'Paneer Tikka Pizza', hi: 'पनीर टिक्का पिज़्ज़ा', price: 269, veg: 1, rating: 4.7, votes: 1520, desc: 'Tandoori paneer cubes, onion and capsicum with mint drizzle.', art: { k: 'pizza', o: { tops: ['paneer', 'onion', 'capsicum'] } }, tags: ['bestseller'] });
  add({ id: 'p4', cat: 'pizzas', en: 'Corn & Capsicum Pizza', hi: 'कॉर्न एंड कैप्सिकम पिज़्ज़ा', price: 199, veg: 1, rating: 4.3, votes: 980, desc: 'Sweet corn and crunchy capsicum, light and cheesy.', art: { k: 'pizza', o: { tops: ['corn', 'capsicum'] } } });
  add({ id: 'p5', cat: 'pizzas', en: 'Veggie Supreme Pizza', hi: 'वेजी सुप्रीम पिज़्ज़ा', price: 289, veg: 1, rating: 4.6, votes: 1140, desc: 'Everything from the garden: onion, capsicum, corn, olive, tomato.', art: { k: 'pizza', o: { tops: ['onion', 'capsicum', 'corn', 'olive', 'tomato'] } } });
  add({ id: 'p6', cat: 'pizzas', en: 'Cheese Overload Pizza', hi: 'चीज़ ओवरलोड पिज़्ज़ा', price: 279, veg: 1, rating: 4.7, votes: 1660, desc: 'Three cheeses, extra mozzarella pull on every slice.', art: { k: 'pizza', o: { tops: ['tomato'] } }, tags: ['hot'] });
  add({ id: 'p7', cat: 'pizzas', en: 'Pepperoni Pizza', hi: 'पेपरोनी पिज़्ज़ा', price: 329, veg: 0, rating: 4.8, votes: 2050, desc: 'Spicy pepperoni slices, cheese and a crisp golden crust.', art: { k: 'pizza', o: { tops: ['pepperoni'] } }, tags: ['bestseller'] });
  add({ id: 'p8', cat: 'pizzas', en: 'Chicken Tikka Pizza', hi: 'चिकन टिक्का पिज़्ज़ा', price: 319, veg: 0, rating: 4.7, votes: 1480, desc: 'Tandoori chicken tikka, onion and coriander on cheese.', art: { k: 'pizza', o: { tops: ['chicken', 'onion'] } } });
  add({ id: 'p9', cat: 'pizzas', en: 'BBQ Chicken Pizza', hi: 'बीबीक्यू चिकन पिज़्ज़ा', price: 339, veg: 0, rating: 4.6, votes: 890, desc: 'Smoky BBQ sauce, grilled chicken and red onion.', art: { k: 'pizza', o: { tops: ['chicken', 'onion'] } } });
  add({ id: 'p10', cat: 'pizzas', en: 'Chicken Sausage Pizza', hi: 'चिकन सॉसेज पिज़्ज़ा', price: 299, veg: 0, rating: 4.4, votes: 620, desc: 'Sliced chicken sausage with capsicum and oregano.', art: { k: 'pizza', o: { tops: ['chicken', 'capsicum'] } } });
  add({ id: 'p11', cat: 'pizzas', en: 'Mexican Fiesta Pizza', hi: 'मैक्सिकन फिएस्टा पिज़्ज़ा', price: 309, veg: 1, rating: 4.5, votes: 540, desc: 'Jalapeno heat, corn, onion and a spicy tomato base.', art: { k: 'pizza', o: { tops: ['capsicum', 'corn', 'onion', 'tomato'] } }, tags: ['new'] });
  add({ id: 'p12', cat: 'pizzas', en: 'Tandoori Chicken Pizza', hi: 'तंदूरी चिकन पिज़्ज़ा', price: 349, veg: 0, rating: 4.7, votes: 730, desc: 'Charred tandoori chicken chunks, onion, mint mayo drizzle.', art: { k: 'pizza', o: { tops: ['chicken', 'onion', 'capsicum'] } } });

  /* ---------------- SIDES ---------------- */
  add({ id: 's1', cat: 'sides', en: 'Classic Salted Fries', hi: 'क्लासिक नमक वाली फ्राइज़', price: 89, veg: 1, rating: 4.4, votes: 4100, desc: 'Golden, crisp outside and fluffy inside. Served hot.', art: { k: 'fries', o: {} }, tags: ['bestseller'] });
  add({ id: 's2', cat: 'sides', en: 'Peri Peri Fries', hi: 'पेरी पेरी फ्राइज़', price: 109, veg: 1, rating: 4.6, votes: 2600, desc: 'Fries tossed in fiery peri peri masala.', art: { k: 'fries', o: { peri: 1 } } });
  add({ id: 's3', cat: 'sides', en: 'Cheese Loaded Fries', hi: 'चीज़ लोडेड फ्राइज़', price: 149, veg: 1, rating: 4.7, votes: 1900, desc: 'Fries drowned in cheese sauce with a sprinkle of herbs.', art: { k: 'fries', o: { peri: 0 } }, tags: ['hot'] });
  add({ id: 's4', cat: 'sides', en: 'Potato Wedges', hi: 'पोटैटो वेजेज़', price: 119, veg: 1, rating: 4.3, votes: 870, desc: 'Thick cut potato wedges with skin, seasoned and baked crisp.', art: { k: 'wedges', o: {} } });
  add({ id: 's5', cat: 'sides', en: 'Garlic Breadsticks', hi: 'गार्लिक ब्रेडस्टिक्स', price: 129, veg: 1, rating: 4.5, votes: 1230, desc: 'Six soft sticks brushed with garlic butter and oregano.', art: { k: 'garlic', o: {} } });
  add({ id: 's6', cat: 'sides', en: 'Cheesy Garlic Bread', hi: 'चीज़ी गार्लिक ब्रेड', price: 169, veg: 1, rating: 4.7, votes: 1450, desc: 'Garlic bread under a blanket of melted mozzarella.', art: { k: 'garlic', o: { cheesy: 1 } }, tags: ['bestseller'] });
  add({ id: 's7', cat: 'sides', en: 'Onion Rings', hi: 'अनियन रिंग्स', price: 119, veg: 1, rating: 4.2, votes: 620, desc: 'Crunchy battered onion rings, eight pieces.', art: { k: 'rings', o: {} } });
  add({ id: 's8', cat: 'sides', en: 'Veg Nuggets (6 pc)', hi: 'वेज नगेट्स (6 पीस)', price: 129, veg: 1, rating: 4.1, votes: 380, desc: 'Bite-size veg nuggets, crisp outside and soft inside.', art: { k: 'nuggets', o: {} } });
  add({ id: 's9', cat: 'sides', en: 'Chicken Nuggets (6 pc)', hi: 'चिकन नगेट्स (6 पीस)', price: 159, veg: 0, rating: 4.4, votes: 910, desc: 'Juicy chicken nuggets with a golden crumb.', art: { k: 'nuggets', o: { chicken: 1 } } });
  add({ id: 's10', cat: 'sides', en: 'Chicken Wings (6 pc)', hi: 'चिकन विंग्स (6 पीस)', price: 199, veg: 0, rating: 4.6, votes: 780, desc: 'Saucy grilled wings, mild heat, finger-licking good.', art: { k: 'wings', o: {} } });
  add({ id: 's11', cat: 'sides', en: 'Paneer Popcorn', hi: 'पनीर पॉपकॉर्न', price: 169, veg: 1, rating: 4.5, votes: 520, desc: 'Crisp paneer bites with a peri sprinkle. Great for sharing.', art: { k: 'popcorn', o: {} }, tags: ['new'] });
  add({ id: 's12', cat: 'sides', en: 'Nachos with Salsa', hi: 'नाचोज़ विद साल्सा', price: 149, veg: 1, rating: 4.3, votes: 460, desc: 'Corn tortilla chips with tomato salsa and a cheese drizzle.', art: { k: 'nachos', o: {} } });

  /* ---------------- DRINKS ---------------- */
  add({ id: 'd1', cat: 'drinks', en: 'Cola (500 ml)', hi: 'कोला (500 ml)', price: 59, veg: 1, rating: 4.3, votes: 2200, desc: 'Chilled cola, served with ice.', art: { k: 'cup', o: { c1: '#8B1A12', c2: '#3E0704' } } });
  add({ id: 'd2', cat: 'drinks', en: 'Lemon Soda', hi: 'लेमन सोडा', price: 69, veg: 1, rating: 4.4, votes: 640, desc: 'Fresh lime, soda and a pinch of black salt.', art: { k: 'glass', o: { c1: '#F4F7B0', c2: '#D7DE5A' } } });
  add({ id: 'd3', cat: 'drinks', en: 'Cold Coffee', hi: 'कोल्ड कॉफ़ी', price: 129, veg: 1, rating: 4.6, votes: 1100, desc: 'Thick cold coffee with a chocolate swirl on top.', art: { k: 'shake', o: { c1: '#B98A62', c2: '#6B4226' } }, tags: ['bestseller'] });
  add({ id: 'd4', cat: 'drinks', en: 'Chocolate Shake', hi: 'चॉकलेट शेक', price: 149, veg: 1, rating: 4.7, votes: 1340, desc: 'Rich chocolate shake topped with whipped cream.', art: { k: 'shake', o: { c1: '#8B5A2B', c2: '#4A2C17' } }, tags: ['hot'] });
  add({ id: 'd5', cat: 'drinks', en: 'Mango Shake', hi: 'मैंगो शेक', price: 139, veg: 1, rating: 4.5, votes: 980, desc: 'Seasonal mango blended with milk and a little sugar.', art: { k: 'shake', o: { c1: '#F7C948', c2: '#E09B1F' } } });
  add({ id: 'd6', cat: 'drinks', en: 'Strawberry Shake', hi: 'स्ट्रॉबेरी शेक', price: 149, veg: 1, rating: 4.4, votes: 540, desc: 'Strawberry, milk and cream, blended smooth.', art: { k: 'shake', o: { c1: '#F58FA0', c2: '#C93E58' } } });
  add({ id: 'd7', cat: 'drinks', en: 'Masala Chaas', hi: 'मसाला छाछ', price: 59, veg: 1, rating: 4.5, votes: 320, desc: 'Spiced buttermilk with roasted cumin. Cooling.', art: { k: 'glass', o: { c1: '#F6F2E4', c2: '#E0D7BE' } } });
  add({ id: 'd8', cat: 'drinks', en: 'Iced Tea', hi: 'आइस्ड टी', price: 99, veg: 1, rating: 4.2, votes: 410, desc: 'Lemon iced tea, lightly sweet and very cold.', art: { k: 'glass', o: { c1: '#E8A54B', c2: '#C4762A' } } });
  add({ id: 'd9', cat: 'drinks', en: 'Fresh Lime Water', hi: 'नींबू पानी', price: 49, veg: 1, rating: 4.3, votes: 290, desc: 'Simple nimbu pani, sweet or salted.', art: { k: 'glass', o: { c1: '#F9F6C4', c2: '#E6E28A' } } });
  add({ id: 'd10', cat: 'drinks', en: 'Oreo Shake', hi: 'ओरियो शेक', price: 159, veg: 1, rating: 4.8, votes: 1620, desc: 'Cookies and cream blended thick, topped with crumbs.', art: { k: 'shake', o: { c1: '#F4EBDD', c2: '#C6B4A1', crumbs: 1 } }, tags: ['bestseller'] });

  /* ---------------- DESSERTS ---------------- */
  add({ id: 'x1', cat: 'desserts', en: 'Choco Lava Cake', hi: 'चोको लावा केक', price: 99, veg: 1, rating: 4.8, votes: 2900, desc: 'Warm chocolate cake with a molten centre. Best eaten hot.', art: { k: 'cake', o: { c1: '#4A2C17', c2: '#241208' } }, tags: ['bestseller'] });
  add({ id: 'x2', cat: 'desserts', en: 'Molten Brownie', hi: 'मोल्टन ब्राउनी', price: 129, veg: 1, rating: 4.6, votes: 880, desc: 'Fudgy brownie square with a gooey middle.', art: { k: 'brownie', o: {} } });
  add({ id: 'x3', cat: 'desserts', en: 'Glazed Donut', hi: 'ग्लेज़्ड डोनट', price: 79, veg: 1, rating: 4.4, votes: 720, desc: 'Soft donut with chocolate glaze and sprinkles.', art: { k: 'donut', o: {} } });
  add({ id: 'x4', cat: 'desserts', en: 'Choco Chip Cookie', hi: 'चोको चिप कुकी', price: 59, veg: 1, rating: 4.3, votes: 610, desc: 'Chewy cookie packed with chocolate chips.', art: { k: 'cookie', o: {} } });
  add({ id: 'x5', cat: 'desserts', en: 'Vanilla Ice Cream', hi: 'वनीला आइस क्रीम', price: 69, veg: 1, rating: 4.4, votes: 940, desc: 'Two scoops of vanilla in a cone.', art: { k: 'icecream', o: { c1: '#FFF6E4', c2: '#F2DFB8' } } });
  add({ id: 'x6', cat: 'desserts', en: 'Butterscotch Ice Cream', hi: 'बटरस्कॉच आइस क्रीम', price: 79, veg: 1, rating: 4.5, votes: 560, desc: 'Butterscotch scoops with crunchy praline bits.', art: { k: 'icecream', o: { c1: '#F3D49B', c2: '#D9A95C' } } });
  add({ id: 'x7', cat: 'desserts', en: 'Red Velvet Pastry', hi: 'रेड वेलवेट पेस्ट्री', price: 119, veg: 1, rating: 4.5, votes: 480, desc: 'Red velvet slice with cream cheese frosting.', art: { k: 'cake', o: { c1: '#C0392B', c2: '#8E2418' } } });
  add({ id: 'x8', cat: 'desserts', en: 'Gulab Jamun (2 pc)', hi: 'गुलाब जामुन (2 पीस)', price: 69, veg: 1, rating: 4.6, votes: 1120, desc: 'Warm gulab jamun in light sugar syrup.', art: { k: 'jamun', o: {} } });
  add({ id: 'x9', cat: 'desserts', en: 'Tiramisu Cup', hi: 'तिरामिसू कप', price: 149, veg: 1, rating: 4.7, votes: 390, desc: 'Coffee-soaked sponge with mascarpone cream.', art: { k: 'tiramisu', o: {} }, tags: ['new'] });
  add({ id: 'x10', cat: 'desserts', en: 'Kesar Kulfi', hi: 'केसर कुल्फी', price: 89, veg: 1, rating: 4.5, votes: 350, desc: 'Slow-cooked kulfi with saffron and pistachio.', art: { k: 'kulfi', o: {} } });

  /* ---------------- COMBOS ---------------- */
  add({ id: 'c1', cat: 'combos', en: 'Burger + Fries + Cola', hi: 'बर्गर + फ्राइज़ + कोला', price: 199, mrp: 247, veg: 1, rating: 4.5, votes: 1680, desc: 'Classic veg burger, salted fries and a cola. Meal for one.', art: { k: 'combo', o: { veg: 1 } }, tags: ['bestseller'] });
  add({ id: 'c2', cat: 'combos', en: 'Double Burger Combo', hi: 'डबल बर्गर कॉम्बो', price: 299, veg: 0, rating: 4.6, votes: 760, desc: 'Two crispy chicken burgers, fries and two colas.', art: { k: 'combo', o: {} } });
  add({ id: 'c3', cat: 'combos', en: 'Pizza Party Combo', hi: 'पिज़्ज़ा पार्टी कॉम्बो', price: 549, mrp: 677, veg: 1, rating: 4.7, votes: 520, desc: 'Two 7 inch veg pizzas, garlic bread and a cola. Serves 3.', art: { k: 'pizza', o: { tops: ['capsicum', 'onion', 'tomato'] } }, tags: ['hot'] });
  add({ id: 'c4', cat: 'combos', en: 'Family Feast', hi: 'फैमिली फीस्ट', price: 899, mrp: 1120, veg: 0, rating: 4.8, votes: 310, desc: 'Two pizzas, chicken wings, garlic bread, fries and a 1.25 L drink. Serves 4.', art: { k: 'pizza', o: { tops: ['chicken', 'onion', 'capsicum'] } } });
  add({ id: 'c5', cat: 'combos', en: 'Chicken Feast Box', hi: 'चिकन फीस्ट बॉक्स', price: 649, veg: 0, rating: 4.6, votes: 240, desc: 'Crispy chicken burger, six wings, fries and a shake.', art: { k: 'combo', o: {} } });
  add({ id: 'c6', cat: 'combos', en: 'Veg Snack Box', hi: 'वेज स्नैक बॉक्स', price: 349, veg: 1, rating: 4.4, votes: 280, desc: 'Paneer popcorn, wedges, garlic bread and two dips.', art: { k: 'combo', o: { veg: 1 } } });
  add({ id: 'c7', cat: 'combos', en: 'Dessert Duo', hi: 'डेज़र्ट डुओ', price: 169, veg: 1, rating: 4.5, votes: 190, desc: 'Choco lava cake and a gulab jamun box. For the sweet tooth.', art: { k: 'cake', o: { c1: '#4A2C17', c2: '#241208' } } });
  add({ id: 'c8', cat: 'combos', en: 'Solo Pizza Combo', hi: 'सोलो पिज़्ज़ा कॉम्बो', price: 259, veg: 1, rating: 4.4, votes: 340, desc: 'One 7 inch margherita, garlic bread and a lemon soda.', art: { k: 'pizza', o: { tops: ['tomato'] } } });

  const CATS = [
    { id: 'all', en: 'All', hi: 'सब', em: '🍽️' },
    { id: 'burgers', en: 'Burgers', hi: 'बर्गर', em: '🍔' },
    { id: 'pizzas', en: 'Pizzas', hi: 'पिज़्ज़ा', em: '🍕' },
    { id: 'sides', en: 'Sides', hi: 'साइड्स', em: '🍟' },
    { id: 'drinks', en: 'Drinks', hi: 'ड्रिंक्स', em: '🥤' },
    { id: 'desserts', en: 'Desserts', hi: 'डेज़र्ट', em: '🍩' },
    { id: 'combos', en: 'Combos', hi: 'कॉम्बो', em: '🎁' }
  ];

  /* Offers: every one of these is computed in the bill. */
  const OFFERS = [
    {
      id: 'PIZZA600', kind: 'pizza600', headline: '600 ka pizza, 600 ka FREE',
      headlineHi: '\u20b9600 \u0915\u093e \u092a\u093f\u091c\u093c\u094d\u091c\u093c\u093e, \u20b9600 \u092e\u0941\u092b\u093c\u094d\u0924',
      en: 'Buy pizzas worth 600 and get one more pizza up to 600 free.',
      hi: '\u20b9600 \u0915\u0947 \u092a\u093f\u091c\u093c\u094d\u091c\u093c\u093e \u0932\u094b, \u20b9600 \u0924\u0915 \u0915\u093e \u090f\u0915 \u092a\u093f\u091c\u093c\u094d\u091c\u093c\u093e \u092e\u0941\u092b\u093c\u094d\u0924\u0964',
      terms: 'Demo offer. Pizza subtotal (pizzas only, before fees and taxes) must reach 600. One free pizza per order, max value 600. The free pizza does not count toward the 600 and cannot unlock itself.',
      termsHi: '\u0921\u0947\u092e\u094b \u0911\u092b\u093c\u0930\u0964 \u0938\u093f\u0930\u094d\u092b\u093c \u092a\u093f\u091c\u093c\u094d\u091c\u093c\u094b\u0902 \u0915\u093e \u091c\u094b\u0921\u093c (\u092b\u0940\u0938 \u0914\u0930 \u091f\u0948\u0915\u094d\u0938 \u0938\u0947 \u092a\u0939\u0932\u0947) 600 \u0924\u0915 \u092a\u0939\u0941\u0902\u091a\u0928\u093e \u091a\u093e\u0939\u093f\u090f\u0964 \u090f\u0915 \u0911\u0930\u094d\u0921\u0930 \u092e\u0947\u0902 \u090f\u0915 \u092a\u093f\u091c\u093c\u094d\u091c\u093c\u093e \u092e\u0941\u092b\u093c\u094d\u0924, \u0915\u0940\u092e\u0924 600 \u0924\u0915\u0964 \u092e\u0941\u092b\u093c\u094d\u0924 \u092a\u093f\u091c\u093c\u094d\u091c\u093c\u093e 600 \u0915\u0947 \u091c\u094b\u0921\u093c \u092e\u0947\u0902 \u0928\u0939\u0940\u0902 \u0917\u093f\u0928\u093e \u091c\u093e\u0924\u093e \u0914\u0930 \u0935\u094b \u0916\u0941\u0926 \u0915\u094b \u0905\u0928\u0932\u0949\u0915 \u0928\u0939\u0940\u0902 \u0915\u0930 \u0938\u0915\u0924\u093e\u0964',
      auto: true
    }
  ];

  const T = {
    en: {
      tagline: 'Burgers, pizzas and everything in between',
      search: 'Search dishes \u00b7 cheese burst, fries',
      deliverTo: 'Deliver to',
      home: 'Home', menu: 'Menu', cart: 'Cart', orders: 'Orders', profile: 'Profile',
      categories: 'What are you craving?', offers: 'Offers for you', best: 'Bestsellers',
      all: 'All items', recommended: 'Recommended for you', seeAll: 'See all',
      filters: 'Filters', vegOnly: 'Veg only', nonVeg: 'Non-veg', under200: 'Under ₹200',
      under300: 'Under ₹300', sort: 'Sort', sortRating: 'Rating', sortLow: 'Price: low to high', sortHigh: 'Price: high to low',
      items: 'items', add: 'ADD', added: 'Added', itemTotal: 'Item total', delivery: 'Delivery fee',
      platform: 'Platform fee', gst: 'GST (5%)', total: 'To pay', free: 'FREE',
      coupon: 'Coupon', apply: 'APPLY', remove: 'Remove', change: 'Change',
      cartEmpty: 'Your cart is empty', cartEmptySub: 'Add something from the menu to get started',
      browse: 'Browse menu', checkout: 'Place demo order', billDetails: 'Bill details',
      freePizza: 'Free pizza', freeDessert: 'Free dessert', chooseFree: 'Choose free pizza',
      freeUnlocked: 'FREE pizza unlocked!', freeProgress: 'more for a FREE pizza',
      pickFree: 'Pick one pizza free (up to ₹600)', pickDessert: 'Pick one dessert free (up to ₹99)',
      quantity: 'Quantity', addons: 'Add-ons', optional: 'optional',
      addToCart: 'Add to cart', goToCart: 'Go to cart',
      payTitle: 'Payment', payDemo: 'Demo order - koi paisa nahi katega',
      payDemoSub: 'This app has no payment gateway and no restaurant behind it. Nothing is charged.',
      cod: 'Cash on delivery (demo)', upi: 'UPI (demo)', payNow: 'Confirm demo order',
      tracking: 'Your order', preparing: 'Preparing', onTheWay: 'On the way', delivered: 'Delivered',
      orderPlaced: 'Order placed', arriving: 'Arriving in', mins: 'mins',
      rider: 'Delivery partner (demo)', call: 'Call', chat: 'Chat',
      trackNote: 'Simulated tracking. No real delivery is happening.',
      backHome: 'Back to home', orderId: 'Order ID', itemsInOrder: 'items',
      favourites: 'Favourites', noFav: 'No favourites yet', noFavSub: 'Tap the heart on any dish',
      history: 'Order history', noOrders: 'No orders yet', noOrdersSub: 'Your past demo orders will show here',
      reorder: 'Reorder', settings: 'Settings', darkMode: 'Dark mode', language: 'Language',
      about: 'About this app', aboutText: 'Burger Pizza Lover is a demo menu app made for Vishal. The menu, offers, prices and delivery are samples. There is no restaurant, no payment gateway and no real delivery - nothing is ever charged. Offers are demo terms.',
      madeBy: 'Made by Vishal', version: 'Version', name: 'Name', phone: 'Phone', address: 'Saved address',
      photoCredits: 'Photo credits', photos: 'photos',
      creditsIntro: 'Dish photos come from Wikimedia Commons, used under the licence named on each file. Illustrations are drawn inside the app and are used where no free photo was good enough.',
      creditsLine: 'Photos: Wikimedia Commons contributors (CC BY / CC BY-SA / CC0 / public domain). Tap for full credits.',
      edit: 'Edit', save: 'Save', cancel: 'Cancel', close: 'Close',
      clear: 'Clear cart', confirmClear: 'Remove all items from cart?',
      addedToCart: 'added to cart', couponApplied: 'Coupon applied', couponInvalid: 'This coupon is not valid on this order',
      couponMin: 'Add more items to use this coupon', freePizzaAdded: 'Free pizza added to your order',
      itemsCount: 'items', emptySearch: 'No dish matched', emptySearchSub: 'Try "burger", "pizza" or "fries"',
      veg: 'Veg', nonveg: 'Non-veg', rating: 'rating', selectAddon: 'Choose', freeItem: 'Free item',
      progressTitle: 'Free pizza offer', unlockedAt: 'Unlocked at ₹600 of pizzas',
      applyCouponFirst: 'Remove the coupon to pick a free dessert',
      admin: 'Admin', adminShort: 'Menu, orders, offer',
      adminMenu: 'Menu management', adminOrders: 'Orders', adminOffer: 'Offer settings',
      addDish: 'Add dish', editDish: 'Edit dish', outOfStock: 'Out of stock', inStock: 'In stock',
      save: 'Save', delete: 'Delete', edit: 'Edit',
      threshold: 'Pizza threshold', maxValue: 'Free pizza max',
      offerHint: 'When the pizza subtotal reaches the threshold, one pizza up to the max value is free.',
      unlock: 'Unlock', pinWrong: 'Wrong PIN', pinSetTitle: 'Your admin PIN',
      pinSetNote: 'This PIN is shown only once. Note it down - you need it to open admin again.',
      pinGotIt: 'Got it', forgotPin: 'Forgot the PIN? Make a new one',
      adminDemoNote: 'Demo admin over demo data. Everything stays on this phone.',
      adminLocked: 'Admin locked', adminPinTitle: 'Enter admin PIN',
      lockAdmin: 'Lock admin', ordersTotal: 'Orders', revenue: 'Total value', today: 'Today',
      dishes: 'dishes', category: 'Category', price: 'Price', description: 'Description',
      needNamePrice: 'Name and price are required', saved: 'Saved', deleted: 'Deleted',
      statusUpdated: 'Status updated',
      skip: 'Skip', next: 'Next', start: 'Start ordering', back: 'Back',
      ob1Title: 'Burgers, pizzas, all of it', ob1Body: 'A full menu of 64 dishes with pictures, prices, ratings and a cart that adds up properly.',
      ob2Title: '600 ka pizza, 600 FREE', ob2Body: 'Pizzas worth 600 unlock one more pizza up to 600 free. Pick it in the cart, it shows as FREE.',
      ob3Title: 'Demo app, offline', ob3Body: 'There is no restaurant and no payment behind this. Nothing is ever charged. Everything works without internet.',
      recent: 'Recent searches', suggestions: 'Suggestions', clearRecent: 'Clear',
      checkoutTitle: 'Checkout', savedAddresses: 'Saved addresses', addAddress: 'Add address',
      addressLabel: 'Label (Home, Shop)', addressLine: 'House, street', addressArea: 'Area, city, PIN',
      saveAddress: 'Save address', deliverySlot: 'Delivery time', slotNow: 'Now (30-35 min)', slotLater: 'Choose a time',
      continueToPay: 'Continue to payment', changeAddr: 'Change',
      payUpi: 'UPI', payCard: 'Card', payCod: 'Cash on delivery',
      payUpiNote: 'Demo UPI. No app opens and no money moves.', payCardNote: 'Demo card. No card number is taken, shown or saved.',
      payCodNote: 'Pay the (demo) rider in cash.', noCardDetails: 'This app never asks for card details.',
      deliveringTo: 'Delivering to', cancelOrder: 'Cancel order', cancelNote: 'You can cancel before the order is on the way.',
      cancelConfirm: 'Cancel this order?', keepOrder: 'Keep order', yesCancel: 'Cancel order',
      cancelled: 'Cancelled', refunded: 'Refunded (demo)', refundNote: 'Demo refund - no money was ever taken.',
      rateTitle: 'How was the food?', rateNote: 'Your rating is saved on this phone.', rateCta: 'Rate your order',
      submit: 'Submit', thanks: 'Thanks for the rating', yourRating: 'Your rating',
      reviews: 'ratings', avgRating: 'Average rating', noReviews: 'No ratings yet',
      alsoLike: 'You also order these', pairsWell: 'Goes well with this',
      notifTitle: 'Order update', notifOn: 'Status notifications', notifBody: 'Burger Pizza Lover',
      orderCancelledToast: 'Order cancelled', selectAddress: 'Select a delivery address', selectSlot: 'Pick a delivery time',
      cardName: 'Name on card', cardNo: 'Card number', cardExp: 'MM/YY', cardCvv: 'CVV',
      cardBlocked: 'Card details are not accepted in this demo app.'
    },
    hi: {
      tagline: 'बर्गर, पिज़्ज़ा और बहुत कुछ',
      search: 'खाना खोजो \u00b7 चीज़ बर्स्ट, फ्राइज़',
      deliverTo: 'डिलीवरी',
      home: 'होम', menu: 'मेन्यू', cart: 'कार्ट', orders: 'ऑर्डर', profile: 'प्रोफ़ाइल',
      categories: 'क्या खाने का मन है?', offers: 'तुम्हारे लिए ऑफ़र', best: 'सबसे लोकप्रिय',
      all: 'सारे आइटम', recommended: 'तुम्हारे लिए', seeAll: 'सब देखो',
      filters: 'फ़िल्टर', vegOnly: 'सिर्फ़ वेज', nonVeg: 'नॉन-वेज', under200: '₹200 से कम',
      under300: '₹300 से कम', sort: 'क्रम', sortRating: 'रेटिंग', sortLow: 'कीमत: कम से ज़्यादा', sortHigh: 'कीमत: ज़्यादा से कम',
      items: 'आइटम', add: 'जोड़ो', added: 'जुड़ गया', itemTotal: 'आइटम कुल', delivery: 'डिलीवरी फ़ीस',
      platform: 'प्लेटफ़ॉर्म फ़ीस', gst: 'जीएसटी (5%)', total: 'कुल देना है', free: 'मुफ़्त',
      coupon: 'कूपन', apply: 'लगाओ', remove: 'हटाओ', change: 'बदलो',
      cartEmpty: 'कार्ट खाली है', cartEmptySub: 'मेन्यू से कुछ जोड़ो',
      browse: 'मेन्यू देखो', checkout: 'डेमो ऑर्डर करो', billDetails: 'बिल का हिसाब',
      freePizza: 'मुफ़्त पिज़्ज़ा', freeDessert: 'मुफ़्त डेज़र्ट', chooseFree: 'मुफ़्त पिज़्ज़ा चुनो',
      freeUnlocked: 'मुफ़्त पिज़्ज़ा मिल गया!', freeProgress: 'और पर मुफ़्त पिज़्ज़ा',
      pickFree: 'एक पिज़्ज़ा मुफ़्त चुनो (₹600 तक)', pickDessert: 'एक डेज़र्ट मुफ़्त चुनो (₹99 तक)',
      quantity: 'कितने', addons: 'कुछ और जोड़ो', optional: 'वैकल्पिक',
      addToCart: 'कार्ट में जोड़ो', goToCart: 'कार्ट देखो',
      payTitle: 'पेमेंट', payDemo: 'डेमो ऑर्डर - कोई पैसा नहीं कटेगा',
      payDemoSub: 'इस ऐप में कोई पेमेंट गेटवे नहीं है और कोई रेस्टोरेंट नहीं है। पैसा नहीं कटता।',
      cod: 'कैश ऑन डिलीवरी (डेमो)', upi: 'यूपीआई (डेमो)', payNow: 'डेमो ऑर्डर पक्का करो',
      tracking: 'तुम्हारा ऑर्डर', preparing: 'बन रहा है', onTheWay: 'रास्ते में', delivered: 'पहुँच गया',
      orderPlaced: 'ऑर्डर हो गया', arriving: 'पहुँचेगा', mins: 'मिनट में',
      rider: 'डिलीवरी पार्टनर (डेमो)', call: 'कॉल', chat: 'चैट',
      trackNote: 'ये नकली ट्रैकिंग है। असली डिलीवरी नहीं हो रही।',
      backHome: 'होम पर जाओ', orderId: 'ऑर्डर आईडी', itemsInOrder: 'आइटम',
      favourites: 'पसंदीदा', noFav: 'अभी कोई पसंदीदा नहीं', noFavSub: 'किसी भी डिश पर दिल दबाओ',
      history: 'पुराने ऑर्डर', noOrders: 'अभी कोई ऑर्डर नहीं', noOrdersSub: 'तुम्हारे डेमो ऑर्डर यहाँ दिखेंगे',
      reorder: 'फिर से मँगाओ', settings: 'सेटिंग्स', darkMode: 'डार्क मोड', language: 'भाषा',
      about: 'ऐप के बारे में', aboutText: 'बर्गर पिज़्ज़ा लवर एक डेमो मेन्यू ऐप है, विशाल के लिए बनाया गया। मेन्यू, ऑफ़र, कीमत और डिलीवरी सब नमूना हैं। कोई रेस्टोरेंट नहीं, कोई पेमेंट गेटवे नहीं, कोई असली डिलीवरी नहीं - पैसा कभी नहीं कटता। ऑफ़र डेमो शर्तों पर हैं।',
      madeBy: 'Made by Vishal', version: 'वर्ज़न', name: 'नाम', phone: 'फ़ोन', address: 'सेव किया पता',
      photoCredits: 'फ़ोटो क्रेडिट', photos: 'फ़ोटो',
      creditsIntro: 'डिश की फ़ोटो विकिमीडिया कॉमन्स से हैं, हर फ़ाइल पर लिखे लाइसेंस के तहत। जहाँ अच्छी मुफ़्त फ़ोटो नहीं मिली वहाँ ऐप के अंदर बनी इलस्ट्रेशन इस्तेमाल हुई हैं।',
      creditsLine: 'फ़ोटो: विकिमीडिया कॉमन्स कंट्रिब्यूटर (CC BY / CC BY-SA / CC0 / पब्लिक डोमेन)। पूरा क्रेडिट देखने के लिए टैप करो।',
      edit: 'बदलो', save: 'सेव', cancel: 'रद्द', close: 'बंद',
      clear: 'कार्ट खाली करो', confirmClear: 'कार्ट के सारे आइटम हटा दें?',
      addedToCart: 'कार्ट में जुड़ गया', couponApplied: 'कूपन लग गया', couponInvalid: 'इस ऑर्डर पर ये कूपन नहीं चलेगा',
      couponMin: 'इस कूपन के लिए और आइटम जोड़ो', freePizzaAdded: 'मुफ़्त पिज़्ज़ा ऑर्डर में जुड़ गया',
      itemsCount: 'आइटम', emptySearch: 'कोई डिश नहीं मिली', emptySearchSub: '"बर्गर", "पिज़्ज़ा" या "फ्राइज़" आज़माओ',
      veg: 'वेज', nonveg: 'नॉन-वेज', rating: 'रेटिंग', selectAddon: 'चुनो', freeItem: 'मुफ़्त आइटम',
      progressTitle: 'मुफ़्त पिज़्ज़ा ऑफ़र', unlockedAt: '₹600 के पिज़्ज़ा पर मिलेगा',
      applyCouponFirst: 'मुफ़्त डेज़र्ट के लिए पहले कूपन हटाओ',
      admin: 'एडमिन', adminShort: 'मेन्यू, ऑर्डर, ऑफ़र',
      adminMenu: 'मेन्यू मैनेजमेंट', adminOrders: 'ऑर्डर', adminOffer: 'ऑफ़र सेटिंग',
      addDish: 'नई डिश जोड़ो', editDish: 'डिश बदलो', outOfStock: 'स्टॉक में नहीं', inStock: 'स्टॉक में',
      save: 'सेव', delete: 'हटाओ', edit: 'बदलो',
      threshold: 'पिज़्ज़ा थ्रेशोल्ड', maxValue: 'मुफ़्त पिज़्ज़ा की सीमा',
      offerHint: 'पिज़्ज़ा का जोड़ थ्रेशोल्ड तक पहुँचे, तो सीमा तक का एक पिज़्ज़ा मुफ़्त।',
      unlock: 'खोलो', pinWrong: 'गलत पिन', pinSetTitle: 'तुम्हारा एडमिन पिन',
      pinSetNote: 'ये पिन सिर्फ़ एक बार दिखेगा। लिख लो - एडमिन खोलने के लिए चाहिए होगा।',
      pinGotIt: 'समझ गया', forgotPin: 'पिन भूल गए? नया बनाओ',
      adminDemoNote: 'डेमो डेटा पर डेमो एडमिन। सब कुछ इसी फ़ोन में रहता है।',
      adminLocked: 'एडमिन बंद', adminPinTitle: 'एडमिन पिन डालो',
      lockAdmin: 'एडमिन बंद करो', ordersTotal: 'ऑर्डर', revenue: 'कुल कीमत', today: 'आज',
      dishes: 'डिश', category: 'कैटेगरी', price: 'कीमत', description: 'जानकारी',
      needNamePrice: 'नाम और कीमत ज़रूरी है', saved: 'सेव हो गया', deleted: 'हट गया',
      statusUpdated: 'स्टेटस बदल गया',
      skip: 'छोड़ो', next: 'आगे', start: 'ऑर्डर शुरू करो', back: 'पीछे',
      ob1Title: 'बर्गर, पिज़्ज़ा, सब कुछ', ob1Body: '64 डिश का पूरा मेन्यू - तस्वीर, कीमत, रेटिंग, और सही हिसाब लगाता कार्ट।',
      ob2Title: '₹600 का पिज़्ज़ा, ₹600 मुफ़्त', ob2Body: '₹600 के पिज़्ज़ा पर ₹600 तक का एक पिज़्ज़ा मुफ़्त। कार्ट में चुनो, वहाँ FREE दिखेगा।',
      ob3Title: 'डेमो ऐप, बिना इंटरनेट', ob3Body: 'इसके पीछे कोई रेस्टोरेंट नहीं, कोई पेमेंट नहीं। पैसा कभी नहीं कटता। सब कुछ बिना इंटरनेट चलता है।',
      recent: 'पिछली खोज', suggestions: 'सुझाव', clearRecent: 'हटाओ',
      checkoutTitle: 'चेकआउट', savedAddresses: 'सेव किए पते', addAddress: 'पता जोड़ो',
      addressLabel: 'नाम (घर, दुकान)', addressLine: 'मकान, गली', addressArea: 'इलाका, शहर, पिन',
      saveAddress: 'पता सेव करो', deliverySlot: 'डिलीवरी का समय', slotNow: 'अभी (30-35 मिनट)', slotLater: 'समय चुनो',
      continueToPay: 'पेमेंट पर जाओ', changeAddr: 'बदलो',
      payUpi: 'यूपीआई', payCard: 'कार्ड', payCod: 'कैश ऑन डिलीवरी',
      payUpiNote: 'डेमो यूपीआई। कोई ऐप नहीं खुलता, पैसा नहीं जाता।', payCardNote: 'डेमो कार्ड। कार्ड नंबर न लिया जाता है, न दिखाया जाता है, न सेव होता है।',
      payCodNote: '(डेमो) राइडर को कैश देना है।', noCardDetails: 'ये ऐप कभी कार्ड की जानकारी नहीं माँगता।',
      deliveringTo: 'डिलीवरी यहाँ', cancelOrder: 'ऑर्डर रद्द करो', cancelNote: 'ऑर्डर रास्ते में निकलने से पहले रद्द कर सकते हो।',
      cancelConfirm: 'ये ऑर्डर रद्द करें?', keepOrder: 'ऑर्डर रखो', yesCancel: 'ऑर्डर रद्द करो',
      cancelled: 'रद्द हुआ', refunded: 'रिफ़ंड (डेमो)', refundNote: 'डेमो रिफ़ंड - पैसा कभी कटा ही नहीं था।',
      rateTitle: 'खाना कैसा था?', rateNote: 'तुम्हारी रेटिंग इसी फ़ोन में सेव होती है।', rateCta: 'ऑर्डर को रेट करो',
      submit: 'भेजो', thanks: 'रेटिंग के लिए धन्यवाद', yourRating: 'तुम्हारी रेटिंग',
      reviews: 'रेटिंग', avgRating: 'औसत रेटिंग', noReviews: 'अभी कोई रेटिंग नहीं',
      alsoLike: 'ये भी मँगाते हैं', pairsWell: 'इसके साथ अच्छा लगेगा',
      notifTitle: 'ऑर्डर अपडेट', notifOn: 'स्टेटस नोटिफ़िकेशन', notifBody: 'बर्गर पिज़्ज़ा लवर',
      orderCancelledToast: 'ऑर्डर रद्द हो गया', selectAddress: 'डिलीवरी का पता चुनो', selectSlot: 'डिलीवरी का समय चुनो',
      cardName: 'कार्ड पर नाम', cardNo: 'कार्ड नंबर', cardExp: 'MM/YY', cardCvv: 'CVV',
      cardBlocked: 'इस डेमो ऐप में कार्ड की जानकारी नहीं ली जाती।'
    }
  };

  window.MENU = M;
  window.CATS = CATS;
  window.OFFERS = OFFERS;
  window.ADDONS = ADDONS;
  window.T = T;
})();
