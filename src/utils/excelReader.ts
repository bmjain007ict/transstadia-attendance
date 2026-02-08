import * as XLSX from 'xlsx';

export interface ExcelStudent {
  username?: string;
  password?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  program?: string;
  school?: string;
  semester?: number;
  academic_year?: string;
  enrollment_number?: string;
  date_of_birth?: string;
  gender?: string;
  address?: string;
  guardian_name?: string;
  guardian_phone?: string;
}

export const readExcelFile = (file: File): Promise<ExcelStudent[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet) as ExcelStudent[];
        
        // Process and validate the data
        const processedData = jsonData.map((row, index) => ({
          username: row.username || `student${index + 1}`,
          password: row.password || 'TU@12345',
          first_name: row.first_name || '',
          last_name: row.last_name || '',
          email: row.email || '',
          phone: row.phone || '',
          program: row.program || '',
          school: row.school || '',
          semester: typeof row.semester === 'number' ? row.semester : parseInt(String(row.semester)) || 1,
          academic_year: row.academic_year || '2023-24',
          enrollment_number: row.enrollment_number || '',
          date_of_birth: row.date_of_birth || '',
          gender: row.gender || 'Male',
          address: row.address || '',
          guardian_name: row.guardian_name || '',
          guardian_phone: row.guardian_phone || ''
        }));
        
        resolve(processedData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsBinaryString(file);
  });
};

export const exportToExcel = (data: any[], filename: string = 'students.xlsx') => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');
  XLSX.writeFile(workbook, filename);
};

export const validateExcelData = (data: ExcelStudent[]): { valid: ExcelStudent[], errors: string[] } => {
  const valid: ExcelStudent[] = [];
  const errors: string[] = [];
  
  data.forEach((row, index) => {
    const rowNumber = index + 1;
    
    if (!row.first_name || !row.last_name) {
      errors.push(`Row ${rowNumber}: First name and last name are required`);
      return;
    }
    
    if (!row.email || !row.email.includes('@')) {
      errors.push(`Row ${rowNumber}: Valid email is required`);
      return;
    }
    
    if (!row.program || !row.school) {
      errors.push(`Row ${rowNumber}: Program and school are required`);
      return;
    }
    
    valid.push(row);
  });
  
  return { valid, errors };
};