const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const Review = require('../models/Review');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chef_egg');
    console.log('MongoDB Connected for Seeding...');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear Collections
    await User.deleteMany();
    await Product.deleteMany();
    await Coupon.deleteMany();
    await Review.deleteMany();

    console.log('Database collections cleared.');

    // Seed Users
    const users = await User.create([
      {
        name: 'Chef Egg Admin',
        email: 'admin@chefegg.com',
        password: 'admin123',
        role: 'admin',
        phone: '+919998887776'
      },
      {
        name: 'Kirtan Patel',
        email: 'customer@chefegg.com',
        password: 'customer123',
        role: 'customer',
        phone: '+919876543210',
        addresses: [
          {
            street: 'Sv Patel Marg, Shanti Nagar Township',
            city: 'Bilimora',
            state: 'Gujarat',
            zip: '396321',
            isDefault: true
          }
        ],
        points: 150
      }
    ]);

    console.log('Users seeded.');

    // Seed Products
    const productsData = [
      // 1. Chef Egg Special (13 items)
      {
        name: 'Garib Rath',
        description: 'A signature loaded egg delicacy, rich in spicy buttery gravy with boiled eggs and secret spices, named after the popular train for its budget-friendly royal experience.',
        price: 250,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Butter', 'Onions', 'Tomato Gravy', 'Spices', 'Cheese'],
        preparationTime: 15,
        calories: 450,
        protein: 24,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Garlic Buns',
        imagePrompt: 'Gourmet Indian loaded egg curry with thick buttery yellow gravy, garnished with grated boiled eggs and cheese, served in a modern black ceramic dish, luxury food photography',
        tags: ['Best Seller', 'Signature', 'Loaded'],
        slug: 'garib-rath'
      },
      {
        name: 'Maangur',
        description: 'An exotic egg fusion dish cooked with a unique green spicy paste, mint, and local herbs, delivering a fiery rich flavor.',
        price: 250,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Green Chili Paste', 'Mint', 'Coriander', 'Garlic', 'Spices'],
        preparationTime: 12,
        calories: 380,
        protein: 22,
        spiceLevel: 3,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Plain Buns',
        imagePrompt: 'Premium spicy green egg curry garnished with green herbs, thick textured sauce, served hot in a dark stoneware bowl, high-end restaurant presentation',
        tags: ['Spicy', 'Green Gravy', 'Mint Fusion'],
        slug: 'maangur'
      },
      {
        name: 'Tiranga',
        description: 'A visual and culinary masterpiece showcasing three layers of egg gravies representing the Indian tricolor: saffron (tomato-cheese), white (rich cream), and green (spinach-herb).',
        price: 250,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Spinach Paste', 'Cream', 'Tomato Puree', 'Spices', 'Butter'],
        preparationTime: 18,
        calories: 520,
        protein: 25,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Masala Puda',
        imagePrompt: 'Tricolor layered egg platter with orange, white, and green rich sauces, elegantly plated in a premium ceramic tray, gourmet presentation',
        tags: ['Popular', 'Layered', 'Creamy'],
        slug: 'tiranga'
      },
      {
        name: 'Egg Bigg Boss',
        description: 'The ultimate boss of egg dishes featuring a double layers of omelette, filled with rich cheese, shredded eggs, and topped with a sizzling tadka.',
        price: 300,
        category: 'Chef Egg Special',
        ingredients: ['6 Eggs', 'Mozzarella Cheese', 'Butter', 'Tadka Spices', 'Capsicum'],
        preparationTime: 20,
        calories: 680,
        protein: 36,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Garlic Buns',
        imagePrompt: 'Thick stuffed cheese omelette topped with grated eggs and red tadka sauce, melting cheese pull, dark premium restaurant table setting, luxury advertising style',
        tags: ['Heavy', 'Cheese Loaded', 'Boss Special'],
        slug: 'egg-bigg-boss'
      },
      {
        name: 'Egg Makhamali',
        description: 'Velvety smooth white gravy egg dish prepared with cashew paste, cream, and butter, perfect for a mild, rich, and luxurious dining experience.',
        price: 250,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Cashew Paste', 'Fresh Cream', 'Butter', 'Mild Spices'],
        preparationTime: 15,
        calories: 510,
        protein: 20,
        spiceLevel: 1,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Chapati',
        imagePrompt: 'Creamy white cashew egg curry with a silky texture, garnished with coriander and butter swirl, elegant plating, commercial food photography',
        tags: ['Creamy', 'Mild Spice', 'Cashew Rich'],
        slug: 'egg-makhamali'
      },
      {
        name: 'Egg Bahubali',
        description: 'A giant platter featuring a base of boiled egg bhurji, topped with half-fry eggs, two types of premium gravies, and a mountain of grated cheese.',
        price: 300,
        category: 'Chef Egg Special',
        ingredients: ['5 Eggs', 'Double Gravy', 'Cheese', 'Butter', 'Green Chilies', 'Onion'],
        preparationTime: 20,
        calories: 720,
        protein: 38,
        spiceLevel: 3,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Plain Buns',
        imagePrompt: 'Huge egg platter combining spicy bhurji, half fry eggs, rich cheese garnish, red and green oils glistening, dark theme luxury restaurant shot',
        tags: ['Best Seller', 'Platter', 'Spicy'],
        slug: 'egg-bahubali'
      },
      {
        name: 'Egg Maharaja',
        description: 'Royal preparation of boiled eggs stuffed with spiced yolk mixture, cooked in a golden gravy infused with premium Indian spices.',
        price: 300,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Yolk Stuffing', 'Golden Spiced Gravy', 'Butter', 'Cream', 'Almonds'],
        preparationTime: 17,
        calories: 580,
        protein: 26,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Garlic Buns',
        imagePrompt: 'Stuffed halved boiled eggs in a golden royal gravy, garnished with almond flakes, served in a gold lined black bowl, luxury layout',
        tags: ['Royal', 'Stuffed', 'Spicy'],
        slug: 'egg-maharaja'
      },
      {
        name: 'Egg Laziz',
        description: 'Literally meaning delicious, this dish combines finely chopped boiled eggs cooked with a tangy onion-tomato base and fresh herbs.',
        price: 250,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Onion', 'Tomato', 'Tangy Spices', 'Butter', 'Coriander'],
        preparationTime: 12,
        calories: 410,
        protein: 22,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Chapati',
        imagePrompt: 'Tangy chopped egg curry in a rich tomato base, bubbling hot, garnished with fresh cilantro leaves, modern aesthetic presentation',
        tags: ['Tangy', 'Classic', 'Delicious'],
        slug: 'egg-laziz'
      },
      {
        name: 'Moglai',
        description: 'A classic rich Mughal-inspired egg gravy dish containing heavy cream, spices, almonds, and sliced boiled eggs, delivering a sweet-spicy notes.',
        price: 250,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Mughlai Spice Mix', 'Almonds', 'Cream', 'Saffron'],
        preparationTime: 16,
        calories: 530,
        protein: 23,
        spiceLevel: 1,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Masala Puda',
        imagePrompt: 'Rich mughlai egg curry with almond flakes and saffron threads, white creamy glaze on top, luxurious tabletop photography',
        tags: ['Rich', 'Almond Gravy', 'Classic'],
        slug: 'moglai'
      },
      {
        name: 'Egg Kashmiri Tadka',
        description: 'Eggs simmered in a mildly spicy Kashmiri red chili gravy, finished with a tempering (tadka) of whole spices and Kashmiri hing (asafoetida).',
        price: 300,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Kashmiri Red Chilies', 'Whole Spices', 'Hing', 'Mustard Oil'],
        preparationTime: 15,
        calories: 460,
        protein: 21,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Plain Buns',
        imagePrompt: 'Vibrant red Kashmiri egg curry, hot oil tadka glistening on top, whole spices visible, rustic yet modern plating',
        tags: ['Vibrant Red', 'Kashmiri Tadka', 'Spicy'],
        slug: 'egg-kashmiri-tadka'
      },
      {
        name: 'Egg Pahadi',
        description: 'A rustic green gravy egg dish hailing from the hills, prepared with coriander, mint, garlic, and wild mountain spices.',
        price: 320,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Mountain Herb Paste', 'Coriander', 'Mint', 'Ginger', 'Green Chili'],
        preparationTime: 14,
        calories: 390,
        protein: 22,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Chokha Na Puda',
        imagePrompt: 'Rustic hill-style green egg gravy, steaming hot, served in a black clay pot, organic aesthetic, professional food styling',
        tags: ['Mountain Style', 'Herbal', 'Highly Rated'],
        slug: 'egg-pahadi'
      },
      {
        name: 'Tufani',
        description: 'A storm of flavors! Extra spicy egg preparation with double hot chilies, onions, garlic, and special ground spices.',
        price: 300,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Extra Red Chilies', 'Garlic Paste', 'Secret Hot Spice Mix'],
        preparationTime: 12,
        calories: 440,
        protein: 24,
        spiceLevel: 3,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Garlic Buns',
        imagePrompt: 'Spicy bubbling egg dish, dark rich red gravy, red chili garnishes, steam rising, dramatic lighting, premium menu concept',
        tags: ['Extra Spicy', 'Fiery', 'Stormy'],
        slug: 'tufani'
      },
      {
        name: 'Red & Green Cheese',
        description: 'An elegant egg fusion containing two contrasting gravies (red tomato and green spinach) topped with a thick layer of melted cheddar & mozzarella cheese.',
        price: 250,
        category: 'Chef Egg Special',
        ingredients: ['Eggs', 'Tomato Gravy', 'Spinach Gravy', 'Mozzarella', 'Cheddar'],
        preparationTime: 16,
        calories: 590,
        protein: 28,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Garlic Buns',
        imagePrompt: 'Split red and green gravies separated by melted white cheese layer in a serving dish, premium food photography, dark background',
        tags: ['Cheese Lover', 'Dual Gravy', 'Fusion'],
        slug: 'red-and-green-cheese'
      },

      // 2. Rice (8 items)
      {
        name: 'Egg Dal Fry Tadka',
        description: 'Creamy boiled yellow lentils cooked with scrambled eggs, tempered with cumin, garlic, and red chilies, served with steamed rice compatibility.',
        price: 150,
        category: 'Rice',
        ingredients: ['Toor Dal', 'Eggs', 'Cumin', 'Garlic', 'Red Chili Tadka'],
        preparationTime: 10,
        calories: 340,
        protein: 18,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Jira Rice',
        imagePrompt: 'Steaming yellow dal fry with scrambled egg pieces, red chili oil tadka floating on top, bowl close-up',
        tags: ['Comfort Food', 'Lentils', 'High Protein'],
        slug: 'egg-dal-fry-tadka'
      },
      {
        name: 'Jira Rice',
        description: 'Fragrant basmati rice tempered with ghee, roasted cumin seeds, and garnished with fresh coriander.',
        price: 120,
        category: 'Rice',
        ingredients: ['Basmati Rice', 'Cumin Seeds', 'Ghee', 'Coriander'],
        preparationTime: 8,
        calories: 280,
        protein: 5,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Dal Fry Tadka',
        imagePrompt: 'Fluffy white basmati rice scattered with brown roasted cumin seeds and green coriander, served in a ceramic bowl',
        tags: ['Classic', 'Basmati', 'Staple'],
        slug: 'jira-rice'
      },
      {
        name: 'Bhurji Dry Rice',
        description: 'A dry-spiced egg rice dish loaded with egg bhurji (scrambled eggs), chopped vegetables, and secret rice spices.',
        price: 220,
        category: 'Rice',
        ingredients: ['Eggs', 'Basmati Rice', 'Onion', 'Green Chili', 'Spices'],
        preparationTime: 10,
        calories: 490,
        protein: 20,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Masala Papad',
        imagePrompt: 'Stir fried basmati rice tossed with spiced egg bhurji and finely chopped vegetables, served in a flat plate, dark background',
        tags: ['Spicy Rice', 'Bhurji Mix', 'Quick Meal'],
        slug: 'bhurji-dry-rice'
      },
      {
        name: 'Chhoper Fry Rice',
        description: 'An egg-fried rice variant topped with a crispy egg chop, rich gravy, and stir-fried vegetables.',
        price: 240,
        category: 'Rice',
        ingredients: ['Basmati Rice', 'Egg Chop', 'Stir Fry Veggies', 'Soy Sauce', 'Spices'],
        preparationTime: 12,
        calories: 540,
        protein: 22,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Fry Papad',
        imagePrompt: 'Premium egg fried rice topped with a golden crispy egg cutlet chop and dark spicy glaze, modern food presentation',
        tags: ['Fusion Rice', 'Crispy Chop', 'Unique'],
        slug: 'chhoper-fry-rice'
      },
      {
        name: 'Egg Biryani',
        description: 'Aromatic basmati rice layered with boiled eggs in a spicy yogurt-based masala, cooked on a slow flame (dum).',
        price: 250,
        category: 'Rice',
        ingredients: ['Basmati Rice', 'Eggs', 'Yogurt Masala', 'Mint', 'Biryani Spices'],
        preparationTime: 18,
        calories: 610,
        protein: 24,
        spiceLevel: 2,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Boil Salad',
        imagePrompt: 'Aromatic layered egg biryani with saffron rice, caramelized onions, fresh mint, and whole boiled eggs, luxury food photography',
        tags: ['Royal Biryani', 'Popular', 'Fragrant'],
        slug: 'egg-biryani'
      },
      {
        name: 'Egg Hydrabadi Dum Biryani',
        description: 'Classic Hyderabad-style egg biryani prepared with long-grain basmati, deep-fried onions (birista), mint, cilantro, and heavily spiced boiled eggs cooked under dum pressure.',
        price: 300,
        category: 'Rice',
        ingredients: ['Premium Basmati', 'Eggs', 'Hydrabadi Masala', 'Mint', 'Birista', 'Saffron'],
        preparationTime: 22,
        calories: 650,
        protein: 26,
        spiceLevel: 3,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: true,
        bestPairing: 'Green Salad',
        imagePrompt: 'Traditional Hydrabadi Dum Biryani with yellow and white rice grains, garnished with fried onions, coriander, boiled egg, dark table backdrop',
        tags: ['Hyderabadi', 'Dum Cooking', 'Best Seller'],
        slug: 'egg-hydrabadi-dum-biryani'
      },
      {
        name: 'Kashmiri Pulav',
        description: 'A sweet and savory festive rice dish loaded with dry fruits, fresh fruits, saffron, ghee, and mild spices.',
        price: 250,
        category: 'Rice',
        ingredients: ['Basmati Rice', 'Saffron', 'Almonds', 'Cashews', 'Raisins', 'Pomegranate'],
        preparationTime: 15,
        calories: 550,
        protein: 8,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Dal Fry Tadka',
        imagePrompt: 'Saffron kashmiri pulav rice loaded with glowing dry fruits, cashews, almonds, and fresh red pomegranate seeds, upscale presentation',
        tags: ['Sweet Savory', 'Dry Fruits', 'Festive'],
        slug: 'kashmiri-pulav'
      },
      {
        name: 'Egg Dal Khichdi',
        description: 'The ultimate comforting, mushy rice and lentil dish cooked with scrambled eggs, ghee, and mild warming spices.',
        price: 220,
        category: 'Rice',
        ingredients: ['Rice', 'Moong Dal', 'Eggs', 'Ghee', 'Turmeric', 'Cumin'],
        preparationTime: 12,
        calories: 420,
        protein: 19,
        spiceLevel: 1,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Masala Papad',
        imagePrompt: 'Comforting egg dal khichdi served hot in a ceramic dish, dollop of ghee melting on top, healthy comforting dinner vibe',
        tags: ['Healthy', 'Comforting', 'Khichdi'],
        slug: 'egg-dal-khichdi'
      },

      // 3. Add-ons (11 items)
      {
        name: 'Fry Papad',
        description: 'Crispy deep-fried lentil papadum, perfect for crunchy bites between spicy dishes.',
        price: 50,
        category: 'Add-ons',
        ingredients: ['Lentil Flour', 'Oil'],
        preparationTime: 3,
        calories: 90,
        protein: 3,
        spiceLevel: 1,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Any Special Gravy',
        imagePrompt: 'Golden crispy deep fried papadums served in a basket, crunch texture, high detail',
        tags: ['Crunchy', 'Quick Bite'],
        slug: 'fry-papad'
      },
      {
        name: 'Rosted Papad',
        description: 'Dry roasted lentil papadum cooked on open flame for a healthier, fat-free crunch.',
        price: 30,
        category: 'Add-ons',
        ingredients: ['Lentil Flour'],
        preparationTime: 3,
        calories: 40,
        protein: 3,
        spiceLevel: 1,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Any Special Gravy',
        imagePrompt: 'Char-roasted papadum with grilled spots, fresh flame cooked texture',
        tags: ['Healthy', 'Low Calorie'],
        slug: 'rosted-papad'
      },
      {
        name: 'Masala Papad',
        description: 'Crispy roasted papadum topped with finely chopped onions, tomatoes, green chilies, coriander, and chat masala.',
        price: 70,
        category: 'Add-ons',
        ingredients: ['Lentil Flour', 'Onion', 'Tomato', 'Coriander', 'Chat Masala'],
        preparationTime: 5,
        calories: 120,
        protein: 4,
        spiceLevel: 2,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Biryani',
        imagePrompt: 'Masala papadum topped with colorful minced tomatoes, onions, cilantro, and spice powder, isolated on black background',
        tags: ['Tangy', 'Crunchy', 'Popular Starter'],
        slug: 'masala-papad'
      },
      {
        name: 'Cheese Masala Papad',
        description: 'Classic masala papadum taken to the next level with a generous topping of grated processed cheese.',
        price: 100,
        category: 'Add-ons',
        ingredients: ['Lentil Flour', 'Onion', 'Tomato', 'Coriander', 'Grated Cheese'],
        preparationTime: 5,
        calories: 210,
        protein: 8,
        spiceLevel: 2,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Bahubali',
        imagePrompt: 'Masala papad topped with a layer of grated yellow cheese, onions, and tomato, gourmet food styling',
        tags: ['Cheese Loaded', 'Indulgent'],
        slug: 'cheese-masala-papad'
      },
      {
        name: 'Plain Buns',
        description: 'Soft, fluffy buns toasted on a griddle with a light brush of butter. Great for soaking up rich gravies.',
        price: 20,
        category: 'Add-ons',
        ingredients: ['Wheat Flour Buns', 'Butter'],
        preparationTime: 4,
        calories: 180,
        protein: 5,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Garib Rath',
        imagePrompt: 'Soft butter-toasted Indian pav buns, golden surface, steam rising, close up',
        tags: ['Buns', 'Bread'],
        slug: 'plain-buns'
      },
      {
        name: 'Garlic Buns',
        description: 'Buns infused with fresh garlic butter and toasted to perfection for a fragrant savory kick.',
        price: 30,
        category: 'Add-ons',
        ingredients: ['Wheat Flour Buns', 'Garlic', 'Butter', 'Herbs'],
        preparationTime: 5,
        calories: 210,
        protein: 6,
        spiceLevel: 1,
        vegNonVeg: 'Veg',
        isChefRecommended: true,
        bestPairing: 'Egg Bigg Boss',
        imagePrompt: 'Golden garlic butter buns with toasted surfaces, garlic bits and parsley leaves visible, premium bakery shot',
        tags: ['Garlic Bread', 'Fragrant'],
        slug: 'garlic-buns'
      },
      {
        name: 'Chokha Na Puda',
        description: 'A traditional Gujarati pancake made with rice flour batter and mild spices, cooked until golden brown.',
        price: 20,
        category: 'Add-ons',
        ingredients: ['Rice Flour', 'Water', 'Salt', 'Spices'],
        preparationTime: 6,
        calories: 110,
        protein: 3,
        spiceLevel: 1,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Pahadi',
        imagePrompt: 'Traditional thin Gujarati rice flour pancake (puda) folded neatly on a slate plate',
        tags: ['Traditional', 'Gluten Free', 'Gujarati'],
        slug: 'chokha-na-puda'
      },
      {
        name: 'Masala Puda',
        description: 'Flavorful pancake prepared with spiced rice-lentil flour batter containing chopped onions, chilies, and herbs.',
        price: 30,
        category: 'Add-ons',
        ingredients: ['Rice Flour', 'Chickpea Flour', 'Spices', 'Onion', 'Coriander'],
        preparationTime: 6,
        calories: 140,
        protein: 5,
        spiceLevel: 2,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Tiranga',
        imagePrompt: 'Spiced Indian pancake cooked on tawa, golden brown edges, loaded with green herbs and red spices',
        tags: ['Spicy Pancake', 'Traditional'],
        slug: 'masala-puda'
      },
      {
        name: 'Chapati',
        description: 'Freshly prepared, thin, soft whole wheat flatbread baked on a traditional griddle.',
        price: 15,
        category: 'Add-ons',
        ingredients: ['Whole Wheat Flour', 'Water', 'Ghee'],
        preparationTime: 4,
        calories: 80,
        protein: 3,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Makhamali',
        imagePrompt: 'Soft puffed whole wheat chapati flatbread, fresh off the fire, premium Indian bread',
        tags: ['Flatbread', 'Healthy', 'Daily Staple'],
        slug: 'chapati'
      },
      {
        name: 'Boil Salad',
        description: 'A healthy mixture of boiled egg whites, green peas, carrots, and sweet corn tossed with lemon juice and salt.',
        price: 50,
        category: 'Add-ons',
        ingredients: ['Boiled Egg Whites', 'Carrots', 'Green Peas', 'Lemon', 'Black Pepper'],
        preparationTime: 5,
        calories: 110,
        protein: 12,
        spiceLevel: 1,
        vegNonVeg: 'Eggitarian',
        isChefRecommended: false,
        bestPairing: 'Egg Biryani',
        imagePrompt: 'Healthy boiled egg white salad mixed with green peas, sweet corn, carrots, black pepper dusting',
        tags: ['Diet Friendly', 'High Protein', 'Salad'],
        slug: 'boil-salad'
      },
      {
        name: 'Green Salad',
        description: 'Crispy refreshing slices of cucumber, onion, carrot, tomato, and lemon wedges.',
        price: 70,
        category: 'Add-ons',
        ingredients: ['Cucumber', 'Carrot', 'Onion', 'Tomato', 'Lemon'],
        preparationTime: 4,
        calories: 35,
        protein: 1,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Hydrabadi Dum Biryani',
        imagePrompt: 'Freshly sliced cucumber, red carrots, red onions, tomatoes, and lime wedges arranged neatly on a platter',
        tags: ['Fresh', 'Vitamins', 'Crunchy'],
        slug: 'green-salad'
      },

      // 4. Cold Drinks (7 items)
      {
        name: 'Coke',
        description: 'Chilled classic Coca-Cola carbonated soft drink to refresh your palate.',
        price: 40,
        category: 'Cold Drinks',
        ingredients: ['Carbonated Water', 'Coke Syrup'],
        preparationTime: 1,
        calories: 140,
        protein: 0,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Egg Bahubali',
        imagePrompt: 'Condensation covered Coca Cola bottle next to a glass filled with ice cubes, luxury soda advertisement shot',
        tags: ['Carbonated', 'Chilled', 'Refreshing'],
        slug: 'coke'
      },
      {
        name: 'Thums Up',
        description: 'Chilled Thums Up, India’s favorite strong cola with a thunderous spicy-cola punch.',
        price: 40,
        category: 'Cold Drinks',
        ingredients: ['Carbonated Water', 'Thums Up Syrup'],
        preparationTime: 1,
        calories: 150,
        protein: 0,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Garib Rath',
        imagePrompt: 'Glass of cold fizzy Thums Up soda, fizzing bubbles, ice blocks, dark background',
        tags: ['Strong Cola', 'Chilled', 'Indian Favorite'],
        slug: 'thums-up'
      },
      {
        name: 'Fanta',
        description: 'Chilled sweet carbonated soft drink with a bright orange flavor.',
        price: 40,
        category: 'Cold Drinks',
        ingredients: ['Carbonated Water', 'Orange Syrup'],
        preparationTime: 1,
        calories: 160,
        protein: 0,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Bhurji Dry Rice',
        imagePrompt: 'Bright orange Fanta beverage in a glass tumbler with ice, dynamic splash, yellow backdrop',
        tags: ['Orange', 'Fruity', 'Carbonated'],
        slug: 'fanta'
      },
      {
        name: 'Sprite',
        description: 'Chilled crisp, clean lemon-lime carbonated soft drink, caffeine-free.',
        price: 40,
        category: 'Cold Drinks',
        ingredients: ['Carbonated Water', 'Lemon Lime Flavoring'],
        preparationTime: 1,
        calories: 130,
        protein: 0,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Tufani',
        imagePrompt: 'Clear sprite soda with green lime wedges and bubbling fizz, high refresh feel',
        tags: ['Lemon Lime', 'Clean', 'Palate Cleanser'],
        slug: 'sprite'
      },
      {
        name: 'Maaza',
        description: 'Rich, thick, and delicious mango drink crafted from premium real mango pulp.',
        price: 40,
        category: 'Cold Drinks',
        ingredients: ['Mango Pulp', 'Water', 'Sugar'],
        preparationTime: 1,
        calories: 120,
        protein: 0,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Chhoper Fry Rice',
        imagePrompt: 'Thick yellow mango beverage poured into a modern glass cup, fresh mango fruit adjacent, high-end commercial style',
        tags: ['Mango Drink', 'Sweet', 'Thick Juice'],
        slug: 'maaza'
      },
      {
        name: 'Diet Coke',
        description: 'Sugar-free and calorie-free carbonated soft drink for a lighter refreshing option.',
        price: 50,
        category: 'Cold Drinks',
        ingredients: ['Carbonated Water', 'Sweeteners'],
        preparationTime: 1,
        calories: 0,
        protein: 0,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Boil Salad',
        imagePrompt: 'Diet Coke silver can placed in a bowl of ice, condensation drops, high fashion food layout',
        tags: ['Sugar Free', 'Zero Calories', 'Chilled'],
        slug: 'diet-coke'
      },
      {
        name: 'Water Bottle',
        description: 'Packaged mineral drinking water, chilled and purified.',
        price: 20,
        category: 'Cold Drinks',
        ingredients: ['Purified Mineral Water'],
        preparationTime: 1,
        calories: 0,
        protein: 0,
        spiceLevel: 0,
        vegNonVeg: 'Veg',
        isChefRecommended: false,
        bestPairing: 'Any Spicy Gravy',
        imagePrompt: 'Clean water bottle with water droplets, blue premium background, fresh pure visual',
        tags: ['Hydration', 'Mineral Water', 'Pure'],
        slug: 'water-bottle'
      }
    ];

    // Map base properties to seeded models
    const seededProducts = [];
    for (const prod of productsData) {
      // Set reasonable ratings and stock
      prod.rating = parseFloat((Math.random() * (5.0 - 4.6) + 4.6).toFixed(1)); // 4.6 to 4.9 ratings
      prod.numReviews = Math.floor(Math.random() * 40) + 15; // 15 to 55 reviews
      prod.inStock = true;
      prod.stock = 50;

      // Set high-quality Unsplash image URLs based on category
      if (prod.category === 'Chef Egg Special') {
        const specialImgs = [
          'https://images.unsplash.com/photo-1582576163090-6c9ab4c75908?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1494597564530-871f2b93ac55?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1598214886806-c8761a3709c2?auto=format&fit=crop&q=80&w=600'
        ];
        prod.imageUrl = specialImgs[Math.floor(Math.random() * specialImgs.length)];
      } else if (prod.category === 'Rice') {
        const riceImgs = [
          'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600'
        ];
        prod.imageUrl = riceImgs[Math.floor(Math.random() * riceImgs.length)];
      } else if (prod.category === 'Add-ons') {
        const addonImgs = [
          'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600'
        ];
        prod.imageUrl = addonImgs[Math.floor(Math.random() * addonImgs.length)];
      } else {
        const drinkImgs = [
          'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1560023907-5f6769f82519?auto=format&fit=crop&q=80&w=600'
        ];
        prod.imageUrl = drinkImgs[Math.floor(Math.random() * drinkImgs.length)];
      }

      const p = await Product.create(prod);
      seededProducts.push(p);
    }

    console.log(`Seeded ${seededProducts.length} Products.`);

    // Seed Coupons
    await Coupon.create([
      {
        code: 'WELCOME10',
        discountType: 'Percentage',
        discountValue: 10,
        minOrder: 150,
        expiryDate: new Date('2028-12-31'),
        isActive: true
      },
      {
        code: 'EGG20',
        discountType: 'Percentage',
        discountValue: 20,
        minOrder: 500,
        expiryDate: new Date('2028-12-31'),
        isActive: true
      },
      {
        code: 'EGG50',
        discountType: 'Fixed',
        discountValue: 50,
        minOrder: 300,
        expiryDate: new Date('2028-12-31'),
        isActive: true
      }
    ]);

    console.log('Coupons seeded.');

    // Seed Reviews (20 realistic reviews)
    const reviewerNames = [
      'Amit Shah', 'Priya Patel', 'Rohan Desai', 'Sneha Sharma', 'Vijay Naik',
      'Rajesh Kumar', 'Deepa Mehta', 'Jayesh Joshi', 'Nisha Trivedi', 'Sanjay Gadhvi',
      'Anjali Solanki', 'Manish Dave', 'Kirti Vaghela', 'Harsh Vyas', 'Nehal Rathod',
      'Vikram Jadeja', 'Pooja Panchal', 'Dharmesh Parmar', 'Bhavna Mistry', 'Alkesh Modi'
    ];

    const comments = [
      'The Garib Rath was absolutely mind-blowing. The buttery gravy was rich and perfect.',
      'Absolutely loved the Egg Bahubali. A heavy dish, easily satisfies two people!',
      'Tried the Tiranga. Visually gorgeous and each layer has a distinct flavor.',
      'Great spice level in the Tufani. Highly recommended if you love extra spicy food!',
      'Best egg restaurant in Bilimora! Service is fast and everything is hygienic.',
      'Premium presentation and the garlic buns are incredibly soft.',
      'Egg Maharaja was delicious. The stuffing inside the boiled eggs was flavorful.',
      'Love the Egg Pahadi gravy. Green herbs make it feel light yet aromatic.',
      'Hydrabadi dum biryani had long rice grains and perfect dum spices. 5 stars.',
      'Chhoper Fry Rice is a unique dish. Totally loved the crispy egg chop topping.',
      'Mild and sweetish gravy in Egg Makhamali. Great for kids or mild spice lovers.',
      'Cheese masala papad was loaded with cheese. Awesome side dish.',
      'Quality food at reasonable prices. The place is clean and staff is very polite.',
      'Clean hygiene process and premium packaging. Must try their specials.',
      'Tufani is super hot! Fanta paired perfectly to ease the spice.',
      'Softest buns ever. Tasted excellent with the Red & Green Cheese.',
      'A regular customer here. The taste is consistent and prices are fair.',
      'Super fast delivery and UPI payment was seamless on their counter.',
      'Great place to visit with family. Neat seating and wheelchair accessible.',
      'Absolutely premium. Chef Egg is a brand in Bilimora.'
    ];

    const visitedDates = [
      '2026-06-15', '2026-06-18', '2026-06-20', '2026-06-21', '2026-06-22',
      '2026-06-23', '2026-06-24', '2026-06-24', '2026-06-25', '2026-06-25',
      '2026-06-25', '2026-06-26', '2026-06-26', '2026-06-26', '2026-06-26',
      '2026-06-26', '2026-06-26', '2026-06-26', '2026-06-26', '2026-06-26'
    ];

    for (let i = 0; i < reviewerNames.length; i++) {
      const randomProduct = seededProducts[Math.floor(Math.random() * seededProducts.length)];
      const rating = Math.floor(Math.random() * 2) + 4; // 4 or 5 rating

      await Review.create({
        user: users[1]._id, // Linked to Customer Patel
        name: reviewerNames[i],
        product: randomProduct._id,
        rating,
        foodRating: rating,
        serviceRating: Math.floor(Math.random() * 2) + 4,
        atmosphereRating: Math.floor(Math.random() * 2) + 4,
        comment: comments[i],
        isVerified: true,
        visitedDate: visitedDates[i],
        recommendedDish: randomProduct.name
      });
    }

    console.log('Reviews seeded successfully.');
    console.log('--- SEEDING COMPLETE ---');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(seedData);
