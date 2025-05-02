
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Download, Filter, Calendar } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

// Mock data for reports
const labReports = [
  { id: "LR001", patientName: "John Doe", patientId: "PT-1001", testName: "Blood Test", date: "2025-04-28", status: "Complete" },
  { id: "LR002", patientName: "Sarah Johnson", patientId: "PT-1002", testName: "Urinalysis", date: "2025-04-27", status: "Complete" },
  { id: "LR003", patientName: "Michael Chen", patientId: "PT-1003", testName: "Cholesterol Panel", date: "2025-04-30", status: "Pending" },
  { id: "LR004", patientName: "Emma Wilson", patientId: "PT-1004", testName: "X-Ray", date: "2025-04-26", status: "Complete" },
  { id: "LR005", patientName: "David Brown", patientId: "PT-1005", testName: "CT Scan", date: "2025-05-01", status: "Pending" }
];

const Reports = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  
  const filteredReports = labReports.filter(report => {
    const matchesSearch = report.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          report.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          report.testName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || report.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Laboratory Reports</h1>
          <p className="text-muted-foreground">View and manage test results and reports</p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          New Report
        </Button>
      </div>

      <Tabs defaultValue="all-reports">
        <TabsList>
          <TabsTrigger value="all-reports">All Reports</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all-reports" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Report Search & Filters</CardTitle>
              <CardDescription>Search for reports by patient name, ID or test type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                  <Input
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="complete">Complete</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid gap-4">
            {filteredReports.map((report) => (
              <Card key={report.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <div>
                      <CardTitle className="text-lg">{report.testName}</CardTitle>
                      <CardDescription>Report ID: {report.id}</CardDescription>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.status === "Complete" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {report.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Patient Name</p>
                      <p className="font-medium">{report.patientName}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Patient ID</p>
                      <p className="font-medium">{report.patientId}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-medium flex items-center">
                        <Calendar className="h-3.5 w-3.5 mr-1" />
                        {report.date}
                      </p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 flex justify-between">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  {report.status === "Complete" && (
                    <Button size="sm" variant="secondary">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
            
            {filteredReports.length === 0 && (
              <div className="text-center p-8">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium">No reports found</h3>
                <p className="text-muted-foreground mt-2">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="pending" className="space-y-4">
          <div className="grid gap-4">
            {labReports
              .filter(report => report.status === "Pending")
              .map((report) => (
                <Card key={report.id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between">
                      <div>
                        <CardTitle className="text-lg">{report.testName}</CardTitle>
                        <CardDescription>Report ID: {report.id}</CardDescription>
                      </div>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        {report.status}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                      <div>
                        <p className="text-muted-foreground">Patient Name</p>
                        <p className="font-medium">{report.patientName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Patient ID</p>
                        <p className="font-medium">{report.patientId}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Date</p>
                        <p className="font-medium flex items-center">
                          <Calendar className="h-3.5 w-3.5 mr-1" />
                          {report.date}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/20">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>
        
        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-4">
            {labReports
              .filter(report => report.status === "Complete")
              .map((report) => (
                <Card key={report.id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between">
                      <div>
                        <CardTitle className="text-lg">{report.testName}</CardTitle>
                        <CardDescription>Report ID: {report.id}</CardDescription>
                      </div>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {report.status}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                      <div>
                        <p className="text-muted-foreground">Patient Name</p>
                        <p className="font-medium">{report.patientName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Patient ID</p>
                        <p className="font-medium">{report.patientId}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Date</p>
                        <p className="font-medium flex items-center">
                          <Calendar className="h-3.5 w-3.5 mr-1" />
                          {report.date}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/20 flex justify-between">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
