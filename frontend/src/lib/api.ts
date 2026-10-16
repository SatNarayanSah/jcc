/**
 * API Client for Janakpur Community College CMS Backend
 * Handles all communication with the backend API
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  meta?: any;
}

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  user: {
    id: string;
    username: string;
    role: string;
    email: string;
    mobile: string;
    profilePhoto?: string;
    mustChangePassword?: boolean;
  };
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

interface CreateUserRequest {
  username: string;
  password: string;
  email: string;
  mobile?: string;
  role: string;
}

interface User {
  id: string;
  username: string;
  email: string;
  mobile?: string;
  role: string;
  isActive: boolean;
  profilePhoto?: string;
  mustChangePassword?: boolean;
}

interface GetUsersResponse {
  users: User[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Academic
interface AcademicYear {
  id: string;
  yearBS: string;
  yearAD: string;
  startDateBS: string;
  endDateBS: string;
  startDateAD: string;
  endDateAD: string;
  isCurrent: boolean;
  notes?: string | null;
}

interface Department {
  id: string;
  name: string;
  code?: string | null;
  isActive?: boolean;
}

interface Program {
  id: string;
  name: string;
  code: string;
  faculty?: string | null;
  affiliation?: string | null;
  durationYears?: number;
  totalSemesters?: number | null;
  isActive?: boolean;
  department?: Department | null;
}

interface Course {
  id: string;
  name: string;
  code: string;
  year: number;
  semester?: number | null;
  creditHours?: number;
  fullMarks?: number;
  passMarks?: number;
  isActive?: boolean;
  program?: Program | null;
}

interface ClassEntity {
  id: string;
  year: number;
  semester?: number | null;
  section: string;
  shift?: string | null;
  capacity?: number;
  roomNumber?: string | null;
  program?: Program | null;
  academicYear?: AcademicYear | null;
  classTeacher?: any;
}

// Admission
interface Inquiry {
  id: string;
  name?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  program?: string;
  status?: string;
  remarks?: string | null;
  createdAt?: string;
}

interface Application {
  id: string;
  fullName?: string;
  email?: string;
  phone?: string;
  program?: string;
  status?: string;
  createdAt?: string;
}

// Students
interface Student {
  id: string;
  rollNumber: string;
  fullNameEn: string;
  status?: string;
  currentYear?: number | null;
  currentSemester?: number | null;
  program?: Program | null;
  currentClass?: ClassEntity | null;
  user?: User | null;
}

// Attendance
interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  dateBS: string;
  dateAD: string;
  status: string;
}

// Exams
interface Exam {
  id: string;
  name?: string;
  program?: Program | null;
  class?: ClassEntity | null;
  status?: string;
  isPublished?: boolean;
  createdAt?: string;
}

// Facilities / Inventory
interface Room {
  id: string;
  roomNumber?: string;
  type?: string;
  capacity?: number;
  occupied?: number;
  status?: string;
}

interface Vehicle {
  id: string;
  name?: string;
  vehicleNumber?: string;
  type?: string;
  status?: string;
}

interface Asset {
  id: string;
  name: string;
  category?: string;
  qty?: number;
  status?: string;
}

// Finance
interface FeeStructure {
  id: string;
  name?: string;
  amount?: number;
  program?: Program | null;
}

interface Payment {
  id: string;
  amount: number;
  method?: string;
  studentId?: string;
  createdAt?: string;
}

// Library
interface Book {
  id: string;
  title?: string;
  name?: string;
  author?: string;
  category?: string;
  status?: string;
}

// Notices
interface Notice {
  id: string;
  title: string;
  content: string;
  createdAt?: string;
}

// Reports / Settings / Staff
interface DashboardStats {
  [key: string]: any;
}

interface CollegeSettings {
  [key: string]: any;
}

interface Staff {
  id: string;
  fullName?: string;
  department?: string;
  designation?: string;
  status?: string;
  user?: User | null;
}

class ApiClient {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor() {
    this.loadTokens();
  }

  private loadTokens(): void {
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("accessToken");
      this.refreshToken = localStorage.getItem("refreshToken");
    }
  }

  private saveTokens(accessToken: string, refreshToken: string): void {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    if (typeof window !== "undefined") {
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
    }
  }

  private clearTokens(): void {
    this.accessToken = null;
    this.refreshToken = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }
  }

  private async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (options.headers) {
      Object.assign(headers, options.headers as any);
    }

    // Add authorization header if token exists
    if (this.accessToken) {
      headers["Authorization"] = `Bearer ${this.accessToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      // Handle token expiration
      if (response.status === 401 && this.refreshToken) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          // Retry the request with new token
          return this.request<T>(endpoint, options);
        }
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP Error: ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.request<ApiResponse<LoginResponse>>(
      "/auth/login",
      {
        method: "POST",
        body: JSON.stringify(credentials),
      }
    );

    if (response.data) {
      this.saveTokens(response.data.accessToken, response.data.refreshToken);
      return response.data;
    }

    throw new Error("Login failed");
  }

  async logout(): Promise<void> {
    try {
      await this.request("/auth/logout", {
        method: "POST",
      });
    } finally {
      this.clearTokens();
    }
  }

  async refreshAccessToken(): Promise<boolean> {
    if (!this.refreshToken) return false;

    try {
      const response = await this.request<ApiResponse<{ accessToken: string }>>(
        "/auth/refresh",
        {
          method: "POST",
          body: JSON.stringify({ refreshToken: this.refreshToken }),
        }
      );

      if (response.data?.accessToken) {
        this.accessToken = response.data.accessToken;
        if (typeof window !== "undefined") {
          localStorage.setItem("accessToken", response.data.accessToken);
        }
        return true;
      }
    } catch (error) {
      this.clearTokens();
    }

    return false;
  }

  async getProfile(): Promise<User> {
    const response = await this.request<ApiResponse<User>>(
      "/auth/me",
      {
        method: "GET",
      }
    );

    if (response.data) {
      return response.data;
    }

    throw new Error("Failed to fetch profile");
  }

  async getUsers(filters?: {
    page?: number;
    limit?: number;
    role?: string;
    isActive?: boolean;
    search?: string;
  }): Promise<GetUsersResponse> {
    const searchParams = new URLSearchParams();
    if (filters?.page) searchParams.append("page", String(filters.page));
    if (filters?.limit) searchParams.append("limit", String(filters.limit));
    if (filters?.role) searchParams.append("role", filters.role);
    if (filters?.isActive !== undefined) searchParams.append("isActive", String(filters.isActive));
    if (filters?.search) searchParams.append("search", filters.search);

    const queryString = searchParams.toString();
    const url = queryString ? `/users?${queryString}` : "/users";

    // Backend may return either:
    // - data: { users, page, limit, total, totalPages }
    // - data: User[] with pagination in meta
    const response = await this.request<ApiResponse<any>>(url, {
      method: "GET",
    });

    if (response.data) {
      // Shape A: { users: [...] }
      if (typeof response.data === "object" && Array.isArray(response.data.users)) {
        return response.data as GetUsersResponse;
      }

      // Shape B: data is the array of users
      if (Array.isArray(response.data)) {
        const meta = response.meta || {};
        return {
          users: response.data as User[],
          page: Number(meta.page) || 1,
          limit: Number(meta.limit) || (response.data as User[]).length,
          total: Number(meta.total) || (response.data as User[]).length,
          totalPages: Number(meta.totalPages) || 1,
        };
      }
    }

    throw new Error("Failed to fetch users");
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    const response = await this.request<ApiResponse<User>>(
      "/users",
      {
        method: "POST",
        body: JSON.stringify(userData),
      }
    );

    if (response.data) {
      return response.data;
    }

    throw new Error("Failed to create user");
  }

  async getUserById(id: string): Promise<User> {
    const response = await this.request<ApiResponse<User>>(
      `/users/${id}`,
      {
        method: "GET",
      }
    );

    if (response.data) {
      return response.data;
    }

    throw new Error("Failed to fetch user");
  }

  async updateUser(id: string, userData: Partial<User>): Promise<User> {
    const response = await this.request<ApiResponse<User>>(
      `/users/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(userData),
      }
    );

    if (response.data) {
      return response.data;
    }

    throw new Error("Failed to update user");
  }

  async deleteUser(id: string): Promise<void> {
    await this.request(`/users/${id}`, {
      method: "DELETE",
    });
  }

  async resetPassword(id: string, newPassword: string) {
    await this.request(`/users/${id}/reset-password`, {
      method: "POST",
      body: JSON.stringify({ newPassword }),
    });
  }

  async verifyEmail(token: string): Promise<void> {
    await this.request(`/auth/verify-email?token=${token}`, {
      method: "GET",
    });
  }

  async resendVerification(email: string): Promise<void> {
    await this.request("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  }

  async forgotPassword(email: string): Promise<void> {
    await this.request("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  }

  async resetPasswordSubmit(token: string, newPassword: string): Promise<void> {
    await this.request("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ token, newPassword }),
    });
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<LoginResponse> {
    const response = await this.request<ApiResponse<LoginResponse>>("/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ currentPassword, newPassword }),
    });

    if (response.data) {
      this.saveTokens(response.data.accessToken, response.data.refreshToken);
      return response.data;
    }

    throw new Error("Failed to change password");
  }

  // Academic
  async getAcademicYears(): Promise<AcademicYear[]> {
    const response = await this.request<ApiResponse<AcademicYear[]>>("/academic/academic-years", { method: "GET" });
    return response.data || [];
  }

  async createAcademicYear(data: Partial<AcademicYear>): Promise<AcademicYear> {
    const response = await this.request<ApiResponse<AcademicYear>>("/academic/academic-years", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (!response.data) throw new Error("Failed to create academic year");
    return response.data;
  }

  async setCurrentAcademicYear(id: string): Promise<void> {
    await this.request(`/academic/academic-years/${id}/set-current`, { method: "PATCH" });
  }

  async getAcademicPrograms(filters?: Record<string, string>): Promise<Program[]> {
    const searchParams = new URLSearchParams(filters || {});
    const url = searchParams.toString() ? `/academic/programs?${searchParams.toString()}` : "/academic/programs";
    const response = await this.request<ApiResponse<Program[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async getPublicPrograms(filters?: Record<string, string>): Promise<Program[]> {
    const searchParams = new URLSearchParams(filters || {});
    const url = searchParams.toString() ? `/public/programs?${searchParams.toString()}` : "/public/programs";
    const response = await this.request<ApiResponse<Program[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createAcademicProgram(data: Partial<Program>): Promise<Program> {
    const response = await this.request<ApiResponse<Program>>("/academic/programs", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (!response.data) throw new Error("Failed to create program");
    return response.data;
  }

  async getAcademicCourses(programId?: string): Promise<Course[]> {
    const url = programId ? `/academic/courses?programId=${encodeURIComponent(programId)}` : "/academic/courses";
    const response = await this.request<ApiResponse<Course[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createAcademicCourse(data: Partial<Course>): Promise<Course> {
    const response = await this.request<ApiResponse<Course>>("/academic/courses", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (!response.data) throw new Error("Failed to create course");
    return response.data;
  }

  async getAcademicClasses(filters?: { programId?: string; academicYearId?: string }): Promise<ClassEntity[]> {
    const sp = new URLSearchParams();
    if (filters?.programId) sp.append("programId", filters.programId);
    if (filters?.academicYearId) sp.append("academicYearId", filters.academicYearId);
    const url = sp.toString() ? `/academic/classes?${sp.toString()}` : "/academic/classes";
    const response = await this.request<ApiResponse<ClassEntity[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createAcademicClass(data: Partial<ClassEntity>): Promise<ClassEntity> {
    const response = await this.request<ApiResponse<ClassEntity>>("/academic/classes", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (!response.data) throw new Error("Failed to create class");
    return response.data;
  }

  async getDepartments(): Promise<Department[]> {
    const response = await this.request<ApiResponse<Department[]>>("/academic/departments", { method: "GET" });
    return response.data || [];
  }

  async createDepartment(data: Partial<Department>): Promise<Department> {
    const response = await this.request<ApiResponse<Department>>("/academic/departments", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (!response.data) throw new Error("Failed to create department");
    return response.data;
  }

  // Admission
  async submitAdmissionApplication(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/admission/apply", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async submitAdmissionInquiry(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/admission/inquire", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async getInquiries(filters?: Record<string, string>): Promise<{ inquiries: Inquiry[]; meta?: any }> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/admission/inquiries?${sp.toString()}` : "/admission/inquiries";
    const response = await this.request<ApiResponse<Inquiry[]>>(url, { method: "GET" });
    return { inquiries: response.data || [], meta: response.meta };
  }

  async updateInquiryStatus(id: string, data: { status: string; remarks?: string; followUpDateBS?: string }): Promise<Inquiry> {
    const response = await this.request<ApiResponse<Inquiry>>(`/admission/inquiries/${id}/status`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
    if (!response.data) throw new Error("Failed to update inquiry");
    return response.data;
  }

  async getApplications(filters?: Record<string, string>): Promise<{ applications: Application[]; meta?: any }> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/admission/applications?${sp.toString()}` : "/admission/applications";
    const response = await this.request<ApiResponse<Application[]>>(url, { method: "GET" });
    return { applications: response.data || [], meta: response.meta };
  }

  async generateMeritList(programId: string, totalSeats?: number): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/admission/applications/merit-list", {
      method: "POST",
      body: JSON.stringify({ programId, totalSeats }),
    });
    return response.data;
  }

  async admitStudent(data: { applicationId: string; classId: string; scholarshipType?: string; scholarshipAmount?: number }): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/admission/applications/admit", {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.data;
  }

  // Attendance
  async getAttendance(filters?: Record<string, string>): Promise<any> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/attendance?${sp.toString()}` : "/attendance";
    const response = await this.request<ApiResponse<any>>(url, { method: "GET" });
    return response.data;
  }

  async markAttendance(data: { classId: string; dateBS: string; dateAD: string; attendanceData: any[] }): Promise<void> {
    await this.request("/attendance", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getAttendanceReport(params: { studentId: string; startDateBS: string; endDateBS: string }): Promise<any> {
    const sp = new URLSearchParams(params as any);
    const response = await this.request<ApiResponse<any>>(`/attendance/report?${sp.toString()}`, { method: "GET" });
    return response.data;
  }

  // Exams
  async getExams(filters?: Record<string, string>): Promise<Exam[]> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/exams?${sp.toString()}` : "/exams";
    const response = await this.request<ApiResponse<Exam[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createExam(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/exams", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async enterMarks(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/exams/marks", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async getResults(studentId?: string, examId?: string): Promise<any> {
    const sp = new URLSearchParams();
    if (studentId) sp.append("studentId", studentId);
    if (examId) sp.append("examId", examId);
    const url = sp.toString() ? `/exams/results?${sp.toString()}` : "/exams/results";
    const response = await this.request<ApiResponse<any>>(url, { method: "GET" });
    return response.data;
  }

  async publishResult(examId: string): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/exams/${examId}/publish`, { method: "PATCH" });
    return response.data;
  }

  // Facilities / Inventory
  async getRooms(): Promise<Room[]> {
    const response = await this.request<ApiResponse<Room[]>>("/facilities/rooms", { method: "GET" });
    return response.data || [];
  }

  async createRoom(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/facilities/rooms", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async getVehicles(): Promise<Vehicle[]> {
    const response = await this.request<ApiResponse<Vehicle[]>>("/facilities/vehicles", { method: "GET" });
    return response.data || [];
  }

  async createVehicle(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/facilities/vehicles", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async getAssets(): Promise<Asset[]> {
    const response = await this.request<ApiResponse<Asset[]>>("/facilities/assets", { method: "GET" });
    return response.data || [];
  }

  async createAsset(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/facilities/assets", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  // Finance
  async getFeeStructures(filters?: Record<string, string>): Promise<FeeStructure[]> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/finance/fee-structures?${sp.toString()}` : "/finance/fee-structures";
    const response = await this.request<ApiResponse<FeeStructure[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createFeeStructure(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/finance/fee-structures", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async getPayments(filters?: Record<string, string>): Promise<Payment[]> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/finance/payments?${sp.toString()}` : "/finance/payments";
    const response = await this.request<ApiResponse<Payment[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async collectPayment(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/finance/payments", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async getPaymentById(id: string): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/finance/payments/${id}`, { method: "GET" });
    return response.data;
  }

  async getStudentDue(studentId: string): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/finance/students/${studentId}/due`, { method: "GET" });
    return response.data;
  }

  // Library
  async getBooks(filters?: Record<string, string>): Promise<Book[]> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/library/books?${sp.toString()}` : "/library/books";
    const response = await this.request<ApiResponse<Book[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createBook(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/library/books", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async issueBook(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/library/books/issue", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async returnBook(recordId: string, data?: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/library/books/return/${recordId}`, {
      method: "PATCH",
      body: JSON.stringify(data || {}),
    });
    return response.data;
  }

  // Notices
  async getNotices(filters?: Record<string, string>): Promise<Notice[]> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/notices?${sp.toString()}` : "/notices";
    const response = await this.request<ApiResponse<Notice[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createNotice(data: { title: string; content: string }): Promise<Notice> {
    const response = await this.request<ApiResponse<Notice>>("/notices", { method: "POST", body: JSON.stringify(data) });
    if (!response.data) throw new Error("Failed to create notice");
    return response.data;
  }

  async deleteNotice(id: string): Promise<void> {
    await this.request(`/notices/${id}`, { method: "DELETE" });
  }

  // Program module (departments/programs/courses)
  async getDepartments(): Promise<Department[]> {
    const response = await this.request<ApiResponse<Department[]>>("/program/departments", { method: "GET" });
    return response.data || [];
  }

  async createDepartment(data: Partial<Department>): Promise<Department> {
    const response = await this.request<ApiResponse<Department>>("/program/departments", { method: "POST", body: JSON.stringify(data) });
    if (!response.data) throw new Error("Failed to create department");
    return response.data;
  }

  async getPrograms(filters?: { departmentId?: string }): Promise<Program[]> {
    const sp = new URLSearchParams();
    if (filters?.departmentId) sp.append("departmentId", filters.departmentId);
    const url = sp.toString() ? `/program/programs?${sp.toString()}` : "/program/programs";
    const response = await this.request<ApiResponse<Program[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createProgram(data: Partial<Program>): Promise<Program> {
    const response = await this.request<ApiResponse<Program>>("/program/programs", { method: "POST", body: JSON.stringify(data) });
    if (!response.data) throw new Error("Failed to create program");
    return response.data;
  }

  async getCourses(filters?: { programId?: string }): Promise<Course[]> {
    const sp = new URLSearchParams();
    if (filters?.programId) sp.append("programId", filters.programId);
    const url = sp.toString() ? `/program/courses?${sp.toString()}` : "/program/courses";
    const response = await this.request<ApiResponse<Course[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createCourse(data: Partial<Course>): Promise<Course> {
    const response = await this.request<ApiResponse<Course>>("/program/courses", { method: "POST", body: JSON.stringify(data) });
    if (!response.data) throw new Error("Failed to create course");
    return response.data;
  }

  // Reports / Settings
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await this.request<ApiResponse<DashboardStats>>("/reports/dashboard-stats", { method: "GET" });
    return response.data || {};
  }

  async getSettings(): Promise<CollegeSettings> {
    const response = await this.request<ApiResponse<CollegeSettings>>("/settings", { method: "GET" });
    return response.data || {};
  }

  async updateSettings(data: any): Promise<CollegeSettings> {
    const response = await this.request<ApiResponse<CollegeSettings>>("/settings", { method: "PUT", body: JSON.stringify(data) });
    return response.data || {};
  }

  // Staff
  async getStaff(filters?: Record<string, string>): Promise<Staff[]> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/staff?${sp.toString()}` : "/staff";
    const response = await this.request<ApiResponse<Staff[]>>(url, { method: "GET" });
    return response.data || [];
  }

  async createStaff(data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>("/staff", { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  async updateStaff(id: string, data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/staff/${id}`, { method: "PUT", body: JSON.stringify(data) });
    return response.data;
  }

  // Students
  async getStudents(filters?: Record<string, string>): Promise<{ students: Student[]; meta?: any }> {
    const sp = new URLSearchParams(filters || {});
    const url = sp.toString() ? `/students?${sp.toString()}` : "/students";
    const response = await this.request<ApiResponse<Student[]>>(url, { method: "GET" });
    return { students: response.data || [], meta: response.meta };
  }

  async getStudentById(id: string): Promise<Student> {
    const response = await this.request<ApiResponse<Student>>(`/students/${id}`, { method: "GET" });
    if (!response.data) throw new Error("Failed to fetch student");
    return response.data;
  }

  async updateStudent(id: string, data: any): Promise<Student> {
    const response = await this.request<ApiResponse<Student>>(`/students/${id}`, { method: "PUT", body: JSON.stringify(data) });
    if (!response.data) throw new Error("Failed to update student");
    return response.data;
  }

  async getStudentIdCard(id: string): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/students/${id}/id-card`, { method: "GET" });
    return response.data;
  }

  async getStudentResultsById(id: string): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/students/${id}/results`, { method: "GET" });
    return response.data;
  }

  async getStudentAttendanceById(id: string): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/students/${id}/attendance`, { method: "GET" });
    return response.data;
  }

  async promoteStudent(id: string, data: any): Promise<any> {
    const response = await this.request<ApiResponse<any>>(`/students/${id}/promote`, { method: "POST", body: JSON.stringify(data) });
    return response.data;
  }

  isAuthenticated(): boolean {

    return !!this.accessToken;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

// Export types
export type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  CreateUserRequest,
  User,
  GetUsersResponse,
  AcademicYear,
  Department,
  Program,
  Course,
  ClassEntity,
  Inquiry,
  Application,
  Student,
  AttendanceRecord,
  Exam,
  Room,
  Vehicle,
  Asset,
  FeeStructure,
  Payment,
  Book,
  Notice,
  DashboardStats,
  CollegeSettings,
  Staff,
};
