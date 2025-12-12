'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Filter, X } from 'lucide-react';

export default function JobFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [locations, setLocations] = useState([]);
  const [jobTitles, setJobTitles] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || 'all');
  const [selectedJobTitle, setSelectedJobTitle] = useState(searchParams.get('jobTitle') || 'all');
  const [loading, setLoading] = useState(true);

  // Fetch filter options on component mount
  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const response = await fetch('/api/jobs', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ action: 'getFilterOptions' }),
        });
        
        if (response.ok) {
          const data = await response.json();
          setLocations(data.locations);
          setJobTitles(data.jobTitles);
        }
      } catch (error) {
        console.error('Error fetching filter options:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilterOptions();
  }, []);

  // Update URL when filters change
  const updateFilters = (location, jobTitle) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (location && location !== 'all') {
      params.set('location', location);
    } else {
      params.delete('location');
    }
    
    if (jobTitle && jobTitle !== 'all') {
      params.set('jobTitle', jobTitle);
    } else {
      params.delete('jobTitle');
    }
    
    // Reset to first page when filters change
    params.delete('page');
    
    const newUrl = params.toString() ? `?${params.toString()}` : '';
    router.push(`/${newUrl}`);
  };

  const handleLocationChange = (value) => {
    setSelectedLocation(value);
    updateFilters(value, selectedJobTitle);
  };

  const handleJobTitleChange = (value) => {
    setSelectedJobTitle(value);
    updateFilters(selectedLocation, value);
  };

  const clearFilters = () => {
    setSelectedLocation('all');
    setSelectedJobTitle('all');
    router.push('/');
  };

  const hasActiveFilters = selectedLocation !== 'all' || selectedJobTitle !== 'all';

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </div>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4 mr-1" />
              Clear
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Location Filter */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Location
            </label>
            <Select value={selectedLocation} onValueChange={handleLocationChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map((location) => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Job Title Filter */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Job Title
            </label>
            <Select value={selectedJobTitle} onValueChange={handleJobTitleChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select job title" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Job Titles</SelectItem>
                {jobTitles.map((title) => (
                  <SelectItem key={title} value={title}>
                    {title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}