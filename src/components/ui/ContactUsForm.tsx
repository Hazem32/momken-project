import bgImage from "@/assets/images/contact.jpg";
import { Formik, Form, Field, ErrorMessage } from "formik";
import type { FormikHelpers } from "formik";
import * as yup from "yup";
import { sendContactUsRequest } from "@/api/requests/ContactUsRequests";
import type { ContactUsPayload, Feedback } from "@/api/modules/ContactUsTypes";
import Swal from 'sweetalert2'

type FormValues = ContactUsPayload;

const initialValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  job: "",
  organization: "",
  relation: "",
  message: "",
};

const validationSchema = yup.object({
  name: yup.string().required("الاسم مطلوب"),
  phone: yup
    .string()
    .matches(/^01[0-9]{9}$/, "رقم الهاتف غير صحيح")
    .required("رقم الهاتف مطلوب"),
  email: yup.string().email("الإيميل غير صحيح").required("الإيميل مطلوب"),
  job: yup.string().required("الوظيفة مطلوبة"),
  organization: yup.string().required("الجهة مطلوبة"),
  relation: yup.string().required("يرجى تحديد الصلة بالإعاقة"),
  message: yup.string().required("الرسالة مطلوبة"),
});

const handleSubmit = async (
  values: FormValues,
  helpers: FormikHelpers<FormValues>
) => {
  try {
    helpers.setSubmitting(true);

    const response = await sendContactUsRequest(values);

    console.log(response)

    if (response.isSuccess)
      Swal.fire({
        title: "✅ تم الارسال",
        text: "تم ارسال بنجاح!",
        icon: "success",
        confirmButtonText: "اغلاق"
      });
    else
      Swal.fire({
      title: 'Error!',
      text: 'Do you want to continue',
      icon: 'error',
      confirmButtonText: 'Cool'
    })

    helpers.resetForm();
  } catch (error) {

    Swal.fire({
      title: 'Error!',
      text: 'Do you want to continue',
      icon: 'error',
      confirmButtonText: 'Cool'
    })   
     console.error(error);
  } finally {
    helpers.setSubmitting(false);
  }
};

export default function ContactUsForm() {
  return (
    <div dir="rtl" className="w-full flex justify-center py-10 relative px-4 sm:px-6">
      <div className="w-full sm:w-[90%] md:w-[80%] max-w-6xl flex flex-col items-center relative">

        <div className="relative w-full h-[200px] sm:h-[300px] md:h-[400px] overflow-hidden">
          <img
            src={bgImage}
            alt="Volunteers background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative w-full sm:w-[80%] md:w-[60%] p-3 -mt-20 sm:-mt-32 md:-mt-40">
          
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="w-full flex flex-col gap-4 bg-[#f3f6ff] p-4 sm:p-6">

                <Field
                  name="name"
                  type="text"
                  placeholder="الاسم"
                  className="w-full border border-gray-300 bg-transparent p-3 text-right"
                />
                <ErrorMessage name="name" component="p" className="text-red-500 text-sm" />

                <Field
                  name="phone"
                  type="tel"
                  placeholder="التليفون"
                  className="w-full border border-gray-300 bg-transparent p-3 text-right"
                />
                <ErrorMessage name="phone" component="p" className="text-red-500 text-sm" />

                <Field
                  name="email"
                  type="email"
                  placeholder="الإيميل"
                  className="w-full border border-gray-300 bg-transparent p-3 text-right"
                />
                <ErrorMessage name="email" component="p" className="text-red-500 text-sm" />

                <Field
                  name="job"
                  type="text"
                  placeholder="الوظيفة"
                  className="w-full border border-gray-300 bg-transparent p-3 text-right"
                />
                <ErrorMessage name="job" component="p" className="text-red-500 text-sm" />

                <Field
                  name="organization"
                  type="text"
                  placeholder="الجهة"
                  className="w-full border border-gray-300 bg-transparent p-3 text-right"
                />
                <ErrorMessage name="organization" component="p" className="text-red-500 text-sm" />

                <Field
                  name="relation"
                  type="text"
                  placeholder="الصلة بالإعاقة"
                  className="w-full border border-gray-300 bg-transparent p-3 text-right"
                />
                <ErrorMessage name="relation" component="p" className="text-red-500 text-sm" />

                <Field
                  as="textarea"
                  name="message"
                  placeholder="الرسالة"
                  className="w-full border border-gray-300 bg-transparent p-3 text-right h-32 sm:h-40 md:h-48"
                />
                <ErrorMessage name="message" component="p" className="text-red-500 text-sm" />

                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative group px-4 py-2 sm:px-6 sm:py-3 border-2 border-amber-400 text-gray-700 bg-transparent w-full overflow-hidden text-sm sm:text-base"
                  >
                    <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                      {isSubmitting ? "جارٍ الإرسال..." : "إرسال"}
                    </span>
                  </button>
                </div>

              </Form>
            )}
          </Formik>

        </div>
      </div>
    </div>
  );
}
