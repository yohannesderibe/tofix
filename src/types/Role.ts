export interface Role {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  status?: string; // Add optional 'status' if you want to use it
  privileges?: string[];
}

