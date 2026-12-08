// Fictional sample listings for demonstration only. Not real properties.
import { photo } from './images.js';

const AMENITIES = {
  gated: ['24x7 Security', 'Covered Parking', 'Power Backup', 'Clubhouse', 'Swimming Pool', 'Gymnasium', "Children's Play Area", 'Lift'],
  villa: ['Private Garden', 'Covered Parking', '24x7 Security', 'Solar Water Heater', 'Rainwater Harvesting', 'Modular Kitchen', 'Terrace'],
  rental: ['Covered Parking', 'Lift', 'Power Backup', '24x7 Security', 'Modular Kitchen', 'Wardrobes', 'Water Supply'],
  office: ['High-speed Lifts', 'Power Backup', 'Visitor Parking', 'Central Air Conditioning', 'Fire Safety System', 'Cafeteria', 'CCTV Surveillance'],
  trade: ['Road Frontage', 'Loading Area', 'Power Backup', 'Fire Safety System', 'CCTV Surveillance', 'Ample Parking'],
};

const SETS = {
  home: ['living1', 'kitchen1', 'bedroom1', 'bath'],
  flat: ['living2', 'kitchen2', 'bedroom2', 'bath'],
  luxe: ['living4', 'living5', 'interior', 'bedroom2'],
  office: ['office2', 'office3', 'glass'],
  shop: ['glass', 'office1', 'office3'],
  warehouse: ['warehouse2', 'office1', 'glass'],
};

const rows = [
  // id, title, city, area, category, deal, type, price, bhk, baths, sqft, cover, set, amenities, furnishing, status, added, featured, highlight
  [1, 'Prestige Lakeview Residency', 'Bangalore', 'Whitefield', 'Buy', 'Sale', 'Apartment', 14500000, 3, 3, 1685, 'tower', 'flat', 'gated', 'Semi-Furnished', 'Ready to move', '2026-11-28', true, 'a short drive from the ITPL tech corridor'],
  [2, 'Indiranagar Garden Studio', 'Bangalore', 'Indiranagar', 'Rent', 'Rent', 'Studio', 24000, 1, 1, 520, 'living3', 'flat', 'rental', 'Fully Furnished', 'Ready to move', '2026-12-02', false, 'walkable to cafés and the metro'],
  [3, 'Outer Ring Road Tech Suite', 'Bangalore', 'Bellandur', 'Commercial', 'Lease', 'Office', 285000, null, 4, 3200, 'office1', 'office', 'office', 'Fully Furnished', 'Ready to move', '2026-11-12', true, 'designed for teams of around 40 people'],
  [4, 'Chamundi Heritage Villa', 'Mysore', 'Vijayanagar', 'Buy', 'Sale', 'Villa', 18500000, 4, 4, 2900, 'villaDusk', 'luxe', 'villa', 'Semi-Furnished', 'Ready to move', '2026-11-30', true, 'with open views towards Chamundi Hills'],
  [5, 'Gokulam Courtyard Home', 'Mysore', 'Gokulam', 'Rent', 'Rent', 'Independent House', 22000, 2, 2, 1200, 'cottage', 'home', 'villa', 'Semi-Furnished', 'Ready to move', '2026-10-19', false, 'on a quiet, tree-lined residential street'],
  [6, 'Hebbal Industrial Warehouse', 'Mysore', 'Hebbal', 'Commercial', 'Sale', 'Warehouse', 27500000, null, 2, 8500, 'warehouse1', 'warehouse', 'trade', 'Unfurnished', 'Ready to move', '2026-09-25', false, 'inside an established industrial belt'],
  [7, 'Skyline Crest Penthouse', 'Hyderabad', 'Gachibowli', 'Buy', 'Sale', 'Penthouse', 34000000, 4, 5, 3850, 'villaModern', 'luxe', 'gated', 'Fully Furnished', 'Ready to move', '2026-12-04', true, 'close to the Financial District'],
  [8, 'Kondapur Comfort Apartment', 'Hyderabad', 'Kondapur', 'Rent', 'Rent', 'Apartment', 32000, 2, 2, 1180, 'living1', 'home', 'rental', 'Semi-Furnished', 'Ready to move', '2026-11-08', false, 'minutes from HITEC City'],
  [9, 'Jubilee Hills Signature Villa', 'Hyderabad', 'Jubilee Hills', 'Buy', 'Sale', 'Villa', 72000000, 5, 6, 5600, 'villaPool', 'luxe', 'villa', 'Fully Furnished', 'Ready to move', '2026-10-30', false, 'in one of the city’s most sought-after neighbourhoods'],
  [10, 'Marina Breeze Apartments', 'Chennai', 'Adyar', 'Buy', 'Sale', 'Apartment', 16800000, 3, 3, 1540, 'villaWhite', 'home', 'gated', 'Unfurnished', 'Under construction', '2026-11-18', true, 'a short ride from Elliot’s Beach'],
  [11, 'OMR Smart Living', 'Chennai', 'Sholinganallur', 'Rent', 'Rent', 'Apartment', 18500, 1, 1, 640, 'living2', 'flat', 'rental', 'Fully Furnished', 'Ready to move', '2026-10-05', false, 'along the IT corridor on OMR'],
  [12, 'T. Nagar High Street Shop', 'Chennai', 'T. Nagar', 'Commercial', 'Lease', 'Shop', 165000, null, 1, 900, 'retail', 'shop', 'trade', 'Unfurnished', 'Ready to move', '2026-11-22', false, 'in a high-footfall shopping district'],
  [13, 'Koregaon Park Row House', 'Pune', 'Koregaon Park', 'Buy', 'Sale', 'Independent House', 29500000, 4, 4, 2650, 'house', 'home', 'villa', 'Semi-Furnished', 'Ready to move', '2026-10-27', false, 'surrounded by mature greenery'],
  [14, 'Hinjewadi Urban Nest', 'Pune', 'Hinjewadi', 'Buy', 'Sale', 'Apartment', 6800000, 2, 2, 980, 'family', 'flat', 'gated', 'Unfurnished', 'Under construction', '2026-12-01', true, 'near the Rajiv Gandhi Infotech Park'],
  [15, 'Baner Hillside Residence', 'Pune', 'Baner', 'Rent', 'Rent', 'Villa', 85000, 3, 3, 2200, 'bungalow', 'luxe', 'villa', 'Fully Furnished', 'Ready to move', '2026-09-14', false, 'with hill views and easy highway access'],
  [16, 'Sea Link View Residences', 'Mumbai', 'Bandra West', 'Buy', 'Sale', 'Apartment', 58000000, 3, 3, 1750, 'mansion', 'luxe', 'gated', 'Semi-Furnished', 'Ready to move', '2026-11-25', true, 'with views towards the Bandra–Worli Sea Link'],
  [17, 'Powai Lakeside Flat', 'Mumbai', 'Powai', 'Rent', 'Rent', 'Apartment', 68000, 2, 2, 1050, 'living4', 'flat', 'gated', 'Fully Furnished', 'Ready to move', '2026-11-15', false, 'overlooking the Powai Lake precinct'],
  [18, 'BKC Corporate Floor', 'Mumbai', 'Bandra Kurla Complex', 'Commercial', 'Sale', 'Office', 125000000, null, 6, 4100, 'glass', 'office', 'office', 'Semi-Furnished', 'Ready to move', '2026-12-05', false, 'at the heart of Mumbai’s business district'],
];

