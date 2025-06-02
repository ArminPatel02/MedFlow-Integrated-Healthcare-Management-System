
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Plus, Download } from "lucide-react";
import MedicalRecordCard, { MedicalRecord } from "@/components/medical/MedicalRecordCard";
import MedicalRecordFilters from "@/components/medical/MedicalRecordFilters";
import { toast } from "@/components/ui/use-toast";

// Mock data for medical records
const mockRecords: MedicalRecord[] = [
  {
    id: "MR001",
    type: "prescription",
    title: "Amoxicillin Prescription",
    description: "Antibiotic for bacterial infection treatment",
    date: "2025-04-28",
    doctor: "Dr. Sarah Johnson",
    hospital: "City General Hospital",
    status: "active",
    downloadable: true
  },
  {
    id: "MR002",
    type: "lab_result",
    title: "Complete Blood Count",
    description: "Routine blood work analysis",
    date: "2025-04-25",
    doctor: "Dr. Michael Chen",
    hospital: "Metro Labs",
    status: "completed",
    downloadable: true
  },
  {
    id: "MR003",
    type: "consultation",
    title: "Cardiology Consultation",
    description: "Heart health assessment and follow-up",
    date: "2025-04-20",
    doctor: "Dr. Emily Rodriguez",
    hospital: "Heart Care Center",
    status: "completed"
  },
  {
    id: "MR004",
    type: "imaging",
    title: "Chest X-Ray",
    description: "Lung and chest cavity examination",
    date: "2025-04-15",
    doctor: "Dr. Robert Wilson",
    hospital: "Imaging Center Plus",
    status: "completed",
    downloadable: true
  },
  {
    id: "MR005",
    type: "vaccination",
    title: "Annual Flu Shot",
    description: "Seasonal influenza vaccination",
    date: "2025-04-10",
    doctor: "Dr. Lisa Thompson",
    hospital: "Family Health Clinic",
    status: "completed"
  },
  {
    id: "MR006",
    type: "lab_result",
    title: "Cholesterol Panel",
    description: "Lipid profile and cardiovascular risk assessment",
    date: "2025-04-05",
    doctor: "Dr. David Brown",
    hospital: "Metro Labs",
    status: "pending"
  }
];

const MedicalRecords = () => {
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    status: "all",
    dateRange: "all"
  });

  const filteredRecords = useMemo(() => {
    return mockRecords.filter(record => {
      const matchesSearch = record.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                           record.description.toLowerCase().includes(filters.search.toLowerCase()) ||
                           record.doctor.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesType = filters.type === "all" || record.type === filters.type;
      const matchesStatus = filters.status === "all" || record.status === filters.status;
      
      // Simple date filtering logic (in real app, would use proper date comparison)
      const matchesDate = filters.dateRange === "all" || true; // Simplified for demo
      
      return matchesSearch && matchesType && matchesStatus && matchesDate;
    });
  }, [filters]);

  const handleViewRecord = (record: MedicalRecord) => {
    toast({
      title: "Record Details",
      description: `Opening details for ${record.title}`,
    });
  };

  const handleDownloadRecord = (record: MedicalRecord) => {
    toast({
      title: "Download Started",
      description: `Downloading ${record.title}`,
    });
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      type: "all",
      status: "all",
      dateRange: "all"
    });
  };

  const recordsByType = {
    all: filteredRecords,
    prescriptions: filteredRecords.filter(r => r.type === "prescription"),
    lab_results: filteredRecords.filter(r => r.type === "lab_result"),
    consultations: filteredRecords.filter(r => r.type === "consultation"),
    imaging: filteredRecords.filter(r => r.type === "imaging"),
    vaccinations: filteredRecords.filter(r => r.type === "vaccination")
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Medical Records</h1>
          <p className="text-muted-foreground">View and manage your medical history</p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Request Record
          </Button>
        </div>
      </div>

      <MedicalRecordFilters 
        filters={filters}
        onFiltersChange={setFilters}
        onClearFilters={clearFilters}
      />

      <Tabs defaultValue="all">
        <TabsList className="w-full md:w-auto">
          <TabsTrigger value="all">All Records ({recordsByType.all.length})</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions ({recordsByType.prescriptions.length})</TabsTrigger>
          <TabsTrigger value="lab_results">Lab Results ({recordsByType.lab_results.length})</TabsTrigger>
          <TabsTrigger value="consultations">Consultations ({recordsByType.consultations.length})</TabsTrigger>
          <TabsTrigger value="imaging">Imaging ({recordsByType.imaging.length})</TabsTrigger>
          <TabsTrigger value="vaccinations">Vaccinations ({recordsByType.vaccinations.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid gap-4">
            {recordsByType.all.length > 0 ? (
              recordsByType.all.map((record) => (
                <MedicalRecordCard
                  key={record.id}
                  record={record}
                  onView={handleViewRecord}
                  onDownload={record.downloadable ? handleDownloadRecord : undefined}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No records found</h3>
                <p className="text-muted-foreground mt-1">
                  Try adjusting your filters or request a new medical record.
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="mt-6">
          <div className="grid gap-4">
            {recordsByType.prescriptions.map((record) => (
              <MedicalRecordCard
                key={record.id}
                record={record}
                onView={handleViewRecord}
                onDownload={record.downloadable ? handleDownloadRecord : undefined}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="lab_results" className="mt-6">
          <div className="grid gap-4">
            {recordsByType.lab_results.map((record) => (
              <MedicalRecordCard
                key={record.id}
                record={record}
                onView={handleViewRecord}
                onDownload={record.downloadable ? handleDownloadRecord : undefined}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="consultations" className="mt-6">
          <div className="grid gap-4">
            {recordsByType.consultations.map((record) => (
              <MedicalRecordCard
                key={record.id}
                record={record}
                onView={handleViewRecord}
                onDownload={record.downloadable ? handleDownloadRecord : undefined}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="imaging" className="mt-6">
          <div className="grid gap-4">
            {recordsByType.imaging.map((record) => (
              <MedicalRecordCard
                key={record.id}
                record={record}
                onView={handleViewRecord}
                onDownload={record.downloadable ? handleDownloadRecord : undefined}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="vaccinations" className="mt-6">
          <div className="grid gap-4">
            {recordsByType.vaccinations.map((record) => (
              <MedicalRecordCard
                key={record.id}
                record={record}
                onView={handleViewRecord}
                onDownload={record.downloadable ? handleDownloadRecord : undefined}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MedicalRecords;
