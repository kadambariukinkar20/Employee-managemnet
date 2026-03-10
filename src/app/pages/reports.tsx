import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Download, TrendingUp, Calendar, Clock, Award } from "lucide-react";

const monthlyData = [
  { id: 1, month: "Jan", present: 20, absent: 1, late: 2 },
  { id: 2, month: "Feb", present: 18, absent: 1, late: 1 },
  { id: 3, month: "Mar", present: 22, absent: 0, late: 1 },
  { id: 4, month: "Apr", present: 21, absent: 1, late: 1 },
  { id: 5, month: "May", present: 19, absent: 2, late: 2 },
  { id: 6, month: "Jun", present: 22, absent: 0, late: 1 },
];

const attendanceTrend = [
  { id: 1, month: "Jan", rate: 87 },
  { id: 2, month: "Feb", rate: 90 },
  { id: 3, month: "Mar", rate: 96 },
  { id: 4, month: "Apr", rate: 91 },
  { id: 5, month: "May", rate: 86 },
  { id: 6, month: "Jun", rate: 96 },
];

const leaveDistribution = [
  { id: 1, name: "Sick Leave", value: 4, color: "#3B82F6" },
  { id: 2, name: "Casual Leave", value: 6, color: "#10B981" },
  { id: 3, name: "Paid Leave", value: 5, color: "#8B5CF6" },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-500 mt-1">
            Comprehensive view of your attendance and leave data
          </p>
        </div>
        <div className="flex gap-3">
          <Select defaultValue="2026">
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2026">2026</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-100">Overall Attendance</p>
                <p className="text-3xl font-bold">91%</p>
                <p className="text-sm text-blue-100 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  +3% vs last year
                </p>
              </div>
              <Calendar className="h-12 w-12 text-blue-200/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Working Days</p>
                <p className="text-3xl font-bold text-gray-900">122</p>
                <p className="text-sm text-emerald-600 mt-1">This year</p>
              </div>
              <Clock className="h-12 w-12 text-blue-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Working Hours</p>
                <p className="text-3xl font-bold text-gray-900">8.2h</p>
                <p className="text-sm text-gray-500 mt-1">Per day</p>
              </div>
              <Clock className="h-12 w-12 text-emerald-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-100">Punctuality Score</p>
                <p className="text-3xl font-bold">94%</p>
                <p className="text-sm text-emerald-100 mt-1">Excellent</p>
              </div>
              <Award className="h-12 w-12 text-emerald-200/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Attendance Chart */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Monthly Attendance Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="present" fill="#10B981" radius={[8, 8, 0, 0]} name="Present" />
                <Bar dataKey="late" fill="#F59E0B" radius={[8, 8, 0, 0]} name="Late" />
                <Bar dataKey="absent" fill="#EF4444" radius={[8, 8, 0, 0]} name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Attendance Trend */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Attendance Rate Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#2563EB"
                  strokeWidth={3}
                  dot={{ fill: "#2563EB", r: 5 }}
                  name="Attendance %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leave Distribution */}
        <Card className="border-0 shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>Leave Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={leaveDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {leaveDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {leaveDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    {item.value} days
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <Card className="border-0 shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg border border-emerald-200">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Award className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Excellent Attendance</h4>
                    <p className="text-sm text-gray-600">
                      You've maintained over 90% attendance for the past 6 months. Keep up
                      the great work!
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Improving Punctuality</h4>
                    <p className="text-sm text-gray-600">
                      Your on-time rate has increased by 5% this quarter. You're doing great!
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Leave Balance</h4>
                    <p className="text-sm text-gray-600">
                      You have 12 days of leave remaining. Consider planning a well-deserved
                      break.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Statistics */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Detailed Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Total Present Days</p>
              <p className="text-2xl font-bold text-gray-900">111</p>
              <Badge className="bg-emerald-100 text-emerald-700 border-0">91% of working days</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Total Absent Days</p>
              <p className="text-2xl font-bold text-gray-900">6</p>
              <Badge className="bg-red-100 text-red-700 border-0">5% of working days</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Late Arrivals</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
              <Badge className="bg-orange-100 text-orange-700 border-0">7% of present days</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Total Leave Taken</p>
              <p className="text-2xl font-bold text-gray-900">15 days</p>
              <Badge className="bg-blue-100 text-blue-700 border-0">Out of 27 days</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Average Working Hours</p>
              <p className="text-2xl font-bold text-gray-900">8.2 hrs</p>
              <Badge className="bg-purple-100 text-purple-700 border-0">Above standard</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Overtime Hours</p>
              <p className="text-2xl font-bold text-gray-900">24 hrs</p>
              <Badge className="bg-indigo-100 text-indigo-700 border-0">This year</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}