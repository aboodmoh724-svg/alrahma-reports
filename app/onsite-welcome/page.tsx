export default function OnsiteWelcomePage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6"
      style={{ backgroundColor: "#dbeafe" }}
    >
      <h1 className="text-3xl font-bold" style={{ color: "#000" }}>
        التعليم الحضوري
      </h1>

      <a
        href="/onsite/admin/login"
        className="w-72 text-center py-3 rounded-lg shadow-lg"
        style={{
          backgroundColor: "#15803d",
          color: "#ffffff",
          display: "block",
        }}
      >
        الدخول الإداري
      </a>

      <a
        href="/onsite/teacher/login"
        className="w-72 text-center py-3 rounded-lg shadow-lg"
        style={{
          backgroundColor: "#2563eb",
          color: "#ffffff",
          display: "block",
        }}
      >
        الدخول كمعلم
      </a>

      <a
        href="/"
        className="w-72 text-center py-3 rounded-lg shadow"
        style={{
          backgroundColor: "#ffffff",
          color: "#000000",
          border: "1px solid #6b7280",
          display: "block",
        }}
      >
        العودة للصفحة الرئيسية
      </a>
    </div>
  );
}