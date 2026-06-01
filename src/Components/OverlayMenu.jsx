import {motion , AnimatePresence} from 'framer-motion'
import { FiX } from "react-icons/fi";



export default function overlayMenu({isOpen , onClose}){
  
   return(
    <AnimatePresence>
    {isOpen && (
      <motion.div className='fixed insert-0 flex items-center justify-center z-50'>

        <button onClick={onClose}
        className='absolute top-6 right-6 text-white text-3xl'
        aria-label="Close Menu">

          <FiX/>
        </button>
          
      </motion.div>
    )}
    </AnimatePresence>
   )
}