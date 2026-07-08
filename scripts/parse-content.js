const fs = require('fs');
const path = require('path');

const filePath = 'c:\\Users\\MAS DIVO\\Downloads\\MASTER_VOLLSTÄNDIG_B1_DIVO.md';
const content = fs.readFileSync(filePath, 'utf8');

// Categories lookup based on theme id
function getThemeCategory(id) {
  if ([1, 2, 25, 45].includes(id)) return 'ernaehrung';
  if ([3, 4, 5, 6, 7, 20, 30, 52, 56, 67].includes(id)) return 'technologie';
  if ([17, 24, 40, 41, 60].includes(id)) return 'umwelt';
  if ([12, 13, 14, 27, 28, 33, 37, 46, 47, 50, 51, 64].includes(id)) return 'bildung';
  if ([10, 11, 13, 18, 20, 22, 66].includes(id)) return 'familie';
  if ([12, 16, 22, 29, 34, 36, 48, 49, 57].includes(id)) return 'sport';
  if ([8, 9, 10].includes(id)) return 'kleidung';
  if ([14, 15, 16, 23, 26, 31, 33, 38, 39, 42, 43, 52, 53, 58, 59, 61].includes(id)) return 'gesellschaft';
  if ([21, 24, 33, 35, 45, 62, 63].includes(id)) return 'gesundheit';
  if ([19, 31, 32, 34, 57, 65].includes(id)) return 'reisen';
  if ([19, 39, 42, 44, 54, 55].includes(id)) return 'arbeit';
  return 'gesellschaft'; // fallback
}

console.log('Starting parser...');

// Create directories if they don't exist
const dataDir = path.join(__dirname, '..', 'src', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// ----------------------------------------------------
// 1. Parse Themes (Bagian 4 & Bagian 8)
// ----------------------------------------------------
console.log('Parsing themes...');
const themes = [];
const themeRegex = /## TEMA\s+(\d+):\s*([^\n\r]+)/gi;
const lines = content.split(/\r?\n/);

let currentTheme = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  const themeMatch = /^## TEMA\s+(\d+):\s*(.*)$/i.exec(line);
  
  if (themeMatch) {
    if (currentTheme) {
      themes.push(currentTheme);
    }
    const id = parseInt(themeMatch[1], 10);
    const rawTitle = themeMatch[2].trim();
    // Split title by brackets or parens if there is Indonesian translation
    let titleDe = rawTitle;
    let titleId = '';
    
    const bracketMatch = /(.*?)\((.*?)\)/.exec(rawTitle);
    if (bracketMatch) {
      titleDe = bracketMatch[1].trim();
      titleId = bracketMatch[2].trim();
    }
    
    currentTheme = {
      id,
      titleDe,
      titleId,
      category: getThemeCategory(id),
      arguments: [],
      hasSubCategories: false,
      subCategories: []
    };
  } else if (currentTheme) {
    // Parse arguments
    if (line.startsWith('✅') || line.startsWith('❌')) {
      const type = line.startsWith('✅') ? 'pro' : 'contra';
      const text = line.substring(1).trim();
      let de = text;
      let id_trans = '';
      
      if (text.includes('|')) {
        const parts = text.split('|');
        de = parts[0].trim();
        id_trans = parts[1].trim();
      } else if (text.includes('—')) {
        const parts = text.split('—');
        de = parts[0].trim();
        id_trans = parts[1].trim();
      }
      
      currentTheme.arguments.push({
        type,
        de,
        id: id_trans
      });
    } else if (line.startsWith('**') && line.includes('✅:**')) {
      // Subcategory argument like: **Stadt ✅:** ...
      currentTheme.hasSubCategories = true;
      const match = /\*\*(.*?)\s*(✅|❌):\*\*\s*(.*)/.exec(line);
      if (match) {
        const name = match[1].trim() + ' ' + (match[2] === '✅' ? 'Pro' : 'Contra');
        const text = match[3].trim();
        let de = text;
        let id_trans = '';
        if (text.includes('|')) {
          const parts = text.split('|');
          de = parts[0].trim();
          id_trans = parts[1].trim();
        }
        
        let subCat = currentTheme.subCategories.find(s => s.name === name);
        if (!subCat) {
          subCat = { name, arguments: [] };
          currentTheme.subCategories.push(subCat);
        }
        
        subCat.arguments.push({
          type: match[2] === '✅' ? 'pro' : 'contra',
          de,
          id: id_trans
        });
      }
    } else if (line.startsWith('**') && line.includes(':**') && !line.includes('✅') && !line.includes('❌')) {
      // General subcategory like **Gesundheit:**
      const match = /\*\*(.*?):\*\*\s*(.*)/.exec(line);
      if (match) {
        const name = match[1].trim();
        const text = match[2].trim();
        let de = text;
        let id_trans = '';
        if (text.includes('|')) {
          const parts = text.split('|');
          de = parts[0].trim();
          id_trans = parts[1].trim();
        }
        let subCat = currentTheme.subCategories.find(s => s.name === name);
        if (!subCat) {
          subCat = { name, arguments: [] };
          currentTheme.subCategories.push(subCat);
        }
        subCat.arguments.push({
          type: 'pro', // default
          de,
          id: id_trans
        });
      }
    }
  }
}
if (currentTheme) {
  themes.push(currentTheme);
}

