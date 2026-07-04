import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Trash2, Plus, LogOut, Save, ArrowUp, ArrowDown, Star, Search } from "lucide-react";
import { lovable } from "@/integrations/lovable";
import GradientPicker from "@/components/GradientPicker";
import { GradientKey } from "@/lib/gradients";

type Row = Record<string, any>;

const ADMIN_PASSWORD = "team rs trusted by thousands";
const AUTH_KEY = "adminconsole_auth";

const fetchAllowedEmails = async (): Promise<string[]> => {
  const { data } = await supabase.from("admin_emails" as any).select("email");
  return ((data as any[]) ?? []).map((r) => String(r.email).toLowerCase());
};

const PasswordGate = ({ onSuccess }: { onSuccess: () => void }) => {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, "1");
      toast.success("Access granted.");
      onSuccess();
    } else {
      toast.error("Incorrect password.");
    }
    setBusy(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-dark p-4">
      <Card className="w-full max-w-md p-8 glass-card border-glow space-y-5">
        <h1 className="font-display text-2xl text-glow text-foreground text-center">
          Admin Console
        </h1>
        <p className="text-sm text-muted-foreground text-center">
          Enter the admin password to continue
        </p>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "..." : "Unlock"}
          </Button>
        </form>
      </Card>
    </div>
  );
};

// ------------- Generic single-row editor -------------
const SingleRowEditor = ({
  table,
  fields,
  label,
}: {
  table: string;
  fields: { key: string; label: string; type?: "text" | "textarea" | "url" }[];
  label: string;
}) => {
  const [row, setRow] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.from(table as any).select("*").limit(1).maybeSingle().then(({ data }) => setRow(data));
  }, [table]);

  if (!row) return <p className="text-muted-foreground">Loading…</p>;

  const save = async () => {
    setBusy(true);
    const { error } = await supabase.from(table as any).update(row).eq("id", row.id);
    setBusy(false);
    if (error) toast.error(error.message);
    else toast.success(`${label} saved`);
  };

  return (
    <Card className="p-6 space-y-4 glass-card">
      {fields.map((f) => (
        <div key={f.key} className="space-y-2">
          <Label>{f.label}</Label>
          {f.type === "textarea" ? (
            <Textarea
              rows={5}
              value={row[f.key] ?? ""}
              onChange={(e) => setRow({ ...row, [f.key]: e.target.value })}
            />
          ) : (
            <Input
              value={row[f.key] ?? ""}
              onChange={(e) => setRow({ ...row, [f.key]: e.target.value })}
            />
          )}
        </div>
      ))}
      <Button onClick={save} disabled={busy}>
        <Save className="w-4 h-4 mr-2" /> Save
      </Button>
    </Card>
  );
};

