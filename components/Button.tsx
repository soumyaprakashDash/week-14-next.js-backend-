"use client"
 
export function Button(){
     function handler() {
      // TODO: Implement sign-in logic here
      alert("Sign in button clicked!");
    }

     return  <button onClick = {handler}
          type="button"
          className="mt-8 w-full bg-gray-800 text-white font-medium rounded-md text-sm py-2 hover:bg-gray-900 transition"
        ></button>
}