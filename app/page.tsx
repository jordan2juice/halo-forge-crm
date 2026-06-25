import { supabase } from "@/lib/supabase";

export const revalidate = 0; // Fetches fresh live data on every load

export default async function Dashboard() {
  // Pull live data straight from the cloud database
  const { data: clients, error } = await supabase
    .from("clients")
    .select("*")
    .order("business_name", { ascending: true });

  if (error) {
    console.error("Error fetching studio relationships:", error);
  }

  return (
    <div className="min-h-screen bg-altar-white text-slate-800 antialiased font-sans">
      {/* Premium Studio Top Navigation */}
      <nav className="bg-liturgical-blue border-b border-slate-800 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            {/* Minimalist Studio Emblem Cross / Icon */}
            <div className="h-9 w-9 bg-vatican-gold rounded-lg flex items-center justify-center font-bold text-liturgical-blue shadow-inner text-lg">
              Ω
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-100">
                Halo Forge Studio
              </h1>
              <p className="text-xs text-vatican-gold font-medium tracking-wide uppercase">
                Apostolic CRM & Pipeline
              </p>
            </div>
          </div>

          <button className="bg-vatican-gold hover:bg-yellow-600 text-liturgical-blue font-bold px-5 py-2 rounded-lg shadow transition-all transform active:scale-95 text-sm">
            + New Client Intake
          </button>
        </div>
      </nav>

      {/* Main Workspace Area */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Core Matrix Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Active Missions
            </h3>
            <p className="text-3xl font-extrabold text-liturgical-blue mt-2">
              {clients?.length || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Design Studio Phase
            </h3>
            <p className="text-3xl font-extrabold text-vatican-gold mt-2">
              St. Isidore QA
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Liturgical Calendar Focus
            </h3>
            <p className="text-3xl font-extrabold text-emerald-600 mt-2">
              Ordinary Time
            </p>
          </div>
        </section>

        {/* Central Workspace Ledger */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h2 className="text-lg font-bold text-liturgical-blue">
              Boutique Client Directory
            </h2>
            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-200/70 rounded text-slate-600">
              Database Sync: Live
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {clients && clients.length > 0 ? (
              clients.map((client) => (
                <div
                  key={client.id}
                  className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-50/40 transition-colors"
                >
                  <div className="space-y-1">
                    <h3 className="font-bold text-liturgical-blue text-lg tracking-tight">
                      {client.business_name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      <span className="font-medium text-slate-700">
                        {client.contact_name}
                      </span>{" "}
                      — {client.email}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md border border-slate-200">
                      📍 {client.diocese_location || "General Network"}
                    </span>
                    <span className="px-3 py-1 bg-yellow-50 text-yellow-800 text-xs font-medium rounded-md border border-yellow-200/60">
                      🛡️ Patron: {client.patron_saint || "None Assigned"}
                    </span>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-md border border-emerald-200/60">
                      {client.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-16 text-center text-slate-400 italic">
                No apostolates or businesses loaded into the workspace
                repository yet.
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
