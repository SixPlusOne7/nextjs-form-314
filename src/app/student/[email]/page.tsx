import EditStudentForm from '@/components/EditStudentForm';
import { prisma } from '@/lib/prisma';

export default async function StudentPage({ params }: { params: { email: string } }) {
  const email = decodeURIComponent(params.email); // ← important

  const student = await prisma.studentData.findUnique({
    where: { email }, // must match exactly what is in DB
  });

  if (!student) {
    return (
      <>
        <h1>Next.js Example Form</h1>
        <p>Student not found.</p>
        <p>
          Looked up by email:
          <br />
          <code>{email}</code>
        </p>
      </>
    );
  }

  return <EditStudentForm student={student as any} />;
}
