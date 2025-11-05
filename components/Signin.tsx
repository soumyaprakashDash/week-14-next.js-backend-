import {Button} from "./Button";
export const Signin = function(){
    function handler() {
      // TODO: Implement sign-in logic here
      alert("Sign in button clicked!");
    }
    //clent components
    // server components

    return (
         <div className="flex justify-center items-center h-screen bg-white">
      <div className="border border-gray-200 rounded-xl px-10 py-8 w-80">
        <h1 className="text-2xl font-bold text-center mb-6">Sign in</h1>

        <LabelledInput label="Username" placeholder="harkirat@gmail.com" />
        <LabelledInput label="Password" type="password" placeholder="123456" />

        <button onClick = {handler}
          type="button"
          className="mt-8 w-full bg-gray-800 text-white font-medium rounded-md text-sm py-2 hover:bg-gray-900 transition"
        >
          Sign in
        </button>
      </div>
    </div>
  );
}

interface LabelledInputType {
  label: string;
  placeholder: string;
  type?: string;
}

function LabelledInput({ label, placeholder, type }: LabelledInputType) {
  return (
    <div className="mb-4">
      <label className="block mb-1 text-sm font-semibold text-gray-800">
        {label}
      </label>
      <input
        type={type || "text"}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
      />
    </div>
  );
}

