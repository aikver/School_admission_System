'use client';

import { useFormState } from 'react-dom';
import type { ActionState } from '@/app/types/actions';
import { updateStudent } from '@/app/actions/studentActions';
import SubmitButton from '@/app/components/SubmitButton';

type Student = {
  id: number;
  firstName: string;
  lastName: string;
  major: string;
  faculty: string;
  email: string;
  phone: string;
};

export default function EditStudentForm({ defaults }: { defaults: Student }) {
  const [state, formAction] = useFormState<ActionState, FormData>(updateStudent, { success: false, message: null });

  return (
    <form action={formAction} className="space-y-3 border rounded-xl p-4 mt-2 bg-white">
      <input type="hidden" name="id" defaultValue={defaults.id} />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm mb-1">ชื่อ</label>
          <input name="firstName" defaultValue={defaults.firstName} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">นามสกุล</label>
          <input name="lastName" defaultValue={defaults.lastName} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">สาขา</label>
          <input name="major" defaultValue={defaults.major} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">คณะ</label>
          <input name="faculty" defaultValue={defaults.faculty} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">อีเมล</label>
          <input name="email" type="email" defaultValue={defaults.email} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">เบอร์โทร</label>
          <input name="phone" defaultValue={defaults.phone} className="w-full border p-2 rounded" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton label="บันทึกการแก้ไข" pendingLabel="กำลังบันทึก..." />
        {state.message && (
          <span className={state.success ? 'text-green-600' : 'text-red-600'}>{state.message}</span>
        )}
      </div>
    </form>
  );
}
