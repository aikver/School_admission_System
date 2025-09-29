'use client';

import { useFormState } from 'react-dom';
import type { ActionState } from '@/app/types/actions';
import { deleteStudent } from '@/app/actions/studentActions';

export default function DeleteButton({ id }: { id: number }) {
  const [state, formAction] = useFormState<ActionState, FormData>(deleteStudent, { success: false, message: null });

  return (
    <form
      action={formAction}
      onSubmit={(e) => { if (!confirm('ยืนยันลบนักเรียนคนนี้?')) e.preventDefault(); }}
      className="inline-block"
    >
      <input type="hidden" name="id" value={id} />
      <button className="px-2 py-1 rounded bg-red-600 text-white">ลบ</button>
      {state.message && (
        <span className={`ml-2 text-sm ${state.success ? 'text-green-600' : 'text-red-600'}`}>
          {state.message}
        </span>
      )}
    </form>
  );
}
