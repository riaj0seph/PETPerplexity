const colors = ['clear', 'light_blue', 'green', 'brown', 'mixed'];
const materials = ['PET', 'Non-PET'];
const sizes = ['200ml', '500ml', '1L', '2L'];
const brands = ['Bisleri', 'Kinley', 'Aquafina', 'Coca-Cola', 'Generic'];

export const generateMockBottles = (count = 87) => {
  const bottles = [];

  for (let i = 0; i < count; i++) {
    const isPET = Math.random() > 0.06; // 94% PET rate
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    const brand = brands[Math.floor(Math.random() * brands.length)];

    let weight = 0;
    switch (size) {
      case '200ml':
        weight = Math.random() * 5 + 12;
        break;
      case '500ml':
        weight = Math.random() * 8 + 18;
        break;
      case '1L':
        weight = Math.random() * 10 + 30;
        break;
      case '2L':
        weight = Math.random() * 15 + 45;
        break;
      default:
        weight = 22;
    }

    bottles.push({
      id: i + 1,
      color,
      material: isPET ? 'PET' : 'Non-PET',
      size,
      brand,
      weight: parseFloat(weight.toFixed(1)),
      confidence: parseFloat((Math.random() * 15 + 85).toFixed(1)),
    });
  }

  return bottles;
};

export const calculateStats = (bottles) => {
  const totalBottles = bottles.length;
  const petBottles = bottles.filter(b => b.material === 'PET').length;
  const nonPetBottles = totalBottles - petBottles;
  const totalWeight = bottles.reduce((sum, b) => sum + b.weight, 0);
  const petRate = totalBottles > 0 ? (petBottles / totalBottles) * 100 : 0;

  let grade = 'F';
  if (petRate >= 95) grade = 'A';
  else if (petRate >= 90) grade = 'A';
  else if (petRate >= 85) grade = 'B+';
  else if (petRate >= 80) grade = 'B';
  else if (petRate >= 75) grade = 'C+';
  else if (petRate >= 70) grade = 'C';
  else if (petRate >= 60) grade = 'D';

  return {
    totalBottles,
    petBottles,
    nonPetBottles,
    totalWeight: parseFloat((totalWeight / 1000).toFixed(2)), // Convert to kg
    petRate: parseFloat(petRate.toFixed(1)),
    grade,
  };
};

export const calculatePricing = (bottles) => {
  const clearBottles = bottles.filter(b => b.material === 'PET' && b.color === 'clear');
  const coloredBottles = bottles.filter(b => b.material === 'PET' && b.color !== 'clear');
  
  const clearWeight = clearBottles.reduce((sum, b) => sum + b.weight, 0) / 1000; // Convert to kg
  const coloredWeight = coloredBottles.reduce((sum, b) => sum + b.weight, 0) / 1000; // Convert to kg

  const clearValue = clearWeight * 45; // ₹45/kg for clear PET
  const coloredValue = coloredWeight * 32; // ₹32/kg for colored PET
  const totalValue = clearValue + coloredValue;

  return {
    clearWeight: parseFloat(clearWeight.toFixed(2)),
    coloredWeight: parseFloat(coloredWeight.toFixed(2)),
    clearValue: parseFloat(clearValue.toFixed(2)),
    coloredValue: parseFloat(coloredValue.toFixed(2)),
    totalValue: parseFloat(totalValue.toFixed(2)),
  };
};

export const getColorDistribution = (bottles) => {
  const distribution = {
    clear: 0,
    light_blue: 0,
    green: 0,
    brown: 0,
    mixed: 0
  };
  
  bottles.forEach(bottle => {
    distribution[bottle.color] = (distribution[bottle.color] || 0) + 1;
  });

  return Object.entries(distribution).map(([name, value]) => ({
    name: name.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    value,
  }));
};

export const getSizeDistribution = (bottles) => {
  const distribution = {
    '200ml': 0,
    '500ml': 0,
    '1L': 0,
    '2L': 0
  };
  
  bottles.forEach(bottle => {
    distribution[bottle.size] = (distribution[bottle.size] || 0) + 1;
  });

  return Object.entries(distribution).map(([name, value]) => ({
    name,
    value,
  }));
};

export const getMaterialDistribution = (bottles) => {
  const distribution = {};
  bottles.forEach(bottle => {
    distribution[bottle.material] = (distribution[bottle.material] || 0) + 1;
  });

  return Object.entries(distribution).map(([name, value]) => ({
    name,
    value,
  }));
};

export const getBrandDistribution = (bottles) => {
  const distribution = {};
  bottles.forEach(bottle => {
    distribution[bottle.brand] = (distribution[bottle.brand] || 0) + 1;
  });

  return Object.entries(distribution)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

// Mock analysis result as specified
export const mockAnalysisResult = {
  total_bottles: 87,
  processing_time: 3.2,
  bottles: generateMockBottles(87),
  analytics: {
    color_distribution: {
      clear: 45,
      light_blue: 30,
      green: 15,
      brown: 7,
      mixed: 3
    },
    size_distribution: {
      "200ml": 12,
      "500ml": 48,
      "1L": 20,
      "2L": 7
    },
    material_breakdown: {
      PET: 82,
      "Non-PET": 5
    },
    brand_counts: {
      Bisleri: 25,
      Kinley: 18,
      Aquafina: 15,
      "Coca-Cola": 12,
      Generic: 17
    },
    total_weight: 1850,
    pet_percentage: 94.3,
    quality_grade: "A",
    estimated_value: 66.36,
    clear_value: 41.40,
    colored_value: 24.96
  }
};
