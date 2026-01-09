import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { 
  Shield, 
  FileText, 
  User, 
  Calendar, 
  Building, 
  CheckCircle,
  AlertTriangle,
  Signature,
  Download,
  Send
} from 'lucide-react';

interface PatientConsentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patient: any;
  targetFacility: string;
  purpose: string;
  onConsentGiven: (consentData: any) => void;
  consentMethod?: 'digital_signature' | 'app_notification' | 'sms_link';
  skipSteps?: boolean;
}

export function PatientConsentDialog({ 
  open, 
  onOpenChange, 
  patient, 
  targetFacility, 
  purpose,
  onConsentGiven,
  consentMethod = 'digital_signature',
  skipSteps = false
}: PatientConsentDialogProps) {
  const [currentStep, setCurrentStep] = useState(skipSteps ? 3 : 1);
  const [consentAgreed, setConsentAgreed] = useState(false);
  const [signature, setSignature] = useState('');
  const [witnessName, setWitnessName] = useState('');
  const [isSignatureComplete, setIsSignatureComplete] = useState(false);
  const [selectedConsentMethod, setSelectedConsentMethod] = useState(consentMethod);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleSignatureStart = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
      }
    }
  };

  const handleSignatureMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
      }
    }
  };

  const handleSignatureEnd = () => {
    setIsDrawing(false);
    setIsSignatureComplete(true);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    setIsSignatureComplete(false);
  };

  const handleSubmitConsent = () => {
    if (!consentAgreed || !isSignatureComplete || !witnessName.trim()) {
      return;
    }

    const consentData = {
      patientId: patient?.id,
      patientName: patient?.name,
      targetFacility,
      purpose,
      consentDate: new Date().toISOString(),
      signature: canvasRef.current?.toDataURL(),
      witnessName,
      consentText: "I hereby give my informed consent for the sharing of my maternal health records as described in this consent form.",
      ipAddress: "127.0.0.1", // In real app, this would be the actual IP
      timestamp: Date.now(),
      signatureHash: `SHA256:${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      method: 'digital_signature'
    };

    // Show success message and process consent
    console.log('Patient consent obtained:', consentData);
    
    onConsentGiven(consentData);
    onOpenChange(false);
    
    // Reset form
    setCurrentStep(skipSteps ? 3 : 1);
    setConsentAgreed(false);
    setSignature('');
    setWitnessName('');
    setIsSignatureComplete(false);
    clearSignature();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Patient Consent for Data Sharing
          </DialogTitle>
          <DialogDescription>
            Legal authorization required for inter-facility health data sharing
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center mb-4">
          {!skipSteps && (
            <div className="flex items-center space-x-4">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                1
              </div>
              <div className={`w-12 h-0.5 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                2
              </div>
              <div className={`w-12 h-0.5 ${currentStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`} />
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                3
              </div>
            </div>
          )}
        </div>

        <ScrollArea className="h-[60vh] pr-4">
          {!skipSteps && currentStep === 1 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Data Sharing Request Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Patient Name</Label>
                      <p className="text-lg font-semibold">{patient?.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Patient ID</Label>
                      <p className="font-mono text-sm">{patient?.id}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Target Facility</Label>
                      <p className="font-semibold">{targetFacility}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Purpose</Label>
                      <p>{purpose}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Gestational Age</Label>
                    <p>{patient?.gestationalAge} weeks</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-200 bg-orange-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-800">
                    <AlertTriangle className="h-5 w-5" />
                    Data Privacy Notice
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-orange-800">
                  <p>Your personal health information will be shared in accordance with:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Republic Act 10173 (Data Privacy Act of 2012)</li>
                    <li>DOH Administrative Order 2012-0012 (Health Information Privacy)</li>
                    <li>Professional medical confidentiality standards</li>
                    <li>VidaPoint's data protection protocols</li>
                  </ul>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button onClick={() => setCurrentStep(2)}>
                  Continue to Consent Form
                </Button>
              </div>
            </div>
          )}

          {!skipSteps && currentStep === 2 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Informed Consent for Health Data Sharing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ScrollArea className="h-64 p-4 border rounded-lg bg-gray-50">
                    <div className="space-y-4 text-sm">
                      <h4 className="font-semibold">CONSENT TO SHARE HEALTH INFORMATION</h4>
                      
                      <div>
                        <p className="font-medium">1. INFORMATION TO BE SHARED</p>
                        <p>I authorize the sharing of my maternal health records, including but not limited to:</p>
                        <ul className="list-disc list-inside ml-4 mt-2">
                          <li>Prenatal visit records and assessments</li>
                          <li>Laboratory test results and imaging studies</li>
                          <li>Medical history and current medications</li>
                          <li>Risk factors and care plans</li>
                          <li>Emergency contact information</li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-medium">2. PURPOSE OF SHARING</p>
                        <p>This information will be used specifically for: {purpose}</p>
                      </div>

                      <div>
                        <p className="font-medium">3. RECIPIENT FACILITY</p>
                        <p>Information will be shared with: {targetFacility}</p>
                      </div>

                      <div>
                        <p className="font-medium">4. DURATION AND ACCESS</p>
                        <p>Access will be granted for a limited period necessary for the stated purpose. The receiving facility agrees to maintain the same level of confidentiality.</p>
                      </div>

                      <div>
                        <p className="font-medium">5. YOUR RIGHTS</p>
                        <ul className="list-disc list-inside ml-4 mt-2">
                          <li>You have the right to revoke this consent at any time</li>
                          <li>You have the right to request a copy of shared information</li>
                          <li>You have the right to file a complaint if privacy is breached</li>
                          <li>You have the right to receive a copy of this consent form</li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-medium">6. SECURITY MEASURES</p>
                        <p>Your information will be transmitted using encrypted channels and stored securely in compliance with healthcare data protection standards.</p>
                      </div>
                    </div>
                  </ScrollArea>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="consent" 
                      checked={consentAgreed}
                      onCheckedChange={(checked) => setConsentAgreed(checked === true)}
                    />
                    <Label htmlFor="consent" className="text-sm">
                      I have read and understood the above consent form. I voluntarily agree to the sharing of my health information as described.
                    </Label>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  Back
                </Button>
                <Button 
                  onClick={() => setCurrentStep(3)}
                  disabled={!consentAgreed}
                >
                  Proceed to Electronic Signature
                </Button>
              </div>
            </div>
          )}

          {currentStep === 3 && selectedConsentMethod === 'app_notification_sms' && (
            <div className="space-y-6">
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-800">
                    <Send className="h-5 w-5" />
                    App Notification with SMS
                  </CardTitle>
                  <CardDescription>
                    Patient consent via app notification and SMS
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <p className="text-sm text-green-800">
                      The patient will receive consent notifications through:
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3 p-3 bg-white rounded border border-green-200">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-green-900">App Notification</p>
                          <p className="text-sm text-green-700">Patient will receive a notification in the VidaPoint mobile app requesting consent for data sharing</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-white rounded border border-green-200">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-green-900">SMS Backup</p>
                          <p className="text-sm text-green-700">A backup SMS message will be sent to the patient's registered phone number</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-100 p-4 rounded-lg border border-green-300">
                    <p className="text-sm text-green-800">
                      <strong>Patient Information:</strong><br/>
                      <strong>Name:</strong> {patient?.name}<br/>
                      <strong>Facility:</strong> {targetFacility}<br/>
                      <strong>Purpose:</strong> {purpose}
                    </p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Notice:</strong> Patient consent notifications have been queued for delivery. The patient will have 24 hours to respond to the consent request through the app or SMS link.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button 
                  onClick={() => {
                    const consentData = {
                      patientId: patient?.id,
                      patientName: patient?.name,
                      targetFacility,
                      purpose,
                      consentDate: new Date().toISOString(),
                      method: 'app_notification_sms',
                      notificationsSent: true,
                      timestamp: Date.now(),
                    };
                    onConsentGiven(consentData);
                    onOpenChange(false);
                    setCurrentStep(skipSteps ? 3 : 1);
                  }}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Confirm & Send Notifications
                </Button>
              </div>
            </div>
          )}

          {currentStep === 3 && selectedConsentMethod !== 'app_notification_sms' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Signature className="h-5 w-5" />
                    Electronic Signature
                  </CardTitle>
                  <CardDescription>
                    Please sign below to provide legal authorization for data sharing
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Digital Signature</Label>
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <canvas
                        ref={canvasRef}
                        width={600}
                        height={200}
                        className="border border-gray-300 bg-white rounded cursor-crosshair w-full"
                        onMouseDown={handleSignatureStart}
                        onMouseMove={handleSignatureMove}
                        onMouseUp={handleSignatureEnd}
                        style={{ maxWidth: '100%', height: 'auto' }}
                      />
                      <div className="mt-2 flex justify-between items-center">
                        <p className="text-xs text-gray-600">Sign above using your mouse or touch screen</p>
                        <Button variant="outline" size="sm" onClick={clearSignature}>
                          Clear Signature
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="witness">Witness Name (Healthcare Provider)</Label>
                    <input
                      id="witness"
                      type="text"
                      className="w-full p-2 border rounded-lg"
                      placeholder="Name of witnessing healthcare provider"
                      value={witnessName}
                      onChange={(e) => setWitnessName(e.target.value)}
                    />
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Legal Notice:</strong> By signing electronically, you agree that this signature has the same legal effect as a handwritten signature. This consent will be stored securely and can be retrieved for your records.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentStep(2)}>
                  Back
                </Button>
                <Button 
                  onClick={handleSubmitConsent}
                  disabled={!consentAgreed || !isSignatureComplete || !witnessName.trim()}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Submit Consent & Share Data
                </Button>
              </div>
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}