"use client";
import Modal from "./Modal";
import { useState } from "react";
import useSignupModal from "@/app/hooks/useSignupModal";
import CustomButton from "../forms/CustomButton";

const SignupModal = () => {
    const signupModal = useSignupModal()
    const [email, setEmail] = useState('');
    const [password1, setPassword1] = useState('');
    const [password2, setPassword2] = useState('');


    const content = (
        <>
            <div className="w-full max-w-xs mx-auto bg-white shadow-lg rounded-2xl p-4 space-y-4 border border-gray-200">
                <h2 className="text-lg font-semibold text-center text-gray-800">
                    Welcome to <span className="text-airbnb">Dream Dwelling</span>, Please Sign Up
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
                        <label className="block text-sm text-gray-600 mb-1">Your Password</label>
                        <input
                            onChange={(e) => setPassword1(e.target.value)}
                            placeholder="••••••••"
                            type="password"
                            className="w-full h-10 px-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-airbnb transition text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1"> Repeat Password</label>
                        <input
                            onChange={(e) => setPassword2(e.target.value)}
                            placeholder="••••••••"
                            type="password"
                            className="w-full h-10 px-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-airbnb transition text-sm"
                        />
                    </div>

                    <CustomButton
                        label="Sign Up"
                        onClick={() => console.log("Submit for login clicked")}
                        className="w-full font-medium rounded-lg transition duration-300"
                    />

                </form>

                <p className="text-xs text-center text-gray-500">
                    Already have an account?{" "}
                    <span className="text-airbnb font-medium cursor-pointer hover:underline">
                        Log In
                    </span>
                </p>
            </div>
        </>

    )

    return (
        <Modal
            isOpen={signupModal.isOpen}
            close={signupModal.close}
            label="Sign Up"
            content={content}
        />
    )
}

export default SignupModal