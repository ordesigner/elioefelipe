"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";

type ServiceType = {
  id: string;
  name: string;
  durationMin: number;
  priceCents: number;
  modality: "online" | "in_person";
};

export default function BookingPage() {
  const params = useParams<{ professionalId: string }>();
  const [services, setServices] = useState<ServiceType[]>([]);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedStart, setSelectedStart] = useState<string>("");
  const [patient, setPatient] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API_URL + "/service-types/" + params.professionalId)
      .then(r => r.json())
      .then(setServices)
      .catch(() => setServices([]));
  }, [params.professionalId]);

  const todaySlots = useMemo(() => {
    // naive example slots: next 5 hours every 30 minutes
    const now = new Date();
    now.setMinutes(0,0,0);
    const slots: string[] = [];
    for (let h = 0; h < 5; h++) {
      const base = new Date(now.getTime() + h * 60 * 60 * 1000);
      slots.push(base.toISOString());
      slots.push(new Date(base.getTime() + 30 * 60000).toISOString());
    }
    return slots;
  }, []);

  const createAppointment = async () => {
    if (!selectedService || !selectedStart) return;
    setLoading(true);
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          professionalId: params.professionalId,
          serviceId: selectedService,
          startDateTime: selectedStart,
          patient,
        })
      });
      const { appointment } = await res.json();
      const checkoutRes = await fetch(process.env.NEXT_PUBLIC_API_URL + "/payments/herospark/checkout/" + appointment.id, { method: "POST" });
      const { checkoutUrl } = await checkoutRes.json();
      window.location.href = checkoutUrl;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-semibold">Agendar sessão</h1>
      <div>
        <label className="block text-sm font-medium">Serviço</label>
        <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="border rounded p-2 w-full">
          <option value="">Selecione</option>
          {services.map(s => (
            <option key={s.id} value={s.id}>{s.name} — R$ {(s.priceCents/100).toFixed(2)}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Horário</label>
        <select value={selectedStart} onChange={(e) => setSelectedStart(e.target.value)} className="border rounded p-2 w-full">
          <option value="">Selecione</option>
          {todaySlots.map(ts => (
            <option key={ts} value={ts}>{new Date(ts).toLocaleString()}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input className="border rounded p-2" placeholder="Nome" value={patient.name} onChange={e=>setPatient(p=>({...p, name: e.target.value}))} />
        <input className="border rounded p-2" placeholder="Email" value={patient.email} onChange={e=>setPatient(p=>({...p, email: e.target.value}))} />
        <input className="border rounded p-2" placeholder="WhatsApp" value={patient.phone} onChange={e=>setPatient(p=>({...p, phone: e.target.value}))} />
      </div>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} />
        <span className="text-sm">Concordo com o tratamento de dados para agendamento.</span>
      </label>
      <button disabled={loading || !consent} onClick={createAppointment} className="bg-blue-600 text-white rounded px-4 py-2 disabled:opacity-50">
        {loading ? "Gerando checkout..." : "Continuar para pagamento"}
      </button>
    </div>
  );
}

