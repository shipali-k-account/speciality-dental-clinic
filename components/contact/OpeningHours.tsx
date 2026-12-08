import { Clock3 } from "lucide-react";
import { openingHours } from "@/lib/data";

interface OpeningHoursProps {
  dark?: boolean;
}

export default function OpeningHours({ dark = false }: OpeningHoursProps) {
  return (
    <div>
      <h3
        className={`flex items-center gap-2 text-lg font-semibold tracking-tight ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        <Clock3
          className={`h-5 w-5 ${dark ? "text-sky-200" : "text-ocean"}`}
          aria-hidden="true"
        />
        Opening hours
      </h3>
      <table className="mt-5 w-full text-sm">
        <caption className="sr-only">Clinic opening hours by day</caption>
        <tbody>
          {openingHours.map((slot) => (
            <tr
              key={slot.day}
              className={`border-b last:border-0 ${
                dark ? "border-white/10" : "border-slate-200/80"
              }`}
            >
              <th
                scope="row"
                className={`py-3 text-left font-medium ${
                  dark ? "text-slate-200" : "text-navy"
                }`}
              >
                {slot.day}
              </th>
              <td
                className={`py-3 text-right ${
                  slot.closed
                    ? dark
                      ? "text-slate-500"
                      : "text-slate-400"
                    : dark
                      ? "text-sky-100"
                      : "text-slate-600"
                }`}
              >
                {slot.hours}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