console.log(`Parsed ${themes.length} themes.`);

// Write themes.ts
const themesTsContent = `import { Theme } from './types';

export const themes: Theme[] = ${JSON.stringify(themes, null, 2)};
`;
fs.writeFileSync(path.join(dataDir, 'themes.ts'), themesTsContent);

// ----------------------------------------------------
// 2. Parse Redemittel (Bagian 2 & Bagian 3)
// ----------------------------------------------------
console.log('Parsing Redemittel...');
const redemittel = [];

let currentSection = '';
let currentSubSection = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  if (line.startsWith('# BAGIAN 2: REDEMITTEL LENGKAP — SCHREIBEN')) {
    currentSection = 'schreiben';
    continue;
  }
  if (line.startsWith('# BAGIAN 3: REDEMITTEL LENGKAP — SPRECHEN')) {
    currentSection = 'sprechen';
    continue;
  }
  if (line.startsWith('# BAGIAN 4:')) {
    // End of redemittel
    currentSection = '';
  }
  
  if (!currentSection) continue;
  
  // Detect subsections
  if (line.startsWith('## SCHREIBEN TEIL')) {
    const match = /## SCHREIBEN TEIL (\d+)/i.exec(line);
    if (match) {
      currentSubSection = `schreiben-teil${match[1]}`;
    }
    continue;
  }
  if (line.startsWith('## SPRECHEN TEIL')) {
    const match = /## SPRECHEN TEIL (\d+)/i.exec(line);
    if (match) {
      currentSubSection = `sprechen-teil${match[1]}`;
    }
    continue;
  }
  
  // Detect table rows
  if (line.startsWith('|') && !line.includes('---') && !line.includes('Deutsch') && !line.includes('Situasi')) {
    const parts = line.split('|').map(p => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const de = parts[0];
      const id_trans = parts[1];
      
      redemittel.push({
        id: `red_${redemittel.length + 1}`,
        section: currentSubSection,
        subSection: currentSubSection, // fallback or can refine
        de,
        id_translation: id_trans
      });
    }
  }
}

console.log(`Parsed ${redemittel.length} Redemittel entries.`);

// Write redemittel.ts
const redemittelTsContent = `import { Redemittel } from './types';

export const allRedemittel: Redemittel[] = ${JSON.stringify(redemittel, null, 2)};

export const schreibenTeil1 = allRedemittel.filter(r => r.section === 'schreiben-teil1');
export const schreibenTeil2 = allRedemittel.filter(r => r.section === 'schreiben-teil2');
export const schreibenTeil3 = allRedemittel.filter(r => r.section === 'schreiben-teil3');
export const sprechenTeil1 = allRedemittel.filter(r => r.section === 'sprechen-teil1');
export const sprechenTeil2 = allRedemittel.filter(r => r.section === 'sprechen-teil2');
export const sprechenTeil3 = allRedemittel.filter(r => r.section === 'sprechen-teil3');
`;
fs.writeFileSync(path.join(dataDir, 'redemittel.ts'), redemittelTsContent);

// ----------------------------------------------------
// 3. Parse Vocabulary (Bagian 5)
// ----------------------------------------------------
console.log('Parsing Vocabulary...');
const vocabulary = [];
let currentVocabCategory = '';

