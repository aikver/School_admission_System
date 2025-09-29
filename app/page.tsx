import { prisma } from './lib/prisma';
import AdmissionForm from './components/AdmissionForm';
import EditStudentForm from './students/EditStudentForm';
import DeleteButton from './students/DeleteButton';
import type { Student } from '@prisma/client'; // ✅ ใช้ type Student จาก Prisma

export default async function HomePage() {
  const students: Student[] = await prisma.student.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">ระบบรับสมัครนักเรียน</h1>

      <section>
        <h2 className="text-lg font-medium mb-2">เพิ่มนักเรียน</h2>
        <AdmissionForm />
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">นักเรียนทั้งหมด ({students.length})</h2>
        <div className="overflow-x-auto bg-white border rounded-xl">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 text-left">ชื่อ</th>
                <th className="p-2 text-left">อีเมล</th>
                <th className="p-2 text-left">คณะ/สาขา</th>
                <th className="p-2 text-left">เบอร์โทร</th>
                <th className="p-2 text-left">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s: Student) => (   // ✅ ระบุ type ของ s
                <tr key={s.id} className="border-t align-top">
                  <td className="p-2">{s.firstName} {s.lastName}</td>
                  <td className="p-2">{s.email}</td>
                  <td className="p-2">{s.faculty} / {s.major}</td>
                  <td className="p-2">{s.phone}</td>
                  <td className="p-2">
                    <details>
                      <summary className="cursor-pointer text-blue-600">แก้ไข</summary>
                      <EditStudentForm defaults={s} />
                    </details>
                    <div className="mt-2">
                      <DeleteButton id={s.id} />
                    </div>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr><td className="p-4 text-center text-gray-500" colSpan={5}>ยังไม่มีข้อมูล</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
