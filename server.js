
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let count = 0;

const getYearLetter = (year) => {
  const base = 2007;
  return String.fromCharCode(65 + (year - base));
};

// Manual data for LGAs
const lgaMap = {
  "Ikeja": { abbr: "KJA", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "A" },
  "Ikorodu": { abbr: "IKD", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "B" },
  "Eti-Osa": { abbr: "ETI", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "C" },
  "Alimosho": { abbr: "ALM", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "D" },
  "Agege": { abbr: "AGE", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "E" },
    "Ajeromi-Ifelodun": { abbr: "AGL", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "F" },
    "Amuwo-Odofin": { abbr: "FST", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "H" },
    "Apapa": { abbr: "APP", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "I" },
    "Badagry": { abbr: "BDG", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "J" },
    "Epe": { abbr: "EPE", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "K" },
    "Ibeju-Lekki": { abbr: "IBL", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "M" },
    "Ifako-Ijaiye": { abbr: "IFJ", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "N" },
    "Kosofe": { abbr: "KSF", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "O" },
    "Lagos-Island": { abbr: "LSI", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "P" },
    "Lagos-Mainland": { abbr: "LML", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "Q" },
    "Mushin": { abbr: "MUS", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "R" },
    "Ojo": { abbr: "JJJ", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "S" },
    "Oshodi-Isolo": { abbr: "OSI", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "T" },
  "Shomolu": { abbr: "SHM", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "U" },
    "Surulere": { abbr: "SUR", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "V" },
    "Yewa-South": { abbr: "YWS", state: "LAGOS", slogan: "CENTRE OF EXCELLENCE", batch: "W" },
  // Add more if needed
};

app.post('/generate-plate', (req, res) => {
  const { name, vehicle, date, lga, ownership } = req.body;

  if (!name || !vehicle || !date || !lga || !ownership) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const lgaData = lgaMap[lga];
  if (!lgaData) return res.status(404).json({ error: 'LGA not found' });

  count++;
  const num = String(count).padStart(3, '0');
  const yearLetter = getYearLetter(new Date(date).getFullYear());
  const plate = `${lgaData.abbr} ${num} ${lgaData.batch}${yearLetter}`;

  const result = {
    plate,
    owner: name,
    vehicle,
    lga,
    state: lgaData.state,
    slogan: lgaData.slogan,
    category: ownership,
    date
  };

  // Styled console log
  console.log('\n📦 New Plate Generated:');
  console.log('----------------------------');
  console.log(`👤 Owner     : ${name}`);
  console.log(`🚗 Vehicle   : ${vehicle}`);
  console.log(`📍 LGA       : ${lga} (${lgaData.abbr})`);
  console.log(`🏛️ State     : ${lgaData.state}`);
  console.log(`🏷️ Plate     : ${plate}`);
  console.log(`🗓️ Date      : ${date}`);
  console.log(`🎫 Category  : ${ownership}`);
  console.log(`📝 Slogan    : ${lgaData.slogan}`);
  console.log('----------------------------\n');

  res.json(result);
});

app.listen(9000, () => {
  console.log('Server running at http://localhost:9000');
});


