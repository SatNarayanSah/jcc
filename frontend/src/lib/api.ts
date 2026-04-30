/**
 * API Client for Nepal CMS Backend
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
}

interface GetUsersResponse {
  users: User[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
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
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    // Add authorization header if token exists
    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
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
export type { ApiResponse, LoginRequest, LoginResponse, CreateUserRequest, User, GetUsersResponse };
