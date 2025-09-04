import axios from 'axios';
import { Article } from '../types/article';
import { auth } from './firebase';
import type { GradeType } from '../types/gradeType';

class ApiService {
  private apiUrl: string;

  constructor() {
    this.apiUrl = import.meta.env.VITE_BACK_URL || 'http://localhost:3000/api';
  }

  async getLatestArticle(country: string) {
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const { data } = await axios.get(`${this.apiUrl}/articles/latest/${country}`, { headers });
      return Article.fromJSON(data);
    } catch (error) {
      console.error(error);
      throw new Error('Error fetching latest article');
    }
  }

  async getOldestArticle(country: string) {
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const { data } = await axios.get(`${this.apiUrl}/articles/oldest/${country}`, { headers });
      return Article.fromJSON(data);
    } catch (error) {
      console.error(error);
      throw new Error('Error fetching latest article');
    }
  }

  async getTags() {
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const { data } = await axios.get(`${this.apiUrl}/data/tags`, { headers });
      return data;
    } catch (error) {
      console.error('Error fetching tags:', error);
      return [];
    }
  }

  async getCountries() {
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const { data } = await axios.get(`${this.apiUrl}/data/countries`, { headers });
      return data;
    } catch (error) {
      console.error('Error fetching countries:', error);
      return [];
    }
  }

  async sendGrade(articleId: string, grade: GradeType, tags: string[]) {
    try {
      const token = await auth.currentUser?.getIdToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      const body = {
        article_id: articleId,
        grade: grade.toString(),
        tags: tags,
        moderator: auth.currentUser?.email?.split("@")[0] || '',
      };
      const { data } = await axios.post(`${this.apiUrl}/articles/grade`, body, { headers });
      return data;
    } catch (error) {
      console.error('Error sending grade:', error);
      throw new Error('Failed to send grade');
    }
  }
}

export const apiService = new ApiService();