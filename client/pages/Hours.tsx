import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Plus, Trash2, Clock, TrendingUp, Calendar, ArrowLeft, BarChart3, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface HourEntry {
  id: string;
  volunteerName: string;
  hours: number;
  date: string;
  activity: string;
  notes: string;
}

export default function Hours() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [entries, setEntries] = useState<HourEntry[]>([
    {
      id: "1",
      volunteerName: "Sarah Johnson",
      hours: 4,
      date: "2024-04-08",
      activity: "Community Cleanup",
      notes: "Cleaned up downtown area",
    },
    {
      id: "2",
      volunteerName: "Michael Chen",
      hours: 3,
      date: "2024-04-08",
      activity: "Youth Mentoring",
      notes: "Mentored 5 students",
    },
    {
      id: "3",
      volunteerName: "Emma Rodriguez",
      hours: 5,
      date: "2024-04-07",
      activity: "Food Bank Sorting",
      notes: "Sorted and organized donations",
    },
    {
      id: "4",
      volunteerName: "Sarah Johnson",
      hours: 2,
      date: "2024-04-07",
      activity: "Event Planning",
      notes: "Organized community event",
    },
    {
      id: "5",
      volunteerName: "Michael Chen",
      hours: 6,
      date: "2024-04-06",
      activity: "Community Cleanup",
      notes: "Extended cleanup session",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    volunteerName: "",
    hours: "",
    date: new Date().toISOString().split("T")[0],
    activity: "",
    notes: "",
  });

  const handleAddEntry = () => {
    if (formData.volunteerName && formData.hours && formData.activity) {
      const newEntry: HourEntry = {
        id: Date.now().toString(),
        volunteerName: formData.volunteerName,
        hours: parseFloat(formData.hours),
        date: formData.date,
        activity: formData.activity,
        notes: formData.notes,
      };
      setEntries([newEntry, ...entries]);
      setFormData({
        volunteerName: "",
        hours: "",
        date: new Date().toISOString().split("T")[0],
        activity: "",
        notes: "",
      });
      setShowForm(false);
    }
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);
  const uniqueVolunteers = new Set(entries.map((e) => e.volunteerName)).size;
  const averageHours = entries.length > 0 ? (totalHours / entries.length).toFixed(1) : "0";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">VolunteerHub</h1>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-3 pl-4 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-foreground">{user?.name}</p>
                <p className="text-xs text-foreground/60">{user?.email}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="flex items-center gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Hours Tracking
          </h2>
          <p className="text-lg text-foreground/60">
            Monitor and log volunteer hours contributed to your organization
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground/60 mb-1">Total Hours</p>
                <p className="text-3xl font-bold text-foreground">{totalHours.toFixed(1)}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground/60 mb-1">Active Contributors</p>
                <p className="text-3xl font-bold text-foreground">{uniqueVolunteers}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground/60 mb-1">Avg. Per Session</p>
                <p className="text-3xl font-bold text-foreground">{averageHours}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground/60 mb-1">Total Entries</p>
                <p className="text-3xl font-bold text-foreground">{entries.length}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </div>
        </div>

        {/* Add Hours Form */}
        <div className="bg-white rounded-xl border border-border p-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-foreground">Log Hours</h3>
            {!showForm && (
              <Button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Log Hours
              </Button>
            )}
          </div>

          {showForm && (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Volunteer Name *
                  </label>
                  <Input
                    placeholder="Select or type volunteer name"
                    value={formData.volunteerName}
                    onChange={(e) =>
                      setFormData({ ...formData, volunteerName: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Hours *
                  </label>
                  <Input
                    type="number"
                    placeholder="2.5"
                    step="0.5"
                    value={formData.hours}
                    onChange={(e) =>
                      setFormData({ ...formData, hours: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Date *
                  </label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Activity *
                  </label>
                  <Input
                    placeholder="e.g., Community Cleanup"
                    value={formData.activity}
                    onChange={(e) =>
                      setFormData({ ...formData, activity: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Notes
                </label>
                <textarea
                  placeholder="Additional details about the volunteer work..."
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button onClick={handleAddEntry}>Log Hours</Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setFormData({
                      volunteerName: "",
                      hours: "",
                      date: new Date().toISOString().split("T")[0],
                      activity: "",
                      notes: "",
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Hours Log */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-xl font-bold text-foreground">
              Hours Log ({entries.length})
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-slate-50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Volunteer
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Hours
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Activity
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Notes
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-border hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-foreground">{entry.volunteerName}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="font-semibold text-foreground">
                          {entry.hours} hrs
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                        {entry.activity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-foreground/70">
                        <Calendar className="w-4 h-4" />
                        {new Date(entry.date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground/70 max-w-xs">
                      {entry.notes ? (
                        <p className="line-clamp-2">{entry.notes}</p>
                      ) : (
                        <p className="text-foreground/40">No notes</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {entries.length === 0 && (
            <div className="p-12 text-center">
              <Clock className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
              <p className="text-foreground/60">
                No hours logged yet. Start tracking volunteer hours!
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
