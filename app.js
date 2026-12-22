let wishlist = [];
let cart = [];
let currentUser = JSON.parse(localStorage.getItem("shophubUser")) || null;

const all = document.querySelector(".section-link");
const search = document.querySelector("#searchInput");
const logoutBtn = document.querySelector("#logoutBtn");
const cartEmpty = document.querySelector(".cart-empty");
const loginForm = document.querySelector("#loginForm");
const cartPanel = document.querySelector("#cartPanel");
const cartItems = document.querySelector("#cartItems");
const checkout = document.querySelector("#checkoutBtn");
const buttons = document.querySelectorAll(".home-link");
const noProducts = document.querySelector("#noProducts");
const backToShop = document.querySelector("#backToShop");
const cartCount = document.querySelectorAll(".cart_count");
const cards = document.querySelector("#productsContainer");
const wishlistBtn = document.querySelector("#wishlistBtn");
const cartSubtotal = document.querySelector("#cartSubtotal");
const sortProducts = document.querySelector("#sortProducts");
const wishlistView = document.querySelector("#wishlistView");
const emptyWishlist = document.querySelector("#emptyWishlist");
const categorybtn = document.querySelectorAll(".category-tile");
const checkModal = document.querySelector("#checkoutModal");
const checkClose = document.querySelector("#checkoutClose");
const checkForm = document.querySelector("#checkoutForm");
const checkTotal = document.querySelector("#checkoutTotal");
const loginModal = document.querySelector("#loginModal");
const loginClose = document.querySelector("#loginClose");
const showRegister = document.querySelector("#showRegister");
const accountGreeting = document.querySelector("#accountGreeting");
const registerModal = document.querySelector("#registerModal");
const registerClose = document.querySelector("#registerClose");
const registerForm = document.querySelector("#registerForm");
const backToLogin = document.querySelector("#backToLogin");
const registerName = document.querySelector("#registerName");
const passwordError = document.querySelector("#passwordError");
const registerEmail = document.querySelector("#registerEmail");
const registerPassword = document.querySelector("#registerPassword");
const confirmPassword = document.querySelector("#confirmPassword");
const successMessage = document.querySelector("#successMessage");
const continueShopping = document.querySelector("#continueShopping");
const wishlistProducts = document.querySelector("#wishlistProducts");
const productContainer = document.querySelector("#productsContainer");
const loginEmail = document.querySelector("#loginEmail");
const loginPassword = document.querySelector("#loginPassword");

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 39.99,
    rating: 4.5,
    originalPrice: 49.99,
    category: "Electronics",
    image: "images/beats.jpg",
    description:
      "Apple AirPods Max 2 Wireless Over-Ear Headphones, Active Noise Cancellation, Adaptive Audio, Personalized Spatial Audio",
  },
  {
    id: 2,
    name: "Smartwatch series 8",
    price: 59.99,
    rating: 4.6,
    originalPrice: "",
    category: "Electronics",
    image: "images/watch.jpg",
    description:
      "Smart Watch for Men Women (Answer/Make Call), 2024 HD 1.91 Smartwatch Fitness Activity Tracker",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 24.99,
    rating: 4.4,
    originalPrice: 39.99,
    category: "Electronics",
    image: "images/speaker.jpg",
    description:
      "Ortizan Portable Bluetooth Speaker, 24W Loud Stereo Sound with IPX7 Waterproof Wireless Speaker, Outdoor Speakers with Bluetooth 5.0",
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: 24.99,
    rating: 4.3,
    originalPrice: "",
    category: "Electronics",
    image: "images/stand.jpg",
    description:
      "MOMENT Laptop Stand, Laptop Holder Riser Computer Stand, Adjustable Aluminum Foldable Portable Notebook Stand, Compatible MacBook Air Pro, HP, Lenovo, Dell, More Laptops and Tablets (Silver)",
  },
  {
    id: 5,
    name: "Wireless Mouse",
    price: 14.99,
    rating: 4.5,
    originalPrice: 19.99,
    category: "Electronics",
    image: "images/wireless.jpg",
    description:
      "TECKNET Wireless Mouse for Laptop, 2.4G Silent Computer Mouse Quiet Click with 5 DPI Levels,Contoured Grip,Small Portable 30 Months Battery Cordless Mice for PC, Chromebook, Mac - Pink",
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: 49.99,
    rating: 4.7,
    originalPrice: 59.99,
    category: "Electronics",
    image: "images/keyboard.jpg",
    description:
      "AJAZZ AK980 Wireless Mechanical Keyboard(Purple, Murad Switch)",
  },
  {
    id: 7,
    name: "4k Webcam",
    price: 44.99,
    rating: 4.4,
    originalPrice: "",
    category: "Electronics",
    image: "images/4k.jpg",
    description:
      "AnkerWork C310 4K Webcam for PC, 12 Megapixel, AI Auto Focus, AI Framing, AI Noise Canceling Mic, Built-In Privacy Cover, Adjustable FOV, 1080p@60FPS HDR, USB Webcam for Video Calls and Livestreams",
  },
  {
    id: 8,
    name: "Men's Polo Shrit",
    price: 24.99,
    rating: 4.5,
    originalPrice: 34.99,
    category: "Fashion",
    image: "images/polo.jpg",
    description:
      "Alex Vando Mens Golf Shirt Moisture Wicking Quick-Dry Short Sleeve Casual Polo Shirts for Men",
  },
  {
    id: 9,
    name: "Women's Casual Dress",
    price: 39.99,
    rating: 4.6,
    originalPrice: "",
    category: "Fashion",
    image: "images/dress.jpg",
    description:
      "Leriya Fashion Women LF-WD1099 One Piece Dress for Women | Dresses for Women | Trendi Dress for Women | Dress",
  },
  {
    id: 10,
    name: "Premium Denim Jeans",
    price: 34.99,
    rating: 4.4,
    originalPrice: 44.99,
    category: "Fashion",
    image: "images/jeans.jpg",
    description:
      "THE GYM PEOPLE Women's Wide Leg Pull on Jeans Straight Denim Pants",
  },
  {
    id: 11,
    name: "White Sneakers",
    price: 49.99,
    rating: 4.8,
    originalPrice: 64.99,
    category: "Fashion",
    image: "images/sneakers.jpg",
    description:
      "PUMA GOLF Men's PHANTOMCAT Nitro Sneaker, Puma White-Puma Silver-Feather Gray, 8 Wide",
  },
  {
    id: 12,
    name: "Leather Handbag",
    price: 54.99,
    rating: 4.6,
    originalPrice: "",
    category: "Fashion",
    image: "images/bag.jpg",
    description:
      "S-ZONE Vintage Genuine Leather Shoulder Bag Work Totes for Women Purse Handbag with Back Zipper Pocket",
  },
  {
    id: 13,
    name: "Men's Casual jacket",
    price: 59.99,
    rating: 4.5,
    originalPrice: 74.99,
    category: "Fashion",
    image: "images/jacket.jpg",
    description:
      "Mens Thermal Jacket Winter Fleece Coat Hooded Zip Up Warm Outdoorwear Heavyweight Lined Casual Fall Big Tall Fur Collar Functional Sweatshirt Cold Weather Commute",
  },
  {
    id: 14,
    name: "Women's Summer Sandals",
    price: 22.99,
    rating: 4.2,
    originalPrice: "",
    category: "Fashion",
    image: "images/sandals.jpg",
    description:
      "LUCKY STEP Women's Flat Sandals Casual Open Toe Beach Sandals Adjustable Double Strap Summer Sandals",
  },
  {
    id: 15,
    name: "Fashion Sunglasses",
    price: 16.99,
    rating: 4.1,
    originalPrice: 24.99,
    category: "Fashion",
    image: "images/glasses.jpg",
    description:
      "Polarized UV400 Sunglasses, Classic Designer Fashion Eyewear, Lightweight Sun Glasses for Men Women Outdoor Travel",
  },
  {
    id: 16,
    name: "Classic Baseball",
    price: 12.99,
    rating: 4.4,
    originalPrice: "",
    category: "Fashion",
    image: "images/base.jpg",
    description:
      "Classic Baseball Cap for Men & Women – Cotton Adjustable Hat with Embroidered Letter Logo, Structured Sun Protection Cap for Outdoor, Travel & Daily Wear",
  },
  {
    id: 17,
    name: "Modern Accent Chair",
    price: 129.99,
    rating: 4.7,
    category: "Home & Living",
    originalPrice: 159.99,
    image: "images/chair.jpg",
    description:
      "MARIA HOMES Modern Upholstered Accent Lounge Chair with Cushion Comfortable Armchair for Living Room Bedroom Reading Corner Office Hotel Furniture",
  },
  {
    id: 18,
    name: "Decorative Table Lamp",
    price: 43.99,
    rating: 4.5,
    originalPrice: "",
    category: "Home & Living",
    image: "images/lamp.jpg",
    description:
      "Modern Cordless Rechargeable Table Lamp Matte Gold LED Light for Bedrooms Restaurants Cafes | 430",
  },
  {
    id: 19,
    name: "Minmalist Wall Clock",
    price: 19.99,
    rating: 4.3,
    originalPrice: 24.99,
    category: "Home & Living",
    image: "images/clock.jpg",
    description:
      "Lumuasky Wall Clock Black, Silent, Modern, Classic, Analog, Battery Operated with Perpetual Calendar for Office, Home, Kitchen, Bedroom",
  },
  {
    id: 20,
    name: "Decorative Cushion Set",
    price: 21.99,
    rating: 4.5,
    originalPrice: "",
    category: "Home & Living",
    image: "images/cushon.jpg",
    description:
      "a moment Pack of 2 Decorative Chenille Cushion Cover Throw Pillow Covers with Twill Cushion Covers for Sofa Living Room Couch Bed 45 x 45 CM Beige",
  },
  {
    id: 21,
    name: "Mordern Bookself",
    price: 89.99,
    rating: 4.6,
    category: "Home & Living",
    originalPrice: 109.99,
    image: "images/bookself.jpg",
    description:
      "Hoctieon 9 Tier Tree Bookshelf, Tall Bookcase with Drawer, Wood Book Shelf, Modern Floor Standing Bookshelves, Book Organizer Shelves for Bedroom, Living Room, Home Office, White",
  },
  {
    id: 22,
    name: "Wall Art Decoration",
    price: 29.99,
    rating: 4.3,
    originalPrice: 39.99,
    category: "Home & Living",
    image: "images/art.jpg",
    description:
      "Pink Matisse Prints Wall Art, Abstract Master Wall Art Exhibition Posters, Flower Master Wall Art Prints, Unframed, Vintage Art Boho Art Prints For Bedroom Bathroom Decoration (6PCS,8x10 Inch)",
  },
  {
    id: 23,
    name: "Bedroom Bedside Table",
    price: 99,
    rating: 4.5,
    category: "Home & Living",
    originalPrice: 49.99,
    image: "images/table.jpg",
    description:
      "Bedside Table,2-Tier Nightstand, End Table Cabinet with Two Storage Drawer, Wooden Minimalist Multi-function Light Luxury Style Bedside Storage Small Cabinet,40x30x45 cm (White)",
  },
  {
    id: 24,
    name: "Vitamin C Face Serum",
    price: 19.99,
    rating: 4.6,
    category: "Beauty",
    originalPrice: 26.99,
    image: "images/serum.jpg",
    description:
      "Blue Nectar Vitamin C Serum for Glowing Skin with Hyaluronic Acid Serum",
  },
  {
    id: 25,
    name: "Hydrating Face Cream",
    price: 16.99,
    rating: 4.5,
    originalPrice: "",
    category: "Beauty",
    image: "images/cream.jpg",
    description:
      "La Roche-Posay Cicaplast Baume B5+ Ultra Repairing Multi-Purpose Moisturizer Soothing and Repairing Balm; For Dry, Damanged, Irritiated and Sensitive Skin for Whole Family, including Babies 40ML",
  },
  {
    id: 26,
    name: "Matte Lipstick",
    price: 24.99,
    rating: 4.7,
    category: "Beauty",
    originalPrice: 29.99,
    image: "images/link.jpg",
    description:
      "MAYBELLINE New York Super Stay Matte Ink Lipstick, Pink Edition, 170 Initiator",
  },
  {
    id: 27,
    name: "Body lotion",
    price: 12.99,
    rating: 4.3,
    originalPrice: "",
    category: "Beauty",
    image: "images/lotion.jpg",
    description:
      "Neutrogena Norwegian Formula Deep Moisture Hypoallergenic Body Lotion 400ml For Dry And Sensitive Skin, Fragrance Free, Hydrating Lotion Formula, Skin Barrier Protection With Pro-Ceramide & Glycerin",
  },
  {
    id: 28,
    name: "Hair Styling Dryer",
    price: 44.99,
    rating: 4.5,
    originalPrice: "",
    category: "Beauty",
    image: "images/dryer.jpg",
    description:
      "Rightsure Hair Dryer, Professional Blow Dryer, 2500W Blue Light Negative Ionic Fast Drying Hairdryer with 2 Speeds 3 Heat Settings, Cool Button, 2 Nozzle for Women Men Home Salon",
  },
  {
    id: 29,
    name: "Professional Football",
    price: 24.99,
    rating: 4.7,
    category: "Sports",
    originalPrice: 29.99,
    image: "images/ball.jpg",
    description:
      "iToy, Professional Soccer Ball, Football, 22 cm, White with Green and Red Design, Match Ball for all Terrain all Weather",
  },
  {
    id: 30,
    name: "Adjustable Dumbells",
    price: 79.99,
    rating: 4.6,
    category: "Sports",
    originalPrice: 99.99,
    image: "images/bells.jpg",
    description:
      "FEIERDUN Adjustable Dumbbell Set of 2, Adjustable Weights with Storage Box, 50lb(23kg) Quick Change for Drop Set, Superset & HIIT Home Gym, Non-Slip Handles, Weight Set For Home Gym",
  },
  {
    id: 31,
    name: "Premium Yoga Mat",
    price: 19.99,
    rating: 4.5,
    category: "Sports",
    originalPrice: "",
    image: "images/yoga.jpg",
    description:
      "Yoga Mat Eco Friendly NBR All-Purpose 10mm Thick Non-Slip Exercise Mat High Density Anti-Tear Pilates Mat with Carrying Strap for Yoga Pilates and Gymnastics - 183cm x 66cm x 1cm - 7 Colours",
  },
  {
    id: 32,
    name: "Basketball",
    price: 27.99,
    rating: 4.6,
    category: "Sports",
    originalPrice: "",
    image: "images/basket.jpg",
    description: "Streetk Basketball, Size 7, Sp8-9, Multi Color",
  },
  {
    id: 33,
    name: "Skipping Rope",
    price: 9.99,
    rating: 4.4,
    category: "Sports",
    originalPrice: "",
    image: "images/rope.jpg",
    description:
      "Jump Rope, Adjustable Jumping Rope Workout with Memory Foam Handles, Tangle-Free Skipping Rope with Ball Bearing, Weighted Jump Rope for Exercise Fitness, Speed Jumping Rope for Women Men Kids",
  },
  {
    id: 34,
    name: "Gym Training Gloves",
    price: 16.99,
    rating: 4.3,
    category: "Sports",
    originalPrice: 21.99,
    image: "images/gloves.jpg",
    description:
      "Weight Lifting Gloves, Fingerless Gym Gloves with Anti-Slip Palm and Adjustable Long Wrist Wrap, Breathable Workout Gloves for Strength Training, Fitness and Gym, Black/Grey, 1 Pair",
  },
  {
    id: 35,
    name: "The Slient Patient",
    price: 12.99,
    rating: 4.6,
    category: "Books",
    originalPrice: 16.99,
    image: "images/pat.jpg",
    description:
      "The Silent Patient: The record-breaking, multimillion copy Sunday Times bestselling thriller and TikTok sensation by Alex Michaelides (Author) ",
  },
  {
    id: 36,
    name: "Atomic Habits",
    price: 17.99,
    rating: 4.8,
    category: "Books",
    originalPrice: 21.99,
    image: "images/ato.jpg",
    description:
      "Atomic Habits: An Easy & Proven Way to Build Good Habits & Break Bad Ones",
  },
  {
    id: 37,
    name: "Rich Dad Poor Dad",
    price: 14.99,
    rating: 4.5,
    category: "Books",
    originalPrice: "",
    image: "images/poor.jpg",
    description:
      "Rich Dad Poor Dad: What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not!",
  },
  {
    id: 38,
    name: "Deep Work",
    price: 16.99,
    rating: 4.6,
    category: "Books",
    originalPrice: 19.99,
    image: "images/deep.jpg",
    description:
      "Deep Work Cal Newport Rules for Focussed Success In A Distracted World Leadership & Motivation Books for аԀu|t Paperback",
  },
  {
    id: 39,
    name: "Think and Grow Rich",
    price: 11.99,
    rating: 4.4,
    category: "Books",
    originalPrice: "",
    image: "images/think.jpg",
    description:
      "Think and Grow Rich: The Landmark Bestseller Now Revised and Updated for the 21st Century",
  },
  {
    id: 40,
    name: "The Psychology of money",
    price: 15.99,
    rating: 4.7,
    category: "Books",
    originalPrice: 19.99,
    image: "images/money.jpg",
    description:
      "The Psychology of Money: The transformative multimillion-copy personal finance bestseller",
  },
  {
    id: 41,
    name: "The Alchemist",
    price: 13.99,
    rating: 4.7,
    category: "Books",
    originalPrice: "",
    image: "images/alchemist.jpg",
    description: "The Alchemist: A Fable About Following Your Dream",
  },
  {
    id: 42,
    name: "classic Teddy Bear",
    price: 19.99,
    rating: 4.7,
    category: "Toys & Games",
    originalPrice: 24.99,
    image: "images/bear.jpg",
    description:
      "Teddy Bear Stuffed Animal, Green 30cm Cute Soft Small Cuddly Plush Teddy Bear Toy, Plush Bears Gift for Girls Kids, Birthday Christmas Holiday Baby Shower Wedding Party Gifts",
  },
  {
    id: 43,
    name: "Building Blocks Set",
    price: 29.99,
    rating: 4.8,
    category: "Toys & Games",
    originalPrice: "",
    image: "images/blocks.jpg",
    description:
      "Beauenty 40 PCS Jelly Soft Building Blocks for Toddlers,Kids Stacking Toy Set, Squeezable & Stretchable Early Learning Construction Playset,Puzzle Blocks for Creative Play for 2-5",
  },
  {
    id: 44,
    name: "Remote control Car",
    price: 34.99,
    rating: 4.5,
    category: "Toys & Games",
    originalPrice: 44.99,
    image: "images/remote.jpg",
    description:
      "Beauenty Desktop Drift Car for Boys Kids Adults, 1/64 Scale Remote Control Car with LED Lights, 4WD Mini RC Drift Cars for Race, Children's Gifts and Toys (blue)",
  },
  {
    id: 45,
    name: "Wooden Chess Set",
    price: 22.99,
    rating: 4.6,
    originalPrice: "",
    category: "Toys & Games",
    image: "images/chess.jpg",
    description:
      "Wooden Chess Set Folding Chess Board Travel Portable Chess Set for Beginners and Professionals",
  },
  {
    id: 46,
    name: "Kids Puzzle",
    price: 12.99,
    rating: 4.4,
    category: "Toys & Games",
    originalPrice: 16.99,
    image: "images/puzzle.jpg",
    description:
      "96 Piece Floor Jigsaw Puzzle for Kids Ages 3–8, Large Animal World Puzzle 60 × 42 cm, Rectangle Kids Puzzle with River & Cute Animals, Educational Learning Toy for Boys & Girls",
  },
  {
    id: 47,
    name: "Toy Dinosaur Set",
    price: 18.99,
    rating: 4.5,
    originalPrice: "",
    category: "Toys & Games",
    image: "images/toy.jpg",
    description:
      "Realistic Dinosaur Toys, 8 PCS Dinosaur Figures Toys, 3-5 Inches Plastic Dinosaur Figures, Cake Topper Party Favor Dinosaur Figurines Set with T-Rex, Spinosaurus, Mosasaurus, Dilophosaurus and More",
  },
  {
    id: 48,
    name: "Mini Baseketball",
    price: 24.99,
    rating: 4.6,
    originalPrice: 29.99,
    category: "Toys & Games",
    image: "images/baskets.jpg",
    description:
      "Toddler Kids Basketball, Hoop Indoor Toys, Scoreboard Portable Design Adjustable Height, Birthday Baby Boys Girls Small Mini Hoop Gifts Outdoor Poolside Sport Toy, Includ Air Pump Hook",
  },
  {
    id: 49,
    name: "Board Game Collection",
    price: 27.99,
    rating: 4.5,
    originalPrice: "",
    category: "Toys & Games",
    image: "images/board.jpg",
    description:
      "Chinese Checkers Board Game Set with Drawer Storage, 14.2 Wooden Board and Acrylic Marbles, 6 Player Family Strategy Game for Kids and Adults, 16mm 60+12 Colorful Marbles, More Easy Grasping",
  },
  {
    id: 50,
    name: "Digital Air Fryer",
    price: 89.99,
    rating: 4.8,
    category: "Kitchen",
    originalPrice: 109.99,
    image: "images/fryer.jpg",
    description:
      "Nutricook Air Fryer Essentials Vision 4.5L – 8 Cooking Programs, Ceramic Coating, See-Through Window with Light, Easy Clean Basket, PFOA & BPA Free, 2-Year Warranty, Model NC-AFE150",
  },
  {
    id: 51,
    name: "Silicone Kitchen Utensil set",
    price: 24.99,
    rating: 4.6,
    originalPrice: "",
    category: "Kitchen",
    image: "images/tools.jpg",
    description:
      "Silicone Cooking Utensils Set with Holder, 12 Pcs Heat Resistant Kitchen Utensils Set with Wooden Handle, BPA-free Spatula, Tongs, Spoons Set for Nonstick Cookware, Black",
  },
  {
    id: 52,
    name: "Stainless Steel Cookware Set",
    price: 79.99,
    rating: 4.5,
    category: "Kitchen",
    originalPrice: 99.99,
    image: "images/steel.jpg",
    description:
      "Winsoyya Stainless Steel Cookware Set, Silver 15 Piece- Pots, Frypan, Healthy Stainless Steel Pots Set, Cookware Set, Gas, Stovetops Compatible For Family Meals, Dishwasher Safe",
  },
  {
    id: 53,
    name: "Electric Coffee Maker",
    price: 49.99,
    rating: 4.5,
    category: "Kitchen",
    originalPrice: "",
    image: "images/coffee.jpg",
    description:
      "BLACK+DECKER 12-Cup Coffee Maker, 900W Programmable Drip Coffee Machine, 1.5L Glass Carafe, 24-Hour Timer, Keep Warm Function, LCD Display, Auto Shut-Off, Boil Dry Protection, Black - DCM85-B5",
  },
  {
    id: 54,
    name: "Non-stick Frying Pan",
    price: 22.99,
    rating: 4.4,
    category: "Kitchen",
    originalPrice: 29.99,
    image: "images/pan.jpg",
    description:
      "TEFAL Frypan 28 cm | Easy Clean | Aluminium | Non stick coating | Thermo signal heat indicator | Diffusion base | Healthy safe cookware | Made in France | Red | 2 Years Warranty | B5720653",
  },
  {
    id: 55,
    name: "Electric Blender",
    price: 39.99,
    rating: 4.6,
    category: "Kitchen",
    originalPrice: 40.99,
    image: "images/blender.jpg",
    description:
      "PRIMO PLUS 4500W Electric Blender & Grinder - 2L Capacity - With Extra Bowl & 8 Blades Stainless Steel Blades - Ideal For Juices, Grinding, Heavy Blending | CRE1589",
  },
  {
    id: 56,
    name: "Electric Kettle",
    price: 29.99,
    rating: 4.5,
    category: "Kitchen",
    originalPrice: "",
    image: "images/kettle.jpg",
    description:
      "Cosori Electric Kettle 1.7L, No Plastic Contact With Water, Wide Mouth For Easy Cleaning, Auto Shut Off, Tea Kettle & Hot Water Boiler, Water Heater & Teapot, Borosilicate Glass, Black, 2200W G173",
  },
  {
    id: 57,
    name: "Knife Set with Stand",
    price: 44.99,
    rating: 4.7,
    category: "Kitchen",
    originalPrice: 54.99,
    image: "images/stands.jpg",
    description:
      "SKY-TOUCH Kitchen Knife Set,6-Piece Khaki Kitchen Knife Set with Knife Block – Non-Stick Stainless Steel Sharp Blades, Anti-Rust & Ergonomic Design for Home, Restaurant,Outdoor",
  },
  {
    id: 58,
    name: "Nova Xpro Smartphone",
    price: 699.99,
    rating: 4.8,
    category: "Phones",
    originalPrice: 799.99,
    image: "images/nova.jpg",
    description:
      "Nova 14i Dual SIM Smartphone, Black, 8GB RAM and 256GB Internal Memory - Aus East Version",
  },
  {
    id: 60,
    name: "Galaxy A Series smartphone",
    price: 349.99,
    rating: 4.6,
    category: "phones",
    originalPrice: 399.99,
    image: "images/samsang.jpg",
    description:
      "Samsung Galaxy A37 5G Android Smartphone, 256GB Storage, 8GB RAM, Awesome Charcoal, 6x OS Upgrades, Large Display, 50MP Camera, Long Battery Life (KSA Version)",
  },
  {
    id: 61,
    name: "Clear Protective phone case",
    price: 12.99,
    rating: 4.4,
    category: "phones",
    originalPrice: "",
    image: "images/case.jpg",
    description: "JETech Case for iPhone 16 Pro, Anti-Yellowing, Clear",
  },
  {
    id: 62,
    name: "Portable Phone Ring Light",
    price: 17.99,
    rating: 4.4,
    category: "Phones",
    originalPrice: "",
    image: "images/ring.jpg",
    description:
      "Selfie Ring Light, Phone Portable Circle Light, 3 Light Modes Rechargeable Clip-on Ring Light for Phone Photography, Camera Video, Makes up, Live Streaming (Pink)",
  },
  {
    id: 63,
    name: "USB-C charging Cable",
    price: 9.99,
    rating: 4.4,
    category: "Phones",
    originalPrice: 12.99,
    image: "images/cable.jpg",
    description: "Apple USB-C Woven Charge Cable (1m) ​​​​​​​",
  },
  {
    id: 64,
    name: "Wireless Phone Charger",
    price: 24.99,
    rating: 4.6,
    category: "Phones",
    originalPrice: 29.99,
    image: "images/charger.jpg",
    description:
      "UGREEN Qi2 Wireless Charger Stand, 2 in 1 15W Fast Charging Station, Magnetic Fast Charging Station, Compatible with iPhone 17 16 15 14 13 12 Series, AirPods, Home and Office Use with 1M USB-C Cable",
  },
  {
    id: 65,
    name: "Adjustable Phone Tripod",
    price: 21.99,
    rating: 4.5,
    category: "Phones",
    originalPrice: "",
    image: "images/tripod.jpg",
    description:
      "103CM Cell Phone Selfie Stick Tripod with Bluetooth Remote Control,Support 360 Degree Rotation&Adjustable Height Portable Telescopic Stable Phone Tripod for Live Streaming, Filming Selfie",
  },
  {
    id: 66,
    name: "Gold Pendant Necklace",
    price: 34.99,
    rating: 4.7,
    category: "Jewelry",
    originalPrice: 44.99,
    image: "images/pendant.jpg",
    description:
      "18K Gold Pendant Necklace For Women, Minimalist Gold Chain Jewelry, Elegant Accessory For Wedding Party Birthday Gift For Her",
  },
  {
    id: 67,
    name: "Elegant sliver Bracelet",
    price: 24.99,
    rating: 4.5,
    category: "Jewelry",
    originalPrice: "",
    image: "images/brackets.jpg",
    description:
      "Open Cuff Bracelets, 925 Sterling Silver Plated Silver Cuff Bangle",
  },
  {
    id: 68,
    name: "Classic Hoop Earrings",
    price: 16.99,
    rating: 4.4,
    category: "Jewelry",
    originalPrice: 21.99,
    image: "images/ear.jpg",
    description:
      "SYOSI Hoop Earrings Big Size 60mm for Women, Gold Plated Classic Round Silver Fashion Round Circle Huggie Women Jewelry Accessory Punk Accessoriesfor Bff Birthday Her",
  },
  {
    id: 69,
    name: "Diamond-style Ring",
    price: 29.99,
    rating: 4.5,
    category: "Jewelry",
    originalPrice: 39.99,
    image: "images/ringg.jpg",
    description:
      "Ladies' Moissanite Ring, 1-2CT Lab-Grown Diamond, 925 Silver Plated with 18K White Gold, Adjustable Open Ring, Engagement Ring.",
  },
  {
    id: 70,
    name: "Jewelry Gift Box Set",
    price: 49.99,
    rating: 4.7,
    category: "Jewelry",
    originalPrice: 59.99,
    image: "images/set.jpg",
    description:
      "SYOSI Velvet Jewelry Set Gift Box for Women, Plush Jewelry Organizer with Compartments for Bracelet Necklace Earring and Ring, Luxury Presentation and Storage Case",
  },
  {
    id: 71,
    name: "Heart Pendant Necklace",
    price: 22.99,
    rating: 4.5,
    category: "Jewelry",
    originalPrice: "",
    image: "images/pend.jpg",
    description:
      "Women's Moissanite Necklace, Heart-Shaped 2CT Lab-Grown Diamond Pendant, 18K Rose Gold Plated, Water-Resistant Gold Chain, Jewelry Gift",
  },
  {
    id: 72,
    name: "Crystal Stud Earrings",
    price: 14.99,
    rating: 4.4,
    category: "Jewelry",
    originalPrice: 18.99,
    image: "images/leaf.jpg",
    description: "LEAFAEL Wish Stone Earrings for Women, Crystal Collection",
  },
  {
    id: 73,
    name: "Luxury-style Wristwatch",
    price: 59.99,
    rating: 4.7,
    category: "Jewelry",
    originalPrice: 74.99,
    image: "images/wart.jpg",
    description:
      "Watches for Men Luxury Skeleton Tonneau Watch for Men Waterproof Adjustable Silicone Strap Steampunk Style Chronograph Calendar Date Business Luminous Cool Large Square Face Wristwatch",
  },
];
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  });
});

