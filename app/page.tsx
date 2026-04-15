export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Alrahma Reports</h1>

      <a
        href="/online-welcome"
        className="w-64 text-center bg-blue-500 text-white py-3 rounded-lg"
      >
        التعليم عن بعد
      </a>

      <a
        href="/onsite-welcome"
        className="w-64 text-center bg-green-500 text-white py-3 rounded-lg"
      >
        التعليم الحضوري
      </a>
    </div>
  );
}