'use server';

import { prisma } from '@/app/lib/prisma';
import { revalidatePath } from 'next/cache';
import type { ActionState } from '@/app/types/actions';

function isEmail(v: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
}

export async function createStudent(prev: ActionState, formData: FormData): Promise<ActionState> {
  const firstName = String(formData.get('firstName') || '').trim();
  const lastName  = String(formData.get('lastName') || '').trim();
  const major     = String(formData.get('major') || '').trim();
  const faculty   = String(formData.get('faculty') || '').trim();
  const email     = String(formData.get('email') || '').trim();
  const phone     = String(formData.get('phone') || '').trim();

  if (firstName.length < 2) return { success: false, message: 'ชื่อยาวอย่างน้อย 2 ตัวอักษร' };
  if (!isEmail(email))      return { success: false, message: 'อีเมลไม่ถูกต้อง' };
  if (!major || !faculty)   return { success: false, message: 'กรอกสาขาและคณะ' };

  try {
    await prisma.student.create({
      data: { firstName, lastName, major, faculty, email, phone },
    });
    revalidatePath('/');
    return { success: true, message: 'เพิ่มนักเรียนสำเร็จ' };
  } catch (e: any) {
    if (String(e.message).toLowerCase().includes('unique')) {
      return { success: false, message: 'อีเมลนี้ถูกใช้แล้ว' };
    }
    return { success: false, message: 'บันทึกไม่สำเร็จ' };
  }
}

export async function updateStudent(prev: ActionState, formData: FormData): Promise<ActionState> {
  const id        = Number(formData.get('id') || 0);
  const firstName = String(formData.get('firstName') || '').trim();
  const lastName  = String(formData.get('lastName') || '').trim();
  const major     = String(formData.get('major') || '').trim();
  const faculty   = String(formData.get('faculty') || '').trim();
  const email     = String(formData.get('email') || '').trim();
  const phone     = String(formData.get('phone') || '').trim();

  if (!id) return { success: false, message: 'ไม่พบรหัสนักเรียน' };
  if (firstName.length < 2) return { success: false, message: 'ชื่อยาวอย่างน้อย 2 ตัวอักษร' };
  if (!isEmail(email))      return { success: false, message: 'อีเมลไม่ถูกต้อง' };

  try {
    await prisma.student.update({
      where: { id },
      data: { firstName, lastName, major, faculty, email, phone },
    });
    revalidatePath('/');
    return { success: true, message: 'แก้ไขข้อมูลสำเร็จ' };
  } catch (e: any) {
    if (String(e.message).toLowerCase().includes('unique')) {
      return { success: false, message: 'อีเมลนี้ถูกใช้แล้ว' };
    }
    return { success: false, message: 'แก้ไขไม่สำเร็จ' };
  }
}

export async function deleteStudent(prev: ActionState, formData: FormData): Promise<ActionState> {
  const id = Number(formData.get('id') || 0);
  if (!id) return { success: false, message: 'ไม่พบรหัสนักเรียน' };

  try {
    await prisma.student.delete({ where: { id } });
    revalidatePath('/');
    return { success: true, message: 'ลบสำเร็จ' };
  } catch {
    return { success: false, message: 'ลบไม่สำเร็จ' };
  }
}