const vocabCategoryMap = {
  '5.1': 'ernaehrung-gesundheit',
  '5.2': 'technologie-medien',
  '5.3': 'umwelt-gesellschaft',
  '5.4': 'bildung-beruf',
  '5.5': 'familie-soziales',
  '5.6': 'sport-freizeit',
  '5.7': 'kleidung-mode'
};

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  const hMatch = /^##\s*5\.(\d+)\s+(.*)$/.exec(line);
  if (hMatch) {
    currentVocabCategory = vocabCategoryMap[`5.${hMatch[1]}`];
    continue;
  }
  
  if (line.startsWith('# BAGIAN 6:')) {
    currentVocabCategory = '';
  }
  
  if (!currentVocabCategory) continue;
  
  if (line.startsWith('|') && !line.includes('---') && !line.includes('Deutsch')) {
    const parts = line.split('|').map(p => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
      let de = parts[0];
      const id_trans = parts[1];
      
      let article = undefined;
      if (de.startsWith('der ')) {
        article = 'der';
        de = de.substring(4);
      } else if (de.startsWith('die ')) {
        article = 'die';
        de = de.substring(4);
      } else if (de.startsWith('das ')) {
        article = 'das';
        de = de.substring(4);
      }
      
      vocabulary.push({
        de,
        id: id_trans,
        article,
        category: currentVocabCategory
      });
    }
  }
}

console.log(`Parsed ${vocabulary.length} vocabulary entries.`);

// Write vocabulary.ts
const vocabTsContent = `import { VocabEntry } from './types';

export const vocabulary: VocabEntry[] = ${JSON.stringify(vocabulary, null, 2)};

export const vocabByCategory = {
  'ernaehrung-gesundheit': vocabulary.filter(v => v.category === 'ernaehrung-gesundheit'),
  'technologie-medien': vocabulary.filter(v => v.category === 'technologie-medien'),
  'umwelt-gesellschaft': vocabulary.filter(v => v.category === 'umwelt-gesellschaft'),
  'bildung-beruf': vocabulary.filter(v => v.category === 'bildung-beruf'),
  'familie-soziales': vocabulary.filter(v => v.category === 'familie-soziales'),
  'sport-freizeit': vocabulary.filter(v => v.category === 'sport-freizeit'),
  'kleidung-mode': vocabulary.filter(v => v.category === 'kleidung-mode'),
};
`;
fs.writeFileSync(path.join(dataDir, 'vocabulary.ts'), vocabTsContent);

// ----------------------------------------------------
// 4. Parse Connectors (Bagian 6)
// ----------------------------------------------------
console.log('Parsing Connectors...');
const connectors = [];
let currentConnectorType = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  if (line.startsWith('## Konnektoren für Menyatakan Sebab')) {
    currentConnectorType = 'kausal';
    continue;
  }
  if (line.startsWith('## Konnektoren untuk Kontras')) {
    currentConnectorType = 'kontrast';
    continue;
  }
  if (line.startsWith('## Konnektoren für Zusatz')) {
    currentConnectorType = 'zusatz';
    continue;
  }
  if (line.startsWith('## Konnektoren für Schluss')) {
    currentConnectorType = 'schluss';
    continue;
  }
  if (line.startsWith('# BAGIAN 7:')) {
    currentConnectorType = '';
  }
  
  if (!currentConnectorType) continue;
  
  if (line.startsWith('|') && !line.includes('---') && !line.includes('Deutsch')) {
    const parts = line.split('|').map(p => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const de = parts[0];
      const id_trans = parts[1];
      const verbPos = parts[2] || '';
      
      connectors.push({
        de,
        id: id_trans,
        type: currentConnectorType,
        verbPosition: verbPos
      });
    }
  }
}

console.log(`Parsed ${connectors.length} connectors.`);

// Write connectors.ts
const connectorsTsContent = `import { Connector } from './types';

export const connectors: Connector[] = ${JSON.stringify(connectors, null, 2)};
`;
fs.writeFileSync(path.join(dataDir, 'connectors.ts'), connectorsTsContent);

// ----------------------------------------------------
// 5. Parse Scenarios & Topics (Bagian 9, 10, 11, 12)
// ----------------------------------------------------
console.log('Parsing Scenarios & Topics...');
const planningScenarios = [];
const presentationTopics = [];
const letterTopics = [];
const formalTopics = [];

