import React from "react";
import { columns } from "./columns";
import { DataTable } from "../payments/dataTable";
import { users } from "../lib/data";

const UsersPage = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold my-6">All Users</h1>
      <DataTable columns={columns} data={users} />
    </div>
  );
};

export default UsersPage;
