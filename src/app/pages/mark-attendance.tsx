import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Clock, Play, Square, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function MarkAttendance() {
  const [isPunchedIn, setIsPunchedIn] = useState(false);
  const [punchInTime, setPunchInTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [workingHours, setWorkingHours] = useState({ hours: 0, minutes: 0 });

  const shiftTiming = "09:00 AM - 06:00 PM";
  const status = isPunchedIn ? "Checked In" : "Not Checked In";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      if (punchInTime) {
        const diff = new Date().getTime() - punchInTime.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setWorkingHours({ hours, minutes });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [punchInTime]);

  const handlePunchIn = () => {
    const now = new Date();
    setPunchInTime(now);
    setIsPunchedIn(true);
    toast.success("Punched In Successfully!", {
      description: `Time: ${now.toLocaleTimeString()}`,
    });
  };

  const handlePunchOut = () => {
    if (punchInTime) {
      const now = new Date();
      const diff = now.getTime() - punchInTime.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      toast.success("Punched Out Successfully!", {
        description: `Total working hours: ${hours}h ${minutes}m`,
      });
    }
    setIsPunchedIn(false);
    setPunchInTime(null);
    setWorkingHours({ hours: 0, minutes: 0 });
  };

  const getStatusBadge = () => {
    if (!isPunchedIn) return null;
    const hour = punchInTime?.getHours() || 0;
    const isOnTime = hour < 9 || (hour === 9 && (punchInTime?.getMinutes() || 0) <= 15);
    return isOnTime ? (
      <Badge className="bg-emerald-100 text-emerald-700 border-0">
        <CheckCircle className="w-3 h-3 mr-1" />
        On Time
      </Badge>
    ) : (
      <Badge className="bg-orange-100 text-orange-700 border-0">
        <AlertCircle className="w-3 h-3 mr-1" />
        Late
      </Badge>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mark Attendance</h1>
        <p className="text-gray-500 mt-1">Record your daily check-in and check-out times</p>
      </div>

      {/* Current Time Display */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <CardContent className="pt-6">
          <div className="text-center">
            <Clock className="h-16 w-16 mx-auto mb-4 text-blue-200" />
            <h2 className="text-5xl font-bold mb-2">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </h2>
            <p className="text-blue-100 text-lg">
              {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Punch In/Out Card */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Attendance Action</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-700">Status</span>
                <span className="font-bold text-gray-900">{status}</span>
              </div>
              
              {isPunchedIn && punchInTime && (
                <>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">Punch In Time</span>
                    <span className="font-bold text-gray-900">
                      {punchInTime.toLocaleTimeString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <span className="font-medium text-gray-700">Working Hours</span>
                    <span className="text-2xl font-bold text-emerald-600">
                      {workingHours.hours}h {workingHours.minutes}m
                    </span>
                  </div>
                </>
              )}
            </div>

            {!isPunchedIn ? (
              <Button
                onClick={handlePunchIn}
                className="w-full h-14 text-lg bg-emerald-600 hover:bg-emerald-700"
              >
                <Play className="w-6 h-6 mr-2" />
                Punch In
              </Button>
            ) : (
              <Button
                onClick={handlePunchOut}
                variant="destructive"
                className="w-full h-14 text-lg"
              >
                <Square className="w-6 h-6 mr-2" />
                Punch Out
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Shift Information */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Shift Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">Shift Timing</p>
                <p className="text-xl font-bold text-gray-900">{shiftTiming}</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <p className="text-sm text-gray-600 mb-1">Expected Hours</p>
                <p className="text-xl font-bold text-gray-900">8 hours</p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-600 mb-1">Break Time</p>
                <p className="text-xl font-bold text-gray-900">1 hour</p>
              </div>

              {isPunchedIn && (
                <div className="flex items-center justify-center">
                  {getStatusBadge()}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Summary */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Today's Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <p className="text-lg font-bold text-blue-700">
                {isPunchedIn ? "Active" : "Inactive"}
              </p>
            </div>
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Working Hours</p>
              <p className="text-lg font-bold text-emerald-700">
                {workingHours.hours}h {workingHours.minutes}m
              </p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Remaining</p>
              <p className="text-lg font-bold text-purple-700">
                {Math.max(0, 8 - workingHours.hours)}h {Math.max(0, 0 - workingHours.minutes)}m
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Important Instructions
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Please punch in before 09:15 AM to be marked as on-time</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Don't forget to punch out at the end of your shift</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>Contact HR if you face any issues with attendance marking</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
