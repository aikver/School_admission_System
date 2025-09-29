'use client';

import { useFormState } from 'react-dom';
import type { ActionState } from '@/app/types/actions';
import { createStudent } from '@/app/actions/studentActions';
import SubmitButton from './SubmitButton';

const initialState: ActionState = { success: false, message: null };

export default function AdmissionForm() {
  const [state, formAction] = useFormState<ActionState, FormData>(createStudent, initialState);

  return (
    <form action={formAction} className="space-y-3 border rounded-xl p-4 bg-white">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm mb-1">ชื่อ</label>
          <input name="firstName" className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">นามสกุล</label>
          <input name="lastName" className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">สาขา</label>
          <input name="major" className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">คณะ</label>
          <input name="faculty" className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">อีเมล</label>
          <input name="email" type="email" className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm mb-1">เบอร์โทร</label>
          <input name="phone" className="w-full border p-2 rounded" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton label="เพิ่มนักเรียน" pendingLabel="กำลังบันทึก..." />
        {state.message && (
          <span className={state.success ? 'text-green-600' : 'text-red-600'}>
            {state.message}
          </span>
        )}
      </div>
    </form>
  );
}
