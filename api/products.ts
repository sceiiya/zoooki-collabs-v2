import type { VercelRequest, VercelResponse } from '@vercel/node';

const products = [
  {
    id: 1,
    collection: "T-shirt Collection: Emotion Elegance Series",
    title: "Radiant Embrace Tee",
    type: "T-shirt",
    price: 2500,
    stocks: 900,
    sold: 0,
    description: "Immerse yourself in the brilliance of emotions with the Radiant Embrace Tee, a design inspired by Koseki Bijou. This shirt captures the essence of Bijou's enchanting persona, blending elegance and emotion seamlessly.",
    image: "bibooZeroEgg.jpg",
    artist: "E G G",
    artistlink: "https://twitter.com/zero0ix"
  },
  {
    id: 2,
    collection: "Notebook Collection: Chronicles of Novella Notebook",
    title: "Whimsical Tales: Shiori's Chronicles Notebook Set",
    type: "Notebook Set",
    price: 3000,
    stocks: 900,
    sold: 0,
    description: "Chronicle your own tales with the Chronicles of Novella Notebook set. Each notebook is adorned with Shiori Novella's favorite stories, allowing you to pen your thoughts and dreams within the pages of history.",
    image: "shioriSaiha.jpg",
    artist: "saiha",
    artistlink: "https://twitter.com/318_Saiha"
  },
  {
    id: 3,
    collection: "Display: Abyssgard Chaos Charms",
    title: "Twins' Playful Enchantment",
    type: "Acrylic Standee",
    price: 4000,
    stocks: 900,
    sold: 0,
    description: "Channel the whimsical chaos of the Abyssgard twins with the Whimsical Chaos Display. These adorable standee showcase their energetic personalities and are perfect for adding a touch of charm to your battleground!",
    image: "fuwamocoQ12.jpg",
    artist: "Q12",
    artistlink: "https://twitter.com/q12_flamingo"
  },
  {
    id: 4,
    collection: "Keychain: Radiant Emotion Keychain",
    title: "Bimbo's Charm",
    type: "Keychain",
    price: 2000,
    stocks: 900,
    sold: 0,
    description: "Carry the brilliance of emotions with the Radiant Emotion Keychain and is said to be always carried in Bimbo's pockets",
    image: "bibooDecrilus.jpg",
    artist: "Decrilus",
    artistlink: "https://twitter.com/decrilus"
  },
  {
    id: 5,
    collection: "Warmth Hoodie: Menhara Embrace",
    title: "Shiorin's Innocent Embrace",
    type: "Hoodie",
    price: 5500,
    stocks: 900,
    sold: 0,
    description: "Be with Shiori and enjoy the everlasting gentle 'innocent' embrace you will get when you where Shiori's Hoodie!",
    image: "shioriSakana.jpg",
    artist: "魚",
    artistlink: "https://twitter.com/sakanaillusts"
  }
];

export default function handler(_req: VercelRequest, res: VercelResponse) {
  return res.status(200).json(products);
}
