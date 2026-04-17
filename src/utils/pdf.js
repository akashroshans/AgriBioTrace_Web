import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

export async function downloadReportPdf({ targetElement, fileName = 'AgriBioTrace-Report.pdf' }) {
  if (!targetElement) return

  const canvas = await html2canvas(targetElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  })

  const imageData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()

  const imageWidth = pageWidth - 20
  const imageHeight = (canvas.height * imageWidth) / canvas.width
  const finalHeight = Math.min(imageHeight, pageHeight - 20)

  pdf.setFontSize(16)
  pdf.text('AgriBioTrace Prediction Report', 10, 10)
  pdf.addImage(imageData, 'PNG', 10, 15, imageWidth, finalHeight)
  pdf.save(fileName)
}