let currentScenarioSection = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  if (line.startsWith('# BAGIAN 9:')) {
    currentScenarioSection = 9;
    continue;
  }
  if (line.startsWith('# BAGIAN 10:')) {
    currentScenarioSection = 10;
    continue;
  }
  if (line.startsWith('# BAGIAN 11:')) {
    currentScenarioSection = 11;
    continue;
  }
  if (line.startsWith('# BAGIAN 12:')) {
    currentScenarioSection = 12;
    continue;
  }
  if (line.startsWith('# BAGIAN 13:') || line.startsWith('---') && currentScenarioSection === 12) {
    currentScenarioSection = 0;
  }
  
  if (currentScenarioSection === 9) {
    if (line.startsWith('|') && !line.includes('---') && !line.includes('No.') && !line.includes('Skenario') && !line.includes('Sit.')) {
      const parts = line.split('|').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 3) {
        const idStr = parts[0];
        const scenario = parts[1];
        const points = parts[2];
        const isExtra = idStr.startsWith('E');
        
        planningScenarios.push({
          id: planningScenarios.length + 1,
          scenario,
          planningPoints: points,
          isExtra
        });
      }
    }
  }
  
  if (currentScenarioSection === 10) {
    if (line.startsWith('|') && !line.includes('---') && !line.includes('No.') && !line.includes('Tema Presentasi')) {
      const parts = line.split('|').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 3) {
        const topic = parts[1];
        const guiding = parts[2];
        
        presentationTopics.push({
          id: presentationTopics.length + 1,
          topic,
          guidingQuestion: guiding
        });
      }
    }
  }
  
  if (currentScenarioSection === 11) {
    if (line.startsWith('|') && !line.includes('---') && !line.includes('No.') && !line.includes('Topik Surat')) {
      const parts = line.split('|').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 3) {
        const topic = parts[1];
        const mainContent = parts[2];
        
        letterTopics.push({
          id: letterTopics.length + 1,
          topic,
          mainContent
        });
      }
    }
  }
  
  if (currentScenarioSection === 12) {
    if (line.startsWith('|') && !line.includes('---') && !line.includes('No.') && !line.includes('Topik Formal')) {
      const parts = line.split('|').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 3) {
        const topic = parts[1];
        const contentVal = parts[2];
        
        formalTopics.push({
          id: formalTopics.length + 1,
          topic,
          content: contentVal
        });
      }
    }
  }
}

console.log(`Parsed ${planningScenarios.length} planning scenarios, ${presentationTopics.length} presentation topics, ${letterTopics.length} letter topics, ${formalTopics.length} formal topics.`);

// Write scenarios.ts
const scenariosTsContent = `import { PlanningScenario, PresentationTopic, LetterTopic, FormalTopic } from './types';

export const planningScenarios: PlanningScenario[] = ${JSON.stringify(planningScenarios, null, 2)};
export const presentationTopics: PresentationTopic[] = ${JSON.stringify(presentationTopics, null, 2)};
export const letterTopics: LetterTopic[] = ${JSON.stringify(letterTopics, null, 2)};
export const formalTopics: FormalTopic[] = ${JSON.stringify(formalTopics, null, 2)};
`;
fs.writeFileSync(path.join(dataDir, 'scenarios.ts'), scenariosTsContent);

// ----------------------------------------------------
// 6. Parse Presentation Template (Bagian 7)
// ----------------------------------------------------
console.log('Parsing Presentation Template...');
const template = [];
let capture = false;
let currentTemplateText = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.startsWith('# BAGIAN 7:')) {
    capture = true;
    continue;
  }
  if (line.startsWith('---') && capture) {
    capture = false;
  }
  if (capture) {
    currentTemplateText += line + '\n';
  }
}

// Find templates
const folien = [];
const folieRegex = /\*\*FOLIE\s+(\d+)\s*\((.*?)\):\*\*\s*\n?"([^"]+)"/g;
let match;
while ((match = folieRegex.exec(currentTemplateText)) !== null) {
  folien.push({
    folie: parseInt(match[1], 10),
    title: match[2].trim(),
    content: match[3].trim()
  });
}

console.log(`Parsed ${folien.length} folien templates.`);

// Write presentation-template.ts
const templateTsContent = `import { PresentationTemplate } from './types';

export const presentationTemplate: PresentationTemplate[] = ${JSON.stringify(folien, null, 2)};
`;
fs.writeFileSync(path.join(dataDir, 'presentation-template.ts'), templateTsContent);

console.log('Parser successfully completed all data generation!');
