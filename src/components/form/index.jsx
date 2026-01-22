import { PhotoIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { useEffect, useRef, useState } from "react";

export default function Form({ userList, setUserList, editUser, setEditUser }) {
  const fileInput = useRef();
  const [file, setFile] = useState(null);
  const [formValues, setFormValues] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
  });

  useEffect(() => {
    if (!editUser) return;

    setFormValues({
      username: editUser.username || "",
      firstName: editUser["first-name"] || "",
      lastName: editUser["last-name"] || "",
      email: editUser.email || "",
    });
  }, [editUser]);


  const formSubmit = (e) => {
    e.preventDefault();

    if (editUser) {
      setUserList((prev) =>
        prev.map((u) =>
          u.id === editUser.id
            ? {
                ...u,
                username: formValues.username,
                "first-name": formValues.firstName,
                "last-name": formValues.lastName,
                email: formValues.email,
                photo: file ? file : u.photo,
              }
            : u,
        ),
      );

      setEditUser(null);
    } else {
      const newUser = {
        id: crypto.randomUUID(),
        username: formValues.username,
        photo: file,
        "first-name": formValues.firstName,
        "last-name": formValues.lastName,
        email: formValues.email,
      };

      setUserList([...userList, newUser]);
    }

    setFormValues({
      username: "",
      firstName: "",
      lastName: "",
      email: "",
    });

    setFile(null);
    if (fileInput.current) fileInput.current.value = "";
  };

  return (
    <form onSubmit={formSubmit}>
      <div className="space-y-12">
        <div className="border-b border-gray-900/10 pb-12">
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="sm:col-span-4">
              <label
                htmlFor="username"
                className="block text-sm/6 font-medium text-gray-900"
              >
                Username
              </label>
              <div className="mt-2">
                <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                  <div className="shrink-0 text-base text-gray-500 select-none sm:text-sm/6">
                    workcation.com/
                  </div>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="janesmith"
                    value={formValues.username}
                    onChange={(e) =>
                      setFormValues((p) => ({ ...p, username: e.target.value }))
                    }
                    className="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                  />
                </div>
              </div>
            </div>
            <div className="col-span-full">
              <label className="block text-sm/6 font-medium text-gray-900">
                Profile Photo:{" "}
              </label>

              <div
                className="rounded-full h-24 w-25 bg-blue-200 border-dashed border cursor-pointer mt-4 overflow-hidden"
                onClick={() => fileInput.current.click()}
              >
                <img
                  className="object-cover w-full h-full"
                  src={file && URL.createObjectURL(file)}
                  alt=""
                />
              </div>

              <input
                type="file"
                ref={fileInput}
                className="hidden"
                id="photo"
                name="photo"
                onChange={(e) => setFile(e.target.files[0])}
                accept="image/*"
              />
            </div>
          </div>
        </div>

        <div className="border-b border-gray-900/10 pb-12">
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label
                htmlFor="first-name"
                className="block text-sm/6 font-medium text-gray-900"
              >
                First name
              </label>
              <div className="mt-2">
                <input
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  value={formValues.firstName}
                  onChange={(e) =>
                    setFormValues((p) => ({ ...p, firstName: e.target.value }))
                  }
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="last-name"
                className="block text-sm/6 font-medium text-gray-900"
              >
                Last name
              </label>
              <div className="mt-2">
                <input
                  id="last-name"
                  name="last-name"
                  type="text"
                  autoComplete="family-name"
                  value={formValues.lastName}
                  onChange={(e) =>
                    setFormValues((p) => ({ ...p, lastName: e.target.value }))
                  }
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="email"
                className="block text-sm/6 font-medium text-gray-900"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formValues.email}
                  onChange={(e) =>
                    setFormValues((p) => ({ ...p, email: e.target.value }))
                  }
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-x-6">
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Save
        </button>
      </div>
    </form>
  );
}
