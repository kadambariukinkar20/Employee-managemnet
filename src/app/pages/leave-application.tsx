import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Calendar } from "../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { Badge } from "../components/ui/badge";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Send, FileText, Clock, Coffee } from "lucide-react";
import { toast } from "sonner";

export default function LeaveApplication() {
  const [leaveType, setLeaveType] = useState("");
  const [fromDate, setFromDate] = useState<Date>();
  const [toDate, setToDate] = useState<Date>();
  const [reason, setReason] = useState("");

  const leaveBalance = {
    sick: 4,
    casual: 5,
    paid: 3,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!leaveType || !fromDate || !toDate || !reason) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Leave application submitted successfully!", {
      description: "Your request has been sent to your manager for approval.",
    });

    // Reset form
    setLeaveType("");
    setFromDate(undefined);
    setToDate(undefined);
    setReason("");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Apply for Leave</h1>
        <p className="text-gray-500 mt-1">Submit your leave request for manager approval</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leave Balance Cards */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-blue-100 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Sick Leave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{leaveBalance.sick}</p>
            <p className="text-sm text-blue-100 mt-1">Days Available</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-emerald-100 flex items-center gap-2">
              <Coffee className="h-4 w-4" />
              Casual Leave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{leaveBalance.casual}</p>
            <p className="text-sm text-emerald-100 mt-1">Days Available</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-purple-100 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Paid Leave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{leaveBalance.paid}</p>
            <p className="text-sm text-purple-100 mt-1">Days Available</p>
          </CardContent>
        </Card>
      </div>

      {/* Leave Application Form */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Leave Application Form</CardTitle>
          <CardDescription>Fill in the details below to apply for leave</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="leave-type">
                  Leave Type <span className="text-red-500">*</span>
                </Label>
                <Select value={leaveType} onValueChange={setLeaveType}>
                  <SelectTrigger id="leave-type">
                    <SelectValue placeholder="Select leave type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sick">
                      Sick Leave ({leaveBalance.sick} days available)
                    </SelectItem>
                    <SelectItem value="casual">
                      Casual Leave ({leaveBalance.casual} days available)
                    </SelectItem>
                    <SelectItem value="paid">
                      Paid Leave ({leaveBalance.paid} days available)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Duration</Label>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="px-3 py-1">
                    {fromDate && toDate
                      ? `${Math.ceil((toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24)) + 1} days`
                      : "Select dates"}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>
                  From Date <span className="text-red-500">*</span>
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {fromDate ? format(fromDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={fromDate}
                      onSelect={setFromDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>
                  To Date <span className="text-red-500">*</span>
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {toDate ? format(toDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={toDate}
                      onSelect={setToDate}
                      initialFocus
                      disabled={(date) => fromDate ? date < fromDate : false}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">
                Reason for Leave <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="reason"
                placeholder="Please provide a detailed reason for your leave request..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={6}
                className="resize-none"
              />
              <p className="text-sm text-gray-500">
                {reason.length}/500 characters
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit Application
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setLeaveType("");
                  setFromDate(undefined);
                  setToDate(undefined);
                  setReason("");
                }}
              >
                Reset
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Applications */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Recent Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                type: "Sick Leave",
                dates: "Feb 15 - Feb 16",
                days: 2,
                status: "Approved",
                color: "emerald",
              },
              {
                type: "Casual Leave",
                dates: "Feb 10 - Feb 12",
                days: 3,
                status: "Approved",
                color: "emerald",
              },
              {
                type: "Paid Leave",
                dates: "Jan 20 - Jan 22",
                days: 3,
                status: "Approved",
                color: "emerald",
              },
            ].map((app, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border bg-white hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{app.type}</p>
                    <p className="text-sm text-gray-500">{app.dates}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">{app.days} days</span>
                  <Badge className="bg-emerald-100 text-emerald-700 border-0">
                    {app.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Guidelines */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
        <CardHeader>
          <CardTitle className="text-amber-900">Leave Application Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Apply for leave at least 3 days in advance for planned absences</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>For sick leave, submit medical certificate if absence exceeds 2 days</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Maximum consecutive leave days allowed: 10 days</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Approval time: 24-48 hours for regular leave requests</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
