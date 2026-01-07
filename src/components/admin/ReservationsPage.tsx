import { useState, useEffect } from "react";
import { CalendarCheck, Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, CheckCircle, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Reservation {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  vehicle_name: string;
  vehicle_brand: string;
  vehicle_price: number;
  deposit_amount: number;
  reservation_date: string;
  expected_pickup_date: string | null;
  status: string;
  notes: string | null;
}

const statusStyles: Record<string, string> = {
  pending: "bg-warning/20 text-warning border-warning/30",
  confirmed: "bg-primary/20 text-primary border-primary/30",
  completed: "bg-success/20 text-success border-success/30",
  cancelled: "bg-destructive/20 text-destructive border-destructive/30",
};

const statusLabels: Record<string, string> = {
  pending: "ລໍຖ້າ",
  confirmed: "ຢືນຢັນແລ້ວ",
  completed: "ສຳເລັດ",
  cancelled: "ຍົກເລີກ",
};

export const ReservationsPage = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_phone: "",
    customer_email: "",
    vehicle_name: "",
    vehicle_brand: "",
    vehicle_price: "",
    deposit_amount: "",
    expected_pickup_date: "",
    notes: "",
  });

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const { data, error } = await supabase
        .from("reservations")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setReservations(data || []);
    } catch (error) {
      console.error("Error fetching reservations:", error);
      toast.error("ບໍ່ສາມາດໂຫຼດຂໍ້ມູນການຈອງໄດ້");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddReservation = async () => {
    try {
      const { error } = await supabase.from("reservations").insert({
        customer_name: formData.customer_name,
        customer_phone: formData.customer_phone,
        customer_email: formData.customer_email || null,
        vehicle_name: formData.vehicle_name,
        vehicle_brand: formData.vehicle_brand,
        vehicle_price: parseInt(formData.vehicle_price),
        deposit_amount: parseInt(formData.deposit_amount),
        expected_pickup_date: formData.expected_pickup_date || null,
        notes: formData.notes || null,
      });

      if (error) throw error;

      toast.success("ເພີ່ມການຈອງສຳເລັດ");
      setIsAddDialogOpen(false);
      setFormData({
        customer_name: "",
        customer_phone: "",
        customer_email: "",
        vehicle_name: "",
        vehicle_brand: "",
        vehicle_price: "",
        deposit_amount: "",
        expected_pickup_date: "",
        notes: "",
      });
      fetchReservations();
    } catch (error) {
      console.error("Error adding reservation:", error);
      toast.error("ບໍ່ສາມາດເພີ່ມການຈອງໄດ້");
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("reservations")
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      toast.success("ອັບເດດສະຖານະສຳເລັດ");
      fetchReservations();
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("ບໍ່ສາມາດອັບເດດສະຖານະໄດ້");
    }
  };

  const deleteReservation = async (id: string) => {
    try {
      const { error } = await supabase.from("reservations").delete().eq("id", id);
      if (error) throw error;
      toast.success("ລຶບການຈອງສຳເລັດ");
      fetchReservations();
    } catch (error) {
      console.error("Error deleting reservation:", error);
      toast.error("ບໍ່ສາມາດລຶບການຈອງໄດ້");
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("lo-LA", {
      style: "currency",
      currency: "LAK",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const filteredReservations = reservations.filter(
    (r) =>
      r.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.vehicle_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">ການຈອງ / ມັດຈຳ</h1>
          <p className="text-muted-foreground">ຈັດການການຈອງລົດ ແລະ ມັດຈຳ</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> ເພີ່ມການຈອງໃໝ່
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>ເພີ່ມການຈອງໃໝ່</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ຊື່ລູກຄ້າ *</Label>
                  <Input
                    value={formData.customer_name}
                    onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                    placeholder="ຊື່ລູກຄ້າ"
                  />
                </div>
                <div className="space-y-2">
                  <Label>ເບີໂທ *</Label>
                  <Input
                    value={formData.customer_phone}
                    onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                    placeholder="020 XXXX XXXX"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>ອີເມວ</Label>
                <Input
                  type="email"
                  value={formData.customer_email}
                  onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ຊື່ລົດ *</Label>
                  <Input
                    value={formData.vehicle_name}
                    onChange={(e) => setFormData({ ...formData, vehicle_name: e.target.value })}
                    placeholder="ຊື່ລົດ"
                  />
                </div>
                <div className="space-y-2">
                  <Label>ຍີ່ຫໍ້ *</Label>
                  <Input
                    value={formData.vehicle_brand}
                    onChange={(e) => setFormData({ ...formData, vehicle_brand: e.target.value })}
                    placeholder="ຍີ່ຫໍ້ລົດ"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ລາຄາລົດ (LAK) *</Label>
                  <Input
                    type="number"
                    value={formData.vehicle_price}
                    onChange={(e) => setFormData({ ...formData, vehicle_price: e.target.value })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>ຈຳນວນມັດຈຳ (LAK) *</Label>
                  <Input
                    type="number"
                    value={formData.deposit_amount}
                    onChange={(e) => setFormData({ ...formData, deposit_amount: e.target.value })}
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>ວັນທີ່ຄາດວ່າຈະຮັບລົດ</Label>
                <Input
                  type="date"
                  value={formData.expected_pickup_date}
                  onChange={(e) => setFormData({ ...formData, expected_pickup_date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>ໝາຍເຫດ</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="ລາຍລະອຽດເພີ່ມເຕີມ..."
                />
              </div>
              <Button onClick={handleAddReservation} className="w-full">
                ບັນທຶກການຈອງ
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="ຄົ້ນຫາລູກຄ້າ ຫຼື ລົດ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" /> ກັ່ນຕອງ
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card-hover p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-warning/20">
              <CalendarCheck className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{reservations.filter((r) => r.status === "pending").length}</p>
              <p className="text-xs text-muted-foreground">ລໍຖ້າ</p>
            </div>
          </div>
        </div>
        <div className="card-hover p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <CheckCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{reservations.filter((r) => r.status === "confirmed").length}</p>
              <p className="text-xs text-muted-foreground">ຢືນຢັນແລ້ວ</p>
            </div>
          </div>
        </div>
        <div className="card-hover p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-success/20">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{reservations.filter((r) => r.status === "completed").length}</p>
              <p className="text-xs text-muted-foreground">ສຳເລັດ</p>
            </div>
          </div>
        </div>
        <div className="card-hover p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-destructive/20">
              <XCircle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold">{reservations.filter((r) => r.status === "cancelled").length}</p>
              <p className="text-xs text-muted-foreground">ຍົກເລີກ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລູກຄ້າ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລົດ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ມັດຈຳ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ວັນທີ່ຈອງ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ສະຖານະ</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">ການກະທຳ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                  ກຳລັງໂຫຼດ...
                </td>
              </tr>
            ) : filteredReservations.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                  ບໍ່ມີຂໍ້ມູນການຈອງ
                </td>
              </tr>
            ) : (
              filteredReservations.map((reservation, index) => (
                <tr
                  key={reservation.id}
                  className="table-row-hover animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{reservation.customer_name}</p>
                      <p className="text-sm text-muted-foreground">{reservation.customer_phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{reservation.vehicle_name}</p>
                      <p className="text-sm text-muted-foreground">{reservation.vehicle_brand}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-primary">{formatPrice(reservation.deposit_amount)}</p>
                    <p className="text-xs text-muted-foreground">ຈາກ {formatPrice(reservation.vehicle_price)}</p>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {new Date(reservation.reservation_date).toLocaleDateString("lo-LA")}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={cn("border", statusStyles[reservation.status])}>
                      {statusLabels[reservation.status]}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className="p-2 hover:bg-accent rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => updateStatus(reservation.id, "confirmed")} className="gap-2">
                          <CheckCircle className="w-4 h-4" /> ຢືນຢັນ
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateStatus(reservation.id, "completed")} className="gap-2">
                          <CheckCircle className="w-4 h-4" /> ສຳເລັດ
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateStatus(reservation.id, "cancelled")} className="gap-2 text-destructive">
                          <XCircle className="w-4 h-4" /> ຍົກເລີກ
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => deleteReservation(reservation.id)} className="gap-2 text-destructive">
                          <Trash2 className="w-4 h-4" /> ລຶບ
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
