import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Child } from '../types';
import { useAuth } from './useAuth';

export function useChild() {
  const { user } = useAuth();
  const [child, setChild] = useState<Child | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setChild(null);
      setLoading(false);
      return;
    }
    fetchChild();
  }, [user]);

  const fetchChild = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('children')
      .select('*')
      .limit(1)
      .single();

    if (error || !data) {
      setChild(null);
    } else {
      setChild(data as Child);
    }
    setLoading(false);
  };

  return { child, loading, refetch: fetchChild };
}
