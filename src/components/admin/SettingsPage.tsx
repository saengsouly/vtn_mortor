import { useState } from "react";
import { User, Store, Bell, Shield, Palette, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", label: "ໂປຣໄຟລ໌", icon: User },
  { id: "store", label: "ຂໍ້ມູນຮ້ານ", icon: Store },
  { id: "notifications", label: "ການແຈ້ງເຕືອນ", icon: Bell },
  { id: "security", label: "ຄວາມປອດໄພ", icon: Shield },
];

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">ຕັ້ງຄ່າ</h1>
        <p className="text-muted-foreground">ຈັດການບັນຊີ ແລະ ຕັ້ງຄ່າລະບົບ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                activeTab === tab.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 bg-card rounded-xl border border-border p-6">
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4">ຂໍ້ມູນໂປຣໄຟລ໌</h2>
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">AD</span>
                </div>
                <div>
                  <Button variant="outline" size="sm">ປ່ຽນຮູບ</Button>
                  <p className="text-xs text-muted-foreground mt-2">JPG, PNG ຂະໜາດບໍ່ເກີນ 2MB</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">ຊື່</label>
                  <Input defaultValue="Admin" className="bg-muted/50 border-border" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">ນາມສະກຸນ</label>
                  <Input defaultValue="VTN Motor2" className="bg-muted/50 border-border" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">ອີເມລ</label>
                  <Input defaultValue="admin@vtnmotor2.la" className="bg-muted/50 border-border" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">ເບີໂທ</label>
                  <Input defaultValue="020 5555 0000" className="bg-muted/50 border-border" />
                </div>
              </div>
              <Button className="gradient-primary text-primary-foreground gap-2">
                <Save className="w-4 h-4" /> ບັນທຶກການປ່ຽນແປງ
              </Button>
            </div>
          )}

          {activeTab === "store" && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4">ຂໍ້ມູນຮ້ານ</h2>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">ຊື່ຮ້ານ</label>
                  <Input defaultValue="VTN Motor2" className="bg-muted/50 border-border" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">ທີ່ຢູ່</label>
                  <Input defaultValue="ຖະໜົນ 13 ເໜືອ, ບ້ານ ໜອງບອນ, ເມືອງ ໄຊເສດຖາ, ນະຄອນຫຼວງວຽງຈັນ" className="bg-muted/50 border-border" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">ເບີໂທຮ້ານ</label>
                    <Input defaultValue="021 555 000" className="bg-muted/50 border-border" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">ເວລາເປີດ-ປິດ</label>
                    <Input defaultValue="08:00 - 18:00" className="bg-muted/50 border-border" />
                  </div>
                </div>
              </div>
              <Button className="gradient-primary text-primary-foreground gap-2">
                <Save className="w-4 h-4" /> ບັນທຶກການປ່ຽນແປງ
              </Button>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4">ການຕັ້ງຄ່າການແຈ້ງເຕືອນ</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <p className="font-medium">ການແຈ້ງເຕືອນການຂາຍ</p>
                    <p className="text-sm text-muted-foreground">ຮັບການແຈ້ງເຕືອນເມື່ອມີການຂາຍໃໝ່</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <p className="font-medium">ການແຈ້ງເຕືອນລູກຄ້າໃໝ່</p>
                    <p className="text-sm text-muted-foreground">ຮັບການແຈ້ງເຕືອນເມື່ອມີລູກຄ້າລົງທະບຽນໃໝ່</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <p className="font-medium">ການແຈ້ງເຕືອນສາງຕ່ຳ</p>
                    <p className="text-sm text-muted-foreground">ຮັບການແຈ້ງເຕືອນເມື່ອລົດໃນສາງຕ່ຳ</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <p className="font-medium">ສະຫຼຸບປະຈຳອາທິດ</p>
                    <p className="text-sm text-muted-foreground">ຮັບສະຫຼຸບຜົນການດຳເນີນງານທຸກອາທິດ</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4">ຄວາມປອດໄພ</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">ລະຫັດຜ່ານປັດຈຸບັນ</label>
                  <Input type="password" placeholder="••••••••" className="bg-muted/50 border-border" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">ລະຫັດຜ່ານໃໝ່</label>
                  <Input type="password" placeholder="••••••••" className="bg-muted/50 border-border" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">ຢືນຢັນລະຫັດຜ່ານໃໝ່</label>
                  <Input type="password" placeholder="••••••••" className="bg-muted/50 border-border" />
                </div>
              </div>
              <Button className="gradient-primary text-primary-foreground gap-2">
                <Save className="w-4 h-4" /> ປ່ຽນລະຫັດຜ່ານ
              </Button>

              <div className="pt-6 border-t border-border">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <p className="font-medium">ການຢືນຢັນ 2 ຂັ້ນຕອນ</p>
                    <p className="text-sm text-muted-foreground">ເພີ່ມຄວາມປອດໄພໃຫ້ບັນຊີຂອງທ່ານ</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
