'use client'

import Link from "next/link";
import { useState } from "react";
import { useRegister } from "@/app/hooks/useAuth";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  // at the top of your component
  const { register } = useRegister()

  // then in handleSubmit
  const handleSubmit = async (e: React.BaseSyntheticEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const success = await register({ name, email, password })
      console.log(success)
      router.push('/login')
    } catch (error: any) {
      setError(error)
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <section className="font-sans text-primary-fixed">
      <div className="flex flex-col items-center justify-center max-h-screen overflow-hidden md:px-6 md:py-8 mx-auto w-9/10 md:h-screen lg:py-0">
        <div className="w-full md:mt-0 sm:max-w-md xl:p-0 bg-[#1e1e1c]">
          <div className="px-4 md:px-8 py-12 space-y-4 md:space-y-6 sm:p-8">
            <h1 className=" text-primary-fixed text-4xl md:text-6xl md:mb-6 ">
              Join Perspective
            </h1>
            <p className="text-[.9rem] italic">ELEVATE YOUR INTELLECTUAL HORIZON</p>
            <form className="mt-8 space-y-4 md:space-y-6" action="register" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 text-sm font-medium text-[.7rem]"
                >
                  FULL NAME
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  name="name"
                  id="name"
                  className="bg-background border-b border-b-gray-500 placeholder:text-surface-container-high text-sm block w-full px-2.5 py-3 md:py-4"
                  placeholder="John Doe"
                  required={true}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-[.7rem] mt-6 md:mb-8"
                >
                  EMAIL ADDRESS
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  name="email"
                  id="email"
                  placeholder="archive@perspective.com"
                  className="bg-background border-b border-b-gray-500 placeholder:text-surface-container-high text-sm block w-full px-2.5 py-3 md:py-4 mb-6 md:mb-8"
                  required={true}
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-[.7rem]"
                >
                  PASSWORD
                </label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  name="password"
                  id="password"
                  placeholder="••••••••"
                  className="bg-background border-b border-b-gray-500 placeholder:text-surface-container-high text-sm block w-full px-2.5 py-3 md:py-4 mb-10 md:mb-12"
                  required={true}
                />
              </div>
              {error && <p>An error occurred, try again</p>}
              <button
                disabled={loading}
                type="submit"
                className={`w-full cursor-pointer ${loading ? "bg-outline" : "bg-primary" } text-on-primary-fixed hover:bg-primary-container 
                ease-in duration-200 font-medium text-sm px-auto py-3 md:py-4 text-center tracking-wide md:tracking-widest`}
              >
                {loading ? "CREATING YOUR ACCOUNT..." : "BEGIN YOUR JOURNEY"}
              </button>
              <p className="text-center my-2 md:my-3 text-gray-500 dark:text-gray-400">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="relative group font-medium text-primary-600  text-primary tracking-wide"
                  >
                    Login here
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-200" />
                  </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterForm;

{/* <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="terms"
                    aria-describedby="terms"
                    type="checkbox"
                    className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800"
                    required={true}
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label
                    htmlFor="terms"
                    className="font-light text-gray-500 dark:text-gray-300"
                  >
                    I accept the{" "}
                    <a
                      className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                      href="#"
                    >
                      Terms and Conditions
                    </a>
                  </label>
                </div>
              </div> */}
