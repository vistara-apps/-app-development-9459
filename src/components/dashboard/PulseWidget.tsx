import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Heart, Users, AlertTriangle, CheckCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const SENTIMENT_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#16a34a'];

const sentimentData = [
  { name: 'Very Stressed', value: 8, color: '#ef4444' },
  { name: 'Stressed', value: 15, color: '#f97316' },
  { name: 'Neutral', value: 25, color: '#eab308' },
  { name: 'Good', value: 32, color: '#22c55e' },
  { name: 'Excellent', value: 20, color: '#16a34a' }
];

export const PulseWidget: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    "How stressed are you feeling this week?",
    "How supported do you feel by your team?", 
    "Are there any blockers affecting your work?"
  ];

  const handleResponse = (rating: number) => {
    const newResponses = [...responses];
    newResponses[currentQuestion] = rating;
    setResponses(newResponses);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetSurvey = () => {
    setCurrentQuestion(0);
    setResponses([]);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Heart className="w-6 h-6 text-mental" />
            <h3 className="text-lg font-semibold">Pulse Survey Results</h3>
          </div>
          <Badge variant="success">Completed</Badge>
        </div>

        <div className="space-y-6">
          <div className="bg-surfaceElevated rounded-lg p-4">
            <h4 className="font-medium mb-2">Your Responses</h4>
            <div className="space-y-2">
              {questions.map((question, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-textMuted">{question}</span>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <div
                        key={rating}
                        className={`w-6 h-6 rounded-full ${
                          responses[index] === rating ? 'bg-mental' : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surfaceElevated rounded-lg p-4">
            <h4 className="font-medium mb-2">Recommended Resources</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Headspace Meditation - 10 min stress relief</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Team Check-in scheduled for Monday</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Wellness session with Dr. Maya available</span>
              </li>
            </ul>
          </div>

          <Button onClick={resetSurvey} variant="secondary" className="w-full">
            Take Survey Again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Heart className="w-6 h-6 text-mental" />
          <h3 className="text-lg font-semibold">Weekly Mental Health Pulse</h3>
        </div>
        <Badge variant="mental">Anonymous</Badge>
      </div>

      <div className="space-y-6">
        <div className="bg-surfaceElevated rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-textMuted">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="flex space-x-1">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index <= currentQuestion ? 'bg-mental' : 'bg-border'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <h4 className="font-medium mb-4">{questions[currentQuestion]}</h4>
          
          <div className="flex justify-between space-x-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => handleResponse(rating)}
                className="flex-1 p-3 rounded-lg border border-border hover:border-mental hover:bg-mental/10 transition-colors text-center"
              >
                <div className="text-2xl mb-1">
                  {rating === 1 ? '😟' : rating === 2 ? '😐' : rating === 3 ? '🙂' : rating === 4 ? '😊' : '😄'}
                </div>
                <div className="text-xs text-textMuted">{rating}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surfaceElevated rounded-lg p-4">
          <h4 className="font-medium mb-3">Team Sentiment Trends</h4>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={50}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-4 mt-3">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-textMuted" />
              <span className="text-sm text-textMuted">52% feeling good</span>
            </div>
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <span className="text-sm text-textMuted">3 flagged for support</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};