const OWNERS = ['Anil Rao', 'Meera Nair', 'Farhan Ali', 'Divya Shetty', 'Rohit Kulkarni', 'Lakshmi Iyer'];

export const properties = rows.map(
  ([id, title, city, area, category, deal, type, price, bhk, baths, sqft, cover, set, amenities, furnishing, status, added, featured, highlight]) => ({
    id, title, city, area, category, deal, type, price, bhk, baths, sqft, furnishing, status, added, featured,
    images: [cover, ...SETS[set]].map((key) => photo(key, 1200)),
    amenities: AMENITIES[amenities],
    owner: OWNERS[id % OWNERS.length],
    description:
      `${title} is a ${furnishing.toLowerCase()} ${bhk ? `${bhk} BHK ` : ''}${type.toLowerCase()} in ${area}, ${city}, ${highlight}. ` +
      `It offers ${sqft.toLocaleString('en-IN')} sq.ft of well-planned space with good natural light and practical access to daily essentials.`,
  }),
);

export const CITIES = ['Bangalore', 'Mysore', 'Hyderabad', 'Chennai', 'Pune', 'Mumbai'];
export const PROPERTY_TYPES = [...new Set(properties.map((p) => p.type))].sort();
export const CITY_ALIASES = { Bangalore: 'bengaluru', Mysore: 'mysuru', Mumbai: 'bombay', Chennai: 'madras' };

export const getProperty = (id) => properties.find((p) => p.id === Number(id));
