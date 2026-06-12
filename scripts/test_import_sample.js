// Test script for CSV parsing/mapping (replicates client logic)
const sampleUsersCsv = `email,first_name,last_name,role,password,extra_note
alice@example.com,Alice,Patel,mentor,Secret123,"Available on weekdays"
bob@example.com,Bob,Sharma,mentee,,"Interested in AI"
charlie@example.com,Charlie,,member,Char!ie,
`;

const sampleDirectoryCsv = `name,email,institution,degree,field,country,city,year,linkedIn,member_role,extra_field
"Dr. Priya Sharma",priya.sharma@example.com,Stanford,PhD,AI,United States,Stanford,2020,https://linkedin.com/in/priyasharma,mentor,Notes A
Rajesh Kumar,rajesh.kumar@example.com,MIT,PhD,Development Economics,United States,Cambridge,2019,https://linkedin.com/in/rajeshkumar,mentee,Notes B
`;

function splitLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur);
  return result.map(s => s.trim().replace(/^"|"$/g, ''));
}

function parseCSV(text) {
  const lines = text.split(/\r?\n/);
  if (lines.length === 0) return { header: [], rows: [] };
  let headerLineIndex = 0;
  while (headerLineIndex < lines.length && lines[headerLineIndex].trim() === '') headerLineIndex++;
  if (headerLineIndex >= lines.length) return { header: [], rows: [] };
  const header = splitLine(lines[headerLineIndex]).map(h => h.trim()).filter(Boolean);
  const rows = [];
  for (let i = headerLineIndex + 1; i < lines.length; i++) {
    const raw = lines[i];
    if (raw.trim() === '') continue;
    const cols = splitLine(raw);
    const obj = {};
    header.forEach((h, idx) => obj[h] = cols[idx] ?? '');
    rows.push(obj);
  }
  return { header, rows };
}

const EXPECTED_USER_FIELDS = ['email','first_name','last_name','name','role','password'];
const EXPECTED_DIRECTORY_FIELDS = ['name','email','institution','degree','field','country','city','year','linkedIn','member_role','is_visible'];

function analyzeCsv(csvText, expectedFields, label) {
  const { header, rows } = parseCSV(csvText);
  const missing = header.filter(c => !expectedFields.includes(c.replace(/\s+/g,'_').toLowerCase()));
  return { label, header, sampleRows: rows.slice(0,5), detectedMissing: missing, fullCount: rows.length };
}

console.log('== Users CSV ==');
console.log(JSON.stringify(analyzeCsv(sampleUsersCsv, EXPECTED_USER_FIELDS, 'users'), null, 2));
console.log('\n== Directory CSV ==');
console.log(JSON.stringify(analyzeCsv(sampleDirectoryCsv, EXPECTED_DIRECTORY_FIELDS, 'directory'), null, 2));
