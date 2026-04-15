"use client";

import { useRouter } from "next/navigation";

const classes = [
  {
    id: 1,
    name: "حلقة 103 - مسجد",
    students: 10,
    period: "الفترة المسائية",
  },
];

export default function Dashboard() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <h1 className="text-3xl font-bold text-emerald-700 mb-6">
        حلقاتي
      </h1>

      <div className="bg-white rounded-2xl shadow p-6">
        <table className="w-full text-right">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="py-3">اسم الحلقة</th>
              <th>عدد الطلاب</th>
              <th>الفترة</th>
              <th>الإجراء</th>
            </tr>
          </thead>

          <tbody>
            {classes.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="py-4 font-semibold">{c.name}</td>
                <td>{c.students}</td>
                <td>{c.period}</td>

                <td>
                  <button
                    onClick={() =>
                      router.push(`/online/teacher/class/${c.id}`)
                    }
                    className="bg-emerald-600 text-white px-4 py-2 rounded-xl"
                  >
                    دخول الحلقة
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}