import * as Yup from "yup";

export const productSchema = Yup.object({
  name: Yup.string()
    .required("Product name is required")
    .min(3, "Product name must be at least 3 characters"),

  price: Yup.number()
    .typeError("Price must be a number")
    .required("Product price is required")
    .positive("Price must be greater than 0"),

  category: Yup.string().required("Product category is required"),

  image: Yup.mixed()
    .required("Product image is required")
    .test("fileType", "Only image files are allowed", (file) => {
      if (!file) return false;
      return file.type.startsWith("image/");
    }),
});
