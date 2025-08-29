import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useId } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/contactsOps";
import css from './ContactForm.module.css'

export default function ContactForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(addContact({
      name: values.username,
      number: values.number,
    }));
    actions.resetForm();
  };

  const FeedbackSchema = Yup.object().shape({
    username: Yup.string().min(3).max(50).required("Required"),
    number: Yup.string().min(3).max(50).required("Required"),
  });

  const nameId = useId();
  const numberId = useId();

  return (
    <Formik
      initialValues={{ username: "", number: "" }}
      validationSchema={FeedbackSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <div className={css.formName}>
          <label htmlFor={nameId}>Name</label>
          <Field className={css.formInput} id={nameId} type="text" name="username" />
          <ErrorMessage className={css.errorColor} name="username" component="span" />
        </div>
        <div className={css.formName}>
          <label htmlFor={numberId}>Number</label>
          <Field className={css.formInput} id={numberId} type="tel" name="number" />
          <ErrorMessage className={css.errorColor} name="number" component="span" />
        </div>

        <button className={css.addBtn} type="submit">Add contact</button>
      </Form>
    </Formik>
  );
}