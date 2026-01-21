const { faker } = require('@faker-js/faker');
const db = require('./db'); 


const productTypes = [
  "Eau de Parfum", 
  "Eau de Toilette", 
  "Parfum" 
];

const brands = [
  "Chanel", 
  "Dior", 
  "Gucci", 
  "Tom Ford", 
  "Versace", 
  "YSL", 
  "Giorgio Armani"
];

const descriptors = [
  "Mystery", 
  "Secret", 
  "Anxiety", 
  "Passion", 
  "Midnight", 
  "Bloom", 
  "Intense", 
  "Noir", 
  "Elegance"
];

async function generateProducts(count = 10) {
  const products = [];
  
  for (let i = 0; i < count; i++) {
    const randomType = faker.helpers.arrayElement(productTypes);
    const randomBrand = faker.helpers.arrayElement(brands);
    const randomDescriptor = faker.helpers.arrayElement(descriptors);

    
    const productName = `${randomBrand} ${randomDescriptor} ${randomType}`;
    const description= `Experience the allure of ${productName}, a captivating fragrance that embodies sophistication and elegance. Perfect for any occasion, this scent combines exquisite notes to leave a lasting impression.`;

    products.push({
      name: productName,
      price: parseFloat(faker.commerce.price({ min: 200, max: 1000 })), 
      description: description,
      imageUrl: faker.image.url({ category: 'perfume' }), 
      category: {
        id: faker.string.uuid(),
        name: randomType, 
        features: Array(3).fill().map(() => faker.commerce.productAdjective())
      },
      stock: {
        quantity: faker.number.int({ min: 0, max: 100 }),
        warehouse: faker.location.city()
      },
      createdAt: new Date().toISOString()
    });
  }
  return products;
}


async function seedDatabase() {
  console.log('Începem generarea datelor...');

  try {
    const products = await generateProducts(10);
    const batch = db.batch(); 

    products.forEach((product) => {
      const docRef = db.collection('products').doc(); 
      batch.set(docRef, product);
    });

    await batch.commit();
    console.log('Datele au fost inserate cu succes în Firestore!');
    process.exit(0); 

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedDatabase();