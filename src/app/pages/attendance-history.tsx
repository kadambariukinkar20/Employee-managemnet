import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Calendar as CalendarIcon, Download, Filter, CheckCircle, XCircle, Clock } from "lucide-react";
import { Calendar } from "../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { format } from "date-fns";

const attendanceData = [
  {
    date: "2026-02-27",
    punchIn: "09:05 AM",
    punchOut: "06:15 PM",
    totalHours: "8h 10m",
    status: "Present",
  },
  {
    date: "2026-02-26",
    punchIn: "09:20 AM",
    punchOut: "06:30 PM",
    totalHours: "8h 10m",
    status: "Late",
  },
  {
    date: "2026-02-25",
    punchIn: "08:55 AM",
    punchOut: "06:00 PM",
    totalHours: "8h 5m",
    status: "Present",
  },
  {
    date: "2026-02-24",
    punchIn: "09:00 AM",
    punchOut: "06:10 PM",
    totalHours: "8h 10m",
    status: "Present",
  },
  {
    date: "2026-02-23",
    punchIn: "-",
    punchOut: "-",
    totalHours: "-",
    status: "Weekend",
  },
  {
    date: "2026-02-22",
    punchIn: "-",
    punchOut: "-",
    totalHours: "-",
    status: "Weekend",
  },
  {
    date: "2026-02-21",
    punchIn: "09:10 AM",
    punchOut: "06:20 PM",
    totalHours: "8h 10m",
    status: "Present",
  },
  {
    date: "2026-02-20",
    punchIn: "-",
    punchOut: "-",
    totalHours: "-",
    status: "Absent",
  },
];

export default function AttendanceHistory() {
  const [selectedMonth, setSelectedMonth] = useState("february");
  const [selectedYear, setSelectedYear] = useState("2026");
  const [viewMode, setViewMode] = useState<"table" | "calendar">("table");
  const [date, setDate] = useState<Date | undefined>(new Date());

  const getStatusBadge = (status: string) => {
    const variants = {
      Present: { className: "bg-emerald-100 text-emerald-700 border-0", icon: CheckCircle },
      Late: { className: "bg-orange-100 text-orange-700 border-0", icon: Clock },
      Absent: { className: "bg-red-100 text-red-700 border-0", icon: XCircle },
      Weekend: { className: "bg-gray-100 text-gray-700 border-0", icon: CalendarIcon },
    };

    const variant = variants[status as keyof typeof variants] || variants.Present;
    const Icon = variant.icon;

    return (
      <Badge className={variant.className}>
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </Badge>
    );
  };

  const handleExport = () => {
    // Mock export functionality
    const csvContent = [
      ["Date", "Punch In", "Punch Out", "Total Hours", "Status"],
      ...attendanceData.map((row) => [
        row.date,
        row.punchIn,
        row.punchOut,
        row.totalHours,
        row.status,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance_${selectedMonth}_${selectedYear}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Attendance History</h1>
          <p className="text-gray-500 mt-1">View and track your attendance records</p>
        </div>
        <Button onClick={handleExport} className="bg-emerald-600 hover:bg-emerald-700">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Days</p>
                <p className="text-2xl font-bold text-gray-900">20</p>
              </div>
              <CalendarIcon className="h-10 w-10 text-blue-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Present</p>
                <p className="text-2xl font-bold text-emerald-600">18</p>
              </div>
              <CheckCircle className="h-10 w-10 text-emerald-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Absent</p>
                <p className="text-2xl font-bold text-red-600">1</p>
              </div>
              <XCircle className="h-10 w-10 text-red-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Late Entries</p>
                <p className="text-2xl font-bold text-orange-600">1</p>
              </div>
              <Clock className="h-10 w-10 text-orange-500/20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and View Toggle */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Attendance Records</CardTitle>
            <div className="flex flex-wrap items-center gap-3">
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="january">January</SelectItem>
                  <SelectItem value="february">February</SelectItem>
                  <SelectItem value="march">March</SelectItem>
                  <SelectItem value="april">April</SelectItem>
                  <SelectItem value="may">May</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[100px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Button
                  variant={viewMode === "table" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                >
                  Table
                </Button>
                <Button
                  variant={viewMode === "calendar" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("calendar")}
                >
                  Calendar
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === "table" ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Punch In</TableHead>
                    <TableHead>Punch Out</TableHead>
                    <TableHead>Total Hours</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceData.map((record, index) => (
                    <TableRow key={index} className="hover:bg-gray-50">
                      <TableCell className="font-medium">
                        {new Date(record.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </TableCell>
                      <TableCell>{record.punchIn}</TableCell>
                      <TableCell>{record.punchOut}</TableCell>
                      <TableCell>{record.totalHours}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex justify-center py-8">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Monthly Summary */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-emerald-50">
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Attendance Rate</p>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-emerald-600">96%</span>
                <span className="text-sm text-gray-500 pb-1">of working days</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Average Working Hours</p>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-blue-600">8.2h</span>
                <span className="text-sm text-gray-500 pb-1">per day</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">On-Time Rate</p>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-purple-600">94%</span>
                <span className="text-sm text-gray-500 pb-1">punctuality</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
