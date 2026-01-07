import { useState, useEffect } from "react";
import { ShoppingBag, Plus, Search, Filter, MoreVertical, Trash2, CheckCircle, XCircle, Clock, Eye } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface VehiclePurchase {
  id: string;
  seller_name: string;
  seller_phone: string;
  seller_email: string | null;
  vehicle_name: string;
  vehicle_brand: string;
  vehicle_year: number;
  vehicle_mileage: number | null;
  purchase_price: number;
  condition: string;
  purchase_date: string;
  status: string;
  notes: string | null;
}

const statusStyles: Record<string, string> = {
  pending: "bg-warning/20 text-warning border-warning/30",
  inspecting: "bg-primary/20 text-primary border-primary/30",
  approved: "bg-success/20 text-success border-success/30",
  rejected: "bg-destructive/20 text-destructive border-destructive/30",
  completed: "bg-muted text-muted-foreground border-muted",
};

const statusLabels: Record<string, string> = {
  pending: "ລໍຖ້າ",
  inspecting: "ກຳລັງກວດສອບ",
  approved: "ອະນຸມັດ",
  rejected: "ປະຕິເສດ",
  completed: "ສຳເລັດ",
};

const conditionLabels: Record<string, string> = {
  excellent: "ດີເລີດ",
  good: "ດີ",
  fair: "ພໍໃຊ້ໄດ້",
  poor: "ຕ້ອງສ້ອມແປງ",
};

