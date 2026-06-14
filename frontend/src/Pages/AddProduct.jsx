// import {
//   useContext,
//   useState,
// } from "react";

// import {
//   ProductsContext,
// } from "../context/ProductContexts";




// const AddProduct = () => {

//   const { addProduct } =
//     useContext(ProductsContext);

//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] =
//   useState("");
//   const [image, setImage] =
//   useState(null);


//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const formData =
//       new FormData();

//     formData.append("name", name);

//     formData.append("price", price);

//     formData.append("category",category);

//     formData.append("image", image);

//     addProduct(formData);

//     // addProduct({
//     //      name,
//     //     price:Number(price),
//     //     category
//     //  });

//     setName("");
//     setPrice("");
//     setCategory("");

//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="p-5"
//     >

//       <input
//         type="text"
//         placeholder="Product Name"
//         value={name}
//         onChange={(e) =>
//           setName(e.target.value)
//         }
//         className="border p-2"
//       />
//       <br /> <br />
//       <input
//         type="number"
//         placeholder="Price"
//         value={price}
//         onChange={(e) => setPrice(e.target.value)}
//         className="border p-2"
//       />
//       <br /> <br />

//       <select
//         className="text-black"
//         value={category}
//         onChange={(e) =>
//         setCategory(e.target.value)
//       }
//       className="border p-2 w-full"
//       >

//        <option value="">
//         Select Category
//        </option>

//        <option value="Electronics">
//        Electronics
//        </option>

//       <option value="Beauty">
//        Beauty
//       </option>

//       <option value="Toys">
//         Toys
//       </option>
//       <option value="Fashion">
//         Fashion
//       </option>
//       <option value="Mobiles">
//         Mobiles

//       </option>

//       </select>

//       <br /><br />
//      <input
//       type="file"
//       onChange={(e) =>
//       setImage(e.target.files[0])
//      }
//      />
//      <br /><br />


//       <button className="bg-black text-white p-2 ml-2">
//         Add
//       </button>

//     </form>
//   );
// };

// export default AddProduct;

import { useContext } from "react";
import { ProductsContext } from "../context/ProductContexts";
import { useNavigate } from "react-router-dom";

import { useFormik } from "formik";
import { productSchema } from "../validation/productSchema";

const AddProduct = () => {

  const { addProduct } =
    useContext(ProductsContext);

  const navigate = useNavigate();

  const formik = useFormik({

    initialValues: {
      name: "",
      price: "",
      category: "",
      image: null
    },

    validationSchema: productSchema,

    onSubmit: async (values, { resetForm }) => {

      const formData = new FormData();

      formData.append("name", values.name);
      formData.append("price", values.price);
      formData.append("category", values.category);
      formData.append("image", values.image);

      await addProduct(formData);

      resetForm();
      navigate("/products");
    }

  });

  return (

    <form
      onSubmit={formik.handleSubmit}
      className="p-5"
    >

      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-2"
      />

      {
        formik.touched.name &&
        formik.errors.name && (
          <p className="text-red-500">
            {formik.errors.name}
          </p>
        )
      }

      <br /><br />

      <input
        type="number"
        name="price"
        placeholder="Product Price"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-2"
      />

      {
        formik.touched.price &&
        formik.errors.price && (
          <p className="text-red-500">
            {formik.errors.price}
          </p>
        )
      }

      <br /><br />

      <select
        name="category"
        value={formik.values.category}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-2"
      >

        <option value="">
          Select Category
        </option>

        <option value="Appliances">
          Appliances
        </option>

        <option value="Grocery">
          Grocery
        </option>

        <option value="Beauty and Personal Care">
          Beauty and Personal Care
        </option>

        <option value="Households">
          Households
        </option>

        <option value="Electronics">
          Electronics
        </option>

      </select>

      {
        formik.touched.category &&
        formik.errors.category && (
          <p className="text-red-500">
            {formik.errors.category}
          </p>
        )
      }

      <br /><br />

      <input
        type="file"
        accept="image/*"
        name="image"
        onChange={(e) => {

          formik.setFieldValue(
            "image",
            e.currentTarget.files[0]
          );

        }}

        onBlur={formik.handleBlur}

        className="border p-2"
      />

      {
        formik.touched.image &&
        formik.errors.image && (
          <p className="text-red-500">
            {formik.errors.image}
          </p>
        )
      }

      <br /><br />

      <button
        type="submit"
        className="bg-black text-white p-2 ml-2 rounded-md w-20"
      >
        Add
      </button>

      <button
        type="button"
        onClick={() => navigate("/products")}
        className="bg-black text-white p-2 ml-2 rounded-md w-20"
      >
        Back
      </button>

    </form>
  );
};

export default AddProduct;
