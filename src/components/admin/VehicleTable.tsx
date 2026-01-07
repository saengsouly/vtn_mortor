import { Car, MoreVertical, Edit, Trash2, Eye } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Vehicle {
  id: string;
  name: string;
  brand: string;
  year: number;
  price: number;
  status: "available" | "sold" | "reserved";
  image?: string;
}

const statusStyles = {
  available: "bg-success/20 text-success border-success/30",
  sold: "bg-muted text-muted-foreground border-muted",
  reserved: "bg-warning/20 text-warning border-warning/30",
};

const statusLabels = {
  available: "ມີພ້ອມຂາຍ",
  sold: "ຂາຍແລ້ວ",
  reserved: "ຈອງແລ້ວ",
};

interface VehicleTableProps {
  vehicles: Vehicle[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onView?: (id: string) => void;
}

export const VehicleTable = ({ vehicles, onEdit, onDelete, onView }: VehicleTableProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('lo-LA', {
      style: 'currency',
      currency: 'LAK',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full">
        <thead className="bg-muted/50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລົດ</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ຍີ່ຫໍ້</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ປີ</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລາຄາ</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ສະຖານະ</th>
            <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">ການກະທຳ</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {vehicles.map((vehicle, index) => (
            <tr 
              key={vehicle.id} 
              className="table-row-hover animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                    <Car className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-medium">{vehicle.name}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-muted-foreground">{vehicle.brand}</td>
              <td className="px-6 py-4 text-muted-foreground">{vehicle.year}</td>
              <td className="px-6 py-4 font-semibold text-primary">{formatPrice(vehicle.price)}</td>
              <td className="px-6 py-4">
                <Badge variant="outline" className={cn("border", statusStyles[vehicle.status])}>
                  {statusLabels[vehicle.status]}
                </Badge>
              </td>
              <td className="px-6 py-4 text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger className="p-2 hover:bg-accent rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem onClick={() => onView?.(vehicle.id)} className="gap-2">
                      <Eye className="w-4 h-4" /> ເບິ່ງ
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit?.(vehicle.id)} className="gap-2">
                      <Edit className="w-4 h-4" /> ແກ້ໄຂ
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete?.(vehicle.id)} className="gap-2 text-destructive">
                      <Trash2 className="w-4 h-4" /> ລຶບ
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
