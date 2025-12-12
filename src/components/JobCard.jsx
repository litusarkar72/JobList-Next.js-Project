import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { MapPin, Building, Clock, DollarSign } from 'lucide-react';

export default function JobCard({ job }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysAgo = (dateString) => {
    const posted = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - posted);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-300 border border-gray-200 hover:border-gray-300">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-lg font-semibold text-gray-900 line-clamp-2">
            {job.title}
          </CardTitle>
          <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'} className="ml-2 shrink-0">
            {job.type}
          </Badge>
        </div>
        <CardDescription className="flex items-center text-gray-600 mb-1">
          <Building className="w-4 h-4 mr-1" />
          {job.company}
        </CardDescription>
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="w-4 h-4 mr-1" />
          {job.location}
        </div>
      </CardHeader>
      
      <CardContent className="pb-3">
        <div className="space-y-3">
          <div className="flex items-center text-sm text-gray-700">
            <DollarSign className="w-4 h-4 mr-1 text-green-600" />
            <span className="font-medium">{job.salary}</span>
          </div>
          
          <p className="text-sm text-gray-600 line-clamp-3">
            {job.description}
          </p>
          
          <div className="flex items-center text-xs text-gray-500">
            <Clock className="w-3 h-3 mr-1" />
            <span>Posted {getDaysAgo(job.postedDate)} days ago</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-3 border-t border-gray-100">
        <div className="flex gap-2 w-full">
          <Link href={`/jobs/${job.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          <Link href={`/jobs/${job.id}#apply`} className="flex-1">
            <Button className="w-full">
              Apply Now
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}