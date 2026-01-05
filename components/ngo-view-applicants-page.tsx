"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  Search,
  User,
  School,
  Calendar,
  FileText,
  Upload,
  Download,
  Eye,
  CheckCircle,
  Filter,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface NGOViewApplicantsPageProps {
  eventId: number | null
  onBack: () => void
}

const mockApplicants = [
  {
    id: 1,
    name: "Rohan Tengli",
    age: 17,
    school: "International School Bangalore",
    grade: "Grade 12",
    email: "rohan.tengli@isb.edu.in",
    phone: "+91 98765 43210",
    interests: ["Environment", "Community Service", "Technology"],
    appliedDate: "2025-01-20",
    status: "Applied",
    hasReflection: false,
    certificateUploaded: false,
    previousVolunteering: "Beach cleanup drives, Tree plantation events",
    motivation: "I'm passionate about environmental conservation and want to contribute to making Bangalore greener.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    age: 16,
    school: "Greenwood High International School",
    grade: "Grade 11",
    email: "priya.sharma@greenwood.edu.in",
    phone: "+91 87654 32109",
    interests: ["Education", "Arts & Culture", "Environment"],
    appliedDate: "2025-01-19",
    status: "Applied",
    hasReflection: true,
    certificateUploaded: false,
    previousVolunteering: "Teaching underprivileged children, Art therapy sessions",
    motivation: "I believe in giving back to the community and environmental causes are close to my heart.",
  },
  {
    id: 3,
    name: "Arjun Patel",
    age: 17,
    school: "Oakridge International School",
    grade: "Grade 12",
    email: "arjun.patel@oakridge.edu.in",
    phone: "+91 76543 21098",
    interests: ["Sports", "Community Service", "Health"],
    appliedDate: "2025-01-18",
    status: "Applied",
    hasReflection: true,
    certificateUploaded: true,
    previousVolunteering: "Sports coaching for younger students, Health awareness campaigns",
    motivation: "I want to use my leadership skills to make a positive impact in environmental conservation.",
  },
]

export function NGOViewApplicantsPage({ eventId, onBack }: NGOViewApplicantsPageProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [applicants, setApplicants] = useState(mockApplicants)
  const [selectedApplicant, setSelectedApplicant] = useState<(typeof mockApplicants)[0] | null>(null)

  const filteredApplicants = applicants.filter((applicant) => {
    const matchesSearch =
      applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.school.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "certificate-uploaded" && applicant.certificateUploaded) ||
      (statusFilter === "certificate-pending" && !applicant.certificateUploaded)
    return matchesSearch && matchesStatus
  })

  const handleCertificateUpload = (applicantId: number) => {
    setApplicants(
      applicants.map((applicant) =>
        applicant.id === applicantId ? { ...applicant, certificateUploaded: true } : applicant,
      ),
    )
  }

  const eventTitle = "Tree Planting Drive" // This would come from props in real implementation

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Volinity
            </h1>
            <p className="text-sm text-gray-600 mt-1">NGO Dashboard</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="ghost"
                onClick={onBack}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              {/* </CHANGE> */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Event Applicants</h1>
                <p className="text-gray-600">{eventTitle} - Manage volunteer applications</p>
              </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">{applicants.length}</div>
                  <p className="text-sm text-gray-600">Total Applications</p>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">
                    {applicants.filter((a) => a.certificateUploaded).length}
                  </div>
                  <p className="text-sm text-gray-600">Certificates Uploaded</p>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-purple-600">
                    {applicants.filter((a) => a.hasReflection).length}
                  </div>
                  <p className="text-sm text-gray-600">Reflections Submitted</p>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-orange-600">
                    {applicants.filter((a) => !a.certificateUploaded).length}
                  </div>
                  <p className="text-sm text-gray-600">Pending Certificates</p>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search applicants by name or school..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 bg-white/80 backdrop-blur-sm"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-56 h-12 bg-white/80 backdrop-blur-sm">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Applicants</SelectItem>
                  <SelectItem value="certificate-uploaded">Certificate Uploaded</SelectItem>
                  <SelectItem value="certificate-pending">Certificate Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Applicants List */}
          <div className="space-y-4">
            {filteredApplicants.map((applicant) => (
              <Card
                key={applicant.id}
                className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-200"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{applicant.name}</h3>
                            <p className="text-gray-600 text-sm">
                              Age {applicant.age} • {applicant.grade}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {applicant.certificateUploaded && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Certificate Uploaded
                            </Badge>
                          )}
                          {applicant.hasReflection && (
                            <Badge className="bg-blue-100 text-blue-800">
                              <FileText className="h-3 w-3 mr-1" />
                              Reflection Submitted
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-2">
                          <School className="h-4 w-4" />
                          <span className="truncate">{applicant.school}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>Applied on {applicant.appliedDate}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {applicant.interests.slice(0, 3).map((interest) => (
                          <Badge key={interest} variant="outline" className="text-xs">
                            {interest}
                          </Badge>
                        ))}
                        {applicant.interests.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{applicant.interests.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:w-40">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedApplicant(applicant)}
                            className="w-full"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View Profile
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{applicant.name}'s Profile</DialogTitle>
                            <DialogDescription>Detailed information about the volunteer applicant</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="text-sm font-medium text-gray-700">School</Label>
                                <p className="text-sm text-gray-900">{applicant.school}</p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">Grade</Label>
                                <p className="text-sm text-gray-900">{applicant.grade}</p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">Email</Label>
                                <p className="text-sm text-gray-900">{applicant.email}</p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">Phone</Label>
                                <p className="text-sm text-gray-900">{applicant.phone}</p>
                              </div>
                            </div>
                            <div>
                              <Label className="text-sm font-medium text-gray-700">Interests</Label>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {applicant.interests.map((interest) => (
                                  <Badge key={interest} variant="outline" className="text-xs">
                                    {interest}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                Previous Volunteering Experience
                              </Label>
                              <p className="text-sm text-gray-900 mt-1">{applicant.previousVolunteering}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium text-gray-700">Motivation</Label>
                              <p className="text-sm text-gray-900 mt-1">{applicant.motivation}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      {applicant.hasReflection && (
                        <Button size="sm" variant="outline" className="w-full bg-transparent">
                          <FileText className="h-3 w-3 mr-1" />
                          View Reflection
                        </Button>
                      )}

                      {applicant.certificateUploaded ? (
                        <Button size="sm" variant="outline" className="w-full bg-transparent">
                          <Download className="h-3 w-3 mr-1" />
                          Download Cert
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600"
                          onClick={() => handleCertificateUpload(applicant.id)}
                        >
                          <Upload className="h-3 w-3 mr-1" />
                          Upload Certificate
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredApplicants.length === 0 && (
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No applicants found</h3>
                <p className="text-gray-600">
                  {searchTerm || statusFilter !== "all"
                    ? "Try adjusting your search or filter criteria."
                    : "No students have applied to this event yet."}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
