import React, { useState } from 'react';
import { Upload, AlertCircle, CheckCircle, Download, X } from 'lucide-react';
import { readExcelFile, exportToExcel, validateExcelData, ExcelStudent } from '../utils/excelReader';

interface ExcelUploaderProps {
  onDataImported: (students: ExcelStudent[]) => void;
  onClose: () => void;
}

const ExcelUploader: React.FC<ExcelUploaderProps> = ({ onDataImported, onClose }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [previewData, setPreviewData] = useState<ExcelStudent[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string>('');

  const handleFileSelect = async (file: File) => {
    if (!file.name.match(/\.(xlsx|xls)$/)) {
      setUploadStatus('error');
      setValidationErrors(['Please select a valid Excel file (.xlsx or .xls)']);
      return;
    }

    setIsProcessing(true);
    setFileName(file.name);
    setUploadStatus('idle');
    setValidationErrors([]);

    try {
      const data = await readExcelFile(file);
      const { valid, errors } = validateExcelData(data);
      
      if (errors.length > 0) {
        setValidationErrors(errors);
        setUploadStatus('error');
      } else {
        setPreviewData(valid);
        setUploadStatus('success');
      }
    } catch (error) {
      setUploadStatus('error');
      setValidationErrors(['Failed to read Excel file. Please check the file format.']);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleImport = () => {
    onDataImported(previewData);
    onClose();
  };

  const downloadTemplate = () => {
    const template = [
      {
        username: 'johndoe',
        password: 'TU@12345',
        first_name: 'John',
        last_name: 'Doe',
        email: 'john.doe@tsuniv.edu.in',
        phone: '9876543210',
        program: 'Bachelor of Business Administration',
        school: 'management',
        semester: 6,
        academic_year: '2023-24',
        enrollment_number: 'TSU-23/02/02/001',
        date_of_birth: '2003-01-15',
        gender: 'Male',
        address: 'Ahmedabad, Gujarat',
        guardian_name: 'John Guardian',
        guardian_phone: '9876543211'
      }
    ];
    exportToExcel(template, 'student_template.xlsx');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Import Students from Excel</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Template Download */}
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-blue-800">Need a template?</h3>
              <p className="text-xs text-blue-600">Download our Excel template with the correct format</p>
            </div>
            <button
              onClick={downloadTemplate}
              className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Template</span>
            </button>
          </div>
        </div>

        {/* File Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
        >
          {isProcessing ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Processing Excel file...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Upload className="w-12 h-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-700 mb-2">
                Drop your Excel file here or click to browse
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Supports .xlsx and .xls files
              </p>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileInput}
                className="hidden"
                id="excel-upload"
              />
              <label
                htmlFor="excel-upload"
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg cursor-pointer transition-colors"
              >
                Choose File
              </label>
            </div>
          )}
        </div>

        {/* Upload Status */}
        {uploadStatus === 'success' && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm font-medium text-green-800">
                  File processed successfully!
                </p>
                <p className="text-xs text-green-600">
                  Found {previewData.length} valid student records in {fileName}
                </p>
              </div>
            </div>
          </div>
        )}

        {uploadStatus === 'error' && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800 mb-2">
                  Error processing file
                </p>
                <ul className="text-xs text-red-600 space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Preview Data */}
        {previewData.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Preview ({previewData.length} students)
            </h3>
            <div className="max-h-64 overflow-y-auto border border-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Program</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">School</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Semester</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {previewData.slice(0, 10).map((student, index) => (
                    <tr key={index}>
                      <td className="px-4 py-2 text-sm text-gray-900">
                        {student.first_name} {student.last_name}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-900">{student.email}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{student.program}</td>
                      <td className="px-4 py-2 text-sm text-gray-900 capitalize">{student.school}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{student.semester}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {previewData.length > 10 && (
                <div className="p-2 text-center text-sm text-gray-500 bg-gray-50">
                  ... and {previewData.length - 10} more students
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg transition-colors"
          >
            Cancel
          </button>
          {uploadStatus === 'success' && (
            <button
              onClick={handleImport}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
            >
              Import {previewData.length} Students
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExcelUploader;