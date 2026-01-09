import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Stethoscope, Heart, ArrowLeft, CheckCircle, Upload, FileText, Shield } from 'lucide-react';

interface ProviderSignUpProps {
  onBackToLogin: () => void;
}

export function ProviderSignUp({ onBackToLogin }: ProviderSignUpProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobileNumber: '',
    dateOfBirth: '',
    gender: '',
    licenseNumber: '',
    specialty: '',
    facilityType: '',
    facilityName: '',
    facilityAddress: '',
    phoneNumber: '',
    yearsOfPractice: '',
    institutionalIdFile: null as File | null,
    prcIdFile: null as File | null
  });
  
  const [termsAccepted, setTermsAccepted] = useState({
    accuracy: false,
    verification: false,
    privacy: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [showPrivacyDialog, setShowPrivacyDialog] = useState(false);

  const allTermsAccepted = termsAccepted.accuracy && termsAccepted.verification && termsAccepted.privacy;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allTermsAccepted) {
      alert('Please accept all terms and conditions to continue.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    if (!formData.institutionalIdFile || !formData.prcIdFile) {
      alert('Please upload all required documents.');
      return;
    }
    // Simulate submission
    console.log('Sign-up form submitted:', formData);
    setSubmitted(true);
  };

  const handleFileChange = (field: 'institutionalIdFile' | 'prcIdFile', file: File | null) => {
    setFormData({ ...formData, [field]: file });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="bg-green-100 p-4 rounded-full">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Application Submitted!</h2>
              <p className="text-gray-600">
                Your registration request has been submitted successfully. Our admin team will review your credentials and affiliations.
              </p>
              <p className="text-sm text-gray-500">
                You will receive an email notification once your account has been approved (typically within 24-48 hours).
              </p>
              <Button onClick={onBackToLogin} className="w-full">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Return to Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-3xl space-y-8 my-8">
        {/* Logo and Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-full">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">VidaPoint</h1>
          <p className="text-gray-600 mt-2">Healthcare Provider Registration</p>
          <p className="text-sm text-gray-500 mt-1">Puerto Princesa City Maternal Health System</p>
        </div>

        {/* Sign-Up Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5" />
              Provider Account Application
            </CardTitle>
            <CardDescription>
              Complete this form to request access to the VidaPoint healthcare provider portal
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Personal Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Dr. Juan Dela Cruz"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="gender">Gender *</Label>
                    <Select value={formData.gender} onValueChange={(value) => setFormData({...formData, gender: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="mobileNumber">Mobile Number *</Label>
                    <Input
                      id="mobileNumber"
                      type="tel"
                      placeholder="+63 912 345 6789"
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="doctor@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phoneNumber">Contact Number</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+63 912 345 6789 (Optional)"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="password">Password *</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Professional Credentials */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Professional Credentials</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="licenseNumber">PRC License Number *</Label>
                    <Input
                      id="licenseNumber"
                      type="text"
                      placeholder="0123456"
                      value={formData.licenseNumber}
                      onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="specialty">Specialty *</Label>
                    <Select value={formData.specialty} onValueChange={(value) => setFormData({...formData, specialty: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="obgyn">Obstetrics & Gynecology</SelectItem>
                        <SelectItem value="midwife">Midwifery</SelectItem>
                        <SelectItem value="nurse">Nursing</SelectItem>
                        <SelectItem value="bhw">Barangay Health Worker</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="yearsOfPractice">Years of Practice *</Label>
                  <Input
                    id="yearsOfPractice"
                    type="number"
                    placeholder="5"
                    value={formData.yearsOfPractice}
                    onChange={(e) => setFormData({...formData, yearsOfPractice: e.target.value})}
                    required
                  />
                </div>
              </div>

              {/* Facility Affiliation */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Facility Affiliation</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="facilityType">Facility Type *</Label>
                    <Select value={formData.facilityType} onValueChange={(value) => setFormData({...formData, facilityType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hospital">Hospital</SelectItem>
                        <SelectItem value="health_center">Barangay Health Center</SelectItem>
                        <SelectItem value="clinic">Private Clinic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="facilityName">Facility Name *</Label>
                    <Input
                      id="facilityName"
                      type="text"
                      placeholder="Puerto Princesa General Hospital"
                      value={formData.facilityName}
                      onChange={(e) => setFormData({...formData, facilityName: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="facilityAddress">Facility Address *</Label>
                  <Input
                    id="facilityAddress"
                    type="text"
                    placeholder="Complete address"
                    value={formData.facilityAddress}
                    onChange={(e) => setFormData({...formData, facilityAddress: e.target.value})}
                    required
                  />
                </div>
              </div>

              {/* Document Uploads */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Document Verification</h3>
                <p className="text-sm text-gray-600">
                  Please upload clear, legible copies of the following documents for verification purposes.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="institutionalId">
                      Upload Institutional ID / Appointment Letter *
                    </Label>
                    <div className="mt-2">
                      <label className="flex items-center justify-center w-full h-32 px-4 transition bg-white border-2 border-gray-300 border-dashed rounded-md appearance-none cursor-pointer hover:border-blue-400 focus:outline-none">
                        <span className="flex items-center space-x-2">
                          <Upload className="h-6 w-6 text-gray-600" />
                          <span className="text-gray-600">
                            {formData.institutionalIdFile 
                              ? formData.institutionalIdFile.name 
                              : 'Click to upload Institutional ID'}
                          </span>
                        </span>
                        <input
                          id="institutionalId"
                          type="file"
                          className="hidden"
                          accept="image/*,.pdf"
                          onChange={(e) => handleFileChange('institutionalIdFile', e.target.files?.[0] || null)}
                          required
                        />
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Accepted formats: JPG, PNG, PDF (Max 5MB)
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="prcId">
                      Upload PRC ID or Valid License Document *
                    </Label>
                    <div className="mt-2">
                      <label className="flex items-center justify-center w-full h-32 px-4 transition bg-white border-2 border-gray-300 border-dashed rounded-md appearance-none cursor-pointer hover:border-blue-400 focus:outline-none">
                        <span className="flex items-center space-x-2">
                          <Upload className="h-6 w-6 text-gray-600" />
                          <span className="text-gray-600">
                            {formData.prcIdFile 
                              ? formData.prcIdFile.name 
                              : 'Click to upload PRC License'}
                          </span>
                        </span>
                        <input
                          id="prcId"
                          type="file"
                          className="hidden"
                          accept="image/*,.pdf"
                          onChange={(e) => handleFileChange('prcIdFile', e.target.files?.[0] || null)}
                          required
                        />
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Accepted formats: JPG, PNG, PDF (Max 5MB)
                    </p>
                  </div>
                </div>
              </div>

              {/* Terms and Consent */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-gray-900">Terms & Consent</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="accuracy"
                      checked={termsAccepted.accuracy}
                      onCheckedChange={(checked) => setTermsAccepted({...termsAccepted, accuracy: checked === true})}
                      className="mt-1"
                    />
                    <label htmlFor="accuracy" className="text-sm leading-relaxed cursor-pointer">
                      I confirm that the information provided is true and accurate.
                    </label>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="verification"
                      checked={termsAccepted.verification}
                      onCheckedChange={(checked) => setTermsAccepted({...termsAccepted, verification: checked === true})}
                      className="mt-1"
                    />
                    <label htmlFor="verification" className="text-sm leading-relaxed cursor-pointer">
                      I authorize VidaPoint to verify my credentials with the corresponding institutions.
                    </label>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="privacy"
                      checked={termsAccepted.privacy}
                      onCheckedChange={(checked) => setTermsAccepted({...termsAccepted, privacy: checked === true})}
                      className="mt-1"
                    />
                    <label htmlFor="privacy" className="text-sm leading-relaxed cursor-pointer">
                      I agree to the{' '}
                      <Dialog open={showPrivacyDialog} onOpenChange={setShowPrivacyDialog}>
                        <DialogTrigger asChild>
                          <Button variant="link" className="p-0 h-auto text-sm text-blue-600 hover:text-blue-800">
                            Data Privacy and Terms of Use
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh]" aria-describedby="privacy-description">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Shield className="h-5 w-5" />
                              VidaPoint Data Privacy and Terms of Use
                            </DialogTitle>
                            <DialogDescription id="privacy-description">
                              Healthcare Provider Agreement for VidaPoint Maternal Health System
                            </DialogDescription>
                          </DialogHeader>
                          <ScrollArea className="h-[60vh] pr-4">
                            <DataPrivacyContent />
                          </ScrollArea>
                          <div className="flex justify-between items-center pt-4 border-t">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <FileText className="h-4 w-4" />
                              <span>Last updated: September 2025</span>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" onClick={() => setShowPrivacyDialog(false)}>
                                Close
                              </Button>
                              <Button onClick={() => {
                                setTermsAccepted({...termsAccepted, privacy: true});
                                setShowPrivacyDialog(false);
                              }}>
                                Accept Terms
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onBackToLogin} className="flex-1">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Login
                </Button>
                <Button type="submit" className="flex-1" disabled={!allTermsAccepted}>
                  Submit Application
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DataPrivacyContent() {
  return (
    <div className="space-y-6 text-sm">
      <section>
        <h3 className="font-semibold text-lg mb-3">1. Introduction</h3>
        <p className="text-gray-700 leading-relaxed">
          Welcome to VidaPoint, the geo-enabled maternal and infant health tracking system for Puerto Princesa City. 
          This Data Privacy and Terms of Use agreement ("Agreement") governs your access to and use of the VidaPoint 
          healthcare provider portal. By registering for an account, you agree to comply with all terms outlined herein.
        </p>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">2. Data Privacy and Protection</h3>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">2.1 Compliance with Philippine Data Privacy Act</h4>
            <p className="text-gray-700 leading-relaxed">
              VidaPoint is committed to protecting patient and healthcare provider data in full compliance with the 
              Data Privacy Act of 2012 (Republic Act No. 10173) and its implementing rules and regulations. All 
              personal and sensitive personal information collected, stored, and processed through this system is 
              subject to strict data protection standards.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">2.2 Types of Data Collected</h4>
            <p className="text-gray-700 leading-relaxed mb-2">
              As a healthcare provider, you acknowledge that VidaPoint collects and processes:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Your personal information (name, contact details, date of birth, gender)</li>
              <li>Professional credentials (PRC license number, specialty, years of practice)</li>
              <li>Facility affiliation information</li>
              <li>Uploaded verification documents (institutional ID, PRC license)</li>
              <li>Patient health records you create, access, or modify</li>
              <li>System activity logs and audit trails</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">2.3 Purpose of Data Collection</h4>
            <p className="text-gray-700 leading-relaxed mb-2">
              Data is collected for the following lawful purposes:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Verification of healthcare provider credentials and authorization</li>
              <li>Enabling secure access to the VidaPoint system</li>
              <li>Facilitating maternal and infant healthcare delivery in Puerto Princesa City</li>
              <li>Maintaining audit trails for accountability and compliance</li>
              <li>Improving healthcare outcomes through data analytics (anonymized)</li>
              <li>Compliance with legal and regulatory requirements</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">2.4 Data Security Measures</h4>
            <p className="text-gray-700 leading-relaxed">
              VidaPoint implements industry-standard security measures including encryption, access controls, 
              secure authentication, and regular security audits to protect all data from unauthorized access, 
              disclosure, alteration, or destruction.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">2.5 Data Sharing and Disclosure</h4>
            <p className="text-gray-700 leading-relaxed">
              Your personal information will not be shared with third parties except: (a) with your explicit consent, 
              (b) when required by law or court order, (c) with affiliated healthcare facilities for patient care 
              coordination (with patient consent), or (d) with VidaPoint system administrators for account verification 
              and technical support purposes only.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">2.6 Your Rights as a Data Subject</h4>
            <p className="text-gray-700 leading-relaxed mb-2">
              Under the Data Privacy Act, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Be informed about the collection and processing of your personal data</li>
              <li>Access your personal data held by VidaPoint</li>
              <li>Dispute inaccuracies or errors in your data</li>
              <li>Request correction, erasure, or blocking of your data (subject to legal retention requirements)</li>
              <li>Lodge complaints with the National Privacy Commission</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">3. Healthcare Provider Responsibilities</h3>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">3.1 Patient Confidentiality</h4>
            <p className="text-gray-700 leading-relaxed">
              You agree to maintain strict patient confidentiality and use the VidaPoint system only for legitimate 
              healthcare purposes. Unauthorized access to patient records or disclosure of patient information 
              constitutes a violation of this agreement and may result in legal consequences.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">3.2 Accurate Record-Keeping</h4>
            <p className="text-gray-700 leading-relaxed">
              You commit to maintaining accurate, complete, and timely patient health records. All entries must be 
              truthful and made in good faith for patient care purposes.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">3.3 Account Security</h4>
            <p className="text-gray-700 leading-relaxed">
              You are responsible for maintaining the confidentiality of your login credentials and for all 
              activities that occur under your account. You must immediately notify VidaPoint administrators 
              of any unauthorized use of your account.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">3.4 Compliance with Professional Standards</h4>
            <p className="text-gray-700 leading-relaxed">
              Use of VidaPoint must comply with all applicable professional ethical standards, including those 
              set by the Philippine Medical Association, Philippine Nurses Association, and other relevant 
              professional bodies.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">4. Credential Verification</h3>
        <p className="text-gray-700 leading-relaxed">
          By submitting this application, you authorize VidaPoint to verify your credentials with the Professional 
          Regulation Commission (PRC), your affiliated healthcare facility, and other relevant institutions. 
          Providing false or misleading information may result in denial of access, account termination, and 
          potential legal action.
        </p>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">5. System Use Limitations</h3>
        <div className="space-y-2">
          <p className="text-gray-700 leading-relaxed">VidaPoint is NOT designed or intended for:</p>
          <ul className="list-disc pl-6 space-y-1 text-gray-700">
            <li>Collection of personally identifiable information (PII) beyond what is necessary for maternal healthcare</li>
            <li>Storage of highly sensitive data unrelated to maternal and infant health</li>
            <li>Commercial purposes or unauthorized research</li>
            <li>Emergency medical decision-making without clinical judgment</li>
          </ul>
        </div>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">6. Audit Logs and Monitoring</h3>
        <p className="text-gray-700 leading-relaxed">
          All system activities are logged for security, compliance, and quality assurance purposes. These logs 
          include user access, patient record views, modifications, data sharing activities, and system 
          transactions. Audit logs may be reviewed by authorized administrators and may be used in investigations 
          of policy violations or security incidents.
        </p>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">7. Account Termination</h3>
        <p className="text-gray-700 leading-relaxed">
          VidaPoint reserves the right to suspend or terminate your account if: (a) you violate any terms of this 
          agreement, (b) your credentials cannot be verified, (c) you are no longer affiliated with a participating 
          healthcare facility, or (d) upon your request. Upon termination, your access to patient data will be 
          revoked, but audit logs of your activities will be retained as required by law.
        </p>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">8. System Availability</h3>
        <p className="text-gray-700 leading-relaxed">
          While VidaPoint strives to maintain system availability, we do not guarantee uninterrupted access. 
          Scheduled maintenance, emergency repairs, or unforeseen technical issues may result in temporary 
          service disruptions.
        </p>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">9. Updates to Terms</h3>
        <p className="text-gray-700 leading-relaxed">
          VidaPoint may update these terms periodically. Material changes will be communicated via email or 
          system notification. Continued use of the system after such updates constitutes acceptance of the 
          revised terms.
        </p>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">10. Contact and Support</h3>
        <p className="text-gray-700 leading-relaxed">
          For questions about data privacy, terms of use, or technical support, please contact the VidaPoint 
          administration team through the designated support channels within the system.
        </p>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-3">11. Governing Law</h3>
        <p className="text-gray-700 leading-relaxed">
          This agreement is governed by the laws of the Republic of the Philippines. Any disputes arising from 
          or related to this agreement shall be subject to the exclusive jurisdiction of the courts of 
          Puerto Princesa City, Palawan.
        </p>
      </section>

      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-6">
        <p className="text-sm text-blue-900">
          <strong>Acknowledgment:</strong> By accepting these terms, you confirm that you have read, understood, 
          and agree to be bound by this Data Privacy and Terms of Use agreement. You acknowledge that violation 
          of these terms may result in disciplinary action, account termination, and potential legal consequences.
        </p>
      </div>
    </div>
  );
}