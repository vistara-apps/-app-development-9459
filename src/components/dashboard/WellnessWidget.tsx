import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Heart, Star, Clock, Video, Calendar } from 'lucide-react';
import { mockWellnessVendors } from '../../data/mockData';

export const WellnessWidget: React.FC = () => {
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);
  const [bookingStep, setBookingStep] = useState<'browse' | 'details' | 'confirm'>('browse');

  const vendor = selectedVendor ? mockWellnessVendors.find(v => v.id === selectedVendor) : null;

  const handleBookSession = () => {
    setBookingStep('confirm');
    setTimeout(() => {
      setBookingStep('browse');
      setSelectedVendor(null);
    }, 2000);
  };

  if (bookingStep === 'confirm') {
    return (
      <Card className="p-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-wellness/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-wellness" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Session Booked!</h3>
          <p className="text-textMuted mb-4">
            Your session with {vendor?.name} has been scheduled for tomorrow at 2:00 PM
          </p>
          <Badge variant="success">Calendar invite sent</Badge>
        </div>
      </Card>
    );
  }

  if (bookingStep === 'details' && vendor) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Heart className="w-6 h-6 text-wellness" />
            <h3 className="text-lg font-semibold">Book Wellness Session</h3>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setBookingStep('browse')}>
            Back
          </Button>
        </div>

        <div className="space-y-6">
          <div className="bg-surfaceElevated rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-medium">{vendor.name}</h4>
                <p className="text-sm text-textMuted capitalize">{vendor.category} Expert</p>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-warning fill-current" />
                <span className="text-sm font-medium">{vendor.rating}</span>
              </div>
            </div>
            
            <p className="text-sm text-textMuted mb-4">{vendor.bio}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {vendor.specialties.map((specialty) => (
                <Badge key={specialty} variant="wellness" size="sm">
                  {specialty}
                </Badge>
              ))}
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">${vendor.hourlyRate}/hour</span>
              <span className="text-sm text-textMuted">{vendor.totalSessions} sessions</span>
            </div>
          </div>

          <div className="bg-surfaceElevated rounded-lg p-4">
            <h4 className="font-medium mb-3">Available Times</h4>
            <div className="space-y-2">
              {vendor.availability.map((slot, index) => (
                <button
                  key={index}
                  className="w-full p-3 text-left border border-border rounded-lg hover:border-wellness hover:bg-wellness/5 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{slot}</span>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-textMuted" />
                      <span className="text-xs text-textMuted">60 min</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleBookSession} className="w-full" variant="wellness">
            <Calendar className="w-4 h-4 mr-2" />
            Book Session - ${vendor.hourlyRate}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Heart className="w-6 h-6 text-wellness" />
          <h3 className="text-lg font-semibold">Wellness Marketplace</h3>
        </div>
        <Badge variant="wellness">2 Clicks to Book</Badge>
      </div>

      <div className="space-y-4">
        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Quick Stats</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-wellness">23</div>
              <div className="text-xs text-textMuted">Sessions this month</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">64%</div>
              <div className="text-xs text-textMuted">Team utilization</div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-medium">Featured Wellness Experts</h4>
          {mockWellnessVendors.slice(0, 3).map((vendor) => (
            <div
              key={vendor.id}
              className="bg-surfaceElevated rounded-lg p-4 cursor-pointer hover:bg-border/50 transition-colors"
              onClick={() => {
                setSelectedVendor(vendor.id);
                setBookingStep('details');
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-wellness/20 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-wellness" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm">{vendor.name}</h5>
                    <p className="text-xs text-textMuted capitalize">{vendor.category}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-warning fill-current" />
                    <span className="text-xs">{vendor.rating}</span>
                  </div>
                  <Badge variant="wellness" size="sm">
                    ${vendor.hourlyRate}/hr
                  </Badge>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-xs text-textMuted">
                <Video className="w-3 h-3" />
                <span>Available today</span>
                <span>•</span>
                <span>{vendor.totalSessions} sessions</span>
              </div>
            </div>
          ))}
        </div>

        <Button variant="wellness" className="w-full" size="sm">
          View All Experts
        </Button>
      </div>
    </Card>
  );
};