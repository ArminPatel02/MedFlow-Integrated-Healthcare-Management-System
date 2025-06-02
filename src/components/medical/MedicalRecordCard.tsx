
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Eye, Calendar, User } from "lucide-react";

export interface MedicalRecord {
  id: string;
  type: "prescription" | "lab_result" | "consultation" | "imaging" | "vaccination";
  title: string;
  description: string;
  date: string;
  doctor: string;
  hospital?: string;
  status: "completed" | "pending" | "active";
  downloadable?: boolean;
}

interface MedicalRecordCardProps {
  record: MedicalRecord;
  onView: (record: MedicalRecord) => void;
  onDownload?: (record: MedicalRecord) => void;
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "prescription": return "bg-blue-100 text-blue-800";
    case "lab_result": return "bg-green-100 text-green-800";
    case "consultation": return "bg-purple-100 text-purple-800";
    case "imaging": return "bg-orange-100 text-orange-800";
    case "vaccination": return "bg-pink-100 text-pink-800";
    default: return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed": return "bg-green-100 text-green-800";
    case "pending": return "bg-yellow-100 text-yellow-800";
    case "active": return "bg-blue-100 text-blue-800";
    default: return "bg-gray-100 text-gray-800";
  }
};

const MedicalRecordCard = ({ record, onView, onDownload }: MedicalRecordCardProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{record.title}</CardTitle>
              <Badge className={getTypeColor(record.type)}>
                {record.type.replace('_', ' ')}
              </Badge>
            </div>
            <CardDescription>{record.description}</CardDescription>
          </div>
          <Badge className={getStatusColor(record.status)}>
            {record.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{record.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>{record.doctor}</span>
            </div>
          </div>
          
          {record.hospital && (
            <div className="text-sm text-muted-foreground">
              <span className="font-medium">Hospital:</span> {record.hospital}
            </div>
          )}
          
          <div className="flex justify-between items-center pt-2">
            <Button variant="outline" size="sm" onClick={() => onView(record)}>
              <Eye className="h-4 w-4 mr-1" />
              View Details
            </Button>
            
            {record.downloadable && onDownload && (
              <Button variant="ghost" size="sm" onClick={() => onDownload(record)}>
                <Download className="h-4 w-4 mr-1" />
                Download
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MedicalRecordCard;
