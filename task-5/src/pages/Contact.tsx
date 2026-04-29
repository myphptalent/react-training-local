import { useFormik } from "formik";
import { toast } from "react-toastify/unstyled";
//import * as Yup from "yup";

type FormValues = {
    name: string;
    email: string;
    message: string;
}

// const validationSchema = Yup.object({
//     name: Yup.string()
//         .required("Name field is required"),
//     email: Yup.string()
//     .email("Invalid email format")
//     .required("Email field is required"),
//     message: Yup.string()
//     .required("Message field is required")
// });

const Contact = () => {
 
    const formikobj = useFormik<FormValues>({
    initialValues: {
        name: "",
        email: "",
        message: "",
    },
    //validationSchema,
    validate: (values) => {
        const errors: any = {};
        if (!values.name) {
            errors.name = "Name is required";
        }
        if (!values.email) {
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(values.email)) {
            errors.email = "Email address is invalid";
        }
        if (!values.message) {
            errors.message = "Message is required";
        }
        return errors;
    },
    onSubmit: (values) => {
        console.log("Form submitted:", values);
        toast.success("Form submitted successfully.");
        formikobj.resetForm();
    }
});

    return (
        <div className="flex items-center justify-center min-h-screen">
            <form onSubmit={formikobj.handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">Contact Us</h2>
                <div className="mb-4">
                    <label className="block mb-1 font-medium">Name:</label>
                    <input type="text" id="name" name="name" 
                    value={formikobj.values.name}
                    onChange={formikobj.handleChange}
                    className={`w-full p-2 border rounded-lg outline-none 
                    ${formikobj.errors.name ? "border-red-500" : "border-gray-300"}`}/>
                    { formikobj.touched.name && formikobj.errors.name && 
                    <p className="text-red-500 text-sm mt-1">{formikobj.errors.name}
                    </p>}
                </div>
                
                <div className="mb-4">
                    <label className="block mb-1 font-medium">Email:</label>
                    <input type="email" id="email" name="email" 
                    value={formikobj.values.email}
                    onChange={formikobj.handleChange}
                    className={`w-full p-2 border rounded-lg outline-none 
                    ${formikobj.errors.email ? "border-red-500" : "border-gray-300"}`}/>
                    { formikobj.touched.email && formikobj.errors.email && 
                    <p className="text-red-500 text-sm mt-1">{formikobj.errors.email}
                    </p>}
                </div>

                <div className="mb-4">
                    <label className="block mb-1 font-medium">Message:</label>
                    <textarea id="message" name="message" 
                    value={formikobj.values.message}
                    onChange={formikobj.handleChange}
                    className={`w-full p-2 border rounded-lg outline-none 
                    ${formikobj.errors.message ? "border-red-500" : "border-gray-300"}`}></textarea>
                    { formikobj.touched.message && formikobj.errors.message && 
                    <p className="text-red-500 text-sm mt-1">{formikobj.errors.message}
                    </p>}
                </div>

                <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">Send Message</button>
            </form>

        </div>
    );
}

export default Contact;