function renderCards(productsList, container = cards) {
  container.innerHTML = productsList
    .map(
      (product) => `
        <div class="product-card">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <button 
            class="wishlist-btn ${
              wishlist.some((item) => item.id === product.id) ? "active" : ""
            }"data-id="${product.id}"type="button"><ion-icon name="${
        wishlist.some((item) => item.id === product.id)
          ? "heart"
          : "heart-outline"
      }"></ion-icon>
          </button>
          </div>

          <div class="product-info">
            <p class="product-name">${product.name}</p>
            <div class="product-prices">
            <span class="product-description">${product.description}</span>
              <span class="current-price">$${product.price}</span>
              <span class="product-rating">${product.rating}</span>
              <span class="original-price">${product.originalPrice}</span>
            </div>

            <button class="add-cart-btn" data-id="${product.id}">
              Add to Cart
            </button>
          </div>
        </div>
      `
    )
    .join("");
}
renderCards(products);

categorybtn.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const clicked = button.dataset.category;
    const filteredProducts = products.filter((product) => {
      return (
        clicked.toLocaleLowerCase() === product.category.toLocaleLowerCase()
      );
    });
    renderCards(filteredProducts);
  });
});
all.addEventListener("click", () => renderCards(products));

search.addEventListener("input", (event) => {
  const text = search.value.toLocaleLowerCase().trim();
  const searchProducts = products.filter((product) => {
    return [
      product.name.toLocaleLowerCase(),
      product.description.toLowerCase(),
      product.category.toLowerCase(),
      product.price.toString(),
    ].some((data) => data.includes(text));
  });
  if (searchProducts.length === 0) {
    cards.innerHTML = "";
    cards.innerHTML = noProducts.hidden = false;
    return;
  }
  cards.innerHTML = noProducts.hidden = true;
  renderCards(searchProducts);
});

