import { useEffect, useState } from "react";
import { Plus, Edit3, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { fetchBrands, createBrand, updateBrand, deleteBrand } from "@/lib/api";

export const BrandsPage = () => {
  const [brands, setBrands] = useState<Array<{ brand_no: number; brand_name: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchBrands();
      setBrands(res.brands ?? []);
    } catch (e: any) {
      setError(e?.message || JSON.stringify(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    try {
      const res = await createBrand({ brand_name: newName.trim() });
      setBrands((s) => [res.brand, ...s]);
      setNewName("");
    } catch (e: any) {
      setError(e?.error || e?.message || JSON.stringify(e));
    }
  };

  const startEdit = (b: { brand_no: number; brand_name: string }) => {
    setEditingId(b.brand_no);
    setEditingName(b.brand_name);
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    if (!editingName.trim()) return;
    try {
      const res = await updateBrand(editingId, { brand_name: editingName.trim() });
      setBrands((s) => s.map((b) => (b.brand_no === editingId ? res.brand : b)));
      setEditingId(null);
      setEditingName("");
    } catch (e: any) {
      setError(e?.error || e?.message || JSON.stringify(e));
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('ต้องการลบแบรนด์นี้หรือไม่?')) return;
    try {
      await deleteBrand(id);
      setBrands((s) => s.filter((b) => b.brand_no !== id));
    } catch (e: any) {
      setError(e?.error || e?.message || JSON.stringify(e));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">ແບຣນ</h1>
          <p className="text-muted-foreground">จัดการแบรนด์ของรถยนต์</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="ชื่อแบรนด์ใหม่" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <Button onClick={handleCreate} className="gap-2">
            <Plus className="w-4 h-4" /> ເພີ່ມ
          </Button>
        </div>
      </div>

      {error && <div className="text-destructive">{error}</div>}

      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <table className="w-full text-left">
          <thead className="text-sm text-muted-foreground">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">ຊື່แบรนด์</th>
              <th className="p-4">การกระทำ</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={3} className="p-4">กำลังโหลด...</td></tr>
            ) : brands.length === 0 ? (
              <tr><td colSpan={3} className="p-4">ไม่มีแบรนด์</td></tr>
            ) : (
              brands.map((b) => (
                <tr key={b.brand_no} className="border-t border-border">
                  <td className="p-4">{b.brand_no}</td>
                  <td className="p-4">
                    {editingId === b.brand_no ? (
                      <Input value={editingName} onChange={(e) => setEditingName(e.target.value)} />
                    ) : (
                      b.brand_name
                    )}
                  </td>
                  <td className="p-4 flex gap-2">
                    {editingId === b.brand_no ? (
                      <>
                        <Button onClick={handleUpdate}>บันทึก</Button>
                        <Button variant="ghost" onClick={() => setEditingId(null)}>ยกเลิก</Button>
                      </>
                    ) : (
                      <>
                        <Button variant="ghost" onClick={() => startEdit(b)} className="gap-2">
                          <Edit3 className="w-4 h-4" /> แก้ไข
                        </Button>
                        <Button variant="destructive" onClick={() => handleDelete(b.brand_no)} className="gap-2">
                          <Trash2 className="w-4 h-4" /> ลบ
                        </Button>
                      </>
                    )}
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
