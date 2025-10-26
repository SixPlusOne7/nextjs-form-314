import * as Yup from 'yup';
import { Hobby, Level, Major, Instructor } from '@prisma/client';

/** Enum key lists (filter out numeric keys if TS transpiles enums) */
export const levelKeys = Object.keys(Level).filter((k) => Number.isNaN(Number(k)));
export const hobbyKeys = Object.keys(Hobby).filter((k) => Number.isNaN(Number(k)));
export const majorKeys = Object.keys(Major).filter((k) => Number.isNaN(Number(k)));
export const instructorKeys = Object.keys(Instructor).filter((k) => Number.isNaN(Number(k)));

/** GPA labels; UI submits index (0..4) */
export const gpaValues: string[] = ['0.0-0.9', '1.0-1.9', '2.0-2.9', '3.0-3.9', '4.0+'] as const;
export const gpa2String = (num: number) => gpaValues[num];
export const gpa2Number = (str: string) => gpaValues.indexOf(str);

/** CREATE schema */
export const CreateStudentSchema = Yup.object({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),

  bio: Yup.string().nullable().optional(),
  hobbies: Yup.array(Yup.string()).optional(),

  level: Yup.string().oneOf(levelKeys as readonly string[], 'Invalid level').required('Required'),
  gpa: Yup.number().typeError('Select a GPA').integer().min(0)
    .max(gpaValues.length - 1)
    .required('Required'),
  major: Yup.string().oneOf(majorKeys as readonly string[], 'Invalid major').required('Required'),
  instructor: Yup.string().oneOf(instructorKeys as readonly string[], 'Invalid instructor').required('Required'),

  enrolled: Yup.date().typeError('Select a date').required('Required'),
});

/** EDIT schema (same rules; includes id) */
export const EditStudentSchema = Yup.object({
  id: Yup.number().required('Missing id'),

  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),

  bio: Yup.string().nullable().optional(),
  hobbies: Yup.array(Yup.string()).optional(),

  level: Yup.string().oneOf(levelKeys as readonly string[], 'Invalid level').required('Required'),
  gpa: Yup.number().typeError('Select a GPA').integer().min(0)
    .max(gpaValues.length - 1)
    .required('Required'),
  major: Yup.string().oneOf(majorKeys as readonly string[], 'Invalid major').required('Required'),
  instructor: Yup.string().oneOf(instructorKeys as readonly string[], 'Invalid instructor').required('Required'),

  enrolled: Yup.date().typeError('Select a date').required('Required'),
});

/** Types derived from schemas so RHF + resolver agree */
export type ICreateStudentForm = Yup.InferType<typeof CreateStudentSchema>;
export type IEditStudentForm = Yup.InferType<typeof EditStudentSchema>;
