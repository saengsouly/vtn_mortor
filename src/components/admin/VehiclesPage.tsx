import { useState, useEffect } from "react";
import { Search, Filter, Plus, Grid, List } from "lucide-react";
import { VehicleTable } from "./VehicleTable";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const API_BASE = "http://192.168.110.1:3000/api";

type Vehicle = {
  id: string;
  name: string;
  brand: string;
  year: number;
  price: number;
  status: "available" | "reserved" | "sold";
};

export const VehiclesPage = () => {
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [searchQuery, setSearchQuery] = useState("");
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredVehicles = vehicles.filter(
    (v) =>
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const loadVehicles = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/cars`);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      // support APIs that return { success: true, cars: [...] } or directly an array
      if (Array.isArray(data)) setVehicles(data);
      else if (data?.cars && Array.isArray(data.cars)) setVehicles(data.cars);
      else if (data?.data && Array.isArray(data.data)) setVehicles(data.data);
      else setVehicles([]);
    } catch (err: any) {
      console.error("Failed to load vehicles", err);
      setError(err?.message || "Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('lo-LA', {
      style: 'currency',
      currency: 'LAK',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const deleteVehicle = async (id: string) => {
    if (!confirm("ต้องการลบรายการนี้หรือไม่?")) return;
    try {
      const res = await fetch(`${API_BASE}/cars/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      await loadVehicles();
    } catch (err) {
      console.error(err);
      alert("ไม่สามารถลบได้");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">ຈັດການລົດ</h1>
          <p className="text-muted-foreground">ຈັດການລົດທັງໝົດໃນສາງຂອງທ່ານ</p>
        </div>
        <Button className="gradient-primary text-primary-foreground gap-2 shadow-lg shadow-primary/25">
          <Plus className="w-4 h-4" /> ເພີ່ມລົດໃໝ່
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="ຄົ້ນຫາລົດ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> ກັ່ນຕອງ
          </Button>
          <div className="flex rounded-lg border border-border overflow-hidden">
            <button
              onClick={() => setViewMode("table")}
              className={cn(
                "p-2.5 transition-colors",
                viewMode === "table" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
              )}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-2.5 transition-colors",
                viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
              )}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === "table" ? (
        <VehicleTable vehicles={filteredVehicles} onDelete={(id: string) => deleteVehicle(id)} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVehicles.map((vehicle, index) => (
            <div
              key={vehicle.id}
              className="bg-card rounded-xl border border-border overflow-hidden card-hover animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="aspect-video bg-gradient-to-br from-muted to-accent flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-3xl">🚗</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-1">{vehicle.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{vehicle.brand} • {vehicle.year}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{formatPrice(vehicle.price)}</span>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-xs px-2 py-1 rounded-full",
                      vehicle.status === "available" && "bg-success/20 text-success",
                      vehicle.status === "sold" && "bg-muted text-muted-foreground",
                      vehicle.status === "reserved" && "bg-warning/20 text-warning"
                    )}>
                      {vehicle.status === "available" ? "ມີພ້ອມຂາຍ" : vehicle.status === "sold" ? "ຂາຍແລ້ວ" : "ຈອງແລ້ວ"}
                    </span>
                    <button onClick={() => deleteVehicle(vehicle.id)} className="px-2 py-1 bg-red-600 text-white rounded">ລຶບ</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
