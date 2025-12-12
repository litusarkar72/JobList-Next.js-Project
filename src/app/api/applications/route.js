import { NextResponse } from 'next/server';

let applications = [];

export async function POST(request) {
  try {
    const applicationData = await request.json();
    
    const requiredFields = ['jobId', 'firstName', 'lastName', 'email', 'phone'];
    const missingFields = requiredFields.filter(field => !applicationData[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          error: 'Missing required fields', 
          missingFields 
        },
        { status: 400 }
      );
    }
    
    const application = {
      id: applications.length + 1,
      ...applicationData,
      submittedAt: new Date().toISOString(),
      status: 'submitted'
    };
    
    applications.push(application);
    
    return NextResponse.json(
      {
        message: 'Application submitted successfully',
        applicationId: application.id
      },
      { status: 201 }
    );
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process application' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    applications,
    total: applications.length
  });
}