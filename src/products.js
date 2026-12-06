// 150 Indian daily-use grocery products. Owner: fill in price (0 = not set) and add images.
// Matching product photos are resolved from images/Groceries below.
// Product photos are linked directly below.

export const GROCERY_CATEGORIES = [
  "Rice, Atta & Grains",
  "Dal & Pulses",
  "Cooking Essentials",
  "Spices & Masala",
  "Dairy & Bakery",
  "Biscuits, Snacks & Chocolates",
  "Instant Food & Sauces",
  "Tea, Coffee & Beverages",
  "Personal Care",
  "Household Cleaning",
  "Pooja & Household",
  "Fruits & Vegetables",
];

export const GROCERY_PRODUCTS = [
  // Rice, Atta & Grains
  {
    id: "g001",
    name: "Aashirvaad Wheat Atta",
    category: "Rice, Atta & Grains",
    price: 74,
    unit: "kg",
    img: new URL(
      "../images/Groceries/Rice flour/aashirvaad-wheat-atta.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g003",
    name: "Basmati Rice",
    category: "Rice, Atta & Grains",
    price: 60,
    unit: "kg",
    img: new URL(
      "../images/Groceries/Rice flour/basmati-rice.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g005",
    name: "Ponni Rice",
    category: "Rice, Atta & Grains",
    price: 90,
    unit: "kg",
    img: new URL("../images/Groceries/Rice flour/ponni.jpg", import.meta.url)
      .href,
  },

  {
    id: "g009",
    name: "Maida",
    category: "Rice, Atta & Grains",
    price: 50,
    unit: "kg",
    img: new URL("../images/Groceries/Rice flour/maida.jpg", import.meta.url)
      .href,
  },
  {
    id: "g010",
    name: "Besan",
    category: "Rice, Atta & Grains",
    price: 86,
    unit: "500g",
    img: new URL("../images/Groceries/Rice flour/besan.jpg", import.meta.url)
      .href,
  },
  {
    id: "g011",
    name: "Sooji / Rava",
    category: "Rice, Atta & Grains",
    price: 50,
    unit: "500g",
    img: new URL("../images/Groceries/Rice flour/sooji.jpg", import.meta.url)
      .href,
  },

  {
    id: "g014",
    name: "Ragi Flour",
    category: "Rice, Atta & Grains",
    price: 53,
    unit: "500g",
    img: new URL("../images/Groceries/Rice flour/ragi.jpg", import.meta.url)
      .href,
  },

  // Dal & Pulses
  {
    id: "g016",
    name: "Toor Dal",
    category: "Dal & Pulses",
    price: 170,
    unit: "kg",
    img: new URL("../images/Groceries/Rice flour/toor dal.jpg", import.meta.url)
      .href,
  },
  {
    id: "g017",
    name: "Moong Dal",
    category: "Dal & Pulses",
    price: 160,
    unit: "kg",
    img: new URL(
      "../images/Groceries/Rice flour/moong dal.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g018",
    name: "Masoor Dal",
    category: "Dal & Pulses",
    price: 120,
    unit: "kg",
    img: new URL(
      "../images/Groceries/Rice flour/mysoor dal.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g019",
    name: "Chana Dal",
    category: "Dal & Pulses",
    price: 140,
    unit: "kg",
    img: new URL("../images/Groceries/dal/chana dal.jpg", import.meta.url).href,
  },
  {
    id: "g020",
    name: "Urad Dal",
    category: "Dal & Pulses",
    price: 180,
    unit: "kg",
    img: new URL("../images/Groceries/dal/urad dal.jpg", import.meta.url).href,
  },
  {
    id: "g021",
    name: "Rajma",
    category: "Dal & Pulses",
    price: 100,
    unit: "500g",
    img: new URL("../images/Groceries/dal/rajma.jpg", import.meta.url).href,
  },
  {
    id: "g022",
    name: "Kabuli Chana",
    category: "Dal & Pulses",
    price: 90,
    unit: "500g",
    img: new URL("../images/Groceries/dal/mumpali.jpg", import.meta.url).href,
  },
  {
    id: "g023",
    name: "Kala Chana",
    category: "Dal & Pulses",
    price: 60,
    unit: "500g",
    img: new URL("../images/Groceries/dal/black chana.jpg", import.meta.url)
      .href,
  },
  {
    id: "g024",
    name: "Green Moong",
    category: "Dal & Pulses",
    price: 90,
    unit: "500g",
    img: new URL("../images/Groceries/dal/green peas.jpg", import.meta.url)
      .href,
  },
  {
    id: "g025",
    name: "White Peas",
    category: "Dal & Pulses",
    price: 50,
    img: new URL("../images/Groceries/dal/kabuli chana.jpg", import.meta.url)
      .href,
    unit: "500g",
  },
  {
    id: "g026",
    name: "Black Eyed Beans",
    category: "Dal & Pulses",
    price: 90,
    unit: "500g",
    img: new URL("../images/Groceries/dal/blacke eyed.jpg", import.meta.url)
      .href,
  },
  {
    id: "g027",
    name: "Soya Chunks",
    category: "Dal & Pulses",
    price: 20,
    unit: "200g",
    img: new URL("../images/Groceries/dal/mumpali.jpg", import.meta.url).href,
  },
  // Cooking Essentials
  {
    id: "g028",
    name: "Fortune Sunflower Oil",
    category: "Cooking Essentials",
    price: 190,
    unit: "liter",
    img: new URL(
      "../images/Groceries/cooking/sunflower oil.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g031",
    name: "Mustard Oil",
    category: "Cooking Essentials",
    price: 215,
    unit: "liter",
    img: new URL("../images/Groceries/cooking/Musturd oil.jpg", import.meta.url)
      .href,
  },
  {
    id: "g032",
    name: "Coconut Oil (cooking)",
    category: "Cooking Essentials",
    price: 63,
    unit: "100ml",
    img: new URL("../images/Groceries/cooking/coconut oil.jpg", import.meta.url)
      .href,
  },
  {
    id: "g033",
    name: "Ghee",
    category: "Cooking Essentials",
    price: 120,
    unit: "200ml",
    img: new URL("../images/Groceries/cooking/ghee.jpg", import.meta.url).href,
  },

  {
    id: "g035",
    name: "Tata Salt",
    category: "Cooking Essentials",
    price: 25,
    unit: "kg",
    img: new URL("../images/Groceries/cooking/salt.jpg", import.meta.url).href,
  },

  {
    id: "g037",
    name: "Sugar",
    category: "Cooking Essentials",
    price: 80,
    unit: "kg",
    img: new URL("../images/Groceries/cooking/sugar.jpg", import.meta.url).href,
  },
  {
    id: "g038",
    name: "Jaggery",
    category: "Cooking Essentials",
    price: 50,
    unit: "500g",
    img: new URL("../images/Groceries/cooking/jaggery.jpg", import.meta.url)
      .href,
  },
  {
    id: "g039",
    name: "Honey",
    category: "Cooking Essentials",
    price: 100,
    unit: "100g",
    img: new URL("../images/Groceries/cooking/honey.jpg", import.meta.url).href,
  },
  {
    id: "g040",
    name: "Vinegar",
    category: "Cooking Essentials",
    price: 45,
    unit: "200ml",
    img: new URL("../images/Groceries/cooking/vinegar.jpg", import.meta.url)
      .href,
  },
  // Spices & Masala
  {
    id: "g041",
    name: "Turmeric Powder",
    category: "Spices & Masala",
    price: 56,
    unit: "100g",
    img: new URL(
      "../images/Groceries/spices/turmeric powder.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g042",
    name: "Red Chilli Powder",
    category: "Spices & Masala",
    price: 62,
    unit: "100g",
    img: new URL("../images/Groceries/spices/chili powder.jpg", import.meta.url)
      .href,
  },
  {
    id: "g043",
    name: "Coriander Powder",
    category: "Spices & Masala",
    price: 40,
    unit: "100g",
    img: new URL(
      "../images/Groceries/spices/corinder powder.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g044",
    name: "Cumin Seeds",
    category: "Spices & Masala",
    price: 40,
    unit: "100g",
    img: new URL("../images/Groceries/spices/cumin powder.jpg", import.meta.url)
      .href,
  },
  {
    id: "g045",
    name: "Mustard Seeds",
    category: "Spices & Masala",
    price: 35,
    unit: "100g",
    img: new URL(
      "../images/Groceries/spices/musturd seeds.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g046",
    name: "Black Pepper",
    category: "Spices & Masala",
    price: 80,
    unit: "100g",
    img: new URL("../images/Groceries/spices/gol mirchi.jpg", import.meta.url)
      .href,
  },
  {
    id: "g047",
    name: "Garam Masala",
    category: "Spices & Masala",
    price: 40,
    unit: "100g",
    img: new URL("../images/Groceries/spices/garam masala.jpg", import.meta.url)
      .href,
  },
  {
    id: "g048",
    name: "Chicken Masala",
    category: "Spices & Masala",
    price: 32,
    unit: "100g",
    img: new URL(
      "../images/Groceries/spices/chicken masala.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g049",
    name: "Kashmiri chili powder",
    category: "Spices & Masala",
    price: 140,
    unit: "100g",
    img: new URL("../images/Groceries/spices/kashmiri.jpg", import.meta.url)
      .href,
  },

  {
    id: "g052",
    name: "Whole jeera",
    category: "Spices & Masala",
    price: 100,
    unit: "100g",
    img: new URL("../images/Groceries/spices/jeera whole.jpg", import.meta.url)
      .href,
  },
  // Dairy & Bakery
  {
    id: "g053",
    name: "Amul Milk",
    category: "Dairy & Bakery",
    price: 43,
    unit: "500ml",
    img: new URL("../images/Groceries/dairy/amul milk.jpg", import.meta.url)
      .href,
  },
  {
    id: "g054",
    name: "Amul Curd",
    category: "Dairy & Bakery",
    price: 30,
    unit: "100g",
    img: new URL("../images/Groceries/dairy/curd.jpg", import.meta.url).href,
  },
  {
    id: "g060",
    name: "Britannia Bread",
    category: "Dairy & Bakery",
    price: 50,
    unit: "pack",
    img: new URL("../images/Groceries/dairy/bread.jpg", import.meta.url).href,
  },
  {
    id: "g062",
    name: "Eggs",
    category: "Dairy & Bakery",
    price: 340,
    unit: "tray",
    img: new URL("../images/Groceries/dairy/egg.jpg", import.meta.url).href,
  },

  // Biscuits, Snacks & Chocolates
  {
    id: "g065",
    name: "Parle-G",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/parle g.jpg", import.meta.url)
      .href,
  },
  {
    id: "g066",
    name: "Good Day",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/good day.jpg", import.meta.url)
      .href,
  },
  {
    id: "g067",
    name: "Marie Gold",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/marie.jpg", import.meta.url).href,
  },
  {
    id: "g068",
    name: "Hide & Seek",
    category: "Biscuits, Snacks & Chocolates",
    price: 35,
    unit: "pack",
    img: new URL(
      "../images/Groceries/snacks/hide and seek.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g069",
    name: "Oreo",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/oreo.jpg", import.meta.url).href,
  },
  {
    id: "g070",
    name: "Bourbon",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/bourban.jpg", import.meta.url)
      .href,
  },
  {
    id: "g071",
    name: "50-50",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/5050.jpg", import.meta.url).href,
  },
  {
    id: "g072",
    name: "Dark Fantasy",
    category: "Biscuits, Snacks & Chocolates",
    price: 40,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/dark fantasy.jpg", import.meta.url)
      .href,
  },
  {
    id: "g073",
    name: "Potato chips green",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/lays.jpg", import.meta.url).href,
  },
  {
    id: "g074",
    name: "Potato chips red",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/chips.jpg", import.meta.url).href,
  },
  {
    id: "g075",
    name: "Kurkure",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/kurkure.jpg", import.meta.url)
      .href,
  },
  {
    id: "g076",
    name: "Haldiram's Bhujia",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "50g",
    img: new URL("../images/Groceries/snacks/bhujiya.jpg", import.meta.url)
      .href,
  },
  {
    id: "g077",
    name: "Haldiram's Mixture",
    category: "Biscuits, Snacks & Chocolates",
    price: 50,
    unit: "200g",
    img: new URL("../images/Groceries/snacks/mixture.jpg", import.meta.url)
      .href,
  },
  {
    id: "g078",
    name: "Bingo korean chips",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/korean chips.jpg", import.meta.url)
      .href,
  },
  {
    id: "g079",
    name: "Popcorn",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/pop corn.jpg", import.meta.url)
      .href,
  },
  {
    id: "g080",
    name: "Dairy Milk",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/dairy milk.jpg", import.meta.url)
      .href,
  },
  {
    id: "g081",
    name: "KitKat",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/kitkat.jpg", import.meta.url).href,
  },
  {
    id: "g082",
    name: "5 Star",
    category: "Biscuits, Snacks & Chocolates",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/snacks/5star.jpg", import.meta.url).href,
  },
  // Instant Food & Sauces
  {
    id: "g083",
    name: "Maggi Noodles",
    category: "Instant Food & Sauces",
    price: 15,
    unit: "pack",
    img: new URL("../images/Groceries/instant food/maggi.jpg", import.meta.url)
      .href,
  },
  {
    id: "g084",
    name: "Yippee Noodles",
    category: "Instant Food & Sauces",
    price: 15,
    unit: "pack",
    img: new URL("../images/Groceries/instant food/yippee.jpg", import.meta.url)
      .href,
  },
  {
    id: "g085",
    name: "Pasta",
    category: "Instant Food & Sauces",
    price: 50,
    unit: "500g",
    img: new URL("../images/Groceries/instant food/pasta.jpg", import.meta.url)
      .href,
  },
  {
    id: "g086",
    name: "Vermicelli",
    category: "Instant Food & Sauces",
    price: 30,
    unit: "200g",
    img: new URL("../images/Groceries/instant food/semiya.jpg", import.meta.url)
      .href,
  },
  {
    id: "g087",
    name: "Tomato Ketchup",
    category: "Instant Food & Sauces",
    price: 10,
    unit: "50g",
    img: new URL(
      "../images/Groceries/instant food/tomato sauce.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g089",
    name: "Soy Sauce",
    category: "Instant Food & Sauces",
    price: 20,
    unit: "200ml",
    img: new URL("../images/Groceries/dal/soya souce.jpg", import.meta.url)
      .href,
  },

  {
    id: "g091",
    name: "Pickle buy one free",
    category: "Instant Food & Sauces",
    price: 100,
    unit: "200g",
    img: new URL(
      "../images/Groceries/household, personal use/pickle.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g092",
    name: "Papad",
    category: "Instant Food & Sauces",
    price: 40,
    unit: "200g",
    img: new URL("../images/Groceries/cooking/papad.jpg", import.meta.url).href,
  },

  // Tea, Coffee & Beverages
  {
    id: "g095",
    name: " Tea",
    category: "Tea, Coffee & Beverages",
    price: 5,
    unit: "50g",
    img: new URL(
      "../images/Groceries/Tea and bevarages/tata tea.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g096",
    name: "Red Label Tea",
    category: "Tea, Coffee & Beverages",
    price: 50,
    unit: "250g",
    img: new URL(
      "../images/Groceries/Tea and bevarages/red label.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g097",
    name: "Bru Instant Coffee",
    category: "Tea, Coffee & Beverages",
    price: 2,
    unit: "pack",
    img: new URL(
      "../images/Groceries/Tea and bevarages/bru.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g100",
    name: "Horlicks",
    category: "Tea, Coffee & Beverages",
    price: 162,
    unit: "kg",
    img: new URL(
      "../images/Groceries/Tea and bevarages/horlicks.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g103",
    name: "Coca-Cola",
    category: "Tea, Coffee & Beverages",
    price: 110,
    unit: "2l",
    img: new URL(
      "../images/Groceries/Tea and bevarages/coca cola.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g104",
    name: "Sprite",
    category: "Tea, Coffee & Beverages",
    price: 110,
    unit: "2l",
    img: new URL(
      "../images/Groceries/Tea and bevarages/sprite.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g105",
    name: "Frooti",
    category: "Tea, Coffee & Beverages",
    price: 130,
    unit: "2l",
    img: new URL(
      "../images/Groceries/Tea and bevarages/frooti.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g106",
    name: "Packaged Drinking Water",
    category: "Tea, Coffee & Beverages",
    price: 40,
    unit: "liter",
    img: new URL(
      "../images/Groceries/Tea and bevarages/bisleri.jpg",
      import.meta.url,
    ).href,
  },
  // Personal Care

  {
    id: "g108",
    name: "Lux Soap",
    category: "Personal Care",
    price: 28,
    unit: "bar",
    img: new URL(
      "../images/Groceries/household, personal use/lux.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g109",
    name: "Lifebuoy Soap",
    category: "Personal Care",
    price: 40,
    unit: "bar",
    img: new URL(
      "../images/Groceries/household, personal use/lifebouy.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g110",
    name: "Santoor Soap",
    category: "Personal Care",
    price: 10,
    unit: "bar",
    img: new URL(
      "../images/Groceries/household, personal use/santoor.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g111",
    name: "Dettol Soap",
    category: "Personal Care",
    price: 38,
    unit: "bar",
    img: new URL(
      "../images/Groceries/household, personal use/detol.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g112",
    name: "Clinic Plus Shampoo",
    category: "Personal Care",
    price: 50,
    unit: "180ml",
    img: new URL(
      "../images/Groceries/household, personal use/clinic plus.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g113",
    name: "Head & Shoulders Shampoo",
    category: "Personal Care",
    price: 80,
    unit: "180ml",
    img: new URL(
      "../images/Groceries/household, personal use/heads shoulder.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g114",
    name: "Sunsilk Shampoo",
    category: "Personal Care",
    price: 50,
    unit: "180ml",
    img: new URL(
      "../images/Groceries/household, personal use/sun silk.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g115",
    name: "Parachute Coconut Oil",
    category: "Personal Care",
    price: 36,
    unit: "200ml",
    img: new URL(
      "../images/Groceries/household, personal use/coconut oil.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g116",
    name: "Colgate Toothpaste",
    category: "Personal Care",
    price: 20,
    unit: "150g",
    img: new URL(
      "../images/Groceries/household, personal use/colgate.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g118",
    name: "Toothbrush",
    category: "Personal Care",
    price: 30,
    unit: "piece",
    img: new URL(
      "../images/Groceries/household, personal use/toothbrush.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g119",
    name: "Closeup Toothpaste",
    category: "Personal Care",
    price: 20,
    unit: "150g",
    img: new URL(
      "../images/Groceries/household, personal use/close up.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g120",
    name: "Fair & Lovely / Glow & Lovely Cream",
    category: "Personal Care",
    price: 72,
    unit: "50g",
    img: new URL(
      "../images/Groceries/household, personal use/fair and lovely.jpg",
      import.meta.url,
    ).href,
  },

  // Household Cleaning
  {
    id: "g122",
    name: "Surf Excel Detergent",
    category: "Household Cleaning",
    price: 95,
    unit: "500g",
    img: new URL(
      "../images/Groceries/household, personal use/surf excel.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g123",
    name: "Tide Detergent",
    category: "Household Cleaning",
    price: 70,
    unit: "500g",
    img: new URL(
      "../images/Groceries/household, personal use/tide.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g125",
    name: "Rin Bar",
    category: "Household Cleaning",
    price: 10,
    unit: "bar",
    img: new URL(
      "../images/Groceries/household, personal use/rin bar.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g126",
    name: "Vim Dishwash Bar",
    category: "Household Cleaning",
    price: 10,
    unit: "bar",
    img: new URL(
      "../images/Groceries/household, personal use/vim bar.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g127",
    name: "Vim Dishwash Liquid",
    category: "Household Cleaning",
    price: 50,
    unit: "500ml",
    img: new URL(
      "../images/Groceries/household, personal use/vim liquid.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g128",
    name: "Harpic Toilet Cleaner",
    category: "Household Cleaning",
    price: 110,
    unit: "500ml",
    img: new URL(
      "../images/Groceries/household, personal use/harpic.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g129",
    name: "Lizol Floor Cleaner",
    category: "Household Cleaning",
    price: 110,
    unit: "500ml",
    img: new URL(
      "../images/Groceries/household, personal use/lizol.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g131",
    name: "Scrub steel",
    category: "Household Cleaning",
    price: 15,
    unit: "piece",
    img: new URL(
      "../images/Groceries/household, personal use/steel scrub.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g133",
    name: "Phenyl",
    category: "Household Cleaning",
    price: 80,
    unit: "liter",
    img: new URL(
      "../images/Groceries/household, personal use/phynyle.jpg",
      import.meta.url,
    ).href,
  },
  // Pooja & Household
  {
    id: "g134",
    name: "Agarbatti",
    category: "Pooja & Household",
    price: 10,
    unit: "pack",
    img: new URL("../images/Groceries/temple/agarbatti.jpg", import.meta.url)
      .href,
  },
  {
    id: "g135",
    name: "Camphor",
    category: "Pooja & Household",
    price: 10,
    unit: "50g",
    img: new URL("../images/Groceries/temple/camphor.jpg", import.meta.url)
      .href,
  },
  {
    id: "g136",
    name: "Cotton Wicks",
    category: "Pooja & Household",
    price: 40,
    unit: "pack",
    img: new URL("../images/Groceries/temple/cotton balls.jpg", import.meta.url)
      .href,
  },
  {
    id: "g137",
    name: "Pooja Oil",
    category: "Pooja & Household",
    price: 180,
    unit: "litre",
    img: new URL("../images/Groceries/temple/Pooja oil.jpg", import.meta.url)
      .href,
  },
  {
    id: "g138",
    name: "Matchbox",
    category: "Pooja & Household",
    price: 10,
    unit: " pack of 3",
    img: new URL(
      "../images/Groceries/household, personal use/match box.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g139",
    name: "Candles",
    category: "Pooja & Household",
    price: 120,
    unit: "pack",
    img: new URL(
      "../images/Groceries/household, personal use/candles.jpg",
      import.meta.url,
    ).href,
  },

  {
    id: "g141",
    name: "Good Knight Refill",
    category: "Pooja & Household",
    price: 85,
    unit: "piece",
    img: new URL(
      "../images/Groceries/household, personal use/good night refil.jpg",
      import.meta.url,
    ).href,
  },
  {
    id: "g142",
    name: "Batteries",
    category: "Pooja & Household",
    price: 10,
    unit: "pack",
    img: new URL(
      "../images/Groceries/household, personal use/battery.jpg",
      import.meta.url,
    ).href,
  },

  // Fruits & Vegetables
  {
    id: "g144",
    name: "Potato",
    category: "Fruits & Vegetables",
    price: 60,
    unit: "kg",
    img: new URL("../images/Groceries/vegetables/potato.jpg", import.meta.url)
      .href,
  },
  {
    id: "g145",
    name: "Onion",
    category: "Fruits & Vegetables",
    price: 100,
    unit: "kg",
    img: new URL("../images/Groceries/vegetables/onion.jpg", import.meta.url)
      .href,
  },
  {
    id: "g146",
    name: "Tomato",
    category: "Fruits & Vegetables",
    price: 100,
    unit: "kg",
    img: new URL("../images/Groceries/vegetables/tomato.jpg", import.meta.url)
      .href,
  },
  {
    id: "g147",
    name: "Banana",
    category: "Fruits & Vegetables",
    price: 70,
    unit: "dozen",
    img: new URL("../images/Groceries/vegetables/banana.jpg", import.meta.url)
      .href,
  },
  {
    id: "g148",
    name: "Apple",
    category: "Fruits & Vegetables",
    price: 350,
    unit: "kg",
    img: new URL("../images/Groceries/vegetables/apple.jpg", import.meta.url)
      .href,
  },

  {
    id: "g150",
    name: "Lemon",
    category: "Fruits & Vegetables",
    price: 20,
    unit: "1",
    img: new URL("../images/Groceries/vegetables/lemon.jpg", import.meta.url)
      .href,
  },
];
