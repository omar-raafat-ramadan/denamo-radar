import type { User } from '../types/User';

// Department ids match `mockDepartments` in the departments feature.
export const mockUsers: User[] = [
    { id: 'u-11', name: 'System Admin', email: 'admin@yourparts.com', role: 'admin', departmentId: 'dept-mdm', isActive: true },
    { id: 'u-1', name: 'Mona Adel', email: 'mona.adel@yourparts.com', role: 'department_hod', departmentId: 'dept-sales', isActive: true },
    { id: 'o-1', name: 'Ahmed Samir', email: 'ahmed.samir@yourparts.com', role: 'department_hod', departmentId: 'dept-fulfilment', isActive: true },
    { id: 'u-9', name: 'Dina Salah', email: 'dina.salah@yourparts.com', role: 'department_hod', departmentId: 'dept-finance', isActive: true },
    { id: 'u-10', name: 'Hesham Fouda', email: 'hesham.fouda@yourparts.com', role: 'tech_hod', departmentId: 'dept-mdm', isActive: true },
    { id: 'o-2', name: 'Nadia Farouk', email: 'nadia.farouk@yourparts.com', role: 'product_owner', departmentId: 'dept-mdm', isActive: true },
    { id: 'u-12', name: 'Tarek Anwar', email: 'tarek.anwar@yourparts.com', role: 'engineering_manager', departmentId: 'dept-mdm', isActive: true },
    { id: 'o-3', name: 'Youssef Tarek', email: 'youssef.tarek@yourparts.com', role: 'developer', departmentId: 'dept-mdm', isActive: true },
    { id: 'o-4', name: 'Laila Hamdy', email: 'laila.hamdy@yourparts.com', role: 'qa_engineer', departmentId: 'dept-mdm', isActive: true },
    { id: 'u-13', name: 'Rana Ezzat', email: 'rana.ezzat@yourparts.com', role: 'hod_delegate', departmentId: 'dept-fulfilment', isActive: true },
    { id: 'u-2', name: 'Omar Hassan', email: 'omar.hassan@yourparts.com', role: 'requester', departmentId: 'dept-logistics', isActive: true },
    { id: 'u-3', name: 'Salma Nabil', email: 'salma.nabil@yourparts.com', role: 'requester', departmentId: 'dept-hr', isActive: true },
    { id: 'u-4', name: 'Karim Mostafa', email: 'karim.mostafa@yourparts.com', role: 'requester', departmentId: 'dept-procurement', isActive: true },
    { id: 'u-14', name: 'Mahmoud Ali', email: 'mahmoud.ali@yourparts.com', role: 'requester', departmentId: 'dept-finance', isActive: false },
];
