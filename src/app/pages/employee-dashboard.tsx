import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Clock,
  Calendar,
  TrendingUp,
  Coffee,
  CheckCircle,
  XCircle,
  Timer,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Progress } from "../components/ui/progress";

const weeklyData = [
  { id: 1, day: "Mon", hours: 8.5 },
  { id: 2, day: "Tue", hours: 9 },
  { id: 3, day: "Wed", hours: 8 },
  { id: 4, day: "Thu", hours: 8.5 },
  { id: 5, day: "Fri", hours: 7.5 },
  { id: 6, day: "Sat", hours: 0 },
  { id: 7, day: "Sun", hours: 0 },
];

const upcomingHolidays = [
  { date: "Mar 15", name: "Spring Festival" },
  { date: "Apr 01", name: "Company Anniversary" },
  { date: "May 01", name: "Labor Day" },
];

export default function EmployeeDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, John! 👋</h1>
        <p className="text-gray-500 mt-1">Here's what's happening with your attendance today.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Today's Status */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-blue-100">Today's Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-8 w-8" />
                  <span className="text-2xl font-bold">Present</span>
                </div>
                <Badge className="bg-white/20 text-white border-0">On Time</Badge>
              </div>
              <Clock className="h-12 w-12 text-blue-200/50" />
            </div>
          </CardContent>
        </Card>

        {/* Working Hours */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Working Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900">6:45</p>
                <p className="text-sm text-gray-500 mt-1">of 8 hours</p>
              </div>
              <Timer className="h-12 w-12 text-emerald-500/20" />
            </div>
            <Progress value={84} className="mt-3 h-2" />
          </CardContent>
        </Card>

        {/* Monthly Attendance */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Monthly Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900">96%</p>
                <p className="text-sm text-emerald-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  +2% from last month
                </p>
              </div>
              <Calendar className="h-12 w-12 text-blue-500/20" />
            </div>
          </CardContent>
        </Card>

        {/* Leave Balance */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-emerald-100">Leave Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">12 Days</p>
                <p className="text-sm text-emerald-100 mt-1">Available</p>
              </div>
              <Coffee className="h-12 w-12 text-emerald-200/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Attendance Chart */}
        <Card className="lg:col-span-2 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Weekly Working Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="hours" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Leave Breakdown */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Leave Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Sick Leave</span>
                <span className="text-sm font-bold text-gray-900">4 days</span>
              </div>
              <Progress value={40} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Casual Leave</span>
                <span className="text-sm font-bold text-gray-900">5 days</span>
              </div>
              <Progress value={50} className="h-2 [&>div]:bg-emerald-500" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Paid Leave</span>
                <span className="text-sm font-bold text-gray-900">3 days</span>
              </div>
              <Progress value={30} className="h-2 [&>div]:bg-purple-500" />
            </div>

            <div className="pt-4 border-t">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Apply for Leave
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: "09:15 AM", action: "Punched In", status: "success", date: "Today" },
                { time: "06:30 PM", action: "Punched Out", status: "success", date: "Yesterday" },
                { time: "09:00 AM", action: "Punched In", status: "success", date: "Yesterday" },
                { time: "10:30 AM", action: "Leave Approved", status: "info", date: "2 days ago" },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      activity.status === "success" ? "bg-emerald-100" : "bg-blue-100"
                    }`}
                  >
                    {activity.status === "success" ? (
                      <CheckCircle className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.date}</p>
                  </div>
                  <span className="text-sm font-medium text-gray-600">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Holidays */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Upcoming Holidays</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingHolidays.map((holiday, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-100"
                >
                  <div className="h-12 w-12 rounded-lg bg-white flex flex-col items-center justify-center shadow-sm">
                    <span className="text-xs font-medium text-gray-500">
                      {holiday.date.split(" ")[0]}
                    </span>
                    <span className="text-lg font-bold text-gray-900">
                      {holiday.date.split(" ")[1]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{holiday.name}</p>
                    <p className="text-sm text-gray-500">Public Holiday</p>
                  </div>
                  <Calendar className="h-5 w-5 text-blue-600" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}