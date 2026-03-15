
const generatePlate =  (req, res) => {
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
};

module.exports = { generatePlate };