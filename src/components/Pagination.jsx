import React from 'react'
import { AppContext } from '../context/AppContext'
import { useContext } from 'react';
const Pagination = () => {

  const {page,handlePageChange,totalPages}=useContext(AppContext);

  return (
    <div className="w-full flex justify-center items-center  shadow-[0_-4px_10px_rgba(0,0,0,0.3)] bg-white fixed bottom-0 ">
        <div className="flex justify-between items-center w-11/12 max-w-[570px] ">
          <div className="space-x-4 p-3">
            { page>1 &&
            (<button onClick={ () => ( handlePageChange(page-1))} className="px-4 py-1 border-2 rounded-md cursor-pointer bg-gray-300 "> 
              Previous
            </button>)
            }
            { page<totalPages &&
                (<button onClick={ () => ( handlePageChange(page+1))} className="px-4 py-1 border-2 rounded-md cursor-pointer bg-gray-300"> 
                  Next
                </button>)
            }
          </div>
          <p className="font-bold text-sm">
            Page {page} of {totalPages}
          </p>
        </div>
    </div>
  )
}
export default Pagination