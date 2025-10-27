"use client";
import Modal from "./Modal";
import { useState } from "react";
import useLoginModal from "@/app/hooks/useLoginModal";
import CustomButton from "../forms/CustomButton";

const LoginModal = () => {
    const loginModal = useLoginModal()
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const content = (
        <>
            <div className="w-full max-w-sm mx-auto bg-white shadow-lg rounded-2xl p-6 space-y-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-center text-gray-800">
                    Welcome to <span className="text-airbnb">Dream Dwelling</span>, Please Log In
                </h2>

                <form className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Email</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            type="email"
                            className="w-full h-10 px-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-airbnb transition text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Password</label>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            type="password"
                            className="w-full h-10 px-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-airbnb transition text-sm"
                        />
                    </div>

                    <CustomButton
                        label="Log In"
                        onClick={() => console.log("Submit for login clicked")}
                        className="w-full text-sm font-medium transition duration-300"
                    />
                        
                    
                </form>

                <p className="text-xs text-center text-gray-500">
                    Don't have an account?{" "}
                    <span className="text-airbnb font-medium cursor-pointer hover:underline">
                        Sign up
                    </span>
                </p>
            </div>
        </>

    )

    return (
        <Modal
            isOpen={loginModal.isOpen}
            close={loginModal.close}
            label="Log In"
            content={content}
        />
    )
}

export default LoginModal