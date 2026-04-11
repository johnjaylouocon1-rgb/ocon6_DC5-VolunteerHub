import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Plus, Trash2, Mail, Phone, MapPin, ArrowLeft, LogOut, Edit } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  joinDate: string;
  status: "active" | "inactive";
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [volunteers, setVolunteers] = useState<Volunteer[]>([
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "(555) 123-4567",
      location: "San Francisco, CA",
      joinDate: "2024-01-15",
      status: "active",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael@example.com",
      phone: "(555) 234-5678",
      location: "Oakland, CA",
      joinDate: "2024-02-20",
      status: "active",
    },
    {
      id: "3",
      name: "Emma Rodriguez",
      email: "emma@example.com",
      phone: "(555) 345-6789",
      location: "Berkeley, CA",
      joinDate: "2024-03-10",
      status: "active",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
  });

  const handleAddVolunteer = () => {
    if (formData.name && formData.email) {
      if (editingId) {
        // Update existing volunteer
        setVolunteers(
          volunteers.map((v) =>
            v.id === editingId ? { ...v, ...formData } : v
          )
        );
        setEditingId(null);
      } else {
        // Add new volunteer
        const newVolunteer: Volunteer = {
          id: Date.now().toString(),
          ...formData,
          joinDate: new Date().toISOString().split("T")[0],
          status: "active",
        };
        setVolunteers([...volunteers, newVolunteer]);
      }
      setFormData({ name: "", email: "", phone: "", location: "" });
      setShowForm(false);
    }
  };

  const handleEditVolunteer = (volunteer: Volunteer) => {
    setEditingId(volunteer.id);
    setFormData({
      name: volunteer.name,
      email: volunteer.email,
      phone: volunteer.phone,
      location: volunteer.location,
    });
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ name: "", email: "", phone: "", location: "" });
    setShowForm(false);
  };

  const handleDeleteVolunteer = (id: string) => {
    setVolunteers(volunteers.filter((v) => v.id !== id));
  };

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  const activeCount = volunteers.filter((v) => v.status === "active").length;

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
            <Link to="/hours">
              <Button variant="outline" size="sm">
                View Hours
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
            Volunteer Dashboard
          </h2>
          <p className="text-lg text-foreground/60">
            Manage volunteer signups and track community involvement
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground/60 mb-1">Total Volunteers</p>
                <p className="text-3xl font-bold text-foreground">{volunteers.length}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground/60 mb-1">Active Volunteers</p>
                <p className="text-3xl font-bold text-foreground">{activeCount}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-secondary">✓</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground/60 mb-1">Join This Month</p>
                <p className="text-3xl font-bold text-foreground">
                  {
                    volunteers.filter((v) => {
                      const joinDate = new Date(v.joinDate);
                      const now = new Date();
                      return (
                        joinDate.getMonth() === now.getMonth() &&
                        joinDate.getFullYear() === now.getFullYear()
                      );
                    }).length
                  }
                </p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Plus className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Volunteer Form */}
        <div className="bg-white rounded-xl border border-border p-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-foreground">
              {editingId ? "Edit Volunteer" : "Add New Volunteer"}
            </h3>
            {!showForm && (
              <Button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                New Volunteer
              </Button>
            )}
          </div>

          {showForm && (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone
                  </label>
                  <Input
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Location
                  </label>
                  <Input
                    placeholder="City, State"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    className="w-full"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button onClick={handleAddVolunteer}>
                  {editingId ? "Update Volunteer" : "Add Volunteer"}
                </Button>
                <Button variant="outline" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Volunteers List */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-xl font-bold text-foreground">
              Volunteers ({volunteers.length})
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-slate-50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Joined
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {volunteers.map((volunteer) => (
                  <tr
                    key={volunteer.id}
                    className="border-b border-border hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-foreground">{volunteer.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-foreground/70">
                          <Mail className="w-4 h-4" />
                          {volunteer.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-foreground/70">
                          <Phone className="w-4 h-4" />
                          {volunteer.phone || "N/A"}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-foreground/70">
                        <MapPin className="w-4 h-4" />
                        {volunteer.location || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground/70">
                      {new Date(volunteer.joinDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          volunteer.status === "active"
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {volunteer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditVolunteer(volunteer)}
                          className="text-primary hover:text-primary hover:bg-primary/10"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteVolunteer(volunteer.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {volunteers.length === 0 && (
            <div className="p-12 text-center">
              <Heart className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
              <p className="text-foreground/60">No volunteers yet. Add one to get started!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
