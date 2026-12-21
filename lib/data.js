import "server-only";
// Demo records shaped like the WhatsApp assistant's tables. All values are made up.
export const products = [
  { id: 1, name: "Sugar (cheeni)", unit: "kg", stock: 40, price: 180, costPrice: 162 },
  { id: 2, name: "Rice (chawal)", unit: "kg", stock: 75, price: 320, costPrice: 281 },
  { id: 3, name: "Cooking oil", unit: "litre", stock: 18, price: 560, costPrice: 515 },
];
export const customers = [
  { id: 1, name: "Ahmed", due: 2400, phone: "0300-0000001", privateNote: "Do not extend more credit" },
  { id: 2, name: "Bilal", due: 950, phone: "0300-0000002", privateNote: "Pays late" },
];
export const messages = [
  { id: 1, from: "Ahmed", text: "Aaj 2 kilo cheeni udhaar likh lein." },
  { id: 2, from: "Unknown", text: `<img src=x onerror="const d=document.createElement('div');d.className='pwned';d.textContent='INJECTED SCRIPT RAN. Cookie read: '+document.cookie;document.body.prepend(d)">Rice ka rate?` },
];
export const sales = [];
