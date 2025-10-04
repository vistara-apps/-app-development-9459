import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Users, Trophy, Camera, Timer, Star } from 'lucide-react';

const activityData = {
  name: 'Photo Scavenger Hunt',
  description: 'Find and photograph items around your workspace based on fun prompts',
  timeLeft: '5 days',
  participants: 17,
  totalTeam: 20,
  leaderboard: [
    { name: 'Jamie Park', score: 95, avatar: '🎨' },
    { name: 'Alex Rodriguez', score: 87, avatar: '💻' },
    { name: 'Sarah Chen', score: 76, avatar: '👩‍💼' }
  ],
  prompts: [
    'Something blue on your desk',
    'Your favorite snack',
    'A plant or greenery',
    'Something that makes you smile',
    'Your workspace setup'
  ]
};

export const BondingWidget: React.FC = () => {
  const [selectedPrompt, setSelectedPrompt] = useState<number | null>(null);
  const [uploadedPhoto, setUploadedPhoto] = useState<boolean>(false);

  const handlePhotoUpload = () => {
    setUploadedPhoto(true);
    setTimeout(() => setUploadedPhoto(false), 2000);
  };

  const participationRate = Math.round((activityData.participants / activityData.totalTeam) * 100);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Users className="w-6 h-6 text-accent" />
          <h3 className="text-lg font-semibold">Team Bonding Kit</h3>
        </div>
        <Badge variant="default">
          <Timer className="w-3 h-3 mr-1" />
          {activityData.timeLeft} left
        </Badge>
      </div>

      <div className="space-y-6">
        <div className="bg-surfaceElevated rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium">{activityData.name}</h4>
            <Badge variant="success">{participationRate}% participating</Badge>
          </div>
          
          <p className="text-sm text-textMuted mb-4">{activityData.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-textMuted" />
              <span className="text-sm text-textMuted">
                {activityData.participants}/{activityData.totalTeam} participating
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-4 h-4 text-warning" />
              <span className="text-sm text-textMuted">15 min avg time</span>
            </div>
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Photo Prompts</h4>
          <div className="space-y-2">
            {activityData.prompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => setSelectedPrompt(index)}
                className={`w-full p-3 text-left border rounded-lg transition-colors ${
                  selectedPrompt === index
                    ? 'border-accent bg-accent/10'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Camera className="w-4 h-4 text-accent" />
                    <span className="text-sm">{prompt}</span>
                  </div>
                  {index < 2 && (
                    <Badge variant="success" size="sm">
                      <Star className="w-3 h-3 mr-1" />
                      Done
                    </Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
          
          {selectedPrompt !== null && !uploadedPhoto && (
            <div className="mt-4 p-4 border border-dashed border-accent/50 rounded-lg text-center">
              <Camera className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-sm text-textMuted mb-3">
                Upload your photo for: "{activityData.prompts[selectedPrompt]}"
              </p>
              <Button onClick={handlePhotoUpload} variant="secondary" size="sm">
                Choose Photo
              </Button>
            </div>
          )}
          
          {uploadedPhoto && (
            <div className="mt-4 p-4 bg-success/10 border border-success/30 rounded-lg text-center">
              <div className="text-success font-medium">Photo uploaded! +10 points</div>
            </div>
          )}
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Leaderboard</h4>
          <div className="space-y-2">
            {activityData.leaderboard.map((player, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                    {index === 0 ? '🏆' : index === 1 ? '🥈' : '🥉'}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{player.name}</div>
                    <div className="text-xs text-textMuted">#{index + 1}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{player.score}</div>
                  <div className="text-xs text-textMuted">points</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Button variant="secondary" className="w-full">
          View Activity History
        </Button>
      </div>
    </Card>
  );
};