export const VehiclePurchasesPage = () => {
  const [purchases, setPurchases] = useState<VehiclePurchase[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    seller_name: "",
    seller_phone: "",
    seller_email: "",
    vehicle_name: "",
    vehicle_brand: "",
    vehicle_year: "",
    vehicle_mileage: "",
    purchase_price: "",
    condition: "good",
    notes: "",
  });

  useEffect(() => {
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    try {
      const { data, error } = await supabase
        .from("vehicle_purchases")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPurchases(data || []);
    } catch (error) {
      console.error("Error fetching purchases:", error);
      toast.error("ບໍ່ສາມາດໂຫຼດຂໍ້ມູນການຮັບຊື້ໄດ້");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPurchase = async () => {
    try {
      const { error } = await supabase.from("vehicle_purchases").insert({
        seller_name: formData.seller_name,
        seller_phone: formData.seller_phone,
        seller_email: formData.seller_email || null,
        vehicle_name: formData.vehicle_name,
        vehicle_brand: formData.vehicle_brand,
        vehicle_year: parseInt(formData.vehicle_year),
        vehicle_mileage: formData.vehicle_mileage ? parseInt(formData.vehicle_mileage) : null,
        purchase_price: parseInt(formData.purchase_price),
        condition: formData.condition,
        notes: formData.notes || null,
      });

      if (error) throw error;

      toast.success("ເພີ່ມການຮັບຊື້ສຳເລັດ");
      setIsAddDialogOpen(false);
      setFormData({
        seller_name: "",
        seller_phone: "",
        seller_email: "",
        vehicle_name: "",
        vehicle_brand: "",
        vehicle_year: "",
        vehicle_mileage: "",
        purchase_price: "",
        condition: "good",
        notes: "",
      });
      fetchPurchases();
    } catch (error) {
      console.error("Error adding purchase:", error);
      toast.error("ບໍ່ສາມາດເພີ່ມການຮັບຊື້ໄດ້");
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("vehicle_purchases")
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      toast.success("ອັບເດດສະຖານະສຳເລັດ");
      fetchPurchases();
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("ບໍ່ສາມາດອັບເດດສະຖານະໄດ້");
    }
  };

  const deletePurchase = async (id: string) => {
    try {
      const { error } = await supabase.from("vehicle_purchases").delete().eq("id", id);
      if (error) throw error;
      toast.success("ລຶບການຮັບຊື້ສຳເລັດ");
      fetchPurchases();
    } catch (error) {
      console.error("Error deleting purchase:", error);
      toast.error("ບໍ່ສາມາດລຶບການຮັບຊື້ໄດ້");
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

  const filteredPurchases = purchases.filter(
    (p) =>
      p.seller_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.vehicle_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPurchaseValue = purchases
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + p.purchase_price, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">ຮັບຊື້ລົດເຂົ້າ</h1>
          <p className="text-muted-foreground">ຈັດການການຮັບຊື້ລົດເຂົ້າມາ</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> ເພີ່ມການຮັບຊື້ໃໝ່
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>ເພີ່ມການຮັບຊື້ລົດໃໝ່</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ຊື່ຜູ້ຂາຍ *</Label>
                  <Input
                    value={formData.seller_name}
                    onChange={(e) => setFormData({ ...formData, seller_name: e.target.value })}
                    placeholder="ຊື່ຜູ້ຂາຍ"
                  />
                </div>
                <div className="space-y-2">
                  <Label>ເບີໂທ *</Label>
                  <Input
                    value={formData.seller_phone}
                    onChange={(e) => setFormData({ ...formData, seller_phone: e.target.value })}
                    placeholder="020 XXXX XXXX"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>ອີເມວ</Label>
                <Input
                  type="email"
                  value={formData.seller_email}
                  onChange={(e) => setFormData({ ...formData, seller_email: e.target.value })}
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
                  <Label>ປີຜະລິດ *</Label>
                  <Input
                    type="number"
                    value={formData.vehicle_year}
                    onChange={(e) => setFormData({ ...formData, vehicle_year: e.target.value })}
                    placeholder="2024"
                  />
                </div>
                <div className="space-y-2">
                  <Label>ໄລຍະທາງ (km)</Label>
                  <Input
                    type="number"
                    value={formData.vehicle_mileage}
                    onChange={(e) => setFormData({ ...formData, vehicle_mileage: e.target.value })}
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ລາຄາຮັບຊື້ (LAK) *</Label>
                  <Input
                    type="number"
                    value={formData.purchase_price}
                    onChange={(e) => setFormData({ ...formData, purchase_price: e.target.value })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>ສະພາບລົດ *</Label>
                  <Select value={formData.condition} onValueChange={(value) => setFormData({ ...formData, condition: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">ດີເລີດ</SelectItem>
                      <SelectItem value="good">ດີ</SelectItem>
                      <SelectItem value="fair">ພໍໃຊ້ໄດ້</SelectItem>
                      <SelectItem value="poor">ຕ້ອງສ້ອມແປງ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>ໝາຍເຫດ</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="ລາຍລະອຽດເພີ່ມເຕີມ..."
                />
              </div>
              <Button onClick={handleAddPurchase} className="w-full">
                ບັນທຶກການຮັບຊື້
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
            placeholder="ຄົ້ນຫາຜູ້ຂາຍ ຫຼື ລົດ..."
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
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{purchases.filter((p) => p.status === "pending").length}</p>
              <p className="text-xs text-muted-foreground">ລໍຖ້າ</p>
            </div>
          </div>
        </div>
        <div className="card-hover p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Eye className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{purchases.filter((p) => p.status === "inspecting").length}</p>
              <p className="text-xs text-muted-foreground">ກຳລັງກວດສອບ</p>
            </div>
          </div>
        </div>
        <div className="card-hover p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-success/20">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{purchases.filter((p) => p.status === "completed").length}</p>
              <p className="text-xs text-muted-foreground">ສຳເລັດ</p>
            </div>
          </div>
        </div>
        <div className="card-hover p-4 rounded-xl bg-card border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <ShoppingBag className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-lg font-bold">{formatPrice(totalPurchaseValue)}</p>
              <p className="text-xs text-muted-foreground">ມູນຄ່າທັງໝົດ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ຜູ້ຂາຍ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລົດ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລາຄາ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ສະພາບ</th>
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
            ) : filteredPurchases.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                  ບໍ່ມີຂໍ້ມູນການຮັບຊື້
                </td>
              </tr>
            ) : (
              filteredPurchases.map((purchase, index) => (
                <tr
                  key={purchase.id}
                  className="table-row-hover animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{purchase.seller_name}</p>
                      <p className="text-sm text-muted-foreground">{purchase.seller_phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{purchase.vehicle_name}</p>
                      <p className="text-sm text-muted-foreground">{purchase.vehicle_brand} • {purchase.vehicle_year}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-primary">{formatPrice(purchase.purchase_price)}</p>
                    {purchase.vehicle_mileage && (
                      <p className="text-xs text-muted-foreground">{purchase.vehicle_mileage.toLocaleString()} km</p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline">{conditionLabels[purchase.condition]}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={cn("border", statusStyles[purchase.status])}>
                      {statusLabels[purchase.status]}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className="p-2 hover:bg-accent rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => updateStatus(purchase.id, "inspecting")} className="gap-2">
                          <Eye className="w-4 h-4" /> ກວດສອບ
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateStatus(purchase.id, "approved")} className="gap-2">
                          <CheckCircle className="w-4 h-4" /> ອະນຸມັດ
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateStatus(purchase.id, "completed")} className="gap-2">
                          <CheckCircle className="w-4 h-4" /> ສຳເລັດ
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateStatus(purchase.id, "rejected")} className="gap-2 text-destructive">
                          <XCircle className="w-4 h-4" /> ປະຕິເສດ
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => deletePurchase(purchase.id)} className="gap-2 text-destructive">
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