// ------------- Generic list editor -------------
const ListEditor = ({
  table,
  label,
  fields,
  defaults,
  hasVisibility = true,
}: {
  table: string;
  label: string;
  fields: { key: string; label: string; type?: "text" | "textarea" | "url" }[];
  defaults: Row;
  hasVisibility?: boolean;
}) => {
  const [rows, setRows] = useState<Row[]>([]);

  const load = async () => {
    const { data } = await supabase.from(table as any).select("*").order("sort_order");
    setRows((data as Row[]) ?? []);
  };
  useEffect(() => {
    load();
  }, [table]);

  const update = (id: string, patch: Row) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const saveRow = async (r: Row) => {
    const { id, created_at, updated_at, ...rest } = r;
    const { error } = await supabase.from(table as any).update(rest).eq("id", id);
    if (error) toast.error(error.message);
    else toast.success("Saved");
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    const { error } = await supabase.from(table as any).delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Deleted");
      load();
    }
  };

  const add = async () => {
    const { error } = await supabase
      .from(table as any)
      .insert({ ...defaults, sort_order: rows.length });
    if (error) toast.error(error.message);
    else load();
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const next = idx + dir;
    if (next < 0 || next >= rows.length) return;
    const a = rows[idx];
    const b = rows[next];
    await supabase.from(table as any).update({ sort_order: b.sort_order }).eq("id", a.id);
    await supabase.from(table as any).update({ sort_order: a.sort_order }).eq("id", b.id);
    load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-foreground">{label}</h3>
        <Button onClick={add} size="sm">
          <Plus className="w-4 h-4 mr-1" /> Add
        </Button>
      </div>
      {rows.map((r, i) => (
        <Card key={r.id} className="p-4 space-y-3 glass-card">
          <div className="flex gap-2 items-center">
            <Button size="icon" variant="ghost" onClick={() => move(i, -1)}>
              <ArrowUp className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="ghost" onClick={() => move(i, 1)}>
              <ArrowDown className="w-4 h-4" />
            </Button>
            {hasVisibility && (
              <div className="flex items-center gap-2 ml-2">
                <Switch
                  checked={r.visible}
                  onCheckedChange={(v) => {
                    update(r.id, { visible: v });
                    supabase.from(table as any).update({ visible: v }).eq("id", r.id);
                  }}
                />
                <span className="text-xs text-muted-foreground">Visible</span>
              </div>
            )}
            <div className="flex-1" />
            <Button size="sm" onClick={() => saveRow(r)}>
              <Save className="w-4 h-4 mr-1" /> Save
            </Button>
            <Button size="icon" variant="destructive" onClick={() => remove(r.id)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fields.map((f) => (
              <div key={f.key} className="space-y-1">
                <Label className="text-xs">{f.label}</Label>
                {f.type === "textarea" ? (
                  <Textarea
                    rows={3}
                    value={r[f.key] ?? ""}
                    onChange={(e) => update(r.id, { [f.key]: e.target.value })}
                  />
                ) : (
                  <Input
                    value={r[f.key] ?? ""}
                    onChange={(e) => update(r.id, { [f.key]: e.target.value })}
                  />
                )}
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
};

// ------------- Section visibility -------------
const SectionsEditor = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const load = async () => {
    const { data } = await supabase.from("section_visibility").select("*").order("sort_order");
    setRows((data as Row[]) ?? []);
  };
  useEffect(() => {
    load();
  }, []);

  const move = async (idx: number, dir: -1 | 1) => {
    const next = idx + dir;
    if (next < 0 || next >= rows.length) return;
    const a = rows[idx];
    const b = rows[next];
    await supabase.from("section_visibility").update({ sort_order: b.sort_order }).eq("id", a.id);
    await supabase.from("section_visibility").update({ sort_order: a.sort_order }).eq("id", b.id);
    load();
  };

  return (
    <div className="space-y-3">
      <h3 className="font-display text-lg text-foreground">Section Order & Visibility</h3>
      {rows.map((r, i) => (
        <Card key={r.id} className="p-4 flex items-center gap-3 glass-card">
          <Button size="icon" variant="ghost" onClick={() => move(i, -1)}>
            <ArrowUp className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => move(i, 1)}>
            <ArrowDown className="w-4 h-4" />
          </Button>
          <span className="flex-1 text-foreground font-medium">{r.label}</span>
          <Switch
            checked={r.visible}
            onCheckedChange={async (v) => {
              await supabase.from("section_visibility").update({ visible: v }).eq("id", r.id);
              load();
            }}
          />
        </Card>
      ))}
    </div>
  );
};

// ------------- Reviews editor (with channel logo auto-detect) -------------
const ReviewsEditor = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<{ creator_name: string; rating: number; review: string; channel_url: string; gradient: GradientKey }>({ creator_name: "", rating: 5, review: "", channel_url: "", gradient: "blue" });
  const [busy, setBusy] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const load = async () => {
    const { data } = await supabase.from("reviews").select("*").order("sort_order");
    setRows((data as Row[]) ?? []);
  };
  useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!form.creator_name || !form.review) return toast.error("Name and review required");
    setBusy(true);
    let logo = "", name = form.creator_name, url = form.channel_url;
    if (logoFile) {
      const ext = logoFile.name.split(".").pop() || "png";
      const path = `reviews/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: upErr } = await supabase.storage.from("portfolio").upload(path, logoFile, { contentType: logoFile.type, upsert: false });
      if (upErr) { setBusy(false); return toast.error(upErr.message); }
      logo = supabase.storage.from("portfolio").getPublicUrl(path).data.publicUrl;
    } else if (form.channel_url) {
      const { data, error } = await supabase.functions.invoke("fetch-channel-logo", {
        body: { url: form.channel_url, password: ADMIN_PASSWORD },
      });
      if (error || !data?.success) {
        toast.error(data?.error || error?.message || "Could not fetch channel logo");
        setBusy(false);
        return;
      }
      logo = data.channel_logo_url;
      name = data.channel_name || form.creator_name;
      url = data.channel_url;
    }
    const { error: insErr } = await supabase.from("reviews").insert({
      creator_name: form.creator_name,
      rating: form.rating,
      review: form.review,
      channel_url: url || null,
      channel_logo_url: logo || null,
      channel_name: name || null,
      gradient: form.gradient,
      sort_order: rows.length,
      visible: true,
    });
    setBusy(false);
    if (insErr) return toast.error(insErr.message);
    toast.success("Review added");
    setForm({ creator_name: "", rating: 5, review: "", channel_url: "", gradient: "blue" });
    setLogoFile(null);
    setAdding(false);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete review?")) return;
    await supabase.from("reviews").delete().eq("id", id);
    load();
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const next = idx + dir;
    if (next < 0 || next >= rows.length) return;
    const a = rows[idx], b = rows[next];
    await supabase.from("reviews").update({ sort_order: b.sort_order }).eq("id", a.id);
    await supabase.from("reviews").update({ sort_order: a.sort_order }).eq("id", b.id);
    load();
  };

  const toggleVisible = async (r: Row) => {
    await supabase.from("reviews").update({ visible: !r.visible }).eq("id", r.id);
    load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-foreground">Reviews</h3>
        <Button size="sm" onClick={() => setAdding((v) => !v)}>
          <Plus className="w-4 h-4 mr-1" /> Add Review
        </Button>
      </div>

      {adding && (
        <Card className="p-5 space-y-4 glass-card border-glow">
          <div className="space-y-2">
            <Label>Creator Name</Label>
            <Input
              value={form.creator_name}
              onChange={(e) => setForm({ ...form, creator_name: e.target.value })}
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <Label>Rating</Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm({ ...form, rating: n })}
                  className="p-1"
                >
                  <Star
                    className={`w-7 h-7 transition ${
                      n <= form.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Review</Label>
            <Textarea
              rows={4}
              value={form.review}
              onChange={(e) => setForm({ ...form, review: e.target.value })}
              placeholder="Working with Frame Zero was amazing..."
            />
          </div>
          <div className="space-y-2">
            <Label>YouTube Channel Link (logo auto-detected)</Label>
            <Input
              value={form.channel_url}
              onChange={(e) => setForm({ ...form, channel_url: e.target.value })}
              placeholder="https://youtube.com/@channelname"
              disabled={!!logoFile}
            />
          </div>
          <div className="space-y-2">
            <Label>Or upload logo image (.png / .jpg)</Label>
            <Input
              type="file"
              accept="image/png,image/jpeg"
              onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)}
            />
            {logoFile && <p className="text-xs text-muted-foreground">Selected: {logoFile.name} — channel link will be ignored.</p>}
          </div>
          <GradientPicker value={form.gradient} onChange={(g) => setForm({ ...form, gradient: g })} />
          <div className="flex gap-2">
            <Button onClick={submit} disabled={busy}>
              <Search className="w-4 h-4 mr-2" /> {busy ? "Fetching..." : "Add"}
            </Button>
            <Button variant="outline" onClick={() => setAdding(false)} disabled={busy}>
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {rows.map((r, i) => (
        <Card key={r.id} className="p-4 flex items-center gap-3 glass-card">
          <Button size="icon" variant="ghost" onClick={() => move(i, -1)}>
            <ArrowUp className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => move(i, 1)}>
            <ArrowDown className="w-4 h-4" />
          </Button>
          {r.channel_logo_url && (
            <img src={r.channel_logo_url} alt="" className="w-10 h-10 rounded-full" />
          )}
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-foreground">{r.creator_name}</div>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-3 h-3 ${idx < r.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/40"}`}
                />
              ))}
            </div>
            <div className="text-xs text-muted-foreground truncate">{r.review}</div>
          </div>
          <Switch checked={r.visible} onCheckedChange={() => toggleVisible(r)} />
          <Button size="icon" variant="destructive" onClick={() => remove(r.id)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </Card>
      ))}
    </div>
  );
};

// ------------- Clients (Channels) editor -------------
const ChannelsEditor = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const load = async () => {
    const { data } = await supabase
      .from("channels")
      .select("*")
      .order("created_at", { ascending: false });
    setRows((data as Row[]) ?? []);
  };
  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Remove this client?")) return;
    const { error } = await supabase.from("channels").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Client removed");
    load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-foreground">Our Clients</h3>
        <p className="text-xs text-muted-foreground">
          Add new clients from the "Our Clients" section on the home page.
        </p>
      </div>
      {rows.length === 0 && (
        <p className="text-muted-foreground text-sm">No clients yet.</p>
      )}
      {rows.map((r) => (
        <Card key={r.id} className="p-4 flex items-center gap-3 glass-card">
          {r.thumbnail_url && (
            <img src={r.thumbnail_url} alt="" className="w-10 h-10 rounded-full object-cover" />
          )}
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-foreground truncate">{r.channel_name}</div>
            <div className="text-xs text-muted-foreground truncate">
              {Number(r.subscriber_count).toLocaleString()} subs · {r.channel_url}
            </div>
          </div>
          <Button size="icon" variant="destructive" onClick={() => remove(r.id)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </Card>
      ))}
    </div>
  );
};




const ThemeEditor = () => {
  const [t, setT] = useState<Row | null>(null);
  useEffect(() => {
    supabase.from("theme_settings").select("*").limit(1).maybeSingle().then(({ data }) => setT(data));
  }, []);
  if (!t) return <p>Loading…</p>;

  const save = async () => {
    const { error } = await supabase.from("theme_settings").update(t as any).eq("id", t.id);
    if (error) toast.error(error.message);
    else toast.success("Theme saved — refresh to see full effect");
  };

  const colorFields: [string, string][] = [
    ["primary_color", "Primary (HSL: e.g. 220 60% 50%)"],
    ["secondary_color", "Secondary"],
    ["accent_color", "Accent"],
    ["background_color", "Background"],
    ["foreground_color", "Foreground (text)"],
  ];

  return (
    <Card className="p-6 space-y-4 glass-card">
      {colorFields.map(([k, lbl]) => (
        <div key={k} className="space-y-2">
          <Label>{lbl}</Label>
          <div className="flex gap-3 items-center">
            <Input value={t[k]} onChange={(e) => setT({ ...t, [k]: e.target.value })} />
            <div
              className="w-10 h-10 rounded border border-border"
              style={{ background: `hsl(${t[k]})` }}
            />
          </div>
        </div>
      ))}
      <div className="space-y-2">
        <Label>Heading Font</Label>
        <Input value={t.heading_font} onChange={(e) => setT({ ...t, heading_font: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label>Body Font</Label>
        <Input value={t.body_font} onChange={(e) => setT({ ...t, body_font: e.target.value })} />
      </div>
      <Button onClick={save}>
        <Save className="w-4 h-4 mr-2" /> Save Theme
      </Button>
    </Card>
  );
};

// ------------- Google Gate -------------
const GoogleGate = ({ onSuccess, onLock }: { onSuccess: () => void; onLock: () => void }) => {
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);
  const [deniedEmail, setDeniedEmail] = useState<string | null>(null);

  const evaluateSession = async () => {
    const { data } = await supabase.auth.getSession();
    const email = data.session?.user?.email?.toLowerCase();
    const allowed = await fetchAllowedEmails();
    if (email && allowed.includes(email)) {
      onSuccess();
      return true;
    }
    if (email) {
      setDeniedEmail(email);
      await supabase.auth.signOut();
    }
    return false;
  };

  useEffect(() => {
    evaluateSession().finally(() => setChecking(false));
    const { data: sub } = supabase.auth.onAuthStateChange(() => {
      evaluateSession();
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signIn = async () => {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin + "/adminconsole",
      extraParams: { prompt: "select_account" },
    });
    if (result.error) {
      toast.error(result.error.message || "Sign-in failed");
      setBusy(false);
      return;
    }
    if (result.redirected) return;
    setBusy(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-dark p-4">
      <Card className="w-full max-w-md p-8 glass-card border-glow space-y-5 text-center">
        <h1 className="font-display text-2xl text-glow text-foreground">Admin Sign-In</h1>
        <p className="text-sm text-muted-foreground">
          Continue with your authorized Google account.
        </p>
        {deniedEmail && (
          <p className="text-sm text-destructive">
            <strong>{deniedEmail}</strong> is not authorized.
          </p>
        )}
        <Button onClick={signIn} disabled={busy || checking} className="w-full" size="lg">
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          {busy ? "Redirecting..." : "Continue with Google"}
        </Button>
        <Button variant="ghost" onClick={onLock} className="w-full">
          Back
        </Button>
      </Card>
    </div>
  );
};

// ------------- Access (admin emails) -------------
const AccessEditor = ({ currentEmail }: { currentEmail: string | null }) => {
  const [rows, setRows] = useState<Row[]>([]);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await supabase
      .from("admin_emails" as any)
      .select("*")
      .order("created_at", { ascending: true });
    setRows((data as Row[]) ?? []);
  };
  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      toast.error("Enter a valid email");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("admin_emails" as any).insert({ email: clean });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Access granted");
    setEmail("");
    load();
  };

  const remove = async (r: Row) => {
    if (currentEmail && r.email.toLowerCase() === currentEmail.toLowerCase()) {
      return toast.error("You can't remove your own access while signed in.");
    }
    if (rows.length <= 1) {
      return toast.error("At least one admin email is required.");
    }
    if (!confirm(`Revoke access for ${r.email}?`)) return;
    const { error } = await supabase.from("admin_emails" as any).delete().eq("id", r.id);
    if (error) return toast.error(error.message);
    toast.success("Access revoked");
    load();
  };

  return (
    <div className="space-y-4">
      <Card className="p-5 space-y-3 glass-card">
        <h3 className="font-display text-lg text-foreground">Grant Access</h3>
        <p className="text-sm text-muted-foreground">
          Add a Gmail address. That account will be able to sign in to this admin console.
        </p>
        <div className="flex gap-2">
          <Input
            type="email"
            placeholder="someone@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button onClick={add} disabled={busy}>
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
        </div>
      </Card>

      <Card className="p-5 space-y-3 glass-card">
        <h3 className="font-display text-lg text-foreground">Authorized Emails</h3>
        {rows.length === 0 && (
          <p className="text-sm text-muted-foreground">No admins yet.</p>
        )}
        {rows.map((r) => {
          const isMe = currentEmail && r.email.toLowerCase() === currentEmail.toLowerCase();
          return (
            <div key={r.id} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-background/40">
              <div className="flex-1 min-w-0">
                <div className="font-medium text-foreground truncate">{r.email}</div>
                {isMe && <div className="text-xs text-accent">You</div>}
              </div>
              <Button
                size="icon"
                variant="destructive"
                onClick={() => remove(r)}
                disabled={!!isMe || rows.length <= 1}
                title={isMe ? "Can't remove yourself" : "Revoke access"}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

// ------------- Portfolio Editor -------------
const PortfolioEditor = ({
  slug,
  label,
  defaultKind = "video",
}: {
  slug: string;
  label: string;
  defaultKind?: "video" | "thumbnail";
}) => {
  const [rows, setRows] = useState<Row[]>([]);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [madeBy, setMadeBy] = useState("");
  const [kind, setKind] = useState(defaultKind);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    const { data } = await supabase
      .from("portfolio_items" as any)
      .select("*")
      .eq("slug", slug)
      .order("sort_order");
    setRows((data as any[]) ?? []);
  };
  useEffect(() => { load(); }, [slug]);

  const handleFile = async (file: File) => {
    if (!file) return;
    setUploading(true);
    const ext = (file.name.split(".").pop() || "png").toLowerCase();
    const isVideo = file.type.startsWith("video/") || ext === "mp4" || ext === "webm" || ext === "mov";
    const path = `${slug}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("portfolio")
      .upload(path, file, { contentType: file.type || (isVideo ? "video/mp4" : "image/png"), upsert: false });
    if (upErr) {
      setUploading(false);
      return toast.error(upErr.message);
    }
    const { data: signed, error: sErr } = await supabase.storage
      .from("portfolio")
      .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    setUploading(false);
    if (sErr || !signed) return toast.error(sErr?.message || "Could not get URL");
    setUrl(signed.signedUrl);
    if (isVideo) setKind("video");
    toast.success(`${isVideo ? "Video" : "Image"} uploaded — click Add to save`);
  };

  const add = async () => {
    if (!url.trim()) return toast.error("URL or uploaded image is required");
    setBusy(true);
    const { error } = await supabase.from("portfolio_items" as any).insert({
      slug, kind, url: url.trim(), title: title.trim(), made_by: madeBy.trim(),
      sort_order: rows.length,
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Added");
    setUrl(""); setTitle(""); setMadeBy("");
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Remove this item?")) return;
    const { error } = await supabase.from("portfolio_items" as any).delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removed");
    load();
  };

  return (
    <div className="space-y-4">
      <Card className="p-5 space-y-3 glass-card">
        <h3 className="font-display text-lg text-foreground">Add to {label}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label>Type</Label>
            <select
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={kind}
              onChange={(e) => setKind(e.target.value as "video" | "thumbnail")}
            >
              <option value="video">Video</option>
              <option value="thumbnail">Thumbnail</option>
            </select>
          </div>
          <div className="space-y-1">
            <Label>Upload file (PNG / JPG / MP4)</Label>
            <Input
              type="file"
              accept="image/png,image/jpeg,image/webp,video/mp4,video/webm,video/quicktime"
              disabled={uploading}
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
            {uploading && <p className="text-xs text-muted-foreground">Uploading…</p>}
          </div>
          <div className="space-y-1 md:col-span-2">
            <Label>URL (auto-filled after upload, or paste a YouTube/image link)</Label>
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
          </div>
          <div className="space-y-1">
            <Label>Title (optional)</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label>Created by</Label>
            <Input value={madeBy} onChange={(e) => setMadeBy(e.target.value)} placeholder="Creator name" />
          </div>
        </div>
        <Button onClick={add} disabled={busy || uploading}>
          <Plus className="w-4 h-4 mr-1" /> Add
        </Button>
      </Card>

      <Card className="p-5 space-y-3 glass-card">
        <h3 className="font-display text-lg text-foreground">{label} Items ({rows.length})</h3>
        {rows.length === 0 && <p className="text-sm text-muted-foreground">No items yet.</p>}
        {rows.map((r) => (
          <div key={r.id} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-background/40">
            {r.kind === "thumbnail" && (
              <img src={r.url} alt="" className="w-16 h-10 rounded object-cover border border-border" />
            )}
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground truncate">{r.title || r.url}</div>
              <div className="text-xs text-muted-foreground truncate">{r.kind} · {r.made_by || "—"}</div>
            </div>
            <Button size="icon" variant="destructive" onClick={() => remove(r.id)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </Card>
    </div>
  );
};

// ------------- Main -------------
const AdminConsole = () => {
  const [passOk, setPassOk] = useState(() => sessionStorage.getItem(AUTH_KEY) === "1");
  const [googleOk, setGoogleOk] = useState(false);
  const [currentEmail, setCurrentEmail] = useState<string | null>(null);

  useEffect(() => {
    if (googleOk) {
      supabase.auth.getSession().then(({ data }) => {
        setCurrentEmail(data.session?.user?.email ?? null);
      });
    }
  }, [googleOk]);

  if (!passOk) return <PasswordGate onSuccess={() => setPassOk(true)} />;
  if (!googleOk)
    return (
      <GoogleGate
        onSuccess={() => setGoogleOk(true)}
        onLock={() => {
          sessionStorage.removeItem(AUTH_KEY);
          setPassOk(false);
        }}
      />
    );

  const lock = async () => {
    await supabase.auth.signOut();
    sessionStorage.removeItem(AUTH_KEY);
    setPassOk(false);
    setGoogleOk(false);
  };

  return (
    <div className="min-h-screen bg-gradient-dark p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl text-glow text-foreground">Admin Console</h1>
          <Button variant="outline" onClick={lock}>
            <LogOut className="w-4 h-4 mr-2" /> Lock
          </Button>
        </div>

        <Tabs defaultValue="sections" className="w-full">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="sections">Sections</TabsTrigger>
            <TabsTrigger value="hero">Hero</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="theme">Theme</TabsTrigger>
            <TabsTrigger value="access">Access</TabsTrigger>
            <TabsTrigger value="pf-thumbnails">PF: Thumbnails</TabsTrigger>
            <TabsTrigger value="pf-editing">PF: Editing</TabsTrigger>
            <TabsTrigger value="pf-animations">PF: Animations</TabsTrigger>
          </TabsList>

          <TabsContent value="sections" className="mt-6">
            <SectionsEditor />
          </TabsContent>
          <TabsContent value="hero" className="mt-6">
            <SingleRowEditor
              table="hero_content"
              label="Hero"
              fields={[
                { key: "title", label: "Title" },
                { key: "subtitle", label: "Subtitle" },
                { key: "cta_text", label: "Call-to-Action Text" },
                { key: "cta_link", label: "Call-to-Action Link" },
              ]}
            />
          </TabsContent>
          <TabsContent value="about" className="mt-6">
            <SingleRowEditor
              table="about_content"
              label="About"
              fields={[
                { key: "title", label: "Title" },
                { key: "body", label: "Body", type: "textarea" },
                { key: "image_url", label: "Image URL" },
              ]}
            />
          </TabsContent>
          <TabsContent value="services" className="mt-6">
            <ListEditor
              table="services"
              label="Services"
              defaults={{ name: "New Service", icon: "Sparkles", portfolio_link: null, visible: true }}
              fields={[
                { key: "name", label: "Name" },
                { key: "icon", label: "Lucide Icon (e.g. Palette)" },
                { key: "portfolio_link", label: "Portfolio Link (optional)" },
              ]}
            />
          </TabsContent>
          <TabsContent value="tools" className="mt-6">
            <ListEditor
              table="tools"
              label="Tools"
              defaults={{ name: "New Tool", logo_url: "", visible: true }}
              fields={[
                { key: "name", label: "Name" },
                { key: "logo_url", label: "Logo URL" },
              ]}
            />
          </TabsContent>
          <TabsContent value="features" className="mt-6">
            <ListEditor
              table="features"
              label="Features"
              defaults={{ icon: "Sparkles", title: "New Feature", description: "Short", detail: "Long", visible: true }}
              fields={[
                { key: "icon", label: "Lucide Icon" },
                { key: "title", label: "Title" },
                { key: "description", label: "Short description" },
                { key: "detail", label: "Detail (modal)", type: "textarea" },
              ]}
            />
          </TabsContent>
          <TabsContent value="payment" className="mt-6">
            <ListEditor
              table="payment_policies"
              label="Payment Policies"
              hasVisibility={false}
              defaults={{ icon: "Shield", text: "New policy" }}
              fields={[
                { key: "icon", label: "Lucide Icon" },
                { key: "text", label: "Text", type: "textarea" },
              ]}
            />
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <ReviewsEditor />
          </TabsContent>
          <TabsContent value="clients" className="mt-6">
            <ChannelsEditor />
          </TabsContent>
          <TabsContent value="theme" className="mt-6">
            <ThemeEditor />
          </TabsContent>
          <TabsContent value="access" className="mt-6">
            <AccessEditor currentEmail={currentEmail} />
          </TabsContent>
          <TabsContent value="pf-thumbnails" className="mt-6">
            <PortfolioEditor slug="thumbnails" label="Thumbnail Portfolio" defaultKind="thumbnail" />
          </TabsContent>
          <TabsContent value="pf-editing" className="mt-6">
            <PortfolioEditor slug="editing" label="Video Editing Portfolio" />
          </TabsContent>
          <TabsContent value="pf-animations" className="mt-6">
            <PortfolioEditor slug="animations" label="Animations Portfolio" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminConsole;
