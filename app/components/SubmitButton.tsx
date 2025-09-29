'use client';
import { useFormStatus } from 'react-dom';

export default function SubmitButton({ label, pendingLabel = 'กำลังส่ง...' }:{
  label: string; pendingLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-60"
    >
      {pending ? pendingLabel : label}
    </button>
  );
}
