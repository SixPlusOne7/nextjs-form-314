'use client';

import {
  IEditStudentForm,
  EditStudentSchema,
  hobbyKeys,
  levelKeys,
  majorKeys,
  gpaValues,
  instructorKeys,
} from '@/lib/validationSchemas';
import { Button, ButtonGroup, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Multiselect from 'multiselect-react-dropdown';
import { upsertStudent } from '@/lib/dbActions';
import swal from 'sweetalert';

const EditStudentForm = ({ student }: { student: IEditStudentForm }) => {
  const formPadding = 'py-1';

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    watch,
  } = useForm<IEditStudentForm>({
    resolver: yupResolver(EditStudentSchema),
    defaultValues: {
      ...student,
      enrolled: new Date(student.enrolled),
    },
  });

  const watchMajor = watch('major') ?? student.major;
  const enrolledDateString = student.enrolled
    ? new Date(student.enrolled).toISOString().split('T')[0]
    : '';

  const onSubmit = async (data: IEditStudentForm) => {
    const result = await upsertStudent(data);
    if (result) {
      swal('Success!', 'Student data updated successfully!', 'success');
    } else {
      swal('Error!', 'Failed to update student data!', 'error');
      reset();
    }
  };

  return (
    <Container>
      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            {/* Hidden ID ensures update by primary key */}
            <input type="hidden" {...register('id', { valueAsNumber: true })} />

            <Row className={formPadding}>
              <Col>
                <Form.Group controlId="formName">
                  <Form.Label>
                    Name
                    <br />
                    <Form.Text style={{ color: 'red' }}>*</Form.Text>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    defaultValue={student.name}
                    {...register('name')}
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.name?.message}</div>
                </Form.Group>
              </Col>
              <Col>
                <Form.Group controlId="formEmail">
                  <Form.Label>
                    Email
                    <br />
                    <Form.Text style={{ color: 'red' }}>*</Form.Text>
                  </Form.Label>
                  <Form.Control type="email" value={student.email} disabled />
                  <input type="hidden" {...register('email')} value={student.email} />
                </Form.Group>
              </Col>
            </Row>

            <Row className={formPadding}>
              <Form.Group controlId="formBio">
                <Form.Label>Biographical Statement</Form.Label>
                <Form.Control as="textarea" defaultValue={student.bio ?? ''} {...register('bio')} />
                <Form.Text muted>(optional)</Form.Text>
              </Form.Group>
            </Row>

            <Row className={formPadding}>
              <Col>
                <Form.Group controlId="formLevel">
                  <Form.Label>
                    Level
                    <br />
                    <Form.Text style={{ color: 'red' }}>*</Form.Text>
                  </Form.Label>
                  <Form.Select
                    defaultValue={student.level}
                    {...register('level')}
                    className={`form-control ${errors.level ? 'is-invalid' : ''}`}
                  >
                    {levelKeys.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </Form.Select>
                  <div className="invalid-feedback">{errors.level?.message}</div>
                  <Form.Text muted>What is your level?</Form.Text>
                </Form.Group>
              </Col>

              <Col>
                <Form.Group controlId="formGPA">
                  <Form.Label>
                    GPA
                    <br />
                    <Form.Text style={{ color: 'red' }}>*</Form.Text>
                  </Form.Label>
                  <Form.Select {...register('gpa')} defaultValue={student.gpa}>
                    {gpaValues.map((gpa, index) => (
                      <option key={gpa} value={index}>
                        {gpa}
                      </option>
                    ))}
                  </Form.Select>
                  <div className="invalid-feedback">{errors.gpa?.message}</div>
                  <Form.Text>Select one</Form.Text>
                </Form.Group>
              </Col>

              <Col>
                <Form.Group controlId="formEnrolled">
                  <Form.Label>
                    Date Enrolled
                    <br />
                    <Form.Text style={{ color: 'red' }}>*</Form.Text>
                  </Form.Label>
                  <Form.Control
                    type="date"
                    defaultValue={enrolledDateString}
                    {...register('enrolled', { valueAsDate: true })}
                    className={`form-control ${errors.enrolled ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.enrolled?.message}</div>
                </Form.Group>
              </Col>
            </Row>

            <Row className={formPadding}>
              <Form.Group controlId="formHobbies">
                <Form.Label>Hobbies</Form.Label>
                <Controller
                  control={control}
                  name="hobbies"
                  render={({ field: { onChange } }) => (
                    <Multiselect
                      options={hobbyKeys}
                      isObject={false}
                      showCheckbox
                      hidePlaceholder
                      closeOnSelect={false}
                      onSelect={(vals) => onChange(vals as string[])}
                      onRemove={(vals) => onChange(vals as string[])}
                      selectedValues={student.hobbies}
                    />
                  )}
                />
                <Form.Text className="text-muted">Select hobbies</Form.Text>
              </Form.Group>
            </Row>

            <Row className={formPadding}>
              <Form.Group controlId="formMajor">
                <Form.Label>
                  Major
                  <br />
                  <Form.Text style={{ color: 'red' }}>*</Form.Text>
                </Form.Label>
                <ButtonGroup className={`form-control ${errors.major ? 'is-invalid' : ''}`}>
                  {majorKeys.map((major) => (
                    <Form.Check
                      key={major}
                      inline
                      type="radio"
                      label={major}
                      id={major}
                      defaultValue={major}
                      checked={watchMajor === major}
                      {...register('major')}
                    />
                  ))}
                </ButtonGroup>
                <div className="invalid-feedback">{errors.major?.message}</div>
                <Form.Text>What is your major?</Form.Text>
              </Form.Group>
            </Row>

            <Row className={formPadding}>
              <Col>
                <Form.Group controlId="formInstructor">
                  <Form.Label>
                    Software Engineering Instructor
                    <br />
                    <Form.Text style={{ color: 'red' }}>*</Form.Text>
                  </Form.Label>
                  <Form.Select
                    {...register('instructor')}
                    defaultValue={student.instructor}
                    className={`form-control ${errors.instructor ? 'is-invalid' : ''}`}
                  >
                    {instructorKeys.map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </Form.Select>
                  <div className="invalid-feedback">{errors.instructor?.message}</div>
                  <Form.Text>Select your ICS 314 instructor</Form.Text>
                </Form.Group>
              </Col>
            </Row>

            <Button variant="primary" type="submit">
              Update
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default EditStudentForm;
