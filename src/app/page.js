import Bslider from "./components/Bslider"
import Category from "./components/Category"
import Navbar from "./shared/Navbar"


const page = () => {


  return (
    <div className="p-4 max-w-[400px] mx-auto relative bg-gray-200 text-black">

         <Navbar />
        <Bslider />
        <Category />
        
    </div>
  )
}

export default page
