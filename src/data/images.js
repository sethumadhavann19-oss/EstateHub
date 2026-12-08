// Photos are hot-linked from Unsplash. Replace IDs here to change imagery.
const IDS = {
  villaDusk: '1600596542815-ffad4c1539a9',
  villaModern: '1600585154340-be6161a56a0c',
  villaWhite: '1600047509807-ba8f99d2cdde',
  villaPool: '1613490493576-7fde63acd811',
  mansion: '1512917774080-9991f1c4c750',
  house: '1564013799919-ab600027ffc6',
  bungalow: '1580587771525-78b9dba3b914',
  cottage: '1568605114967-8130f3a36994',
  family: '1570129477492-45c003edd2be',
  tower: '1545324418-cc1a3fa10c00',
  living1: '1502672260266-1c1ef2d93688',
  living2: '1522708323590-d24dbb6b0267',
  living3: '1560448204-e02f11c3d0e2',
  living4: '1600607687939-ce8a6c25118c',
  living5: '1600210492486-724fe5c67fb0',
  interior: '1600566753086-00f18fb6b3ea',
  kitchen1: '1556912172-45b7abe8b7e1',
  kitchen2: '1556911220-bff31c812dba',
  bedroom1: '1505693416388-ac5ce068fe85',
  bedroom2: '1540518614846-7eded433c457',
  bath: '1552321554-5fefe8c9ef14',
  office1: '1497366216548-37526070297c',
  office2: '1497366811353-6870744d04b2',
  office3: '1524758631624-e2822e304c36',
  retail: '1441986300917-64674bd600d8',
  glass: '1486406146926-c627a92ad1ab',
  warehouse1: '1586528116311-ad8dd3c8310d',
  warehouse2: '1553413077-190dd305871c',
};

export const photo = (key, width = 900) =>
  `https://images.unsplash.com/photo-${IDS[key]}?auto=format&fit=crop&w=${width}&q=75`;

export const allImageUrls = Object.keys(IDS).map((key) => photo(key, 400));
