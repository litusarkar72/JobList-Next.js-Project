'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import JobCard from './JobCard';
import JobFilters from './JobFilters';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { Loader2, Briefcase, Search } from 'lucide-react';

function JobListingContent() {
  const searchParams = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    hasMore: false
  });


  const currentLocation = searchParams.get('location') || 'all';
  const currentJobTitle = searchParams.get('jobTitle') || 'all';
  const currentPage = parseInt(searchParams.get('page')) || 1;


  const fetchJobs = async () => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams();
      
      if (currentLocation && currentLocation !== 'all') {
        params.set('location', currentLocation);
      }
      
      if (currentJobTitle && currentJobTitle !== 'all') {
        params.set('jobTitle', currentJobTitle);
      }
      
      params.set('page', currentPage.toString());
      params.set('limit', '6'); // 6 jobs per page for nice grid layout

      const response = await fetch(`/api/jobs?${params.toString()}`);
      
      if (response.ok) {
        const data = await response.json();
        setJobs(data.jobs);
        setPagination({
          page: data.page,
          totalPages: data.totalPages,
          total: data.total,
          hasMore: data.hasMore
        });
      } else {
        setError('Failed to fetch jobs');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchJobs();
  }, [currentLocation, currentJobTitle, currentPage]);

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    
    const newUrl = `?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
    
    // Trigger re-fetch
    fetchJobs();
  };

  const getFilterSummary = () => {
    const filters = [];
    if (currentLocation !== 'all') filters.push(`Location: ${currentLocation}`);
    if (currentJobTitle !== 'all') filters.push(`Job: ${currentJobTitle}`);
    return filters.length > 0 ? filters.join(', ') : 'All Jobs';
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Briefcase className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Job Board</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover your next career opportunity from our curated list of positions
            </p>
          </div>
        </div>
      </div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <JobFilters />
            </div>
          </div>


          <div className="lg:col-span-3">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {loading ? 'Loading...' : `${pagination.total} Jobs Found`}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {getFilterSummary()}
                </p>
              </div>
              {pagination.total > 0 && (
                <div className="text-sm text-gray-500">
                  Page {pagination.page} of {pagination.totalPages}
                </div>
              )}
            </div>


            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <Card key={index} className="h-80">
                    <CardContent className="p-6">
                      <div className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-2/3 mb-4"></div>
                        <div className="space-y-2">
                          <div className="h-3 bg-gray-200 rounded"></div>
                          <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}


            {error && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-6 text-center">
                  <div className="text-red-600">
                    <Search className="w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Error Loading Jobs</h3>
                    <p>{error}</p>
                    <Button 
                      onClick={fetchJobs} 
                      variant="outline" 
                      className="mt-4"
                    >
                      Try Again
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}


            {!loading && !error && jobs.length === 0 && (
              <Card className="border-gray-200">
                <CardContent className="p-12 text-center">
                  <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No Jobs Found
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your filters to see more results.
                  </p>
                </CardContent>
              </Card>
            )}


            {!loading && !error && jobs.length > 0 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                  {jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>


                {pagination.totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                    >
                      Previous
                    </Button>
                    
                    <div className="flex space-x-1">
                      {[...Array(pagination.totalPages)].map((_, index) => {
                        const pageNum = index + 1;
                        const isCurrentPage = pageNum === pagination.page;
                        

                        const showPage = 
                          pageNum === 1 || 
                          pageNum === pagination.totalPages || 
                          Math.abs(pageNum - pagination.page) <= 1;
                        
                        if (!showPage) {

                          if (pageNum === 2 && pagination.page > 4) {
                            return <span key={pageNum} className="px-2 text-gray-500">...</span>;
                          }
                          if (pageNum === pagination.totalPages - 1 && pagination.page < pagination.totalPages - 3) {
                            return <span key={pageNum} className="px-2 text-gray-500">...</span>;
                          }
                          return null;
                        }
                        
                        return (
                          <Button
                            key={pageNum}
                            variant={isCurrentPage ? "default" : "outline"}
                            size="sm"
                            onClick={() => handlePageChange(pageNum)}
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JobListingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading job listings...</p>
        </div>
      </div>
    }>
      <JobListingContent />
    </Suspense>
  );
}