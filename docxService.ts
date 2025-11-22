import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, TabStopPosition, TabStopType, BorderStyle } from "docx";
import { ResumeData } from "../types";

export const generateResumeDocx = async (data: ResumeData): Promise<Blob> => {
  // Helper to create section headers
  const createSectionHeader = (title: string) => {
    return new Paragraph({
      text: title.toUpperCase(),
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 200, after: 100 },
      border: {
        bottom: { color: "000000", space: 1, style: BorderStyle.SINGLE, size: 6 }
      }
    });
  };

  // Helper for bullet points
  const createBullet = (text: string) => {
    return new Paragraph({
      children: [new TextRun({ text: text })],
      bullet: { level: 0 }
    });
  };

  // Sections construction
  const sections = [];

  // --- Header ---
  const contactInfo = [
    data.phone,
    data.email,
    data.linkedin?.replace(/^https?:\/\//, ''),
    data.location
  ].filter(Boolean).join(" | ");

  sections.push(
    new Paragraph({
      text: data.fullName,
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 }
    }),
    new Paragraph({
      children: [new TextRun({ text: contactInfo, size: 20 })], // size 20 = 10pt
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 }
    })
  );

  // --- Summary ---
  if (data.summary) {
    sections.push(createSectionHeader("Professional Summary"));
    sections.push(
      new Paragraph({
        children: [new TextRun({ text: data.summary })],
        spacing: { after: 200 }
      })
    );
  }

  // --- Experience ---
  if (data.experience.length > 0) {
    sections.push(createSectionHeader("Experience"));
    for (const exp of data.experience) {
      // Company Name | Date
      sections.push(
        new Paragraph({
          children: [
            new TextRun({ text: exp.company, bold: true, size: 24 }),
            new TextRun({ 
              text: `\t${exp.startDate} – ${exp.current ? 'Present' : exp.endDate}`,
              bold: true 
            })
          ],
          tabStops: [
            { type: TabStopType.RIGHT, position: TabStopPosition.MAX }
          ],
          spacing: { before: 100 }
        })
      );
      
      // Position
      sections.push(
        new Paragraph({
          children: [new TextRun({ text: exp.position, italics: true })],
          spacing: { after: 50 }
        })
      );

      // Description
      if (exp.description) {
        const bullets = exp.description.split('\n').filter(line => line.trim());
        bullets.forEach(line => {
          sections.push(createBullet(line.replace(/^[•-]\s*/, '')));
        });
      }
    }
  }

  // --- Projects ---
  if (data.projects.length > 0) {
    sections.push(createSectionHeader("Projects"));
    for (const proj of data.projects) {
      sections.push(
        new Paragraph({
          children: [
            new TextRun({ text: proj.name, bold: true }),
            new TextRun({ 
              text: proj.technologies ? ` | ${proj.technologies}` : '',
              italics: true 
            }),
            new TextRun({
                text: proj.link ? `\t${proj.link.replace(/^https?:\/\//, '')}` : '',
                size: 18,
                color: "2E75B5"
            })
          ],
           tabStops: [
            { type: TabStopType.RIGHT, position: TabStopPosition.MAX }
          ],
          spacing: { before: 100 }
        })
      );

      if (proj.description) {
        const bullets = proj.description.split('\n').filter(line => line.trim());
        bullets.forEach(line => {
          sections.push(createBullet(line.replace(/^[•-]\s*/, '')));
        });
      }
    }
  }

  // --- Education ---
  if (data.education.length > 0) {
    sections.push(createSectionHeader("Education"));
    for (const edu of data.education) {
      sections.push(
        new Paragraph({
          children: [
            new TextRun({ text: edu.school, bold: true }),
            new TextRun({ text: `\t${edu.location}` })
          ],
          tabStops: [
            { type: TabStopType.RIGHT, position: TabStopPosition.MAX }
          ],
          spacing: { before: 100 }
        })
      );
      sections.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${edu.degree} in ${edu.field}` }),
            new TextRun({ text: `\t${edu.graduationDate}` })
          ],
           tabStops: [
            { type: TabStopType.RIGHT, position: TabStopPosition.MAX }
          ],
          spacing: { after: 50 }
        })
      );
    }
  }

  // --- Technical Skills ---
  if (data.skills.length > 0) {
    sections.push(createSectionHeader("Technical Skills"));
    for (const skill of data.skills) {
      sections.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${skill.category}: `, bold: true }),
            new TextRun({ text: skill.items })
          ],
          spacing: { after: 50 }
        })
      );
    }
  }

  // --- Certifications ---
  if (data.certifications.length > 0) {
    sections.push(createSectionHeader("Certifications"));
    for (const cert of data.certifications) {
        const text = `${cert.name} – ${cert.issuer}` + (cert.date ? ` (${cert.date})` : '');
        sections.push(createBullet(text));
    }
  }

  // --- Languages ---
  if (data.languages.length > 0) {
    sections.push(createSectionHeader("Languages"));
    for (const lang of data.languages) {
        const text = `${lang.language} (${lang.proficiency})`;
        sections.push(createBullet(text));
    }
  }

  const doc = new Document({
    sections: [{
      properties: {},
      children: sections
    }]
  });

  return await Packer.toBlob(doc);
};
