import React from 'react';

const page = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="">
                <div className="card bg-base-100 w-[500px] shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <div>
                                <label className="label">Email</label>
                                <input type="email" className="input w-full outline-0" placeholder="Email" />
                            </div>
                            <label className="label">Password</label>
                            <input type="password" className="input w-full outline-0" placeholder="Password" />
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Login</button>
                        </fieldset>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;