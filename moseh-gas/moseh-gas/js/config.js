// Edit prices, brands, photos and delivery areas here only.
const IMG = "https://mosehgas.s3.us-east-1.amazonaws.com/mose%20gas/";
const CFG = {
  whatsapp: "254713047798", paybill: "247247", account: "130477",
  sizes: {
    "6kg": { name: "6kg refill", price: 1080 },
    "13kg": { name: "13kg refill", price: 2450 },
    "50kg": { name: "50kg commercial", price: 9500 },
    "acc": { name: "Regulators and hoses (from)", price: 650 }
  },
  // extra = added to refill price; photos = 6kg, 13kg, 50kg, accessories
  brands: {
    "K-Gas": { extra: 0, photos: ["Kgas/6kg%20Refill.jpg", "Kgas/13kg%20Refill.jpg", "50kg%20Commercial.jpg"] },
    "ProGas": { extra: 0, photos: ["pro/6kg%20Refill.jpg", "pro/13kg%20Refill.jpg", "pro/50kg%20Commercial.jpg", "pro/Accessories.jpg"] },
    "TotalEnergies": { extra: 70, photos: ["TotalEnergies/6kg%20Refill.jpg", "TotalEnergies/13kg%20Refill.jpg", "TotalEnergies/50kg%20Commercial%20TotalEnergies.webp"] },
    "AfriGas": { extra: 0, photos: ["Afrigas/6kg%20Refill.jpg", "Afrigas/13kg%20Refill.png", "Afrigas/50kg%20Commercial.webp"] },
    "Rubis": { extra: 50, photos: ["Rubis/6kg%20Commercial.jpg", "Rubis/13kg%20Commercial.jpg", "Rubis/50kg%20Commercial.png"] },
    "Hashi": { extra: 0, photos: ["Hashi/6kg%20Refill.jpg", "Hashi/13kg%20Refill.jpg", "Hashi/50kg%20Commercial.jpg"] },
    "Universal Exchange": { extra: 0, photos: [] }
  },
  zones: { "Nyeri Town": "10–15 mins", "Kamakwa": "10–15 mins", "King'ong'o": "12–18 mins", "Skuta": "15–20 mins", "Ruring'u": "15–20 mins", "Karatina": "Scheduled", "Othaya": "Scheduled", "Mweiga": "Scheduled" }
};