sortProducts.addEventListener("change", (event) => {
  const sortSelected = event.target.value;

  if (sortSelected === "featured") {
    renderCards(products);
    return;
  }

  const sortedProduct = [...products].sort((a, b) => {
    if (sortSelected === "low-high") {
      return a.price - b.price;
    }

    if (sortSelected === "high-low") {
      return b.price - a.price;
    }

    if (sortSelected === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  renderCards(sortedProduct);
});

productContainer.addEventListener("click", (event) => {
  event.preventDefault();
  const button = event.target.closest(".wishlist-btn");
  if (!button) return;
  const id = +button.dataset.id;
  const alreadyAdded = wishlist.some((product) => product.id === id);
  const icon = button.querySelector("ion-icon");

  if (alreadyAdded) {
    button.classList.remove("active");
    icon.setAttribute("name", "heart-outline");
    wishlist = wishlist.filter((product) => product.id !== id);
  } else {
    button.classList.add("active");
    icon.setAttribute("name", "heart");
    const selectedProducts = products.find((product) => product.id === id);
    wishlist.push(selectedProducts);
  }

  document.querySelector(".wish_count").textContent = wishlist.length;
});

wishlistBtn.addEventListener("click", (event) => {
  cards.style.display = "none";
  wishlistView.hidden = false;

  if (wishlist.length === 0) {
    emptyWishlist.hidden = false;
    wishlistProducts.innerHTML = "";
  } else {
    emptyWishlist.hidden = true;
    renderCards(wishlist, wishlistProducts);
  }
});
backToShop.addEventListener("click", (event) => {
  event.preventDefault();
  wishlistView.hidden = true;

  cards.style.display = "grid";
});

wishlistProducts.addEventListener("click", (event) => {
  const button = event.target.closest(".wishlist-btn");

  if (!button) return;

  const id = +button.dataset.id;

  wishlist = wishlist.filter((product) => product.id !== id);
  const shopButton = cards.querySelector(`.wishlist-btn[data-id="${id}"]`);

  if (shopButton) {
    shopButton.classList.remove("active");

    shopButton.querySelector("ion-icon").setAttribute("name", "heart-outline");
  }
  document.querySelector(".wish_count").textContent = wishlist.length;

  if (wishlist.length === 0) {
    wishlistProducts.innerHTML = "";
    emptyWishlist.hidden = false;
  } else {
    renderCards(wishlist, wishlistProducts);
  }
});

productContainer.addEventListener("click", (event) => {
  const cartBtn = event.target.closest(".add-cart-btn");

  if (!cartBtn) return;

  const clicks = +cartBtn.dataset.id;

  const selectedProducts = products.find((item) => item.id === clicks);

  const alreadyExists = cart.find((item) => item.id === clicks);
  if (alreadyExists) {
    alreadyExists.quantity++;
  } else {
    cart.push({ ...selectedProducts, quantity: 1 });
  }

  const totalQuantity = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  const subtotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  cartCount.forEach((cart) => (cart.textContent = totalQuantity));
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  renderCart();
});

function renderCart() {
  if (cart.length === 0) {
    cartEmpty.hidden = false;
    checkout.disabled = true;
  } else {
    cartEmpty.hidden = true;
    checkout.disabled = false;
  }

  cartItems.innerHTML = cart
    .map((item) => {
      return `<div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <p class="name">${item.name}</p>
            <span class="price">$${item.price}</span>

            <div class="cart-actions">
           <button class="decrease-btn" data-id="${item.id}">-</button>
           <span>${item.quantity}</span>
           <button class="increase-btn" data-id="${item.id}">+</button>
           <button class="remove-btn"  data-id="${item.id}">Remove</button>
           </div>
          </div>
`;
    })
    .join("");
}

cartItems.addEventListener("click", (event) => {
  event.preventDefault();
  const clickBtn = event.target.closest(
    ".increase-btn, .decrease-btn, .remove-btn"
  );
  if (!clickBtn) return;
  const btn = +clickBtn.dataset.id;
  const findId = cart.find((item) => item.id === btn);
  if (!findId) return;

  if (clickBtn.classList.contains("increase-btn")) {
    findId.quantity++;
  } else if (clickBtn.classList.contains("decrease-btn")) {
    if (findId.quantity > 1) {
      findId.quantity--;
    } else {
      cart = cart.filter((item) => item.id !== btn);
    }
  } else if (clickBtn.classList.contains("remove-btn")) {
    cart = cart.filter((item) => item.id !== btn);
  }
  const totalQuantity = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  cartCount.forEach((cart) => (cart.textContent = totalQuantity));

  const subtotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  renderCart();
});

checkout.addEventListener("click", (event) => {
  event.preventDefault();
  if (cart.length === 0) return;
  checkTotal.textContent = cartSubtotal.textContent;
  checkModal.classList.add("show");
});
checkClose.addEventListener("click", () => checkModal.classList.remove("show"));

checkForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) return;
  checkForm.style.display = "none";
  successMessage.style.display = "block";
  cart = [];
  cartCount.forEach((count) => {
    count.textContent = 0;
  });
  cartSubtotal.textContent = "$0.00";
  renderCart();
});

