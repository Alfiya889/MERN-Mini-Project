import { Link,useLocation } from "react-router-dom";
import { useContext } from "react";
import { ProductsContext } from "../context/ProductContexts";




const Navbar = () => {
    const location = useLocation();


    const {

       searchQuery,
       setSearchQuery,

       categoryFilter,
       setCategoryFilter,

       sortOrder,
       setSortOrder,

} = useContext(ProductsContext);
  return (
    <nav className="bg-black text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
      <img src="/logo.png" alt="logo" className="h-9 w-9 rounded-full "/>
      <h1 className="text-2xl font-bold">
        EliteMart
      </h1>
      </div>
      <div
      className="
              flex
              flex-col
              md:flex-row
              gap-4
              p-5
              bg-blend-color-burn
              shadow
              text-white
            "
         >

      <input
      type="text"
      placeholder="Search...."
      value={searchQuery}
      onChange={(e)=>
        setSearchQuery(e.target.value)
      }
      className="
               border
               p-2
               rounded
       "
       />

       <select
      
  value={categoryFilter}
  onChange={(e) =>
    setCategoryFilter(
      e.target.value
    )
  }
  className="
    bg-black
    border
    p-2
    rounded
  "
>

  <option
   value="All"  >
    All Categories
  </option>

  <option value="Electronics">
       Electronics
       </option>

      <option value="Beauty">
       Beauty
      </option>

      <option value="Toys">
        Toys
      </option>
      <option value="Fashion">
        Fashion
      </option>
      <option value="Mobiles">
        Mobiles

      </option>

  </select>



  <select
  
  value={sortOrder}
  onChange={(e) =>
    setSortOrder(e.target.value)
  }
  className="
    bg-black
    border
    p-2
    rounded
  "
>

  <option value="">
    Sort By
  </option>

  <option value="lowToHigh">
    Price Low → High
  </option>

  <option value="highToLow">
    Price High → Low
  </option>

  </select>
  </div>


       {location.pathname === "/" && (
      <div className="space-x-4">
        
        <Link to="/">
          Products
        </Link>
         
        <Link to="/add-product"
                className="
                   bg-blue-600
                   text-white
                   px-4
                   py-2
                   rounded-lg
                   hover:bg-blue-700
                   transition
                   duration-300
                 font-medium
                 "
               >
          Add Product
        </Link>
    

      </div>
       )}



        {/* Show on Add Product Page */}
        {location.pathname === "/add-product" && (
          <Link
            to="/"
            className="
                    bg-blue-600
                   text-white
                   px-2
                   py-2
                   rounded
                   hover:bg-blue-700
                   transition
                   duration-300
                 font-medium
                 text-sm
                 inline-block
        
            "
          >
            Back
          </Link>
        )}

    </nav>
  );
};

export default Navbar;