
export interface User {
  email: string;
  passwordHash: string;
  profilePicture?: string;
  name?: string;
  isAdmin?: boolean;
}

export interface ToastState {
  show: boolean;
  message: string;
  type: 'info' | 'success' | 'error';
}

export type AspectRatio = "1:1" | "9:16" | "16:9";