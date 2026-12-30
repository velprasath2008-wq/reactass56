export const API_URL = 'http://localhost:5000'

export const sampleProducts = [
  ['Apple', 'Fruits', 180, '1 kg', 32, 'Crisp and naturally sweet apples, selected fresh for your family.', 'photo-1560806887-1e4cd0b6cbd6'],
  ['Banana', 'Fruits', 60, '1 dozen', 45, 'Ripe and energy-rich bananas, perfect for a quick snack.', 'photo-1571771894821-ce9b6c11b08e'],
  ['Orange', 'Fruits', 120, '1 kg', 28, 'Juicy oranges packed with a bright citrus flavour.', 'photo-1547514701-42782101795e'],
  ['Tomato', 'Vegetables', 40, '1 kg', 38, 'Fresh red tomatoes for everyday cooking and salads.', 'photo-1546094096-0df4bcaaa337'],
  ['Carrot', 'Vegetables', 55, '500 g', 30, 'Crunchy carrots with a naturally sweet taste.', 'photo-1445282768818-728615cc910a'],
  ['Potato', 'Vegetables', 35, '1 kg', 50, 'Versatile farm-fresh potatoes for all your favourite dishes.', 'photo-1518977676601-b53f82aba655'],
  ['Milk', 'Dairy Products', 32, '500 ml', 25, 'Smooth and wholesome toned milk for everyday goodness.', 'photo-1563636619-e9143da7973b'],
  ['Curd', 'Dairy Products', 45, '400 g', 22, 'Creamy set curd made for meals, snacks and recipes.', 'photo-1488477181946-6428a0291777'],
  ['Butter', 'Dairy Products', 58, '100 g', 18, 'Rich and creamy butter for toast and home cooking.', 'photo-1589985270826-4b7bb135bc9d'],
  ['Basmati Rice', 'Rice and Grains', 145, '1 kg', 36, 'Long-grain aromatic basmati rice for fragrant meals.', 'photo-1586201375761-83865001e31c'],
  ['Wheat Flour', 'Rice and Grains', 55, '1 kg', 40, 'Finely milled whole wheat flour for soft rotis.', 'photo-1627485937980-221c88ac04f9'],
  ['Toor Dal', 'Rice and Grains', 135, '1 kg', 24, 'Protein-rich toor dal for comforting everyday meals.', 'photo-1515543904379-3d757afe72e4'],
  ['Potato Chips', 'Snacks', 30, '1 packet', 60, 'Lightly salted, crisp potato chips for snack time.', 'photo-1566478989037-eec170784d0b'],
  ['Chocolate Cookies', 'Snacks', 45, '200 g', 34, 'Crunchy chocolate cookies baked for a sweet break.', 'photo-1499636136210-6f4ee915583e'],
  ['Roasted Peanuts', 'Snacks', 40, '200 g', 27, 'Roasted peanuts with a satisfying crunch.', 'photo-1567892737950-30c4db37cd89'],
  ['Orange Juice', 'Beverages', 85, '1 litre', 20, 'Refreshing orange drink with a sunny citrus taste.', 'photo-1600271886742-f049cd451bba'],
  ['Tea Powder', 'Beverages', 120, '250 g', 31, 'A full-bodied tea blend for a warming cup.', 'photo-1597318181409-cf64d0b5d8a2'],
  ['Coffee Powder', 'Beverages', 165, '200 g', 19, 'Aromatic coffee powder for a smooth, rich brew.', 'photo-1559525839-b184a4d698c7'],
  ['Dishwash Liquid', 'Household Essentials', 99, '500 ml', 21, 'Effective dishwash liquid for clean, sparkling utensils.', 'photo-1583947215259-38e31be8751f'],
  ['Detergent Powder', 'Household Essentials', 110, '1 kg', 17, 'Everyday laundry powder for a fresh, clean wash.', 'photo-1626806787461-102c1bfaaea1'],
  ['Bath Soap', 'Household Essentials', 42, '1 packet', 44, 'Gentle everyday bathing soap with a fresh fragrance.', 'photo-1600857544200-b2f666a9a2ec'],
].map(([name, category, price, unit, stock, description, imageId], index) => ({
  id: index + 1,
  name,
  category,
  price,
  unit,
  stock,
  description,
  image: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=720&q=80`,
}))

export const categories = ['Fruits', 'Vegetables', 'Dairy Products', 'Rice and Grains', 'Snacks', 'Beverages', 'Household Essentials']

export const money = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`
