require('dotenv').config(); 
const { faker } = require('@faker-js/faker');
const db = require('./db'); 
const axios = require('axios');

const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;
const PRODUCTS_TO_GENERATE = 25;

const productTypes = ["Eau de Parfum", "Eau de Toilette", "Parfum", "Cologne", "Elixir"];
const brands = [
  "Chanel", "Dior", "Gucci", "Tom Ford", "Versace", 
  "YSL", "Giorgio Armani", "Hermès", "Creed", "Jo Malone"
];
const descriptors = [
  "Mystery", "Secret", "Anxiety", "Passion", "Midnight", 
  "Bloom", "Intense", "Noir", "Elegance", "Oud", "Royale", "Absolu"
];
const scentNotes = [
  "Floral", "Lemnos", "Citrice", "Vanilie", "Mosc", 
  "Oriental", "Fructat", "Picant", "Fresh", "Amber", "Tutun", "Piele"
];

const fallbackImages = [
  "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop",
];


async function fetchUnsplashImages(count) {
    if (!UNSPLASH_ACCESS_KEY || UNSPLASH_ACCESS_KEY.includes('PUNE_AICI')) {
        console.log('⚠️  Nu am găsit UNSPLASH_ACCESS_KEY validă în .env. Folosim imagini fallback.');
        return fallbackImages;
    }

    try {
        console.log('🌍 Contactăm Unsplash API pentru imagini fresh...');
        const response = await axios.get('https://api.unsplash.com/photos/random', {
            params: {
                query: 'perfume bottle luxury',
                count: count, 
                orientation: 'portrait'
            },
            headers: {
                Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
            }
        });

        const urls = response.data.map(img => img.urls.regular);
        console.log(`✅ Am primit ${urls.length} imagini de la Unsplash.`);
        return urls;

    } catch (error) {
        console.error('❌ Eroare Unsplash (Limită atinsă sau eroare rețea). Trecem pe fallback.');
        return fallbackImages;
    }
}

async function clearDatabase() {
    console.log('🧹 Curățăm baza de date de produsele vechi...');
    const snapshot = await db.collection('products').get();
    
    if (snapshot.size === 0) {
        console.log('   -> Colecția este deja goală.');
        return;
    }

    const batch = db.batch();
    snapshot.docs.forEach((doc) => {
        batch.delete(doc.ref);
    });

    await batch.commit();
    console.log(`   -> S-au șters ${snapshot.size} produse.`);
}

async function generateProducts(count, images) {
  const products = [];
  
  for (let i = 0; i < count; i++) {
    const randomType = faker.helpers.arrayElement(productTypes);
    const randomBrand = faker.helpers.arrayElement(brands);
    const randomDescriptor = faker.helpers.arrayElement(descriptors);
    
    const randomImage = images[i % images.length];

    const randomFeatures = faker.helpers.arrayElements(scentNotes, faker.number.int({ min: 2, max: 4 }));
    
    const productName = `${randomBrand} ${randomDescriptor}`;
    const description = `Experimentează rafinamentul absolut cu ${productName}. O simfonie olfactivă ce combină note vibrante de ${randomFeatures.join(', ').toLowerCase()}, creată pentru a lăsa o amprentă memorabilă.`;

    products.push({
      name: productName,
      brand: randomBrand,
      price: parseFloat(faker.commerce.price({ min: 250, max: 1500, dec: 2 })), 
      description: description,
      imageUrl: randomImage,
      
      category: {
        id: faker.string.uuid(),
        name: randomType, 
        features: randomFeatures 
      },
      
      stock: {
        quantity: faker.number.int({ min: 0, max: 80 }),
        warehouse: faker.location.city()
      },
      
      createdAt: new Date().toISOString()
    });
  }
  return products;
}

async function seedDatabase() {
  console.log('🚀 Începem popularea bazei de date (Seeding)...');

  try {
    const images = await fetchUnsplashImages(PRODUCTS_TO_GENERATE);

    // await clearDatabase();

    console.log('🏭 Generăm datele produselor...');
    const products = await generateProducts(PRODUCTS_TO_GENERATE, images);

    const batch = db.batch(); 
    products.forEach((product) => {
      const docRef = db.collection('products').doc(); 
      batch.set(docRef, product);
    });

    await batch.commit();
    
    console.log('✨ SUCCES! Baza de date a fost actualizată.');
    console.log(`   -> ${products.length} produse noi disponibile în magazin.`);
    process.exit(0); 

  } catch (error) {
    console.error('❌ EROARE CRITICĂ:', error);
    process.exit(1);
  }
}

seedDatabase();