continueShopping.addEventListener("click", (event) => {
  event.preventDefault();
  checkModal.classList.remove("show");
  checkForm.reset();
  checkForm.style.display = "flex";
  successMessage.style.display = "none";
});

loginBtn.addEventListener("click", () => {
  loginModal.classList.add("show");
});

loginClose.addEventListener("click", () => {
  loginModal.classList.remove("show");
});

showRegister.addEventListener("click", () => {
  loginModal.classList.remove("show");
  registerModal.classList.add("show");
});

registerClose.addEventListener("click", () => {
  registerModal.classList.remove("show");
});

backToLogin.addEventListener("click", () => {
  registerModal.classList.remove("show");
  loginModal.classList.add("show");
});

const demoAccount = {
  name: "Gift Arnold",
  email: "demo@shophub.com",
  password: "123456",
};

loginBtn.addEventListener("click", () => {
  loginModal.classList.add("show");
});

loginClose.addEventListener("click", () => {
  loginModal.classList.remove("show");
});

function updateAccountUI() {
  if (currentUser) {
    accountGreeting.textContent = `Hello, ${currentUser.name}`;
    logoutBtn.hidden = false;
    loginBtn.classList.add("logged-in");
  } else {
    accountGreeting.textContent = "Sign in / Register";
    logoutBtn.hidden = true;
    loginBtn.classList.remove("logged-in");
  }
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  if (email === demoAccount.email && password === demoAccount.password) {
    currentUser = {
      name: demoAccount.name,
      email: demoAccount.email,
    };

    localStorage.setItem("shophubUser", JSON.stringify(currentUser));

    updateAccountUI();

    loginModal.classList.remove("show");
    loginForm.reset();

    loginError.textContent = "";
  } else {
    loginError.textContent = "Invalid email or password. Please try again.";
  }
});

logoutBtn.addEventListener("click", () => {
  currentUser = null;

  localStorage.removeItem("shophubUser");

  updateAccountUI();
});

updateAccountUI();
registerForm.addEventListener("submit", (event) => {
  const email = registerEmail.value.trim();
  const password = registerPassword.value;

  localStorage.setItem("shophubUser", JSON.stringify(currentUser));

  updateAccountUI();

  registerModal.classList.remove("show");
  registerForm.reset();
});
