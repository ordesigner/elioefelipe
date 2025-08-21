"use client";
import { useEffect, useState } from "react";

type Appointment = {
  id: string;
  startDateTime: string;
  endDateTime: string;
  status: string;
  statusPayment: string;
  patient: { name: string };
  service: { name: string };
};

export default function DashboardPage() {
  const [professionalId, setProfessionalId] = useState<string>("");
  const [token, setToken] = useState<string>("");
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const fetchAppointments = async () => {
    if (!professionalId) return;
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/appointments/professional/" + professionalId);
    const data = await res.json();
    setAppointments(data);
  };

  useEffect(() => {
    fetchAppointments();
  }, [professionalId]);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input className="border rounded p-2" placeholder="Professional ID" value={professionalId} onChange={e=>setProfessionalId(e.target.value)} />
        <input className="border rounded p-2" placeholder="JWT Token (for future protected ops)" value={token} onChange={e=>setToken(e.target.value)} />
        <a className="border rounded p-2 bg-gray-50 text-blue-700 flex items-center justify-center" href={`${process.env.NEXT_PUBLIC_API_URL}/export/appointments/${professionalId}.csv`}>
          Exportar CSV
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">Início</th>
              <th className="p-2">Fim</th>
              <th className="p-2">Paciente</th>
              <th className="p-2">Serviço</th>
              <th className="p-2">Status</th>
              <th className="p-2">Pagamento</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(a => (
              <tr key={a.id} className="border-b">
                <td className="p-2">{new Date(a.startDateTime).toLocaleString()}</td>
                <td className="p-2">{new Date(a.endDateTime).toLocaleString()}</td>
                <td className="p-2">{a.patient?.name}</td>
                <td className="p-2">{a.service?.name}</td>
                <td className="p-2">{a.status}</td>
                <td className="p-2">{a.statusPayment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

