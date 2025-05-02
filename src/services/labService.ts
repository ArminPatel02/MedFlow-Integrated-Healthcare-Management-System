
import axios from 'axios';

// Base API URL - replace with your actual API endpoint
const API_URL = 'https://api.yourhealthcareapp.com/api';

// Types for lab data
export interface LabTest {
  id: string;
  patientName: string;
  patientId: string;
  testName: string;
  date: string;
  status: 'Pending' | 'Complete' | 'In Progress';
  priority: 'Normal' | 'High' | 'Urgent';
  results?: string;
}

export interface LabStats {
  pendingTests: number;
  completedToday: number;
  highPriority: number;
  sampleCapacity: number;
}

// API functions
export const fetchLabTests = async (): Promise<LabTest[]> => {
  try {
    // For development/demo - fallback to mock data if API call fails
    const response = await axios.get(`${API_URL}/lab-tests`);
    return response.data;
  } catch (error) {
    console.error("Error fetching lab tests", error);
    // Return mock data for development
    return [
      { id: "LT001", patientName: "John Doe", patientId: "PT-1001", testName: "Blood Test", date: "2025-05-02", status: "Pending", priority: "Normal" },
      { id: "LT002", patientName: "Sarah Johnson", patientId: "PT-1002", testName: "Urinalysis", date: "2025-05-01", status: "Complete", priority: "Normal" },
      { id: "LT003", patientName: "Michael Chen", patientId: "PT-1003", testName: "Cholesterol Panel", date: "2025-05-02", status: "Pending", priority: "High" },
      { id: "LT004", patientName: "Emma Wilson", patientId: "PT-1004", testName: "X-Ray", date: "2025-05-01", status: "In Progress", priority: "Urgent" },
      { id: "LT005", patientName: "David Brown", patientId: "PT-1005", testName: "CT Scan", date: "2025-05-03", status: "Pending", priority: "High" }
    ];
  }
};

export const fetchLabStats = async (): Promise<LabStats> => {
  try {
    const response = await axios.get(`${API_URL}/lab-stats`);
    return response.data;
  } catch (error) {
    console.error("Error fetching lab stats", error);
    // Return mock data for development
    return {
      pendingTests: 12,
      completedToday: 8,
      highPriority: 3,
      sampleCapacity: 45
    };
  }
};

export const updateTestStatus = async (testId: string, status: string): Promise<void> => {
  try {
    await axios.patch(`${API_URL}/lab-tests/${testId}`, { status });
  } catch (error) {
    console.error("Error updating test status", error);
    // For development, just log the action
    console.log(`Status update for test ${testId} to ${status}`);
  }
};
