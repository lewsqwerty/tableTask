import React from "react";

export default function Table({ userList, setUserList, setEditUser }) {
  const handleDelete = (id) => {
    setUserList((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-4">
          <h1 className="text-xl font-semibold">Users</h1>
          <p className="text-sm text-slate-400">
            Static table example (React + Tailwind)
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 shadow">
          <div className="overflow-x-auto">
            <table className="w-full min-w-195 text-left text-sm">
              <thead className="bg-slate-900">
                <tr className="text-slate-300">
                  <th className="px-5 py-4 font-medium">Username</th>
                  <th className="px-5 py-4 font-medium">Foto</th>
                  <th className="px-5 py-4 font-medium">Fullname</th>
                  <th className="px-5 py-4 font-medium">Email</th>
                  <th className="px-5 py-4 font-medium text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {userList.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-slate-900/60 transition-colors"
                  >
                    <td className="px-5 py-4 text-slate-100">
                      {user.username}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={URL.createObjectURL(user.photo)}
                          alt="User avatar"
                          className="h-10 w-10 rounded-full border border-slate-700 object-cover"
                        />
                        <span className="text-xs text-slate-400">avatar</span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      {user["first-name"]} {user["last-name"]}
                    </td>

                    <td className="px-5 py-4 text-slate-300">{user.email}</td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800">
                          View
                        </button>
                        <button
                          onClick={() => setEditUser(user)}
                          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="rounded-lg border border-red-900/60 bg-red-950/40 px-3 py-1.5 text-xs font-medium text-red-200 hover:bg-red-950/60"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-slate-800 px-5 py-4 text-xs text-slate-400">
            <span>Showing 3 users</span>
            <span className="text-slate-500">Static UI • no logic</span>
          </div>
        </div>
      </div>
    </div>
  );
}
