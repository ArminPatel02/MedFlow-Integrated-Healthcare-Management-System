
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchLabTests, fetchLabStats, updateTestStatus } from '@/services/labService';
import { toast } from '@/components/ui/use-toast';

export const useLabData = () => {
  const queryClient = useQueryClient();

  // Fetch lab tests
  const { 
    data: labTests = [], 
    isLoading: isLoadingTests, 
    error: testsError 
  } = useQuery({
    queryKey: ['labTests'],
    queryFn: fetchLabTests
  });

  // Fetch lab statistics
  const { 
    data: labStats, 
    isLoading: isLoadingStats, 
    error: statsError 
  } = useQuery({
    queryKey: ['labStats'],
    queryFn: fetchLabStats
  });

  // Update test status mutation
  const { mutate: updateStatus } = useMutation({
    mutationFn: ({ testId, status }: { testId: string; status: string }) => 
      updateTestStatus(testId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['labTests'] });
      queryClient.invalidateQueries({ queryKey: ['labStats'] });
      toast({
        title: "Test status updated",
        description: "The test status has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update failed",
        description: "Failed to update test status. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Filter tests by status
  const getPendingTests = () => labTests.filter(test => test.status === 'Pending');
  const getCompletedTests = () => labTests.filter(test => test.status === 'Complete');
  const getInProgressTests = () => labTests.filter(test => test.status === 'In Progress');
  const getHighPriorityTests = () => labTests.filter(test => test.priority === 'High' || test.priority === 'Urgent');

  return {
    labTests,
    labStats,
    isLoading: isLoadingTests || isLoadingStats,
    error: testsError || statsError,
    updateStatus,
    getPendingTests,
    getCompletedTests,
    getInProgressTests,
    getHighPriorityTests
  };
};
