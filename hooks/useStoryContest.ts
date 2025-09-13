'use client';

import { useState, useEffect } from 'react';

export function useStoryContest() {
  const [submission, setSubmission] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSubmission = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/storytelling-contest/me');
      const data = await response.json();
      
      if (response.ok) {
        setSubmission(data.submission);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch submission');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmission();
  }, []);

  return {
    submission,
    isLoading,
    error,
    refetch: fetchSubmission
  };
}