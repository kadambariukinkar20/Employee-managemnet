import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  CheckCircle,
  XCircle,
  Clock,
  MessageSquare,
  Eye,
  Calendar,
  User,
} from "lucide-react";
import { Progress } from "../components/ui/progress";

const leaveRequests = [
  {
    id: "LR001",
    type: "Sick Leave",
    from: "2026-03-05",
    to: "2026-03-06",
    days: 2,
    status: "Pending",
    appliedOn: "2026-02-25",
    manager: "Sarah Johnson",
    remarks: "",
  },
  {
    id: "LR002",
    type: "Casual Leave",
    from: "2026-02-15",
    to: "2026-02-16",
    days: 2,
    status: "Approved",
    appliedOn: "2026-02-10",
    manager: "Sarah Johnson",
    remarks: "Approved for personal reasons",
  },
  {
    id: "LR003",
    type: "Paid Leave",
    from: "2026-02-10",
    to: "2026-02-12",
    days: 3,
    status: "Approved",
    appliedOn: "2026-02-05",
    manager: "Sarah Johnson",
    remarks: "Vacation approved",
  },
  {
    id: "LR004",
    type: "Sick Leave",
    from: "2026-01-20",
    to: "2026-01-21",
    days: 2,
    status: "Rejected",
    appliedOn: "2026-01-19",
    manager: "Sarah Johnson",
    remarks: "Medical certificate required",
  },
];

export default function LeaveStatus() {
  const getStatusBadge = (status: string) => {
    const variants = {
      Pending: {
        className: "bg-orange-100 text-orange-700 border-0",
        icon: Clock,
      },
      Approved: {
        className: "bg-emerald-100 text-emerald-700 border-0",
        icon: CheckCircle,
      },
      Rejected: {
        className: "bg-red-100 text-red-700 border-0",
        icon: XCircle,
      },
    };

    const variant = variants[status as keyof typeof variants];
    const Icon = variant.icon;

    return (
      <Badge className={variant.className}>
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </Badge>
    );
  };

  const stats = {
    total: leaveRequests.length,
    pending: leaveRequests.filter((r) => r.status === "Pending").length,
    approved: leaveRequests.filter((r) => r.status === "Approved").length,
    rejected: leaveRequests.filter((r) => r.status === "Rejected").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Leave Status</h1>
        <p className="text-gray-500 mt-1">
          Track the status of your leave applications
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Requests</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Calendar className="h-10 w-10 text-blue-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-3xl font-bold text-orange-600">{stats.pending}</p>
              </div>
              <Clock className="h-10 w-10 text-orange-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-3xl font-bold text-emerald-600">{stats.approved}</p>
              </div>
              <CheckCircle className="h-10 w-10 text-emerald-500/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rejected</p>
                <p className="text-3xl font-bold text-red-600">{stats.rejected}</p>
              </div>
              <XCircle className="h-10 w-10 text-red-500/20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leave Requests Table */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Leave Requests History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request ID</TableHead>
                  <TableHead>Leave Type</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Applied On</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaveRequests.map((request) => (
                  <TableRow key={request.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{request.id}</TableCell>
                    <TableCell>{request.type}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{new Date(request.from).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        <div className="text-gray-500">
                          to {new Date(request.to).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{request.days}</TableCell>
                    <TableCell>
                      {new Date(request.appliedOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Status Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latest Request Detail */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Latest Request Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">Request ID: LR001</h4>
                <Badge className="bg-orange-100 text-orange-700 border-0">
                  <Clock className="w-3 h-3 mr-1" />
                  Pending
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Leave Type</p>
                    <p className="text-sm text-gray-900">Sick Leave</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Duration</p>
                    <p className="text-sm text-gray-900">Mar 5 - Mar 6, 2026 (2 days)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Manager</p>
                    <p className="text-sm text-gray-900">Sarah Johnson</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="font-semibold text-gray-900 mb-3">Approval Timeline</h4>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="w-0.5 h-full bg-gray-200"></div>
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="font-medium text-gray-900">Application Submitted</p>
                    <p className="text-sm text-gray-500">Feb 25, 2026 at 10:30 AM</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                      <Clock className="h-4 w-4 text-orange-600" />
                    </div>
                    <div className="w-0.5 h-full bg-gray-200"></div>
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="font-medium text-gray-900">Under Review</p>
                    <p className="text-sm text-gray-500">Awaiting manager approval</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-gray-400"></div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-400">Final Decision</p>
                    <p className="text-sm text-gray-400">Pending</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Manager Remarks */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Manager Remarks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {leaveRequests
              .filter((r) => r.status !== "Pending" && r.remarks)
              .map((request) => (
                <div
                  key={request.id}
                  className="p-4 rounded-lg border bg-white space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {request.id}
                      </Badge>
                      {getStatusBadge(request.status)}
                    </div>
                    <span className="text-xs text-gray-500">
                      {new Date(request.appliedOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <MessageSquare className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{request.remarks}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-xs text-gray-600">{request.manager}</span>
                  </div>
                </div>
              ))}

            {leaveRequests.filter((r) => r.status !== "Pending" && r.remarks)
              .length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                <p>No remarks available yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-emerald-50">
        <CardHeader>
          <CardTitle>Leave Request Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Approval Rate</span>
                <span className="text-sm font-bold text-emerald-600">75%</span>
              </div>
              <Progress value={75} className="h-2 [&>div]:bg-emerald-500" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Average Response Time</span>
                <span className="text-sm font-bold text-blue-600">36 hours</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Pending Requests</span>
                <span className="text-sm font-bold text-orange-600">25%</span>
              </div>
              <Progress value={25} className="h-2 [&>div]:bg-orange-500" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
