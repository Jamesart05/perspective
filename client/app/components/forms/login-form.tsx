'use client'

import Link from "next/link";
import { useState } from "react";
import { useLogin } from "@/app/hooks/useAuth";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useLogin()

  const handleSubmit = async(e: React.BaseSyntheticEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const success = await login({
        email,
        password
      })
    console.log(success)
    router.push('/dashboard')
    } catch(error: any) {
      setError(error)
      console.log(error)
    }finally{
      setLoading(false)
    }
  }
  
  return (
    <section className="font-sans text-primary-fixed">
      <div className="flex flex-col items-center justify-center md:px-6 py-8 mx-auto w-9/10 md:h-screen lg:py-0">
        <div className="w-full md:mt-0 sm:max-w-md xl:p-0 bg-[#1e1e1c]">
          <div className="px-4 md:px-8 py-12 space-y-4 md:space-y-6 sm:p-8">
            <h1 className=" text-primary-fixed text-center text-4xl md:text-5xl md:mb-6 ">
              Welcome Back
            </h1>
            <p className="text-center italic text-[.9rem]">The editorial silence awaits your voice</p>
            <form className="mt-8 space-y-4 md:space-y-6" action="register" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-[.7rem] mt-8"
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
                  className="bg-background border-b border-b-gray-500 placeholder:text-surface-container-high text-sm block w-full px-2.5 py-4 mb-6 md:mb-8"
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
                  className="bg-background border-b border-b-gray-500 placeholder:text-surface-container-high text-sm block w-full px-2.5 py-4 mb-10 md:mb-12"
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
                {loading ? "SIGNING IN..." : "LOG IN"}
              </button>
              <p className="text-center my-3 text-gray-500 dark:text-gray-400">
                Don't have an account?{" "}
                <Link
                    href="/register"
                    className="relative group font-medium text-primary-600  text-primary tracking-wide"
                  >
                    Register here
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

export default LoginForm;