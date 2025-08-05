import React, { useContext } from 'react';
import { AppContext } from '../App';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { BRAND_INFO } from '../constants';

// Extend jsPDF with autoTable, which is not automatically typed
type jsPDFWithAutoTable = jsPDF & {
  autoTable: (options: any) => jsPDFWithAutoTable;
};

const Report: React.FC = () => {
  const context = useContext(AppContext);

  if (!context) return <div>Loading...</div>;

  const { recommendations, designInput, weights } = context;

  const generatePDF = () => {
    const doc = new jsPDF() as jsPDFWithAutoTable;

    // Header
    doc.setFontSize(20);
    doc.setTextColor(BRAND_INFO.colors.secondary);
    doc.text("Material Selection Optimizer Report", 14, 22);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    // User Inputs
    doc.setFontSize(16);
    doc.setTextColor(BRAND_INFO.colors.secondary);
    doc.text("1. Design Inputs & Weights", 14, 45);
    
    doc.autoTable({
        startY: 50,
        head: [['Parameter', 'Value', 'Weight']],
        body: [
            ['Min Tensile Strength', `${designInput.minStrength} MPa`, 'N/A'],
            ['Max Cost', `$${designInput.maxCost}/kg`, 'N/A'],
            ['Environment', designInput.environment, 'N/A'],
            ['', '', ''], // separator
            ['Performance Weight', `${weights.performance}%`, ''],
            ['Cost Weight', `${weights.cost}%`, ''],
            ['Sustainability Weight', `${weights.sustainability}%`, ''],
            ['Availability Weight', `${weights.availability}%`, ''],
        ],
        theme: 'grid',
        headStyles: { fillColor: [0, 64, 64] },
    });


    // Recommendations
    const tableStartY = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(16);
    doc.setTextColor(BRAND_INFO.colors.secondary);
    doc.text("2. Top AI Recommendations", 14, tableStartY);

    const tableData = recommendations.map((rec, index) => [
        index + 1,
        rec.name,
        rec.tensileStrength,
        rec.cost,
        rec.recyclability,
        rec.availability,
    ]);

    doc.autoTable({
        startY: tableStartY + 5,
        head: [['Rank', 'Material', 'Strength (MPa)', 'Cost ($/kg)', 'Recyclability', 'Availability (%)']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [0, 64, 64] },
    });
    
    // AI Reasoning Section
    const reasoningStartY = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(16);
    doc.setTextColor(BRAND_INFO.colors.secondary);
    doc.text("3. AI Analysis & Reasoning", 14, reasoningStartY);
    
    let currentY = reasoningStartY + 8;
    recommendations.forEach((rec, index) => {
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.text(`${index + 1}. ${rec.name}`, 14, currentY);
        
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        
        const reasoningText = doc.splitTextToSize(`Reasoning: ${rec.reasoning}`, 180);
        doc.text(reasoningText, 14, currentY + 5);
        currentY += reasoningText.length * 4 + 5;
        
        const riskText = doc.splitTextToSize(`Risk/Trade-off: ${rec.risk}`, 180);
        doc.text(riskText, 14, currentY);
        
        currentY += riskText.length * 4 + 8; // Add extra space before next item
    });


    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width - 25, doc.internal.pageSize.height - 10);
        doc.text(`${BRAND_INFO.organizationShortName}`, 14, doc.internal.pageSize.height - 10);
    }
    
    doc.save(`Material_Optimizer_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="container mx-auto px-6 py-8 text-white">
      <h1 className="text-3xl font-bold text-primary mb-2">Report Generator</h1>
      <p className="text-gray-300 mb-8">Export your final selection report as a PDF document.</p>

      {recommendations.length > 0 ? (
        <div className="bg-secondary/30 p-8 rounded-xl border border-secondary text-center">
          <h2 className="text-xl font-semibold mb-4">Your report is ready to be downloaded.</h2>
          <p className="text-gray-400 mb-6">The PDF will include your design inputs, weights, and the top material recommendations with AI-powered reasoning.</p>
          <button
            onClick={generatePDF}
            className="bg-primary text-secondary font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-300 transition-colors duration-300"
          >
            Download Report (PDF)
          </button>
        </div>
      ) : (
        <div className="bg-secondary/30 p-8 rounded-xl border border-secondary text-center">
            <h2 className="text-xl font-semibold mb-4">No recommendations to report.</h2>
            <p className="text-gray-400">Please go to the <a href="#/optimizer" className="text-primary underline">AI Optimizer</a> page to generate recommendations first.</p>
        </div>
      )}
    </div>
  );
};

export default Report;