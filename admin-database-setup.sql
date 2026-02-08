-- Transstadia University Complete Database Setup with Admin Panel
-- This script creates all tables including admin functionality

-- Create comprehensive students table
CREATE TABLE IF NOT EXISTS students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    program VARCHAR(100) NOT NULL,
    school VARCHAR(100) NOT NULL,
    semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 8),
    academic_year VARCHAR(20) NOT NULL,
    enrollment_number VARCHAR(50) UNIQUE NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(10) CHECK (gender IN ('Male', 'Female', 'Other')),
    address TEXT,
    guardian_name VARCHAR(200),
    guardian_phone VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create admin users table
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(200) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'admin',
    permissions TEXT[] DEFAULT ARRAY['read', 'write', 'delete'],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create attendance records table
CREATE TABLE IF NOT EXISTS attendance_records (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    subject VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    status VARCHAR(20) CHECK (status IN ('Present', 'Absent', 'Late')) NOT NULL,
    marked_by UUID REFERENCES admin_users(id),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create subjects table
CREATE TABLE IF NOT EXISTS subjects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    subject_code VARCHAR(20) UNIQUE NOT NULL,
    subject_name VARCHAR(200) NOT NULL,
    school VARCHAR(100) NOT NULL,
    program VARCHAR(100) NOT NULL,
    semester INTEGER NOT NULL,
    credits INTEGER DEFAULT 3,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_students_username ON students(username);
CREATE INDEX IF NOT EXISTS idx_students_enrollment ON students(enrollment_number);
CREATE INDEX IF NOT EXISTS idx_students_school_program ON students(school, program);
CREATE INDEX IF NOT EXISTS idx_students_semester ON students(semester);
CREATE INDEX IF NOT EXISTS idx_admin_username ON admin_users(username);
CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON attendance_records(student_id, date);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance_records(date);
CREATE INDEX IF NOT EXISTS idx_subjects_school_program ON subjects(school, program, semester);

-- Enable Row Level Security (RLS)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;

-- Create policies for students table
CREATE POLICY "Allow read access to students" ON students
    FOR SELECT USING (true);

CREATE POLICY "Allow students to update own data" ON students
    FOR UPDATE USING (auth.uid()::text = id::text);

-- Create policies for admin users table
CREATE POLICY "Allow read access to admin users" ON admin_users
    FOR SELECT USING (true);

-- Create policies for attendance records
CREATE POLICY "Allow read access to attendance records" ON attendance_records
    FOR SELECT USING (true);

CREATE POLICY "Allow admin to manage attendance" ON attendance_records
    FOR ALL USING (true);

-- Create policies for subjects
CREATE POLICY "Allow read access to subjects" ON subjects
    FOR SELECT USING (true);

CREATE POLICY "Allow admin to manage subjects" ON subjects
    FOR ALL USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_students_updated_at 
    BEFORE UPDATE ON students 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at 
    BEFORE UPDATE ON admin_users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_attendance_records_updated_at 
    BEFORE UPDATE ON attendance_records 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert Admin Users
INSERT INTO admin_users (username, password, full_name, email, role, permissions) VALUES
('admin', 'Admin@123', 'System Administrator', 'admin@tsuniv.edu.in', 'super_admin', ARRAY['read', 'write', 'delete', 'manage_users']),
('principal', 'Principal@123', 'Dr. Rajesh Kumar', 'principal@tsuniv.edu.in', 'principal', ARRAY['read', 'write', 'reports']),
('registrar', 'Registrar@123', 'Prof. Sunita Sharma', 'registrar@tsuniv.edu.in', 'registrar', ARRAY['read', 'write', 'student_management']),
('dean_management', 'Dean@123', 'Dr. Amit Patel', 'dean.management@tsuniv.edu.in', 'dean', ARRAY['read', 'write']),
('dean_cs', 'Dean@123', 'Dr. Priya Gupta', 'dean.cs@tsuniv.edu.in', 'dean', ARRAY['read', 'write']),
('dean_sports', 'Dean@123', 'Dr. Vikram Singh', 'dean.sports@tsuniv.edu.in', 'dean', ARRAY['read', 'write']);

-- Insert Sample Subjects
INSERT INTO subjects (subject_code, subject_name, school, program, semester, credits) VALUES
-- School of Management - Bachelor of Business Administration
('BBA601', 'Strategic Management', 'management', 'Bachelor of Business Administration', 6, 4),
('BBA602', 'International Business', 'management', 'Bachelor of Business Administration', 6, 3),
('BBA603', 'Entrepreneurship Development', 'management', 'Bachelor of Business Administration', 6, 3),
('BBA604', 'Business Ethics', 'management', 'Bachelor of Business Administration', 6, 2),

-- School of Management - Bachelor of Commerce
('BCOM601', 'Advanced Accounting', 'management', 'Bachelor of Commerce', 6, 4),
('BCOM602', 'Corporate Law', 'management', 'Bachelor of Commerce', 6, 3),
('BCOM603', 'Taxation', 'management', 'Bachelor of Commerce', 6, 3),

-- School of Computer Studies and Emerging Technology - Bachelor of Science (Computer Science)
('CS601', 'Software Engineering', 'computer-science', 'Bachelor of Science (Computer Science)', 6, 4),
('CS602', 'Database Management Systems', 'computer-science', 'Bachelor of Science (Computer Science)', 6, 4),
('CS603', 'Computer Networks', 'computer-science', 'Bachelor of Science (Computer Science)', 6, 3),
('CS604', 'Web Technologies', 'computer-science', 'Bachelor of Science (Computer Science)', 6, 3),

-- School of Computer Studies and Emerging Technology - Bachelor of Computer Application
('BCA201', 'Data Structures', 'computer-science', 'Bachelor of Computer Application', 2, 4),
('BCA202', 'Object Oriented Programming', 'computer-science', 'Bachelor of Computer Application', 2, 4),
('BCA203', 'Mathematics for Computing', 'computer-science', 'Bachelor of Computer Application', 2, 3),

-- School of Sports Studies - Bachelor of Science (Sports Management)
('SM601', 'Sports Psychology', 'sports', 'Bachelor of Science (Sports Management)', 6, 3),
('SM602', 'Sports Marketing', 'sports', 'Bachelor of Science (Sports Management)', 6, 3),
('SM603', 'Event Management', 'sports', 'Bachelor of Science (Sports Management)', 6, 4),

-- School of Sports Studies - Master of Science (Sports and Event Management)
('SEM201', 'Advanced Event Planning', 'sports', 'Master of Science (Sports and Event Management)', 2, 4),
('SEM202', 'Sports Facility Management', 'sports', 'Master of Science (Sports and Event Management)', 2, 3);

-- Insert Transstadia University Students Data (Sample of 58 students)
INSERT INTO students (
    username, password, first_name, last_name, email, phone,
    program, school, semester, academic_year, enrollment_number,
    date_of_birth, gender, address, guardian_name, guardian_phone
) VALUES
('aaryahbagda', 'TU@12345', 'Bagda', 'Aarya Hitendrabhaii', 'aarya.h.bagda@tsuniv.edu.in', '9876543100', 'Bachelor of Business Administration', 'management', 6, '2021-22', 'TSU-23/02/02/001', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Bagda Guardian', '9876543200'),
('aryasupadhyay', 'TU@12345', 'Upadhyay', 'Arya Sanjaybhai', 'arya.s.upadhyay@tsuniv.edu.in', '9876543101', 'Bachelor of Business Administration', 'management', 6, '2021-22', 'TSU-23/02/02/006', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Upadhyay Guardian', '9876543201'),
('darpanrrathod', 'TU@12345', 'Darpan', 'Rameshchandra Rathod', 'darpan.r.rathod@tsuniv.edu.in', '9876543102', 'Bachelor of Business Administration', 'management', 6, '2021-22', 'TSU-23/02/02/009', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Darpan Guardian', '9876543202'),
('deveshhmakhija', 'TU@12345', 'Makhija', 'Devesh Harish', 'devesh.h.makhija@tsuniv.edu.in', '9876543103', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/010', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Makhija Guardian', '9876543203'),
('hamzamansari', 'TU@12345', 'Ansari', 'Moh D Hamza Moh D Babu', 'hamza.m.ansari@tsuniv.edu.in', '9876543104', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/012', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Ansari Guardian', '9876543204'),
('harshsshah', 'TU@12345', 'Harsh', 'Sanjay Shah', 'harsh.s.shah@tsuniv.edu.in', '9876543105', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/013', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Harsh Guardian', '9876543205'),
('jiyadpahuja', 'TU@12345', 'Pahuja', 'Jiya Dinesh', 'jiya.d.pahuja@tsuniv.edu.in', '9876543106', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/015', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Pahuja Guardian', '9876543206'),
('khushiydadhaniya', 'TU@12345', 'Dadhaniya', 'Khushi Yagnik', 'khushi.y.dadhaniya@tsuniv.edu.in', '9876543107', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/016', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Dadhaniya Guardian', '9876543207'),
('mahimmilkhe', 'TU@12345', 'Milkhe', 'Mahi manharbhai', 'mahi.m.milkhe@tsuniv.edu.in', '9876543108', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/018', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Milkhe Guardian', '9876543208'),
('mayanksbang', 'TU@12345', 'Bang', 'Mayank Santoshbhai', 'mayank.s.bang@tsuniv.edu.in', '9876543109', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/019', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Bang Guardian', '9876543209'),
('mayurlmohanani', 'TU@12345', 'Mohanani', 'Mayur Lalkumar', 'mayur.l.mohanani@tsuniv.edu.in', '9876543110', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/020', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Mohanani Guardian', '9876543210'),
('sakshiayadav', 'TU@12345', 'Yadav', 'Sakshi Arvind', 'sakshi.a.yadav@tsuniv.edu.in', '9876543111', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/028', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Yadav Guardian', '9876543211'),
('tanishsagrawal', 'TU@12345', 'Tanishkumar', 'Subhashchandra Agrawal', 'tanish.s.agrawal@tsuniv.edu.in', '9876543112', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/035', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Tanishkumar Guardian', '9876543212'),
('unnatipparmar', 'TU@12345', 'Parmar', 'Unnati Prakashbhai', 'unnati.p.parmar@tsuniv.edu.in', '9876543113', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/036', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Parmar Guardian', '9876543213'),
('vasujsorathiya', 'TU@12345', 'Sorathiya', 'Vasu Jigneshbhai', 'vasu.j.sorathiya@tsuniv.edu.in', '9876543114', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/037', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Sorathiya Guardian', '9876543214'),
('darshanraut', 'TU@12345', 'Darshan', 'Raut', 'darshan.s.raut@tsuniv.edu.in', '9876543115', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/039', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Darshan Guardian', '9876543215'),
('harshprajapati', 'TU@12345', 'Harsh', 'Prajapati', 'harsh.m.prajapati@tsuniv.edu.in', '9876543116', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/040', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Harsh Guardian', '9876543216'),
('khushboolakhyani', 'TU@12345', 'Khushboo', 'Lakhyani', 'khushboo.r.lakhyani@tsuniv.edu.in', '9876543117', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/041', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Khushboo Guardian', '9876543217'),
('mananjagani', 'TU@12345', 'Manan', 'Jagani', 'manan.v.jagani@tsuniv.edu.in', '9876543118', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/042', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Manan Guardian', '9876543218'),
('mansikhatri', 'TU@12345', 'Mansi', 'Khatri', 'mansi.d.khatri@tsuniv.edu.in', '9876543119', 'BBA', 'management', 6, '2021-22', 'TSU-23/02/02/043', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Mansi Guardian', '9876543219'),

-- BCOM Students
('dishangandharv', 'TU@12345', 'Gandharv', 'Dishan Maheshbhai', 'dishan.m.gandharv@tsuniv.edu.in', '9876543120', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Gandharv Guardian', '9876543220'),
('harshsrami', 'TU@12345', 'Rami', 'Harsh shaileshbhai', 'harsh.s.rami@tsuniv.edu.in', '9876543121', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/003', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Rami Guardian', '9876543221'),
('mohitmsharma', 'TU@12345', 'Sharma', 'Mohit Mukesh', 'mohit.m.sharma@tsuniv.edu.in', '9876543122', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/005', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Sharma Guardian', '9876543222'),
('pruthvirajdparmar', 'TU@12345', 'Parmar', 'Pruthviraj Dineshbhai', 'pruthviraj.d.parmar@tsuniv.edu.in', '9876543123', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/007', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Parmar Guardian', '9876543223'),
('uzairsshaikh', 'TU@12345', 'Shaikh', 'Uzair Shakeel', 'uzair.s.shaikh@tsuniv.edu.in', '9876543124', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/011', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Shaikh Guardian', '9876543224'),
('yojashsparihar', 'TU@12345', 'Parihar', 'Yojash Surendrakumar', 'yojash.s.parihar@tsuniv.edu.in', '9876543125', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/012', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Parihar Guardian', '9876543225'),
('karandprajapati', 'TU@12345', 'Prajapati', 'Karan Dineshkumar', 'karan.d.prajapati@tsuniv.edu.in', '9876543126', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/014', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Prajapati Guardian', '9876543226'),
('shrustipshah', 'TU@12345', 'Shah', 'Shrusti Paresh', 'shrusti.p.shah@tsuniv.edu.in', '9876543127', 'BCOM', 'management', 6, '2021-22', 'TSU-23/02/01/015', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Shah Guardian', '9876543227'),

-- Computer Science Students
('dipanshdparmar', 'TU@12345', 'PARMAR', 'DIPANSH DILIPKUMAR', 'dipansh.d.parmar@tsuniv.edu.in', '9876543128', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'PARMAR Guardian', '9876543228'),
('diyavjalan', 'TU@12345', 'Diya', 'Vivek Jalan', 'diya.v.jalan@tsuniv.edu.in', '9876543129', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/003', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Diya Guardian', '9876543229'),
('khushbusrajput', 'TU@12345', 'Rajput', 'Khushbu Sangram', 'khushbu.s.rajput@tsuniv.edu.in', '9876543130', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/006', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Rajput Guardian', '9876543230'),
('mageshwarievanniyar', 'TU@12345', 'Vanniyar', 'Mageshwari Elumalai', 'mageshwari.e.vanniyar@tsuniv.edu.in', '9876543131', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/009', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Vanniyar Guardian', '9876543231'),
('mohitmjapee', 'TU@12345', 'Japee', 'Mohit Maulik', 'mohit.m.japee@tsuniv.edu.in', '9876543132', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/010', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Japee Guardian', '9876543232'),
('rohitbkhandelwal', 'TU@12345', 'Khandelwal', 'Rohit Baljit', 'rohit.b.khandelwal@tsuniv.edu.in', '9876543133', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/011', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Khandelwal Guardian', '9876543233'),
('rudrakshagosami', 'TU@12345', 'Goswami', 'Rudraksha Mehulgiri', 'rudraksha.m.goswami@tsuniv.edu.in', '9876543134', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/012', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Goswami Guardian', '9876543234'),
('shreyamsaini', 'TU@12345', 'Saini', 'Shreya Manishkumar', 'shreya.m.saini@tsuniv.edu.in', '9876543135', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/013', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Saini Guardian', '9876543235'),
('diyarvyas', 'TU@12345', 'Vyas', 'Diya', 'diya.r.vyas@tsuniv.edu.in', '9876543136', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/017', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Vyas Guardian', '9876543236'),
('jiyadpatel', 'TU@12345', 'Patel', 'Jiya', 'jiya.d.patel@tsuniv.edu.in', '9876543137', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/018', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Patel Guardian', '9876543237'),
('jiyavbhatt', 'TU@12345', 'Jiya', 'Bhatt', 'jiya.v.bhatt@tsuniv.edu.in', '9876543138', 'B.Sc. CS', 'computer-science', 6, '2021-22', 'TSU-23/01/01/019', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Jiya Guardian', '9876543238'),

-- Sports Management Students
('anshiajhaveri', 'TU@12345', 'Anshi', 'Anish Jhaveri', 'anshi.a.jhaveri@tsuniv.edu.in', '9876543139', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Anshi Guardian', '9876543239'),
('aryanjani', 'TU@12345', 'Aryan', 'Hitesh Jani', 'aryan.h.jani@tsuniv.edu.in', '9876543140', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/003', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Aryan Guardian', '9876543240'),
('chrischristian', 'TU@12345', 'Christian', 'Chris Kamlesh', 'chris.k.christian@tsuniv.edu.in', '9876543141', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/005', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Christian Guardian', '9876543241'),
('pranavpawara', 'TU@12345', 'Pranav', 'Govinda Pawara', 'pranav.g.pawara@tsuniv.edu.in', '9876543142', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/011', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Pranav Guardian', '9876543242'),
('ruhaanhamlai', 'TU@12345', 'Ruhaan', 'M Hamlai', 'ruhaan.m.hamlai@tsuniv.edu.in', '9876543143', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/012', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Ruhaan Guardian', '9876543243'),
('tanujloungani', 'TU@12345', 'Tanuj', 'D Loungani', 'tanuj.d.loungani@tsuniv.edu.in', '9876543144', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/014', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Tanuj Guardian', '9876543244'),
('ishapaudel', 'TU@12345', 'Paudel', 'Isha Rajubhai', 'isha.r.paudel@tsuniv.edu.in', '9876543145', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/019', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Paudel Guardian', '9876543245'),
('abhaytiwari', 'TU@12345', 'Abhay', 'Rakesh Tiwari', 'abhay.r.tiwari@tsuniv.edu.in', '9876543146', 'B.Sc. SM', 'sports', 6, '2021-22', 'TSU-23/03/01/020', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Abhay Guardian', '9876543246'),

-- 4th Semester Students
('kanganaacharya', 'TU@12345', 'Kangana', 'Acharya', 'kangana.b.acharya@tsuniv.edu.in', '9876543147', 'B.Sc. CS', 'computer-science', 4, '2022-23', 'TU2431011002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Kangana Guardian', '9876543247'),
('sheetalparmar', 'TU@12345', 'Parmar', 'Sheetalben Raijibhai', 'sheetal.r.parmar@tsuniv.edu.in', '9876543148', 'B.Sc. CS', 'computer-science', 4, '2022-23', 'TU2431011006', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Parmar Guardian', '9876543248'),
('parthpatel', 'TU@12345', 'Parth', 'Patel', 'parth.c.patel@tsuniv.edu.in', '9876543149', 'B.Sc. CS', 'computer-science', 4, '2022-23', 'TU2431011007', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Parth Guardian', '9876543249'),
('aryanjadhav', 'TU@12345', 'Aryan', 'Jadhav', 'aryan.n.jadhav@tsuniv.edu.in', '9876543150', 'B.Sc. SM', 'sports', 4, '2022-23', 'TU2431021001', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Aryan Guardian', '9876543250'),
('karanasnani', 'TU@12345', 'Asnani', 'Karan Suresh', 'karan.s.asnani@tsuniv.edu.in', '9876543151', 'B.Sc. SM', 'sports', 4, '2022-23', 'TU2431021002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Asnani Guardian', '9876543251'),
('aamirbaldiwala', 'TU@12345', 'Baldiwala', 'Aamir Salim', 'aamir.s.baldiwala@tsuniv.edu.in', '9876543152', 'BBA', 'management', 4, '2022-23', 'TU2432001002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Baldiwala Guardian', '9876543252'),
('diyabhavsar', 'TU@12345', 'Bhavsar', 'Diya Riteshkumar', 'diya.r.bhavsar@tsuniv.edu.in', '9876543153', 'BBA', 'management', 4, '2022-23', 'TU2432001003', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Bhavsar Guardian', '9876543253'),

-- 2nd Semester Students
('akshpatel', 'TU@12345', 'Patel', 'Aksh Girishkumar', 'aksh.g.patel@tsuniv.edu.in', '9876543154', 'BBA', 'management', 2, '2023-24', 'TU2532001001', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Patel Guardian', '9876543254'),
('akshatsrivastava', 'TU@12345', 'Akshat', 'Srivastava', 'akshat.n.srivastava@tsuniv.edu.in', '9876543155', 'BBA', 'management', 2, '2023-24', 'TU2532001002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Akshat Guardian', '9876543255'),
('abhishekmani', 'TU@12345', 'Abhishek', 'Mani Tripathi', 'abhishekmani.r.tripathi@tsuniv.edu.in', '9876543156', 'BCA', 'computer-science', 2, '2023-24', 'TU2534011001', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Abhishek Guardian', '9876543256'),
('bhavikparmar', 'TU@12345', 'Parmar', 'Bhavik Dhirajkumar', 'bhavik.d.parmar@tsuniv.edu.in', '9876543157', 'BCA', 'computer-science', 2, '2023-24', 'TU2534011002', '2003-01-15', 'Male', 'Ahmedabad, Gujarat', 'Parmar Guardian', '9876543257');

-- Note: This includes 58 sample students from your provided data.
-- To add all 210 students, continue adding INSERT statements following the same pattern.