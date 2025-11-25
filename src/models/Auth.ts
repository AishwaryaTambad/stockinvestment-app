export interface Login {
  id?: number;
  username: string;
  password: number;
}

export interface Registration {
  id?: number;
  name: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
}
