import React, { useEffect, useState } from "react";
import { useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

function Manager() {
  const ref = useRef();
  const passwordRef = useRef();

  // stores current form input values
  const [form, setForm] = useState({ site: "", username: "", password: "" });

  // stores all saved passwords from localStorage + state
  const [passwordArray, setPasswordArray] = useState([]);

  // load saved passwords from localStorage when component mounts
  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, []);

  // pagination current page state
  const [currentPage, setCurrentPage] = useState(1);

  // number of items per page
  const itemsPerPage = 5;

  // total number of pages based on data length
  const totalPages = Math.ceil(passwordArray.length / itemsPerPage);

  // starting index for current page slice
  const startIndex = (currentPage - 1) * itemsPerPage;

  // slice data for current page only
  const currentItems = passwordArray.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // toggle password visibility
  const showPassword = () => {
    passwordRef.current.type = "text";

    if (ref.current.src.includes("/eye-slash.svg")) {
      ref.current.src = "/eye.svg";
      passwordRef.current.type = "text";
    } else {
      ref.current.src = "/eye-slash.svg";
      passwordRef.current.type = "password";
    }
  };

  // save new password to state + localStorage
  const savePassword = () => {
    setPasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
    localStorage.setItem(
      "passwords",
      JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]),
    );
    setForm({ site: "", username: "", password: "" });
    toast.success("Password save! ", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });
  };

  // handle input field changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // copy text to clipboard + show toast
  const copyText = (text) => {
    toast("Copy to Clipboard! " + text, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });

    navigator.clipboard.writeText(text);
  };

  // delete password
  const deletePassword = (id) => {
    console.log("Deleting this id", id);

    let c = confirm("Are you want to delete this password!");

    if (c) {
      const updatedPasswords = passwordArray.filter((item) => item.id !== id);

      setPasswordArray(updatedPasswords);
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords));

      toast.success("Password deleted!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    }
  };

  // edite password
  const editPassword = (id) => {
    console.log("Editing this id", id);
    setForm(passwordArray.filter((item) => item.id === id)[0]);
    setPasswordArray(passwordArray.filter((item) => item.id !== id));

    toast.info("Password loaded for editing!", {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
    });
  };

  return (
    <>
      {/* Toast notification container */}
      <ToastContainer />

      <div className="relative min-h-screen w-full overflow-x-hidden bg-green-50">
        {/* background blur effects */}
        <div className="absolute left-0 top-0 h-[300px] w-[300px] md:h-[500px] md:w-[500px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-pink-500/20 blur-3xl"></div>

        <div className="absolute right-0 top-0 h-[300px] w-[300px] md:h-[500px] md:w-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-pink-500/20 blur-3xl"></div>

        <div className=" px-3 sm:px-5 md:mycontainer">
          {/* title section */}
          <h1 className="text-xl sm:text-2xl md:text-3xl text-white font-bold text-center">
            <span className="text-green-800">&lt;</span>
            <span className="text-black">Pass</span>
            <span className="text-green-800"> OP/&gt;</span>
          </h1>

          {/* subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-green-800 text-center">
            Your Own Password Mangement
          </p>

          {/* input form section */}
          <div className="text-black flex flex-col p-2 sm:p-4 gap-4 sm:gap-6">
            {/* website input */}
            <input
              value={form.site}
              onChange={handleChange}
              className="border py-2 px-4 border-green-800 rounded-full w-full text-sm sm:text-base"
              type="text"
              name="site"
              placeholder="Enter Website URL"
              required
            />

            {/* username + password row */}
            <div className="flex flex-col md:flex-row w-full justify-between gap-4 md:gap-8">
              {/* username input */}
              <input
                value={form.username}
                onChange={handleChange}
                className="border py-1 px-4 border-green-800 rounded-full w-full"
                type="text"
                name="username"
                placeholder="Enter Username"
                required
              />

              {/* password input + toggle icon */}
              <div className="relative w-full">
                <input
                  ref={passwordRef}
                  value={form.password}
                  onChange={handleChange}
                  className="border py-2 pr-10 px-4 border-green-800 rounded-full w-full text-sm sm:text-base"
                  type="password"
                  name="password"
                  placeholder="Enter Password"
                  required
                />

                {/* eye icon to show/hide password */}
                <span
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 cursor-pointer"
                  onClick={showPassword}
                >
                  <img ref={ref} src="/eye.svg" alt="eye" className="w-5 h-5" />
                </span>
              </div>
            </div>

            {/* save button */}
            <button
              onClick={savePassword}
              className="flex justify-center items-center bg-green-500 rounded-full py-1 gap-2 px-3 cursor-pointer border border-green-900 hover:bg-green-300 text-black w-fit mx-auto"
            >
              <lord-icon
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="hover"
              ></lord-icon>
              Save Password
            </button>
          </div>

          {/* password table section */}
          <div className="password">
            <h2 className="font-bold text-2xl py-2">Your Password</h2>

            {/* empty state */}
            {passwordArray.length === 0 && <div>No password to show</div>}

            {/* table only if data exists */}
            {passwordArray.length != 0 && (
              <div className="overflow-x-auto">
                <table className="table-auto w-full rounded-md overflow-hidden min-w-[700px]">
                  <thead className="bg-green-800 text-white">
                    <tr>
                      <th className="py-2">Site</th>
                      <th className="py-2">Username</th>
                      <th className="py-2">Passwords</th>
                      <th className="py-2">Action</th>
                    </tr>
                  </thead>

                  <tbody className="bg-green-100">
                    {/* render only current page items */}
                    {currentItems.map((item, index) => {
                      return (
                        <tr key={index}>
                          {/* site column */}
                          <td className="py-2 border border-white text-center w-32 text-xs sm:text-sm">
                            <div className="flex items-center justify-center">
                              <a
                                href={item.site}
                                target="_blank"
                                rel="noreferrer"
                                className="truncate"
                              >
                                {item.site}
                              </a>

                              {/* copy site */}
                              <img
                                src="/copy-solid.png"
                                alt="copy"
                                className="w-5 h-5 cursor-pointer ml-2"
                                onClick={() => copyText(item.site)}
                              />
                            </div>
                          </td>

                          {/* username column */}
                          <td className="py-2 border border-white text-center w-32 text-xs sm:text-sm">
                            <div className="flex items-center justify-center">
                              {item.username}

                              {/* copy username */}
                              <img
                                src="/copy-solid.png"
                                alt="copy"
                                className="w-5 h-5 cursor-pointer ml-2"
                                onClick={() => copyText(item.username)}
                              />
                            </div>
                          </td>

                          {/* password column */}
                          <td className="py-2 border border-white text-center w-32 text-xs sm:text-sm">
                            <div className="flex items-center justify-center">
                              {item.password}

                              {/* copy password */}
                              <img
                                src="/copy-solid.png"
                                alt="copy"
                                className="w-5 h-5 cursor-pointer ml-2"
                                onClick={() => copyText(item.password)}
                              />
                            </div>
                          </td>
                          {/* Action column */}
                          <td className="py-2 border border-white text-center w-32 text-xs sm:text-sm">
                            <div className="flex gap-1 items-center justify-center">
                              <span
                                className=" cursor-pointer"
                                onClick={() => {
                                  editPassword(item.id);
                                }}
                              >
                                <lord-icon
                                  src="https://cdn.lordicon.com/nwfpiryp.json"
                                  trigger="hover"
                                  style={{ width: "22px", height: "22px" }}
                                ></lord-icon>
                              </span>
                              <span
                                className=" cursor-pointer"
                                onClick={() => {
                                  deletePassword(item.id);
                                }}
                              >
                                <lord-icon
                                  src="https://cdn.lordicon.com/egqwwrlq.json"
                                  trigger="hover"
                                  style={{ width: "22px", height: "22px" }}
                                ></lord-icon>
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* pagination controls */}
            {passwordArray.length > itemsPerPage && (
              <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mt-4">
                {/* previous page button */}
                <button
                  className="px-3 py-1 bg-green-700 text-white rounded disabled:opacity-50"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Prev
                </button>

                {/* page info */}
                <span className="text-xs sm:text-sm font-semibold">
                  Page {currentPage} of {totalPages}
                </span>

                {/* next page button */}
                <button
                  className="px-3 py-1 bg-green-700 text-white rounded disabled:opacity-50"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Manager;
