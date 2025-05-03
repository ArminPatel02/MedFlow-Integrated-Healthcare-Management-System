
import { useState } from "react";
import { QrCode } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const QRCodeSharing = () => {
  const { user } = useAuth();
  const [qrGenerated, setQrGenerated] = useState(false);
  const [includeAllergies, setIncludeAllergies] = useState(true);
  const [includeCurrentMeds, setIncludeCurrentMeds] = useState(true);
  const [includeEmergencyContact, setIncludeEmergencyContact] = useState(true);
  const [includeBloodGroup, setIncludeBloodGroup] = useState(true);
  const [expiryTime, setExpiryTime] = useState("24"); // Hours

  const generateQRCode = () => {
    setQrGenerated(true);
    // In a real app, this would generate an actual QR code with selected data
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <QrCode className="h-5 w-5 mr-2" />
          Emergency Medical Information Sharing
        </CardTitle>
        <CardDescription>
          Generate a QR code to share your vital medical information with healthcare providers in emergencies
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!qrGenerated ? (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground mb-4">
              Select what information to include in your emergency QR code:
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="allergies" className="flex flex-col">
                  <span>Allergies and Reactions</span>
                  <span className="text-xs text-muted-foreground">List of all recorded allergies and reactions</span>
                </Label>
                <Switch 
                  id="allergies" 
                  checked={includeAllergies} 
                  onCheckedChange={setIncludeAllergies} 
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="medications" className="flex flex-col">
                  <span>Current Medications</span>
                  <span className="text-xs text-muted-foreground">List of medications you're currently taking</span>
                </Label>
                <Switch 
                  id="medications" 
                  checked={includeCurrentMeds} 
                  onCheckedChange={setIncludeCurrentMeds} 
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="emergency-contact" className="flex flex-col">
                  <span>Emergency Contact</span>
                  <span className="text-xs text-muted-foreground">Your primary emergency contact</span>
                </Label>
                <Switch 
                  id="emergency-contact" 
                  checked={includeEmergencyContact} 
                  onCheckedChange={setIncludeEmergencyContact} 
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="blood-group" className="flex flex-col">
                  <span>Blood Group</span>
                  <span className="text-xs text-muted-foreground">Your blood group information</span>
                </Label>
                <Switch 
                  id="blood-group" 
                  checked={includeBloodGroup} 
                  onCheckedChange={setIncludeBloodGroup} 
                />
              </div>
            </div>
            
            <div className="pt-4">
              <Label htmlFor="expiry">QR Code Validity</Label>
              <select 
                id="expiry"
                className="w-full border rounded p-2 mt-1"
                value={expiryTime}
                onChange={(e) => setExpiryTime(e.target.value)}
              >
                <option value="1">1 hour</option>
                <option value="4">4 hours</option>
                <option value="12">12 hours</option>
                <option value="24">24 hours</option>
                <option value="48">48 hours</option>
              </select>
              <p className="text-xs text-muted-foreground mt-1">
                For security reasons, your QR code will expire after this time
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="border border-dashed border-gray-300 rounded-lg p-12 mb-4 bg-gray-50">
              <div className="w-48 h-48 bg-gray-200 flex items-center justify-center">
                {/* Placeholder for actual QR code - in a real app this would be an actual QR code */}
                <QrCode size={100} className="text-gray-500" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm mb-2">
                <strong>Patient ID:</strong> {user?.universalId}
              </p>
              <p className="text-sm text-muted-foreground">
                This QR code will expire in {expiryTime} hours
              </p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-end">
        {!qrGenerated ? (
          <Button onClick={generateQRCode}>Generate QR Code</Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setQrGenerated(false)}>
              Reset
            </Button>
            <Button>
              Download QR Code
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default QRCodeSharing;
