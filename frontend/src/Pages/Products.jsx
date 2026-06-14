import { useContext,useEffect,useState} from "react";

import {
  ProductsContext,
} from "../context/ProductContexts";




const Products = () => {

  const {
    
    products,
    fetchProducts,

    searchQuery,
    categoryFilter,
    sortOrder,
    
     

} = useContext(ProductsContext);

const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 6;




  useEffect(() => {

    fetchProducts();

  }, [searchQuery, categoryFilter, sortOrder]);

  useEffect(() => {

    setCurrentPage(1);

  }, [searchQuery, categoryFilter, sortOrder]);

//PAGINATION
 const startIndex =
    (currentPage - 1) * productsPerPage;

  const endIndex =
    startIndex + productsPerPage;

  const paginatedProducts =
    products.slice(startIndex, endIndex);

  const totalPages = Math.ceil(
    products.length / productsPerPage
  );




  return (
    <div className="p-5 bg-gray-100">

      <h1 className="text-2xl mb-4

    font-bold
       text-gray-800">
        Products
      </h1>
      <div className="grid
      grid-cols-1
      md:grid-cols-3
      gap-5">

        {paginatedProducts.map((product, index) => (
        <div
          key={index}
         className="
          bg-white
          border-gray-200
          border
          p-4
          rounded-xl
          shadow
        "
        >
             <img
          src={`http://localhost:5000/uploads/${product.image}`}
          alt={product.name}
          className="
          w-full
              h-48
              object-cover
              rounded-lg
              mb-4
          "
          />
          <h2 className="text-xl
          font-semibold
          text-gray-800" >
            {product.name}

          </h2 >
          <p className="text-green-600
              font-bold
              mt-2">
             ${product.price}
          </p>
          <p className="inline-block
                 bg-blue-100
                 text-blue-700
                 px-3
                 py-1
                 rounded-full
                text-sm
                font-medium
                mt-3">
            {product.category}

          </p>
          
         
          
         
        </div>

        
      ))}

      </div>

      <div className="flex justify-center items-center gap-3 mt-10">

        {/* PREV BUTTON */}

        <button
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
          disabled={currentPage === 1}
          className="px-5 py-2 border rounded-lg bg-white disabled:opacity-50"
        >
          Prev
        </button>

        {/* PAGE BUTTONS */}

        {[...Array(totalPages)].map((_, index) => (

          <button
            key={index}
            onClick={() =>
              setCurrentPage(index + 1)
            }
            className={`px-5 py-2 border rounded-lg ${
              currentPage === index + 1
                ? "bg-blue-500 text-white"
                : "bg-white"
            }`}
          >
            {index + 1}
          </button>

        ))}

        {/* NEXT BUTTON */}

        <button
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
          disabled={currentPage === totalPages}
          className="px-5 py-2 border rounded-lg bg-white disabled:opacity-50"
        >
          Next
        </button>

      </div>

      

    </div>
  );
};

export default Products;
