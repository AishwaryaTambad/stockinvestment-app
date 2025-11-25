import axios from "axios";
import type { Registration } from "../models/Auth";
// import { BASE_API_URL } from "../constants/apiEndpoints";

const API_URL = '/signUp';

// export const getStudents = () => axios.get<Student[]>(API_URL);
// export const getStudentById = (id: number) =>
//   axios.get<Student>(`${API_URL}/${id}`);
export const createUser = async (userDetails: Registration) => {
  try {
    const response = await axios.post(API_URL, userDetails);
    return response.data;
  } catch (error: any) {
    throw error;
  }
};
// export const updateStudent = (student: Student) =>
//   axios.put(`${API_URL}/${student.id}`, student);
// export const deleteStudent = (id: number) => axios.delete(`${API_URL}/${id}`);
