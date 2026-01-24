import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const exportToCSV = (bottles, stats) => {
  const headers = ['ID', 'Color', 'Material', 'Size', 'Brand', 'Weight (g)', 'Confidence (%)'];

  const rows = bottles.map(bottle => [
    bottle.id,
    bottle.color,
    bottle.material,
    bottle.size,
    bottle.brand,
    bottle.weight,
    bottle.confidence,
  ]);

  let csvContent = headers.join(',') + '\n';
  rows.forEach(row => {
    csvContent += row.join(',') + '\n';
  });

  csvContent += '\n\nSummary Statistics\n';
  csvContent += `Total Bottles,${stats.totalBottles}\n`;
  csvContent += `PET Bottles,${stats.petBottles}\n`;
  csvContent += `Non-PET Bottles,${stats.nonPetBottles}\n`;
  csvContent += `Total Weight (kg),${stats.totalWeight}\n`;
  csvContent += `PET Rate (%),${stats.petRate}\n`;
  csvContent += `Grade,${stats.grade}\n`;

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `bottles_report_${Date.now()}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (bottles, stats, pricing) => {
  const doc = new jsPDF();

  // Header
  doc.setFontSize(20);
  doc.setTextColor(16, 185, 129);
  doc.text('🔄 PET Perplexity', 105, 20, { align: 'center' });

  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text('Automated Polymer Segregator - Analysis Report', 105, 30, { align: 'center' });

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 105, 38, { align: 'center' });

  // Summary Statistics
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text('Summary Statistics', 14, 50);

  const summaryData = [
    ['Total Bottles', stats.totalBottles.toString()],
    ['PET Rate', `${stats.petRate}%`],
    ['Total Weight', `${stats.totalWeight} kg`],
    ['Quality Grade', stats.grade],
  ];

  doc.autoTable({
    startY: 55,
    head: [['Metric', 'Value']],
    body: summaryData,
    theme: 'striped',
    headStyles: { fillColor: [16, 185, 129] },
  });

  // Pricing Breakdown
  doc.text('Estimated Value', 14, doc.lastAutoTable.finalY + 15);

  const pricingData = [
    ['Clear PET', `${pricing.clearWeight} kg × ₹45/kg`, `₹${pricing.clearValue}`],
    ['Colored PET', `${pricing.coloredWeight} kg × ₹32/kg`, `₹${pricing.coloredValue}`],
    ['Total Estimated Value', '', `₹${pricing.totalValue}`],
  ];

  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 20,
    head: [['Type', 'Calculation', 'Amount']],
    body: pricingData,
    theme: 'striped',
    headStyles: { fillColor: [251, 191, 36] },
  });

  // New page for detailed bottle list
  doc.addPage();
  doc.setFontSize(14);
  doc.text('Detected Bottles', 14, 20);

  const bottleData = bottles.slice(0, 50).map(bottle => [
    bottle.id.toString(),
    bottle.color,
    bottle.material,
    bottle.size,
    bottle.brand,
    `${bottle.weight}g`,
    `${bottle.confidence}%`,
  ]);

  doc.autoTable({
    startY: 25,
    head: [['#', 'Color', 'Material', 'Size', 'Brand', 'Weight', 'Confidence']],
    body: bottleData,
    theme: 'striped',
    headStyles: { fillColor: [16, 185, 129] },
    styles: { fontSize: 8 },
  });

  doc.save(`bottles_report_${Date.now()}.pdf`);
};
