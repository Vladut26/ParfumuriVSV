const admin = require('firebase-admin');
const serviceAccount = require('./DBAccountKey.json'); 

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

console.log('Baza de date Firestore a fost inițializată!');

module.exports = db;