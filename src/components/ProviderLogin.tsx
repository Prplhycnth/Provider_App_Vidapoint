import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Stethoscope, Heart } from 'lucide-react';

interface ProviderLoginProps {
  onLogin: (user: any) => void;
  onSignUp: () => void;
}

export function ProviderLogin({ onLogin, onSignUp }: ProviderLoginProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    facilityType: '',
    facilityName: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - in a real app, this would come from the backend after authentication
    const user = {
      name: 'Dr. Julian Montes',
      fullName: 'Dr. Julian Montes',
      role: 'OBGYN Doctor',
      facilityName: formData.facilityName,
      email: formData.email,
      // Additional profile fields from signup (mock data)
      mobileNumber: '+63 917 123 4567',
      dateOfBirth: '1990-05-15',
      gender: 'male',
      phoneNumber: '+63 917 123 4567',
      licenseNumber: 'PRC-0123456',
      specialty: 'Obstetrics & Gynecology',
      yearsOfPractice: '8',
      facilityType: 'hospital',
      facilityAddress: 'National Highway, Puerto Princesa City, Palawan'
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-full">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">VidaPoint</h1>
          <p className="text-gray-600 mt-2">Healthcare Provider Portal</p>
          <p className="text-sm text-gray-500 mt-1">Puerto Princesa City Maternal Health System</p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5" />
              Provider Login
            </CardTitle>
            <CardDescription>
              Access your healthcare dashboard to manage maternal and infant health records
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="facilityName">Facility Name</Label>
                <Input
                  id="facilityName"
                  type="text"
                  placeholder="Enter facility name"
                  value={formData.facilityName}
                  onChange={(e) => setFormData({...formData, facilityName: e.target.value})}
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="provider@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Access Dashboard
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-800" onClick={onSignUp}>
                  Request Access
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}