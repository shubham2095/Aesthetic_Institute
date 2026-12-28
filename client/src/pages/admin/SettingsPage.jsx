import { useState, useEffect } from "react";
import { useAuth } from '@/context/AuthContext';
import { User, Shield } from "lucide-react";
import { Input } from "@/components/admin/ui/input";
import { Card, CardContent } from "@/components/admin/ui/card";

export function SettingsPage() {
  const { user, isLoaded } = useAuth();
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    if (isLoaded && user) {
      setProfileData({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [isLoaded, user]);

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-primary animate-spin mb-4"></div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
          Authenticating Session...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20 text-primary">
              <Shield className="w-3 h-3 inline-block mr-2" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                Administrative Controls
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            System <span className="text-primary">Configuration</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Orchestrating institutional preferences and security protocols.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Identity & Access Card */}
        <Card className="border-none bg-white p-0 overflow-hidden shadow-2xl shadow-slate-100">
          <div className="p-8 border-b border-slate-50 bg-slate-50/30">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/10">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-800">
                  Admin Profile
                </h3>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mt-0.5">
                  Verified Administrative Identity
                </p>
              </div>
            </div>
          </div>
          <CardContent className="p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Authorized Signature Name"
                  value={profileData.name}
                  readOnly
                  className="bg-slate-50/50"
                />
                <Input
                  label="Verified Institutional Email"
                  type="email"
                  value={profileData.email}
                  readOnly
                  className="bg-slate-50/50"
                />
              </div>

              <div className="mt-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-4 text-slate-500">
                  <Shield className="w-5 h-5" />
                  <p className="text-xs font-semibold leading-relaxed">
                    Your account is stored in this website's own database. To change the password, run{' '}
                    <span className="text-primary font-bold">npm run admin:create</span> on the server with the same email.
                  </p>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
