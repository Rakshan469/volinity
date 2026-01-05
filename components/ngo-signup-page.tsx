"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Upload, Building2, CheckCircle, FileText, Globe, Mail, User } from "lucide-react"

interface NGOSignupPageProps {
  onNavigate: (tab: string) => void
}

export function NGOSignupPage({ onNavigate }: NGOSignupPageProps) {
  const [formData, setFormData] = useState({
    organizationName: "",
    legalEntityType: "",
    missionStatement: "",
    contactPersonName: "",
    contactEmail: "",
    website: "",
    authorized: false,
  })
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [verificationDoc, setVerificationDoc] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (type: "logo" | "verification", file: File | null) => {
    if (type === "logo") {
      setLogoFile(file)
    } else {
      setVerificationDoc(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  const isFormValid =
    formData.organizationName &&
    formData.legalEntityType &&
    formData.missionStatement &&
    formData.contactPersonName &&
    formData.contactEmail &&
    formData.authorized &&
    verificationDoc

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <button
                  onClick={() => onNavigate("homepage")}
                  className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </button>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Volinity
                </h1>
              </div>
            </div>
          </div>
        </header>

        {/* Success Message */}
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
          <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="pt-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Thank you for your interest in partnering with Volinity! Your application is under review. You'll be
                notified via email upon approval.
              </p>
              <div className="space-y-3">
                <Button
                  onClick={() => onNavigate("ngo-dashboard")}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  Go to NGO Dashboard
                </Button>
                <Button variant="outline" onClick={() => onNavigate("homepage")} className="w-full">
                  Return to Homepage
                </Button>
                <p className="text-sm text-gray-500">Questions? Contact us at partners@volinity.org</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => onNavigate("homepage")}
                className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Volinity
              </h1>
            </div>
            <Button
              variant="ghost"
              onClick={() => onNavigate("homepage")}
              className="text-gray-600 hover:text-gray-900"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center shadow-lg">
                <Building2 className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Partner with{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Volinity
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Connect with passionate student volunteers and expand your organization's impact in the community.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <div className="max-w-2xl mx-auto px-4 pb-16">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-semibold text-gray-900">NGO Partnership Application</CardTitle>
            <CardDescription className="text-gray-600">
              Fill out the form below to join our network of partner organizations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Organization Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Organization Details</h3>

                <div className="space-y-2">
                  <Label htmlFor="orgName" className="text-sm font-medium text-gray-700">
                    Organization Name *
                  </Label>
                  <Input
                    id="orgName"
                    type="text"
                    placeholder="Enter your organization's full legal name"
                    value={formData.organizationName}
                    onChange={(e) => handleInputChange("organizationName", e.target.value)}
                    className="h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="entityType" className="text-sm font-medium text-gray-700">
                    Legal Entity Type *
                  </Label>
                  <Select
                    value={formData.legalEntityType}
                    onValueChange={(value) => handleInputChange("legalEntityType", value)}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select legal entity type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="trust">Trust</SelectItem>
                      <SelectItem value="society">Society</SelectItem>
                      <SelectItem value="ngo">NGO</SelectItem>
                      <SelectItem value="foundation">Foundation</SelectItem>
                      <SelectItem value="company">Section 8 Company</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mission" className="text-sm font-medium text-gray-700">
                    Mission Statement *
                  </Label>
                  <Textarea
                    id="mission"
                    placeholder="Briefly describe your organization's mission and primary activities..."
                    value={formData.missionStatement}
                    onChange={(e) => handleInputChange("missionStatement", e.target.value)}
                    className="min-h-[100px] resize-none"
                    required
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Contact Information</h3>

                <div className="space-y-2">
                  <Label htmlFor="contactName" className="text-sm font-medium text-gray-700">
                    Contact Person Name *
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="contactName"
                      type="text"
                      placeholder="Full name of authorized representative"
                      value={formData.contactPersonName}
                      onChange={(e) => handleInputChange("contactPersonName", e.target.value)}
                      className="pl-10 h-12"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactEmail" className="text-sm font-medium text-gray-700">
                    Contact Email *
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="official@yourorganization.org"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                      className="pl-10 h-12"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website" className="text-sm font-medium text-gray-700">
                    Website or Social Media Link (Optional)
                  </Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://www.yourorganization.org"
                      value={formData.website}
                      onChange={(e) => handleInputChange("website", e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
              </div>

              {/* File Uploads */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Documents</h3>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Organization Logo (Optional)</Label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-blue-300 transition-colors">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">Upload your organization's logo</p>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload("logo", e.target.files?.[0] || null)}
                      className="hidden"
                      id="logo-upload"
                    />
                    <Label
                      htmlFor="logo-upload"
                      className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                    >
                      Choose Logo File
                    </Label>
                    {logoFile && <p className="text-sm text-green-600 mt-2">✓ {logoFile.name}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">NGO Verification Document *</Label>
                  <p className="text-xs text-gray-500 mb-2">
                    Upload registration certificate, 12A/80G certificate, or other legal documents
                  </p>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-blue-300 transition-colors">
                    <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">Upload verification document</p>
                    <Input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileUpload("verification", e.target.files?.[0] || null)}
                      className="hidden"
                      id="verification-upload"
                      required
                    />
                    <Label
                      htmlFor="verification-upload"
                      className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                    >
                      Choose Document
                    </Label>
                    {verificationDoc && <p className="text-sm text-green-600 mt-2">✓ {verificationDoc.name}</p>}
                  </div>
                </div>
              </div>

              {/* Authorization Checkbox */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="authorized"
                    checked={formData.authorized}
                    onChange={(e) => handleInputChange("authorized", e.target.checked)}
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    required
                  />
                  <Label htmlFor="authorized" className="text-sm text-gray-700 leading-relaxed">
                    I confirm that I am authorized to represent this organization and that all information provided is
                    accurate and up-to-date.
                  </Label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-gray-200">
                <Button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? "Submitting Application..." : "Submit Application"}
                </Button>
                <p className="text-xs text-gray-500 text-center mt-3">
                  By submitting, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* NGO Login Section */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mt-8">
          <CardContent className="p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full flex items-center justify-center">
                <Building2 className="h-8 w-8 text-indigo-600" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Already a Partner?</h3>
            <p className="text-gray-600 mb-6">
              Sign in to access your NGO dashboard and manage your events and volunteers.
            </p>
            <Button
              onClick={() => onNavigate("ngo-login")}
              className="w-full h-12 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
            >
              Sign In to NGO Dashboard
            </Button>
            <p className="text-xs text-gray-500 mt-4">
              Access your organization's account to post events and connect with volunteers
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
